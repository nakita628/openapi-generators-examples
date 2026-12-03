import { Elysia } from 'elysia'
import {
  AddonInfoSchema,
  AddonVersionInfoSchema,
  AddonVersionInfoListSchema,
  AddonsSchema,
  BooleanSchema,
  CompatibilitiesSchema,
  CompatibilitySchema,
  DescribeAddonConfigurationResponseSchema,
  DescribeAddonVersionsResponseSchema,
  InvalidParameterExceptionSchema,
  MarketplaceInformationSchema,
  ResourceNotFoundExceptionSchema,
  ServerExceptionSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'
import { AddonsModel } from './model'

export const addons = new Elysia()
  .model({
    AddonInfo: AddonInfoSchema,
    AddonVersionInfo: AddonVersionInfoSchema,
    AddonVersionInfoList: AddonVersionInfoListSchema,
    Addons: AddonsSchema,
    Boolean: BooleanSchema,
    Compatibilities: CompatibilitiesSchema,
    Compatibility: CompatibilitySchema,
    DescribeAddonConfigurationResponse: DescribeAddonConfigurationResponseSchema,
    DescribeAddonVersionsResponse: DescribeAddonVersionsResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MarketplaceInformation: MarketplaceInformationSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .get('/addons/configuration-schemas#addonName&addonVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AddonsModel.DescribeAddonConfigurationQuery,
    headers: AddonsModel.DescribeAddonConfigurationHeaders,
    response: {
      200: 'DescribeAddonConfigurationResponse',
      480: 'ServerException',
      481: 'ResourceNotFoundException',
      482: 'InvalidParameterException',
    },
    detail: {
      tags: [],
      description: 'Returns configuration options.',
      operationId: 'DescribeAddonConfiguration',
    },
  })
  .get('/addons/supported-versions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AddonsModel.DescribeAddonVersionsQuery,
    headers: AddonsModel.DescribeAddonVersionsHeaders,
    response: {
      200: 'DescribeAddonVersionsResponse',
      480: 'ServerException',
      481: 'ResourceNotFoundException',
      482: 'InvalidParameterException',
    },
    detail: {
      tags: [],
      description:
        'Describes the versions for an add-on. Information such as the Kubernetes versions that you can use the add-on with, the <code>owner</code>, <code>publisher</code>, and the <code>type</code> of the add-on are returned. ',
      operationId: 'DescribeAddonVersions',
    },
  })
