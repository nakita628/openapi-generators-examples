import { Elysia } from 'elysia'
import {
  ArnSchema,
  BatchDescribeArnListSchema,
  BoolSchema,
  DescribeRulesPackagesRequestSchema,
  DescribeRulesPackagesResponseSchema,
  FailedItemDetailsSchema,
  FailedItemErrorCodeSchema,
  FailedItemsSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  LocaleSchema,
  ProviderNameSchema,
  RulesPackageSchema,
  RulesPackageListSchema,
  RulesPackageNameSchema,
  TextSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceDescriberulespackagesModel } from './model'

export const xAmzTargetInspectorserviceDescriberulespackages = new Elysia()
  .model({
    Arn: ArnSchema,
    BatchDescribeArnList: BatchDescribeArnListSchema,
    Bool: BoolSchema,
    DescribeRulesPackagesRequest: DescribeRulesPackagesRequestSchema,
    DescribeRulesPackagesResponse: DescribeRulesPackagesResponseSchema,
    FailedItemDetails: FailedItemDetailsSchema,
    FailedItemErrorCode: FailedItemErrorCodeSchema,
    FailedItems: FailedItemsSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Locale: LocaleSchema,
    ProviderName: ProviderNameSchema,
    RulesPackage: RulesPackageSchema,
    RulesPackageList: RulesPackageListSchema,
    RulesPackageName: RulesPackageNameSchema,
    Text: TextSchema,
    Version: VersionSchema,
  })
  .post('/#X-Amz-Target=InspectorService.DescribeRulesPackages', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetInspectorserviceDescriberulespackagesModel.DescribeRulesPackagesHeaders,
    body: 'DescribeRulesPackagesRequest',
    response: {
      200: 'DescribeRulesPackagesResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        'Describes the rules packages that are specified by the ARNs of the rules packages.',
      operationId: 'DescribeRulesPackages',
    },
  })
