import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DateFilterSchema,
  BgIdSchema,
  BillingGroupBaseSchema,
  BillingGroupEditableSchema,
  BillingGroupListErrorResponse,
  BillingGroupErrorResponse,
  PostBillingGroupResponse,
} from '../components'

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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bg_id: BgIdSchema }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bg_id: BgIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(BillingGroupBaseSchema)),
    validator('form', Schema.toStandardSchemaV1(BillingGroupBaseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          date_created: Schema.optionalKey(DateFilterSchema),
          date_modified: Schema.optionalKey(DateFilterSchema),
          sort_by: Schema.optionalKey(
            Schema.Struct({
              date_created: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
              date_modified: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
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
    validator('json', Schema.toStandardSchemaV1(BillingGroupEditableSchema)),
    validator('form', Schema.toStandardSchemaV1(BillingGroupEditableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
