import { Elysia } from 'elysia'
import {
  BaseErrorSchema,
  CondensedProjectDataSchema,
  ErrorAPIKEYEMPTYSchema,
  ErrorAPIKEYMISMATCHSchema,
  ErrorAPIKEYNOTFOUNDSchema,
} from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({
    BaseError: BaseErrorSchema,
    CondensedProjectData: CondensedProjectDataSchema,
    ErrorAPIKEYEMPTY: ErrorAPIKEYEMPTYSchema,
    ErrorAPIKEYMISMATCH: ErrorAPIKEYMISMATCHSchema,
    ErrorAPIKEYNOTFOUND: ErrorAPIKEYNOTFOUNDSchema,
  })
  .get('/', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'CondensedProjectData',
      401: RootModel.getProjectResponse401,
      403: RootModel.getProjectResponse403,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get metadata about the current project',
      description: 'Returns project data for the API key.',
      operationId: 'getProject',
      security: [{ apiKey: [] }],
    },
  })
