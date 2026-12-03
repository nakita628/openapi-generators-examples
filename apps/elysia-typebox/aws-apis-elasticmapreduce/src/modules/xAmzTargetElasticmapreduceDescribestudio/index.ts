import { Elysia } from 'elysia'
import {
  AuthModeSchema,
  DateSchema,
  DescribeStudioInputSchema,
  DescribeStudioOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  StringSchema,
  StudioSchema,
  SubnetIdListSchema,
  TagSchema,
  TagListSchema,
  XmlStringSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceDescribestudioModel } from './model'

export const xAmzTargetElasticmapreduceDescribestudio = new Elysia()
  .model({
    AuthMode: AuthModeSchema,
    Date: DateSchema,
    DescribeStudioInput: DescribeStudioInputSchema,
    DescribeStudioOutput: DescribeStudioOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    String: StringSchema,
    Studio: StudioSchema,
    SubnetIdList: SubnetIdListSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    XmlString: XmlStringSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.DescribeStudio', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceDescribestudioModel.DescribeStudioHeaders,
    body: 'DescribeStudioInput',
    response: {
      200: 'DescribeStudioOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Returns details for the specified Amazon EMR Studio including ID, Name, VPC, Studio access URL, and so on.',
      operationId: 'DescribeStudio',
    },
  })
