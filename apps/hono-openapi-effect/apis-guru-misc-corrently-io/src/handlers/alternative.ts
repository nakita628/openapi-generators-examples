import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { EaseeChargerSchema, OmmetersSchema } from '../components'

export const alternativeHandler = new Hono()
  .get(
    '/alternative/easee/lastSessions',
    describeRoute({
      description: 'Refer to easee.cloud API for details.\n',
      operationId: 'easeeSessions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EaseeChargerSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary:
        'Returns lastSession info for all easee wallboxes (chargers) given user has access to.',
      tags: ['easee'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alternative/ocpp/lastSessions',
    describeRoute({
      description:
        'Returns lastSession info of OCCP Cloud service for clearing in corrently ecosystem. Might be tested via [OCPP cloud simulator](https://ocpp.corrently.cloud).\nLast session Info of managed EV charging stations connected to the correnty ecosystem.\n',
      operationId: 'ocppSessions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EaseeChargerSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Last Session Info',
      tags: ['OCPP'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alternative/openmeter/activities',
    describeRoute({
      description:
        'Provides a list of available meterrs in the OpenMETER project ( https://www.openmeter.de/ ) which grants access for analytics as data discovery.\n',
      operationId: 'omActivities',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OmmetersSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary:
        'Public shared smart meters installed in Germany and available for subservices and exploration.',
      tags: ['OpenMETER'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alternative/openmeter/meters',
    describeRoute({
      description:
        'Provides a list of available meterrs in the OpenMETER project ( https://www.openmeter.de/ ) which grants access for analytics as data discovery.\n',
      operationId: 'omMeters',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OmmetersSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary:
        'Public shared smart meters installed in Germany and available for subservices and exploration.',
      tags: ['OpenMETER'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alternative/openmeter/readings',
    describeRoute({
      description:
        'Provides a list of available meterrs in the OpenMETER project ( https://www.openmeter.de/ ) which grants access for analytics as data discovery.\n',
      operationId: 'omReadings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OmmetersSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary:
        'Public shared smart meters installed in Germany and available for subservices and exploration.',
      tags: ['OpenMETER'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
