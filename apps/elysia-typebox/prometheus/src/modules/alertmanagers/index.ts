import { Elysia } from 'elysia'
import {
  AlertmanagerDiscoverySchema,
  AlertmanagerTargetSchema,
  AlertmanagersOutputBodySchema,
  ErrorSchema,
} from '../../components/schemas'
import { AlertmanagersModel } from './model'

export const alertmanagers = new Elysia()
  .model({
    AlertmanagerDiscovery: AlertmanagerDiscoverySchema,
    AlertmanagerTarget: AlertmanagerTargetSchema,
    AlertmanagersOutputBody: AlertmanagersOutputBodySchema,
    Error: ErrorSchema,
  })
  .get('/alertmanagers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AlertmanagersOutputBody', default: 'Error' },
    detail: {
      tags: ['alerts'],
      summary: 'Get Alertmanager discovery',
      operationId: 'alertmanagers',
    },
  })
