import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NewBillingGroupSchema,
  UpdateBillingGroupSchema,
  CreateBillingGroupResponseResponse,
  DeleteBillingGroupResponseResponse,
  GenericErrorResponseResponse,
  ListBillingGroupsResponseResponse,
  RetrieveBillingGroupResponseResponse,
  UpdateBillingGroupResponseResponse,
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
    '/billing_groups',
    describeRoute({
      operationId: 'listBillingGroups',
      responses: {
        '200': ListBillingGroupsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List all billing groups',
      tags: ['Billing Groups'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing_groups',
    describeRoute({
      operationId: 'createBillingGroup',
      responses: {
        '200': CreateBillingGroupResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a billing group',
      tags: ['Billing Groups'],
    }),
    validator('json', toStandardSchemaV1(NewBillingGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing_groups/:id',
    describeRoute({
      operationId: 'retrieveBillingGroup',
      responses: {
        '200': RetrieveBillingGroupResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a billing group',
      tags: ['Billing Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billing_groups/:id',
    describeRoute({
      operationId: 'deleteBillingGroup',
      responses: {
        '200': DeleteBillingGroupResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a billing group',
      tags: ['Billing Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/billing_groups/:id',
    describeRoute({
      operationId: 'updateBillingGroup',
      responses: {
        '200': UpdateBillingGroupResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a billing group',
      tags: ['Billing Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UpdateBillingGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
