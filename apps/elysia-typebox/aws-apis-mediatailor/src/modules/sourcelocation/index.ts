import { Elysia } from 'elysia'
import {
  AccessConfigurationSchema,
  AccessTypeSchema,
  CreateLiveSourceResponseSchema,
  CreateSourceLocationResponseSchema,
  CreateVodSourceResponseSchema,
  DefaultSegmentDeliveryConfigurationSchema,
  DeleteLiveSourceResponseSchema,
  DeleteSourceLocationResponseSchema,
  DeleteVodSourceResponseSchema,
  DescribeLiveSourceResponseSchema,
  DescribeSourceLocationResponseSchema,
  DescribeVodSourceResponseSchema,
  HttpConfigurationSchema,
  HttpPackageConfigurationSchema,
  HttpPackageConfigurationsSchema,
  ListLiveSourcesResponseSchema,
  ListVodSourcesResponseSchema,
  LiveSourceSchema,
  SecretsManagerAccessTokenConfigurationSchema,
  SegmentDeliveryConfigurationSchema,
  TypeSchema,
  UpdateLiveSourceResponseSchema,
  UpdateSourceLocationResponseSchema,
  UpdateVodSourceResponseSchema,
  VodSourceSchema,
  ListOfLiveSourceSchema,
  ListOfSegmentDeliveryConfigurationSchema,
  ListOfVodSourceSchema,
  MapOfStringSchema,
  StringSchema,
  TimestampUnixSchema,
} from '../../components/schemas'
import { SourcelocationModel } from './model'

export const sourcelocation = new Elysia()
  .model({
    AccessConfiguration: AccessConfigurationSchema,
    AccessType: AccessTypeSchema,
    CreateLiveSourceResponse: CreateLiveSourceResponseSchema,
    CreateSourceLocationResponse: CreateSourceLocationResponseSchema,
    CreateVodSourceResponse: CreateVodSourceResponseSchema,
    DefaultSegmentDeliveryConfiguration: DefaultSegmentDeliveryConfigurationSchema,
    DeleteLiveSourceResponse: DeleteLiveSourceResponseSchema,
    DeleteSourceLocationResponse: DeleteSourceLocationResponseSchema,
    DeleteVodSourceResponse: DeleteVodSourceResponseSchema,
    DescribeLiveSourceResponse: DescribeLiveSourceResponseSchema,
    DescribeSourceLocationResponse: DescribeSourceLocationResponseSchema,
    DescribeVodSourceResponse: DescribeVodSourceResponseSchema,
    HttpConfiguration: HttpConfigurationSchema,
    HttpPackageConfiguration: HttpPackageConfigurationSchema,
    HttpPackageConfigurations: HttpPackageConfigurationsSchema,
    ListLiveSourcesResponse: ListLiveSourcesResponseSchema,
    ListVodSourcesResponse: ListVodSourcesResponseSchema,
    LiveSource: LiveSourceSchema,
    SecretsManagerAccessTokenConfiguration: SecretsManagerAccessTokenConfigurationSchema,
    SegmentDeliveryConfiguration: SegmentDeliveryConfigurationSchema,
    Type: TypeSchema,
    UpdateLiveSourceResponse: UpdateLiveSourceResponseSchema,
    UpdateSourceLocationResponse: UpdateSourceLocationResponseSchema,
    UpdateVodSourceResponse: UpdateVodSourceResponseSchema,
    VodSource: VodSourceSchema,
    ListOfLiveSource: ListOfLiveSourceSchema,
    ListOfSegmentDeliveryConfiguration: ListOfSegmentDeliveryConfigurationSchema,
    ListOfVodSource: ListOfVodSourceSchema,
    MapOfString: MapOfStringSchema,
    String: StringSchema,
    TimestampUnix: TimestampUnixSchema,
  })
  .get(
    '/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: SourcelocationModel.DescribeLiveSourceParams,
      headers: SourcelocationModel.DescribeLiveSourceHeaders,
      response: { 200: 'DescribeLiveSourceResponse' },
      detail: {
        tags: [],
        description: 'The live source to describe.',
        operationId: 'DescribeLiveSource',
      },
    },
  )
  .put(
    '/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: SourcelocationModel.UpdateLiveSourceParams,
      headers: SourcelocationModel.UpdateLiveSourceHeaders,
      body: SourcelocationModel.UpdateLiveSourceBody,
      response: { 200: 'UpdateLiveSourceResponse' },
      detail: {
        tags: [],
        description: "Updates a live source's configuration.",
        operationId: 'UpdateLiveSource',
      },
    },
  )
  .post(
    '/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: SourcelocationModel.CreateLiveSourceParams,
      headers: SourcelocationModel.CreateLiveSourceHeaders,
      body: SourcelocationModel.CreateLiveSourceBody,
      response: { 200: 'CreateLiveSourceResponse' },
      detail: {
        tags: [],
        description: 'The live source configuration.',
        operationId: 'CreateLiveSource',
      },
    },
  )
  .delete(
    '/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: SourcelocationModel.DeleteLiveSourceParams,
      headers: SourcelocationModel.DeleteLiveSourceHeaders,
      response: { 200: 'DeleteLiveSourceResponse' },
      detail: {
        tags: [],
        description: 'The live source to delete.',
        operationId: 'DeleteLiveSource',
      },
    },
  )
  .get('/sourceLocation/:SourceLocationName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SourcelocationModel.DescribeSourceLocationParams,
    headers: SourcelocationModel.DescribeSourceLocationHeaders,
    response: { 200: 'DescribeSourceLocationResponse' },
    detail: {
      tags: [],
      description:
        'Describes a source location. A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
      operationId: 'DescribeSourceLocation',
    },
  })
  .put('/sourceLocation/:SourceLocationName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SourcelocationModel.UpdateSourceLocationParams,
    headers: SourcelocationModel.UpdateSourceLocationHeaders,
    body: SourcelocationModel.UpdateSourceLocationBody,
    response: { 200: 'UpdateSourceLocationResponse' },
    detail: {
      tags: [],
      description:
        'Updates a source location. A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
      operationId: 'UpdateSourceLocation',
    },
  })
  .post('/sourceLocation/:SourceLocationName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SourcelocationModel.CreateSourceLocationParams,
    headers: SourcelocationModel.CreateSourceLocationHeaders,
    body: SourcelocationModel.CreateSourceLocationBody,
    response: { 200: 'CreateSourceLocationResponse' },
    detail: {
      tags: [],
      description:
        'Creates a source location. A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
      operationId: 'CreateSourceLocation',
    },
  })
  .delete('/sourceLocation/:SourceLocationName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SourcelocationModel.DeleteSourceLocationParams,
    headers: SourcelocationModel.DeleteSourceLocationHeaders,
    response: { 200: 'DeleteSourceLocationResponse' },
    detail: {
      tags: [],
      description:
        'Deletes a source location. A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
      operationId: 'DeleteSourceLocation',
    },
  })
  .get(
    '/sourceLocation/:SourceLocationName/vodSource/:VodSourceName',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: SourcelocationModel.DescribeVodSourceParams,
      headers: SourcelocationModel.DescribeVodSourceHeaders,
      response: { 200: 'DescribeVodSourceResponse' },
      detail: {
        tags: [],
        description:
          'Provides details about a specific video on demand (VOD) source in a specific source location.',
        operationId: 'DescribeVodSource',
      },
    },
  )
  .put(
    '/sourceLocation/:SourceLocationName/vodSource/:VodSourceName',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: SourcelocationModel.UpdateVodSourceParams,
      headers: SourcelocationModel.UpdateVodSourceHeaders,
      body: SourcelocationModel.UpdateVodSourceBody,
      response: { 200: 'UpdateVodSourceResponse' },
      detail: {
        tags: [],
        description: "Updates a VOD source's configuration.",
        operationId: 'UpdateVodSource',
      },
    },
  )
  .post(
    '/sourceLocation/:SourceLocationName/vodSource/:VodSourceName',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: SourcelocationModel.CreateVodSourceParams,
      headers: SourcelocationModel.CreateVodSourceHeaders,
      body: SourcelocationModel.CreateVodSourceBody,
      response: { 200: 'CreateVodSourceResponse' },
      detail: {
        tags: [],
        description: 'The VOD source configuration parameters.',
        operationId: 'CreateVodSource',
      },
    },
  )
  .delete(
    '/sourceLocation/:SourceLocationName/vodSource/:VodSourceName',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: SourcelocationModel.DeleteVodSourceParams,
      headers: SourcelocationModel.DeleteVodSourceHeaders,
      response: { 200: 'DeleteVodSourceResponse' },
      detail: {
        tags: [],
        description: 'The video on demand (VOD) source to delete.',
        operationId: 'DeleteVodSource',
      },
    },
  )
  .get('/sourceLocation/:SourceLocationName/liveSources', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SourcelocationModel.ListLiveSourcesParams,
    query: SourcelocationModel.ListLiveSourcesQuery,
    headers: SourcelocationModel.ListLiveSourcesHeaders,
    response: { 200: 'ListLiveSourcesResponse' },
    detail: {
      tags: [],
      description:
        'Lists the live sources contained in a source location. A source represents a piece of content.',
      operationId: 'ListLiveSources',
    },
  })
  .get('/sourceLocation/:SourceLocationName/vodSources', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SourcelocationModel.ListVodSourcesParams,
    query: SourcelocationModel.ListVodSourcesQuery,
    headers: SourcelocationModel.ListVodSourcesHeaders,
    response: { 200: 'ListVodSourcesResponse' },
    detail: {
      tags: [],
      description:
        'Lists the VOD sources contained in a source location. A source represents a piece of content.',
      operationId: 'ListVodSources',
    },
  })
