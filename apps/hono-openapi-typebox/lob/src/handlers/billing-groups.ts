import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DateFilterSchema,
  BgIdSchema,
  BillingGroupBaseSchema,
  BillingGroupEditableSchema,
  BillingGroupListErrorResponse,
  BillingGroupErrorResponse,
  PostBillingGroupResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const billingGroupsHandler = new Hono()
  .get(
    '/billing_groups/:bg_id',
    describeRoute({
      operationId: 'billing_group_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing billing_group. You need only supply the unique billing_group identifier that was returned upon billing_group creation.',
      tags: ['Billing Groups'],
      responses: {
        '200': {
          description: 'Returns a billing_group object.',
          content: { $ref: '#/components/mediaTypes/billing_group' },
        },
        default: BillingGroupListErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bg_id: BgIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing_groups/:bg_id',
    describeRoute({
      operationId: 'billing_group_update',
      summary: 'Update',
      description: 'Updates all editable attributes of the billing_group with the given id.',
      tags: ['Billing Groups'],
      responses: { '200': PostBillingGroupResponse, default: BillingGroupErrorResponse },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bg_id: BgIdSchema }))),
    validator('json', toStandardSchemaV1(BillingGroupBaseSchema)),
    validator('form', toStandardSchemaV1(BillingGroupBaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing_groups',
    describeRoute({
      operationId: 'billing_groups_list',
      summary: 'List',
      description:
        'Returns a list of your billing_groups. The billing_groups are returned sorted by creation date, with the most recently created billing_groups appearing first.',
      tags: ['Billing Groups'],
      responses: {
        '200': {
          description: 'Returns a list of billing_groups.',
          content: { $ref: '#/components/mediaTypes/all_billing_groups' },
        },
        default: BillingGroupListErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include: Type.Optional(Type.Array(Type.String())),
          date_created: Type.Optional(DateFilterSchema),
          date_modified: Type.Optional(DateFilterSchema),
          sort_by: Type.Optional(
            Type.Intersect([
              Type.Object({
                date_created: Type.Optional(
                  Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
                ),
                date_modified: Type.Optional(
                  Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
                ),
              }),
              Type.Union([Type.Any(), Type.Any()]),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing_groups',
    describeRoute({
      operationId: 'billing_group_create',
      summary: 'Create',
      description: 'Creates a new billing_group with the provided properties.',
      tags: ['Billing Groups'],
      responses: { '200': PostBillingGroupResponse, default: BillingGroupErrorResponse },
    }),
    validator('json', toStandardSchemaV1(BillingGroupEditableSchema)),
    validator('form', toStandardSchemaV1(BillingGroupEditableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
