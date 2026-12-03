import { Elysia } from 'elysia'
import {
  ArnSchema,
  DefaultRegistryAliasFlagSchema,
  DescribeRegistriesRequestSchema,
  DescribeRegistriesResponseSchema,
  InvalidParameterExceptionSchema,
  MaxResultsSchema,
  NextTokenSchema,
  PrimaryRegistryAliasFlagSchema,
  RegistrySchema,
  RegistryAliasSchema,
  RegistryAliasListSchema,
  RegistryAliasNameSchema,
  RegistryAliasStatusSchema,
  RegistryIdSchema,
  RegistryListSchema,
  RegistryVerifiedSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  UrlSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceDescriberegistriesModel } from './model'

export const xAmzTargetSpencerfrontendserviceDescriberegistries = new Elysia()
  .model({
    Arn: ArnSchema,
    DefaultRegistryAliasFlag: DefaultRegistryAliasFlagSchema,
    DescribeRegistriesRequest: DescribeRegistriesRequestSchema,
    DescribeRegistriesResponse: DescribeRegistriesResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    PrimaryRegistryAliasFlag: PrimaryRegistryAliasFlagSchema,
    Registry: RegistrySchema,
    RegistryAlias: RegistryAliasSchema,
    RegistryAliasList: RegistryAliasListSchema,
    RegistryAliasName: RegistryAliasNameSchema,
    RegistryAliasStatus: RegistryAliasStatusSchema,
    RegistryId: RegistryIdSchema,
    RegistryList: RegistryListSchema,
    RegistryVerified: RegistryVerifiedSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
    Url: UrlSchema,
  })
  .post(
    '/#X-Amz-Target=SpencerFrontendService.DescribeRegistries',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetSpencerfrontendserviceDescriberegistriesModel.DescribeRegistriesQuery,
      headers: XAmzTargetSpencerfrontendserviceDescriberegistriesModel.DescribeRegistriesHeaders,
      body: 'DescribeRegistriesRequest',
      response: {
        200: 'DescribeRegistriesResponse',
        480: 'InvalidParameterException',
        481: 'UnsupportedCommandException',
        482: 'ServerException',
      },
      detail: {
        tags: [],
        description: 'Returns details for a public registry.',
        operationId: 'DescribeRegistries',
      },
    },
  )
