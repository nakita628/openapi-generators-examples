import { t } from 'elysia'

export const AxisSchema = t.Object(
  {
    end: t.Optional(t.Number({ format: 'float', description: 'maximum value' })),
    start: t.Optional(t.Number({ format: 'float', description: 'minimum value' })),
    tag: t.Optional(t.String({ description: 'tag name.' })),
  },
  { description: 'Metadata for a variable font axis.' },
)

export const WebfontSchema = t.Object(
  {
    axes: t.Optional(t.Array(AxisSchema, { description: 'Axis for variable fonts.' })),
    category: t.Optional(t.String({ description: 'The category of the font.' })),
    family: t.Optional(t.String({ description: 'The name of the font.' })),
    files: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The font files (with all supported scripts) for each one of the available variants, as a key : value map.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'This kind represents a webfont object in the webfonts service.' }),
    ),
    lastModified: t.Optional(
      t.String({
        description: 'The date (format "yyyy-MM-dd") the font was modified for the last time.',
      }),
    ),
    menu: t.Optional(
      t.String({
        description:
          'Font URL for menu subset, a subset of the font that is enough to display the font name',
      }),
    ),
    subsets: t.Optional(t.Array(t.String(), { description: 'The scripts supported by the font.' })),
    variants: t.Optional(
      t.Array(t.String(), { description: 'The available variants for the font.' }),
    ),
    version: t.Optional(t.String({ description: 'The font version.' })),
  },
  { description: 'Metadata describing a family of fonts.' },
)

export const WebfontListSchema = t.Object(
  {
    items: t.Optional(
      t.Array(WebfontSchema, {
        description: 'The list of fonts currently served by the Google Fonts API.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description: 'This kind represents a list of webfont objects in the webfonts service.',
      }),
    ),
  },
  {
    description: 'Response containing the list of fonts currently served by the Google Fonts API.',
  },
)
