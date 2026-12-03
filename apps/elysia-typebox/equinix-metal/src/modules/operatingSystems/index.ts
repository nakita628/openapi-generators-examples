import { Elysia } from 'elysia'
import {
  ErrorSchema,
  OperatingSystemSchema,
  OperatingSystemListSchema,
} from '../../components/schemas'
import { OperatingSystemsModel } from './model'

export const operatingSystems = new Elysia()
  .model({
    Error: ErrorSchema,
    OperatingSystem: OperatingSystemSchema,
    OperatingSystemList: OperatingSystemListSchema,
  })
  .get('/operating-systems', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OperatingSystemList', 401: 'Error' },
    detail: {
      tags: ['OperatingSystems'],
      summary: 'Retrieve all operating systems',
      description:
        'Provides a listing of available operating systems to provision your new device with.',
      operationId: 'findOperatingSystems',
    },
  })
