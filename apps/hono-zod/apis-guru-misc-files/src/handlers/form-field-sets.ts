import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PatchFormFieldSetsSchema, PostFormFieldSetsSchema } from '../components'

export const formFieldSetsHandler = new Hono()
  .get(
    '/form_field_sets',
    sValidator(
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
    sValidator('json', PostFormFieldSetsSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', PatchFormFieldSetsSchema),
    sValidator(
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
