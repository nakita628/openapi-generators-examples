import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDatasetResponseSchema,
  DeleteDatasetResponseSchema,
  EmailSchema,
  GetDatasetResponseSchema,
  ListDatasetsResponseSchema,
  OwnerNameSchema,
  PermissionGroupIdSchema,
  PhoneNumberSchema,
  ResourcePermissionsListSchema,
  SchemaDefinitionSchema,
  UpdateDatasetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const datasetsv2Router = t.router({
  getDatasetsv2: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ListDatasetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetsv2: t.procedure
    .input(
      type({
        'clientToken?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Idempotence Token for API operations'),
        datasetTitle: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Title for a given Dataset'),
        kind: type("'TABULAR' | 'NON_TABULAR'").describe('Dataset Kind'),
        'datasetDescription?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of a dataset'),
        'ownerInfo?': type({
          'name?': type(OwnerNameSchema).and(
            type('unknown').describe('The name of the Dataset owner.'),
          ),
          'phoneNumber?': type(PhoneNumberSchema).and(
            type('unknown').describe('Phone number for the Dataset owner.'),
          ),
          'email?': type(EmailSchema).and(
            type('unknown').describe('Email address for the Dataset owner.'),
          ),
        }).describe('A structure for Dataset owner info.'),
        permissionGroupParams: type({
          'permissionGroupId?': type(PermissionGroupIdSchema).and(
            type('unknown').describe('The unique identifier for the <code>PermissionGroup</code>.'),
          ),
          'datasetPermissions?': type(ResourcePermissionsListSchema).and(
            type('unknown').describe('List of resource permissions.'),
          ),
        }).describe(
          '<p>Permission group parameters for Dataset permissions.</p> <p>Here is an example of how you could specify the <code>PermissionGroupParams</code>:</p> <p> <code> { "permissionGroupId": "0r6fCRtSTUk4XPfXQe3M0g", "datasetPermissions": [ {"permission": "ViewDatasetDetails"}, {"permission": "AddDatasetData"}, {"permission": "EditDatasetMetadata"}, {"permission": "DeleteDataset"} ] } </code> </p>',
        ),
        'alias?': type('string')
          .and(/^alias\/\S+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The unique resource identifier for a Dataset.'),
        'schemaDefinition?': type({
          'tabularSchemaConfig?': type(SchemaDefinitionSchema).and(
            type('unknown').describe('The configuration for a schema on a tabular Dataset.'),
          ),
        }).describe('A union of schema types.'),
      }),
    )
    .output(CreateDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsv2DatasetId: t.procedure
    .input(
      type({
        datasetId: type('string')
          .and(/[\s\S]*\S[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('1 - 255 character String'),
      }),
    )
    .output(GetDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatasetsv2DatasetId: t.procedure
    .input(
      type({
        datasetId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
          .describe('ID for a given Dataset'),
        'clientToken?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Idempotence Token for API operations'),
        datasetTitle: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Title for a given Dataset'),
        kind: type("'TABULAR' | 'NON_TABULAR'").describe('Dataset Kind'),
        'datasetDescription?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of a dataset'),
        'alias?': type('string')
          .and(/^alias\/\S+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The unique resource identifier for a Dataset.'),
        'schemaDefinition?': type({
          'tabularSchemaConfig?': type(SchemaDefinitionSchema).and(
            type('unknown').describe('The configuration for a schema on a tabular Dataset.'),
          ),
        }).describe('A union of schema types.'),
      }),
    )
    .output(UpdateDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatasetsv2DatasetId: t.procedure
    .input(
      type({
        'clientToken?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Idempotence Token for API operations'),
        datasetId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
          .describe('ID for a given Dataset'),
      }),
    )
    .output(DeleteDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
