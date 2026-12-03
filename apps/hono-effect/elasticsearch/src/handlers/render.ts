import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TypesIdSchema, TypesScriptSourceSchema } from '../components'

export const renderHandler = new Hono()
  .get(
    '/_render/template',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            TypesIdSchema.annotate({
              description:
                'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
            }),
          ),
          file: Schema.optionalKey(Schema.String),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            }),
          ),
          source: Schema.optionalKey(
            TypesScriptSourceSchema.annotate({
              description:
                "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            TypesIdSchema.annotate({
              description:
                'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
            }),
          ),
          file: Schema.optionalKey(Schema.String),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            }),
          ),
          source: Schema.optionalKey(
            TypesScriptSourceSchema.annotate({
              description:
                "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_render/template/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            TypesIdSchema.annotate({
              description:
                'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
            }),
          ),
          file: Schema.optionalKey(Schema.String),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            }),
          ),
          source: Schema.optionalKey(
            TypesScriptSourceSchema.annotate({
              description:
                "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_render/template/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            TypesIdSchema.annotate({
              description:
                'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
            }),
          ),
          file: Schema.optionalKey(Schema.String),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            }),
          ),
          source: Schema.optionalKey(
            TypesScriptSourceSchema.annotate({
              description:
                "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
