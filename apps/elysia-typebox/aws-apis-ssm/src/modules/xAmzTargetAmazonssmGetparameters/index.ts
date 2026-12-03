import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DateTimeSchema,
  GetParametersRequestSchema,
  GetParametersResultSchema,
  InternalServerErrorSchema,
  InvalidKeyIdSchema,
  PSParameterNameSchema,
  PSParameterSelectorSchema,
  PSParameterValueSchema,
  PSParameterVersionSchema,
  ParameterSchema,
  ParameterDataTypeSchema,
  ParameterListSchema,
  ParameterNameListSchema,
  ParameterTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmGetparametersModel } from './model'

export const xAmzTargetAmazonssmGetparameters = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DateTime: DateTimeSchema,
    GetParametersRequest: GetParametersRequestSchema,
    GetParametersResult: GetParametersResultSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidKeyId: InvalidKeyIdSchema,
    PSParameterName: PSParameterNameSchema,
    PSParameterSelector: PSParameterSelectorSchema,
    PSParameterValue: PSParameterValueSchema,
    PSParameterVersion: PSParameterVersionSchema,
    Parameter: ParameterSchema,
    ParameterDataType: ParameterDataTypeSchema,
    ParameterList: ParameterListSchema,
    ParameterNameList: ParameterNameListSchema,
    ParameterType: ParameterTypeSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.GetParameters', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmGetparametersModel.GetParametersHeaders,
    body: 'GetParametersRequest',
    response: { 200: 'GetParametersResult', 480: 'InvalidKeyId', 481: 'InternalServerError' },
    detail: {
      tags: [],
      description:
        '<p>Get information about one or more parameters by specifying multiple parameter names.</p> <note> <p>To get information about a single parameter, you can use the <a>GetParameter</a> operation instead.</p> </note>',
      operationId: 'GetParameters',
    },
  })
