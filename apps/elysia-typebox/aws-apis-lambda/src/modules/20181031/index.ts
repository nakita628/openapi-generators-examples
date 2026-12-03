import { Elysia, t } from 'elysia'
import {
  AddLayerVersionPermissionResponseSchema,
  ArchitectureSchema,
  BlobSchema,
  CodeStorageExceededExceptionSchema,
  CompatibleArchitecturesSchema,
  CompatibleRuntimesSchema,
  DescriptionSchema,
  GetLayerVersionPolicyResponseSchema,
  GetLayerVersionResponseSchema,
  InvalidParameterValueExceptionSchema,
  LayerArnSchema,
  LayerNameSchema,
  LayerVersionArnSchema,
  LayerVersionContentOutputSchema,
  LayerVersionNumberSchema,
  LayerVersionsListSchema,
  LayerVersionsListItemSchema,
  LayersListSchema,
  LayersListItemSchema,
  LicenseInfoSchema,
  ListLayerVersionsResponseSchema,
  ListLayersResponseSchema,
  LongSchema,
  PolicyLengthExceededExceptionSchema,
  PreconditionFailedExceptionSchema,
  PublishLayerVersionResponseSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RuntimeSchema,
  S3BucketSchema,
  S3KeySchema,
  S3ObjectVersionSchema,
  ServiceExceptionSchema,
  StringSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { _20181031Model } from './model'

export const _20181031 = new Elysia()
  .model({
    AddLayerVersionPermissionResponse: AddLayerVersionPermissionResponseSchema,
    Architecture: ArchitectureSchema,
    Blob: BlobSchema,
    CodeStorageExceededException: CodeStorageExceededExceptionSchema,
    CompatibleArchitectures: CompatibleArchitecturesSchema,
    CompatibleRuntimes: CompatibleRuntimesSchema,
    Description: DescriptionSchema,
    GetLayerVersionPolicyResponse: GetLayerVersionPolicyResponseSchema,
    GetLayerVersionResponse: GetLayerVersionResponseSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LayerArn: LayerArnSchema,
    LayerName: LayerNameSchema,
    LayerVersionArn: LayerVersionArnSchema,
    LayerVersionContentOutput: LayerVersionContentOutputSchema,
    LayerVersionNumber: LayerVersionNumberSchema,
    LayerVersionsList: LayerVersionsListSchema,
    LayerVersionsListItem: LayerVersionsListItemSchema,
    LayersList: LayersListSchema,
    LayersListItem: LayersListItemSchema,
    LicenseInfo: LicenseInfoSchema,
    ListLayerVersionsResponse: ListLayerVersionsResponseSchema,
    ListLayersResponse: ListLayersResponseSchema,
    Long: LongSchema,
    PolicyLengthExceededException: PolicyLengthExceededExceptionSchema,
    PreconditionFailedException: PreconditionFailedExceptionSchema,
    PublishLayerVersionResponse: PublishLayerVersionResponseSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Runtime: RuntimeSchema,
    S3Bucket: S3BucketSchema,
    S3Key: S3KeySchema,
    S3ObjectVersion: S3ObjectVersionSchema,
    ServiceException: ServiceExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .get(
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber/policy',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: _20181031Model.GetLayerVersionPolicyParams,
      headers: _20181031Model.GetLayerVersionPolicyHeaders,
      response: {
        200: 'GetLayerVersionPolicyResponse',
        480: 'ServiceException',
        481: 'ResourceNotFoundException',
        482: 'TooManyRequestsException',
        483: 'InvalidParameterValueException',
      },
      detail: {
        tags: [],
        description:
          'Returns the permission policy for a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. For more information, see <a>AddLayerVersionPermission</a>.',
        operationId: 'GetLayerVersionPolicy',
      },
    },
  )
  .post(
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber/policy',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: _20181031Model.AddLayerVersionPermissionParams,
      query: _20181031Model.AddLayerVersionPermissionQuery,
      headers: _20181031Model.AddLayerVersionPermissionHeaders,
      body: _20181031Model.AddLayerVersionPermissionBody,
      response: {
        201: 'AddLayerVersionPermissionResponse',
        480: 'ServiceException',
        481: 'ResourceNotFoundException',
        482: 'ResourceConflictException',
        483: 'TooManyRequestsException',
        484: 'InvalidParameterValueException',
        485: 'PolicyLengthExceededException',
        486: 'PreconditionFailedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Adds permissions to the resource-based policy of a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. Use this action to grant layer usage permission to other accounts. You can grant permission to a single account, all accounts in an organization, or all Amazon Web Services accounts. </p> <p>To revoke permission, call <a>RemoveLayerVersionPermission</a> with the statement ID that you specified when you added it.</p>',
        operationId: 'AddLayerVersionPermission',
      },
    },
  )
  .get('/2018-10-31/layers/:LayerName/versions/:VersionNumber', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20181031Model.GetLayerVersionParams,
    headers: _20181031Model.GetLayerVersionHeaders,
    response: {
      200: 'GetLayerVersionResponse',
      480: 'ServiceException',
      481: 'InvalidParameterValueException',
      482: 'TooManyRequestsException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>, with a link to download the layer archive that\'s valid for 10 minutes.',
      operationId: 'GetLayerVersion',
    },
  })
  .delete('/2018-10-31/layers/:LayerName/versions/:VersionNumber', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20181031Model.DeleteLayerVersionParams,
    headers: _20181031Model.DeleteLayerVersionHeaders,
    response: { 204: t.Void(), 480: 'ServiceException', 481: 'TooManyRequestsException' },
    detail: {
      tags: [],
      description:
        'Deletes a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. Deleted versions can no longer be viewed or added to functions. To avoid breaking functions, a copy of the version remains in Lambda until no functions refer to it.',
      operationId: 'DeleteLayerVersion',
    },
  })
  .get('/2018-10-31/layers#find=LayerVersion&Arn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20181031Model.GetLayerVersionByArnQuery,
    headers: _20181031Model.GetLayerVersionByArnHeaders,
    response: {
      200: 'GetLayerVersionResponse',
      480: 'ServiceException',
      481: 'InvalidParameterValueException',
      482: 'TooManyRequestsException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>, with a link to download the layer archive that\'s valid for 10 minutes.',
      operationId: 'GetLayerVersionByArn',
    },
  })
  .get('/2018-10-31/layers/:LayerName/versions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: _20181031Model.ListLayerVersionsParams,
    query: _20181031Model.ListLayerVersionsQuery,
    headers: _20181031Model.ListLayerVersionsHeaders,
    response: {
      200: 'ListLayerVersionsResponse',
      480: 'ServiceException',
      481: 'InvalidParameterValueException',
      482: 'ResourceNotFoundException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Lists the versions of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. Versions that have been deleted aren\'t listed. Specify a <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime identifier</a> to list only versions that indicate that they\'re compatible with that runtime. Specify a compatible architecture to include only layer versions that are compatible with that architecture.',
      operationId: 'ListLayerVersions',
    },
  })
  .post('/2018-10-31/layers/:LayerName/versions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: _20181031Model.PublishLayerVersionParams,
    headers: _20181031Model.PublishLayerVersionHeaders,
    body: _20181031Model.PublishLayerVersionBody,
    response: {
      201: 'PublishLayerVersionResponse',
      480: 'ServiceException',
      481: 'ResourceNotFoundException',
      482: 'TooManyRequestsException',
      483: 'InvalidParameterValueException',
      484: 'CodeStorageExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a> from a ZIP archive. Each time you call <code>PublishLayerVersion</code> with the same layer name, a new version is created.</p> <p>Add layers to your function with <a>CreateFunction</a> or <a>UpdateFunctionConfiguration</a>.</p>',
      operationId: 'PublishLayerVersion',
    },
  })
  .get('/2018-10-31/layers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20181031Model.ListLayersQuery,
    headers: _20181031Model.ListLayersHeaders,
    response: {
      200: 'ListLayersResponse',
      480: 'ServiceException',
      481: 'InvalidParameterValueException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Lists <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-layers.html">Lambda layers</a> and shows information about the latest version of each. Specify a <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime identifier</a> to list only layers that indicate that they\'re compatible with that runtime. Specify a compatible architecture to include only layers that are compatible with that <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architecture</a>.',
      operationId: 'ListLayers',
    },
  })
  .delete(
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber/policy/:StatementId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: _20181031Model.RemoveLayerVersionPermissionParams,
      query: _20181031Model.RemoveLayerVersionPermissionQuery,
      headers: _20181031Model.RemoveLayerVersionPermissionHeaders,
      response: {
        204: t.Void(),
        480: 'ServiceException',
        481: 'ResourceNotFoundException',
        482: 'InvalidParameterValueException',
        483: 'TooManyRequestsException',
        484: 'PreconditionFailedException',
      },
      detail: {
        tags: [],
        description:
          'Removes a statement from the permissions policy for a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. For more information, see <a>AddLayerVersionPermission</a>.',
        operationId: 'RemoveLayerVersionPermission',
      },
    },
  )
