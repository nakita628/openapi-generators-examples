import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  FormFieldSetEntitySchema,
  PatchFormFieldSetsSchema,
  PostFormFieldSetsSchema,
} from '../components'

export const formFieldSetsHandler = new Hono()
  .get(
    '/form_field_sets',
    describeRoute({
      description: 'List Form Field Sets',
      operationId: 'GetFormFieldSets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(FormFieldSetEntitySchema)) } },
          description: 'A list of FormFieldSets objects.',
          'x-ms-summary': 'A list of FormFieldSets objects.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'List Form Field Sets',
      tags: ['form_field_sets'],
    }),
    validator(
      'query',
      z.object({
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/form_field_sets',
    describeRoute({
      description: 'Create Form Field Set',
      operationId: 'PostFormFieldSets',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FormFieldSetEntitySchema) } },
          description: 'The FormFieldSets object.',
          'x-ms-summary': 'The FormFieldSets object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Create Form Field Set',
      tags: ['form_field_sets'],
    }),
    validator('json', PostFormFieldSetsSchema),
    validator(
      'form',
      z
        .object({
          form_fields: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  default_option: z
                    .string()
                    .meta({
                      description: 'Default option to be preselected in the dropdown or radio.',
                    })
                    .exactOptional(),
                  field_type: z
                    .string()
                    .meta({ description: 'Type of field: text, text_area, dropdown, or radio' })
                    .exactOptional(),
                  help_text: z.string().meta({ description: 'Help text of field' }).exactOptional(),
                  id: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    )
                    .meta({ description: 'Id of existing Form Field' })
                    .exactOptional(),
                  label: z.string().meta({ description: 'Label of Field' }).exactOptional(),
                  options_for_select: z
                    .string()
                    .meta({ description: 'List of options for dropdown or radio' })
                    .exactOptional(),
                  required: z
                    .stringbool()
                    .meta({ description: 'Is this a required field? (default true)' })
                    .exactOptional(),
                }),
              ),
            )
            .exactOptional(),
          skip_company: z
            .stringbool()
            .meta({ description: 'Skip validating company' })
            .exactOptional(),
          skip_email: z
            .stringbool()
            .meta({ description: 'Skip validating form email' })
            .exactOptional(),
          skip_name: z
            .stringbool()
            .meta({ description: 'Skip validating form name' })
            .exactOptional(),
          title: z.string().meta({ description: 'Title to be displayed' }).exactOptional(),
          user_id: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                "User ID.  Provide a value of `0` to operate the current session's user.",
            })
            .exactOptional(),
        })
        .meta({ description: 'Create Form Field Set' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/form_field_sets/:id',
    describeRoute({
      description: 'Show Form Field Set',
      operationId: 'GetFormFieldSetsId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormFieldSetEntitySchema) } },
          description: 'The FormFieldSets object.',
          'x-ms-summary': 'The FormFieldSets object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Show Form Field Set',
      tags: ['form_field_sets'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/form_field_sets/:id',
    describeRoute({
      description: 'Delete Form Field Set',
      operationId: 'DeleteFormFieldSetsId',
      responses: {
        '204': { description: 'No body.', 'x-ms-summary': 'No body.' },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Delete Form Field Set',
      tags: ['form_field_sets'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/form_field_sets/:id',
    describeRoute({
      description: 'Update Form Field Set',
      operationId: 'PatchFormFieldSetsId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormFieldSetEntitySchema) } },
          description: 'The FormFieldSets object.',
          'x-ms-summary': 'The FormFieldSets object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Update Form Field Set',
      tags: ['form_field_sets'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', PatchFormFieldSetsSchema),
    validator(
      'form',
      z
        .object({
          form_fields: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  default_option: z
                    .string()
                    .meta({
                      description: 'Default option to be preselected in the dropdown or radio.',
                    })
                    .exactOptional(),
                  field_type: z
                    .string()
                    .meta({ description: 'Type of field: text, text_area, dropdown, or radio' })
                    .exactOptional(),
                  help_text: z.string().meta({ description: 'Help text of field' }).exactOptional(),
                  id: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    )
                    .meta({ description: 'Id of existing Form Field' })
                    .exactOptional(),
                  label: z.string().meta({ description: 'Label of Field' }).exactOptional(),
                  options_for_select: z
                    .string()
                    .meta({ description: 'List of options for dropdown or radio' })
                    .exactOptional(),
                  required: z
                    .stringbool()
                    .meta({ description: 'Is this a required field? (default true)' })
                    .exactOptional(),
                }),
              ),
            )
            .exactOptional(),
          skip_company: z
            .stringbool()
            .meta({ description: 'Skip validating company' })
            .exactOptional(),
          skip_email: z
            .stringbool()
            .meta({ description: 'Skip validating form email' })
            .exactOptional(),
          skip_name: z
            .stringbool()
            .meta({ description: 'Skip validating form name' })
            .exactOptional(),
          title: z.string().meta({ description: 'Title to be displayed' }).exactOptional(),
        })
        .meta({ description: 'Update Form Field Set' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
