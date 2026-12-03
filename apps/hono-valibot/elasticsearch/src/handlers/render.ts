import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TypesIdSchema, TypesScriptSourceSchema } from '../components'

export const renderHandler = new Hono()
  .get(
    '/_render/template',
    sValidator(
      'json',
      v.partial(
        v.object({
          id: v.pipe(
            TypesIdSchema,
            v.description(
              'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
            ),
          ),
          file: v.string(),
          params: v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            ),
          ),
          source: v.pipe(
            TypesScriptSourceSchema,
            v.description(
              "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_render/template',
    sValidator(
      'json',
      v.partial(
        v.object({
          id: v.pipe(
            TypesIdSchema,
            v.description(
              'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
            ),
          ),
          file: v.string(),
          params: v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            ),
          ),
          source: v.pipe(
            TypesScriptSourceSchema,
            v.description(
              "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_render/template/:id',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          id: v.pipe(
            TypesIdSchema,
            v.description(
              'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
            ),
          ),
          file: v.string(),
          params: v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            ),
          ),
          source: v.pipe(
            TypesScriptSourceSchema,
            v.description(
              "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_render/template/:id',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          id: v.pipe(
            TypesIdSchema,
            v.description(
              'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
            ),
          ),
          file: v.string(),
          params: v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            ),
          ),
          source: v.pipe(
            TypesScriptSourceSchema,
            v.description(
              "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
