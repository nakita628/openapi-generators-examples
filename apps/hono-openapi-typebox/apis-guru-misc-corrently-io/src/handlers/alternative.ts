import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EaseeChargerSchema, OmmetersSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(Type.Array(EaseeChargerSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          username: Type.Optional(Type.String()),
          password: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(Type.Array(EaseeChargerSchema))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(OmmetersSchema))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(OmmetersSchema))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(OmmetersSchema))),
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
