import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchDataSchema,
  ComponentSchema,
  TemplateDefinitionNewSchema,
  TemplateDefinitionSchema,
  TemplateSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .output(type({ 'response?': type(TemplateSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(TemplateDefinitionNewSchema)
    .output(type({ 'response?': TemplateDefinitionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesOutput: t.procedure
    .input(
      type({
        'name?': 'string',
        'format?': "'pdf' | 'html' | 'zip' | 'xlsx'",
        'output?': "'base64' | 'url' | 'I'",
        body: BatchDataSchema,
      }),
    )
    .output(
      type({
        'meta?': type({
          'content-type?': type('string').describe('Document content type.'),
          'display_name?': type('string').describe('Document name without the file extension.'),
          'encoding?': type('string').describe('Document encoding'),
          'name?': type('string').describe(
            'Document name. This value is automatically generated if name attribute is not defined in request.',
          ),
        }),
        'response?': type('string').describe(
          'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateId: t.procedure
    .input(type({ templateId: 'number.integer' }))
    .output(type({ 'response?': TemplateDefinitionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesTemplateId: t.procedure
    .input(
      type({
        templateId: 'number.integer',
        'isDraft?': type('boolean').describe('Indicates if the template is a draft or published.'),
        'layout?': type({
          'emptyLabels?': type('number.integer').describe(
            'Defines how many pages or labels should be empty',
          ),
          'format?': type("'A4' | 'letter' | 'custom'").describe('Defines template page size'),
          'height?': type('number').describe('Page height in units'),
          'margins?': type({
            'bottom?': 'number',
            'left?': 'number',
            'right?': 'number',
            'top?': 'number',
          }).describe('Page margins in units'),
          'orientation?': type("'portrait' | 'landscape'").describe('Page orientation'),
          'repeatLayout?': type(
            type({
              'format?': type("'A4' | 'letter' | 'custom'").describe('Defines template page size'),
              'height?': type('number').describe('Page height in units'),
              'width?': type('number').describe('Page width in units'),
            }),
          )
            .or('null')
            .describe('Defines page size if layout is repeated on the page e.g sheet labels'),
          'rotaion?': type('0 | 90 | 180 | 270').describe('Page rotation in degrees'),
          'unit?': type("'cm' | 'in'").describe('Measure unit'),
          'width?': type('number').describe('Page width in units'),
        }).describe('Defines template layout (e.g page format, margins).'),
        name: type('string').describe('Template name'),
        'pages?': type(
          type({
            'components?': type(ComponentSchema).array(),
            'height?': type('number').describe('Page height in units'),
            'margins?': type({
              'bottom?': type('number').describe('Page or label margin from bottom'),
              'right?': type('number').describe('Page or label margin from right'),
            }),
            'width?': type('number').describe('Page width in units'),
          }),
        )
          .array()
          .describe('Defines page or label size, margins and components on page or label'),
        'tags?': type('string[]').describe('A list of tags assigned to a template'),
      }),
    )
    .output(type({ 'response?': TemplateDefinitionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTemplateId: t.procedure
    .input(type({ templateId: 'number.integer' }))
    .output(type({ 'response?': type({ 'success?': 'boolean' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdCopy: t.procedure
    .input(type({ templateId: 'number.integer', 'name?': 'string' }))
    .output(type({ 'response?': TemplateDefinitionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdEditor: t.procedure
    .input(
      type({
        templateId: 'number.integer',
        'language?': "'en' | 'et' | 'cs' | 'sk' | 'ru'",
        body: type({}),
      }),
    )
    .output(type({ 'response?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdOutput: t.procedure
    .input(
      type({
        templateId: 'number.integer',
        'name?': 'string',
        'format?': "'pdf' | 'html' | 'zip' | 'xlsx'",
        'output?': "'base64' | 'url' | 'I'",
        'id?': 'number.integer',
      }),
    )
    .output(
      type({
        'meta?': type({
          'content-type?': type('string').describe('Document content type.'),
          'display_name?': type('string').describe('Document name without the file extension.'),
          'encoding?': type('string').describe('Document encoding'),
          'name?': type('string').describe(
            'Document name. This value is automatically generated if name attribute is not defined in request.',
          ),
        }),
        'response?': type('string').describe(
          'Base64 encoded document if the output=base64 is used or URL to the document when the output=url is used.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
