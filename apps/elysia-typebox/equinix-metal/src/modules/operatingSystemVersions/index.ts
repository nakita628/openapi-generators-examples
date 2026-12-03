import { Elysia } from 'elysia'
import {
  ErrorSchema,
  OperatingSystemSchema,
  OperatingSystemListSchema,
} from '../../components/schemas'
import { OperatingSystemVersionsModel } from './model'

export const operatingSystemVersions = new Elysia()
  .model({
    Error: ErrorSchema,
    OperatingSystem: OperatingSystemSchema,
    OperatingSystemList: OperatingSystemListSchema,
  })
  .get('/operating-system-versions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OperatingSystemList', 401: 'Error' },
    detail: {
      tags: ['OperatingSystems'],
      summary: 'Retrieve all operating system versions',
      description: 'Provides a listing of available operating system versions.',
      operationId: 'findOperatingSystemVersion',
    },
  })
