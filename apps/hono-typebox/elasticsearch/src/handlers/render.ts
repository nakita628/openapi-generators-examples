import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TypesIdSchema, TypesScriptSourceSchema } from '../components'

export const renderHandler = new Hono()
  .get(
    '/_render/template',
    tbValidator(
      'json',
      Type.Object({
        id: Type.Optional(TypesIdSchema),
        file: Type.Optional(Type.String()),
        params: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          }),
        ),
        source: Type.Optional(TypesScriptSourceSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_render/template',
    tbValidator(
      'json',
      Type.Object({
        id: Type.Optional(TypesIdSchema),
        file: Type.Optional(Type.String()),
        params: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          }),
        ),
        source: Type.Optional(TypesScriptSourceSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_render/template/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        id: Type.Optional(TypesIdSchema),
        file: Type.Optional(Type.String()),
        params: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          }),
        ),
        source: Type.Optional(TypesScriptSourceSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_render/template/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        id: Type.Optional(TypesIdSchema),
        file: Type.Optional(Type.String()),
        params: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          }),
        ),
        source: Type.Optional(TypesScriptSourceSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
