import { t, type UnwrapSchema } from 'elysia'
import { Value } from '@sinclair/typebox/value'

export const AnythingModel = {
  headers_standardHeaders: t.Object({
    primitive: t.Optional(t.String()),
    array: t.Optional(t.ArrayQuery(t.String())),
    object: t.Optional(
      t.Object({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
    ),
  }),
  headers_simple_nonExplodedHeaders: t.Object({
    primitive: t.Optional(t.String()),
    array: t.Optional(t.ArrayQuery(t.String())),
    object: t.Optional(
      t.Object({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
    ),
  }),
  headers_simple_explodedHeaders: t.Object({
    primitive: t.Optional(t.String()),
    array: t.Optional(t.ArrayQuery(t.String())),
    object: t.Optional(
      t.Object({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
    ),
  }),
  paths_standardParams: t.Object({
    primitive: t.String(),
    array: t.Array(t.String()),
    object: t.Object({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
  }),
  paths_matrix_nonExplodedParams: t.Object({
    primitive: t.String(),
    array: t.Array(t.String()),
    object: t.Object({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
  }),
  paths_matrix_explodedParams: t.Object({
    primitive: t.String(),
    array: t.Array(t.String()),
    object: t.Object({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
  }),
  paths_label_nonExplodedParams: t.Object({
    primitive: t.String(),
    array: t.Array(t.String()),
    object: t.Object({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
  }),
  paths_label_explodedParams: t.Object({
    primitive: t.String(),
    array: t.Array(t.String()),
    object: t.Object({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
  }),
  paths_simple_nonExplodedParams: t.Object({
    primitive: t.String(),
    array: t.Array(t.String()),
    object: t.Object({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
  }),
  paths_simple_explodedParams: t.Object({
    primitive: t.String(),
    array: t.Array(t.String()),
    object: t.Object({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
  }),
  query_standardQuery: t.Object({
    primitive: t.Optional(t.String()),
    array: t.Optional(t.Array(t.String())),
    object: t.Optional(
      t.ObjectString({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
    ),
  }),
  query_form_nonExplodedQuery: t.Object({
    primitive: t.Optional(t.String()),
    array: t.Optional(t.Array(t.String())),
    object: t.Optional(
      t.ObjectString({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
    ),
  }),
  query_form_explodedQuery: t.Object({
    primitive: t.Optional(t.String()),
    array: t.Optional(t.Array(t.String())),
    object: t.Optional(
      t.ObjectString({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
    ),
  }),
  query_spaceDelimited_nonExplodedQuery: t.Object({
    array: t.Optional(
      t
        .Transform(t.Union([t.String(), t.Array(t.String())]))
        .Decode((v) =>
          Value.Decode(
            t.Array(t.String()),
            (Array.isArray(v) ? v : [v]).flatMap((s) => s.split(' ')),
          ),
        )
        .Encode((v) => v.join(' ')),
    ),
    object: t.Optional(
      t.ObjectString({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
    ),
  }),
  query_pipeDelimited_nonExplodedQuery: t.Object({
    array: t.Optional(
      t
        .Transform(t.Union([t.String(), t.Array(t.String())]))
        .Decode((v) =>
          Value.Decode(
            t.Array(t.String()),
            (Array.isArray(v) ? v : [v]).flatMap((s) => s.split('|')),
          ),
        )
        .Encode((v) => v.join('|')),
    ),
    object: t.Optional(
      t.ObjectString({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
    ),
  }),
  query_deepObject_nonExplodedQuery: t.Object({
    object: t.Optional(
      t.ObjectString({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
    ),
  }),
  formData_standardBody: t.Form({
    primitive: t.Optional(t.String({ description: 'A standard primitive.' })),
    array: t.Optional(t.ArrayQuery(t.String(), { description: 'A standard array.' })),
    object: t.Optional(
      t.Form(
        { foo: t.Optional(t.String()), bar: t.Optional(t.String()) },
        { description: 'A standard object.' },
      ),
    ),
  }),
  form_data_form_explodedBody: t.Form({
    primitive: t.Optional(t.String({ description: 'A `form` style, exploded primitive.' })),
    array: t.Optional(t.ArrayQuery(t.String(), { description: 'A `form` style, exploded array.' })),
    object: t.Optional(
      t.Form(
        { foo: t.Optional(t.String()), bar: t.Optional(t.String()) },
        { description: 'A `form` style, exploded object.' },
      ),
    ),
  }),
  formData_form_nonExplodedBody: t.Form({
    primitive: t.Optional(t.String({ description: 'A `form` style, non-exploded primitive.' })),
    array: t.Optional(
      t.ArrayQuery(t.String(), { description: 'A `form` style, non-exploded array.' }),
    ),
    object: t.Optional(
      t.Form(
        { foo: t.Optional(t.String()), bar: t.Optional(t.String()) },
        { description: 'A `form` style, non-exploded object.' },
      ),
    ),
  }),
  formData_spaceDelimited_nonExplodedBody: t.Form({
    array: t.Optional(
      t.ArrayQuery(t.String(), { description: 'A `spaceDelimited` style, non-exploded array.' }),
    ),
    object: t.Optional(
      t.Form(
        { foo: t.Optional(t.String()), bar: t.Optional(t.String()) },
        {
          description:
            'A `spaceDelimited` style, non-exploded object.\n\n>⚠️ This is currently unsupported.',
        },
      ),
    ),
  }),
  form_data_pipeDelimited_nonExplodedBody: t.Form({
    array: t.Optional(
      t.ArrayQuery(t.String(), { description: 'A `pipeDelimited` style, non-exploded array.' }),
    ),
    object: t.Optional(
      t.Form(
        { foo: t.Optional(t.String()), bar: t.Optional(t.String()) },
        {
          description:
            'A `pipeDelimited` style, non-exploded object.\n\n>⚠️ This is currently unsupported.',
        },
      ),
    ),
  }),
  form_data_deepObject_explodedBody: t.Form({
    primitive: t.Optional(
      t.String({ description: 'A `deepObject` style, non-exploded primitive.' }),
    ),
    array: t.Optional(
      t.ArrayQuery(t.String(), { description: 'A `deepObject` style, non-exploded array.' }),
    ),
    object: t.Optional(
      t.Form(
        { foo: t.Optional(t.String()), bar: t.Optional(t.String()) },
        { description: 'A `deepObject` style, non-exploded object.' },
      ),
    ),
  }),
} as const

export type AnythingModel = {
  [k in keyof typeof AnythingModel]: UnwrapSchema<(typeof AnythingModel)[k]>
}
