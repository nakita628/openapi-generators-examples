import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DateTimeSchema,
  GetParameterRequestSchema,
  GetParameterResultSchema,
  InternalServerErrorSchema,
  InvalidKeyIdSchema,
  PSParameterNameSchema,
  PSParameterSelectorSchema,
  PSParameterValueSchema,
  PSParameterVersionSchema,
  ParameterSchema,
  ParameterDataTypeSchema,
  ParameterNotFoundSchema,
  ParameterTypeSchema,
  ParameterVersionNotFoundSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmGetparameterModel } from './model'

export const xAmzTargetAmazonssmGetparameter = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DateTime: DateTimeSchema,
    GetParameterRequest: GetParameterRequestSchema,
    GetParameterResult: GetParameterResultSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidKeyId: InvalidKeyIdSchema,
    PSParameterName: PSParameterNameSchema,
    PSParameterSelector: PSParameterSelectorSchema,
    PSParameterValue: PSParameterValueSchema,
    PSParameterVersion: PSParameterVersionSchema,
    Parameter: ParameterSchema,
    ParameterDataType: ParameterDataTypeSchema,
    ParameterNotFound: ParameterNotFoundSchema,
    ParameterType: ParameterTypeSchema,
    ParameterVersionNotFound: ParameterVersionNotFoundSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.GetParameter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmGetparameterModel.GetParameterHeaders,
    body: 'GetParameterRequest',
    response: {
      200: 'GetParameterResult',
      480: 'InternalServerError',
      481: 'InvalidKeyId',
      482: 'ParameterNotFound',
      483: 'ParameterVersionNotFound',
    },
    detail: {
      tags: [],
      description:
        '<p>Get information about a single parameter by specifying the parameter name.</p> <note> <p>To get information about more than one parameter at a time, use the <a>GetParameters</a> operation.</p> </note>',
      operationId: 'GetParameter',
    },
  })
