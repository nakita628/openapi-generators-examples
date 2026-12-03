import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../components'

export const areaHandler = new Hono().post(
  '/area',
  tbValidator(
    'json',
    Type.Object({
      antenna: Type.Optional(AntennaSchema),
      environment: Type.Optional(EnvironmentSchema),
      model: Type.Optional(ModelSchema),
      network: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 24,
          description: 'Network name/group',
          default: 'Testing',
        }),
      ),
      output: Type.Optional(OutputSchema),
      receiver: Type.Optional(ReceiverSchema),
      site: Type.Optional(
        Type.String({ minLength: 1, maxLength: 24, description: 'Site name', default: 'A1' }),
      ),
      transmitter: Type.Optional(TransmitterSchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
