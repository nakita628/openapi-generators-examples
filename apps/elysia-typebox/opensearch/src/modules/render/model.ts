import { t, type UnwrapSchema } from 'elysia'
import { CommonIdSchema } from '../../components/schemas'

export const RenderModel = {
  renderSearchTemplate0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  renderSearchTemplate0Body: t.Object(
    {
      id: t.Optional(CommonIdSchema),
      params: t.Optional(
        t.Object(
          {},
          {
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          },
        ),
      ),
      source: t.Optional(
        t.String({
          description:
            'An inline search template.\nSupports the same parameters as the search API request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.',
        }),
      ),
    },
    { description: 'The search definition template and its parameters.' },
  ),
  renderSearchTemplate0Response200: t.Object({ template_output: t.Object({}) }),
  renderSearchTemplate1Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  renderSearchTemplate1Body: t.Object(
    {
      id: t.Optional(CommonIdSchema),
      params: t.Optional(
        t.Object(
          {},
          {
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          },
        ),
      ),
      source: t.Optional(
        t.String({
          description:
            'An inline search template.\nSupports the same parameters as the search API request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.',
        }),
      ),
    },
    { description: 'The search definition template and its parameters.' },
  ),
  renderSearchTemplate1Response200: t.Object({ template_output: t.Object({}) }),
  renderSearchTemplate2Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
  }),
  renderSearchTemplate2Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  renderSearchTemplate2Body: t.Object(
    {
      id: t.Optional(CommonIdSchema),
      params: t.Optional(
        t.Object(
          {},
          {
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          },
        ),
      ),
      source: t.Optional(
        t.String({
          description:
            'An inline search template.\nSupports the same parameters as the search API request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.',
        }),
      ),
    },
    { description: 'The search definition template and its parameters.' },
  ),
  renderSearchTemplate2Response200: t.Object({ template_output: t.Object({}) }),
  renderSearchTemplate3Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
  }),
  renderSearchTemplate3Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  renderSearchTemplate3Body: t.Object(
    {
      id: t.Optional(CommonIdSchema),
      params: t.Optional(
        t.Object(
          {},
          {
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          },
        ),
      ),
      source: t.Optional(
        t.String({
          description:
            'An inline search template.\nSupports the same parameters as the search API request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.',
        }),
      ),
    },
    { description: 'The search definition template and its parameters.' },
  ),
  renderSearchTemplate3Response200: t.Object({ template_output: t.Object({}) }),
} as const

export type RenderModel = { [k in keyof typeof RenderModel]: UnwrapSchema<(typeof RenderModel)[k]> }
