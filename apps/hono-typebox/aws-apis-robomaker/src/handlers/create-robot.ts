import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagValueSchema } from '../components'

export const createRobotHandler = new Hono().post(
  '/createRobot',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      name: Type.String({
        pattern: '[a-zA-Z0-9_\\-]*',
        minLength: 1,
        maxLength: 255,
        description: 'The name for the robot.',
      }),
      architecture: Type.Union(
        [Type.Literal('X86_64'), Type.Literal('ARM64'), Type.Literal('ARMHF')],
        { description: 'The target architecture of the robot.' },
      ),
      greengrassGroupId: Type.String({
        pattern: '.*',
        minLength: 1,
        maxLength: 1224,
        description: 'The Greengrass group id.',
      }),
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 0,
          maxProperties: 50,
          description:
            'A map that contains tag keys and tag values that are attached to the robot.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
