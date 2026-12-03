import { Elysia } from 'elysia'
import {
  ArnSchema,
  DatasetSchemaSummarySchema,
  DateSchema,
  DomainSchema,
  InvalidNextTokenExceptionSchema,
  ListSchemasRequestSchema,
  ListSchemasResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  SchemasSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListschemasModel } from './model'

export const xAmzTargetAmazonpersonalizeListschemas = new Elysia()
  .model({
    Arn: ArnSchema,
    DatasetSchemaSummary: DatasetSchemaSummarySchema,
    Date: DateSchema,
    Domain: DomainSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListSchemasRequest: ListSchemasRequestSchema,
    ListSchemasResponse: ListSchemasResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Schemas: SchemasSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.ListSchemas', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonpersonalizeListschemasModel.ListSchemasQuery,
    headers: XAmzTargetAmazonpersonalizeListschemasModel.ListSchemasHeaders,
    body: 'ListSchemasRequest',
    response: { 200: 'ListSchemasResponse', 480: 'InvalidNextTokenException' },
    detail: {
      tags: [],
      description:
        'Returns the list of schemas associated with the account. The response provides the properties for each schema, including the Amazon Resource Name (ARN). For more information on schemas, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSchema.html">CreateSchema</a>.',
      operationId: 'ListSchemas',
    },
  })
