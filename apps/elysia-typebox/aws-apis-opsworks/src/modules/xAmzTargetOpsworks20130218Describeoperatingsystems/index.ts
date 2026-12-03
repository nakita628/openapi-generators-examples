import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DescribeOperatingSystemsResponseSchema,
  OperatingSystemSchema,
  OperatingSystemConfigurationManagerSchema,
  OperatingSystemConfigurationManagersSchema,
  OperatingSystemsSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribeoperatingsystemsModel } from './model'

export const xAmzTargetOpsworks20130218Describeoperatingsystems = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DescribeOperatingSystemsResponse: DescribeOperatingSystemsResponseSchema,
    OperatingSystem: OperatingSystemSchema,
    OperatingSystemConfigurationManager: OperatingSystemConfigurationManagerSchema,
    OperatingSystemConfigurationManagers: OperatingSystemConfigurationManagersSchema,
    OperatingSystems: OperatingSystemsSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems', ({ headers }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetOpsworks20130218DescribeoperatingsystemsModel.DescribeOperatingSystemsHeaders,
    response: { 200: 'DescribeOperatingSystemsResponse' },
    detail: {
      tags: [],
      description: 'Describes the operating systems that are supported by AWS OpsWorks Stacks.',
      operationId: 'DescribeOperatingSystems',
    },
  })
