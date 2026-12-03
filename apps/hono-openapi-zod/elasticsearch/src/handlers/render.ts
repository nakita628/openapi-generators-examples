import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesIdSchema,
  TypesScriptSourceSchema,
  RenderSearchTemplate200Response,
} from '../components'

export const renderHandler = new Hono()
  .get(
    '/_render/template',
    describeRoute({
      tags: ['search'],
      summary: 'Render a search template',
      description:
        'Render a search template as a search request body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'render-search-template',
      responses: { '200': RenderSearchTemplate200Response },
    }),
    validator(
      'json',
      z.object({
        id: TypesIdSchema.meta({
          description:
            'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
        }).exactOptional(),
        file: z.string().exactOptional(),
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
        source: TypesScriptSourceSchema.meta({
          description:
            "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_render/template',
    describeRoute({
      tags: ['search'],
      summary: 'Render a search template',
      description:
        'Render a search template as a search request body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'render-search-template-1',
      responses: { '200': RenderSearchTemplate200Response },
    }),
    validator(
      'json',
      z.object({
        id: TypesIdSchema.meta({
          description:
            'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
        }).exactOptional(),
        file: z.string().exactOptional(),
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
        source: TypesScriptSourceSchema.meta({
          description:
            "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_render/template/:id',
    describeRoute({
      tags: ['search'],
      summary: 'Render a search template',
      description:
        'Render a search template as a search request body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'render-search-template-2',
      responses: { '200': RenderSearchTemplate200Response },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
      'json',
      z.object({
        id: TypesIdSchema.meta({
          description:
            'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
        }).exactOptional(),
        file: z.string().exactOptional(),
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
        source: TypesScriptSourceSchema.meta({
          description:
            "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_render/template/:id',
    describeRoute({
      tags: ['search'],
      summary: 'Render a search template',
      description:
        'Render a search template as a search request body.\n\n## Required authorization\n\n* Index privileges: `read`\n',
      operationId: 'render-search-template-3',
      responses: { '200': RenderSearchTemplate200Response },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
      'json',
      z.object({
        id: TypesIdSchema.meta({
          description:
            'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
        }).exactOptional(),
        file: z.string().exactOptional(),
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
        source: TypesScriptSourceSchema.meta({
          description:
            "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
