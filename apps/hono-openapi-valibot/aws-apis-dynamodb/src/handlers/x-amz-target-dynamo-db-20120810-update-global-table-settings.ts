import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  GlobalTableNotFoundExceptionSchema,
  ReplicaNotFoundExceptionSchema,
  UpdateGlobalTableSettingsOutputSchema,
  UpdateGlobalTableSettingsInputSchema,
  IndexNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810UpdateGlobalTableSettingsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.UpdateGlobalTableSettings',
  describeRoute({
    operationId: 'UpdateGlobalTableSettings',
    description:
      '<p>Updates settings for a global table.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V1.html">Version 2017.11.29 (Legacy)</a> of global tables. We recommend using <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> when creating new global tables, as it provides greater flexibility, higher efficiency and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you are using, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.DetermineVersion.html">Determining the version</a>. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_upgrade.html"> Updating global tables</a>. </p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateGlobalTableSettingsOutputSchema) },
        },
      },
      '480': {
        description: 'GlobalTableNotFoundException',
        content: { 'application/json': { schema: resolver(GlobalTableNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ReplicaNotFoundException',
        content: { 'application/json': { schema: resolver(ReplicaNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'IndexNotFoundException',
        content: { 'application/json': { schema: resolver(IndexNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '484': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '485': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DynamoDB_20120810.UpdateGlobalTableSettings'),
    }),
  ),
  validator('json', UpdateGlobalTableSettingsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
