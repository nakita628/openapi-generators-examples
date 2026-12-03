import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  PSParameterNameSchema,
  PSParameterVersionSchema,
  ParameterLabelSchema,
  ParameterLabelListSchema,
  ParameterNotFoundSchema,
  ParameterVersionNotFoundSchema,
  TooManyUpdatesSchema,
  UnlabelParameterVersionRequestSchema,
  UnlabelParameterVersionResultSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmUnlabelparameterversionModel } from './model'

export const xAmzTargetAmazonssmUnlabelparameterversion = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    PSParameterName: PSParameterNameSchema,
    PSParameterVersion: PSParameterVersionSchema,
    ParameterLabel: ParameterLabelSchema,
    ParameterLabelList: ParameterLabelListSchema,
    ParameterNotFound: ParameterNotFoundSchema,
    ParameterVersionNotFound: ParameterVersionNotFoundSchema,
    TooManyUpdates: TooManyUpdatesSchema,
    UnlabelParameterVersionRequest: UnlabelParameterVersionRequestSchema,
    UnlabelParameterVersionResult: UnlabelParameterVersionResultSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.UnlabelParameterVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmUnlabelparameterversionModel.UnlabelParameterVersionHeaders,
    body: 'UnlabelParameterVersionRequest',
    response: {
      200: 'UnlabelParameterVersionResult',
      480: 'InternalServerError',
      481: 'TooManyUpdates',
      482: 'ParameterNotFound',
      483: 'ParameterVersionNotFound',
    },
    detail: {
      tags: [],
      description: 'Remove a label or labels from a parameter.',
      operationId: 'UnlabelParameterVersion',
    },
  })
