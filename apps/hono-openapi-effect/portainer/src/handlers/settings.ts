import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PortainerSettingsSchema,
  SettingsPublicSettingsResponseSchema,
  SettingsSettingsUpdatePayloadSchema,
} from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings',
    describeRoute({
      description: 'Retrieve Portainer settings.\n**Access policy**: administrator',
      operationId: 'SettingsInspect',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerSettingsSchema)),
            },
          },
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Retrieve Portainer settings',
      tags: ['settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings',
    describeRoute({
      description: 'Update Portainer settings.\n**Access policy**: administrator',
      operationId: 'SettingsUpdate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerSettingsSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update Portainer settings',
      tags: ['settings'],
    }),
    validator('json', Schema.toStandardSchemaV1(SettingsSettingsUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/public',
    describeRoute({
      description:
        'Retrieve public settings. Returns a small set of settings that are not reserved to administrators only.\n**Access policy**: public',
      operationId: 'SettingsPublic',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SettingsPublicSettingsResponseSchema)),
            },
          },
        },
        '500': { description: 'Server error' },
      },
      summary: 'Retrieve Portainer public settings',
      tags: ['settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
