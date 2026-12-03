import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FolderTreeSchema,
  OCSMetaSchema,
  TemplateFieldSchema,
  TemplateFileCreatorSchema,
  TemplateFileCreatorWithTemplatesSchema,
  TemplateFileSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsFilesApiV1DirectEditing: t.procedure
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            editors: type({
              '[string]': type({
                id: 'string',
                name: 'string',
                mimetypes: 'string[]',
                optionalMimetypes: 'string[]',
                secure: 'boolean',
              }),
            }),
            creators: type({
              '[string]': type({
                id: 'string',
                editor: 'string',
                name: 'string',
                extension: 'string',
                templates: 'boolean',
                mimetypes: 'string[]',
              }),
            }),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorId: t.procedure
    .input(
      type({
        editorId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        creatorId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            templates: type({
              '[string]': type({
                id: 'string',
                title: 'string',
                preview: 'string | null',
                extension: 'string',
                mimetype: 'string',
              }),
            }),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1DirectEditingOpen: t.procedure
    .input(
      type({
        path: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Path of the file'),
        'editorId?': type('string | null').describe('ID of the editor'),
        'fileId?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('ID of the file'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ url: 'string' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1DirectEditingCreate: t.procedure
    .input(
      type({
        path: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Path of the file'),
        editorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('ID of the editor'),
        creatorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('ID of the creator'),
        'templateId?': type('string | null').describe('ID of the template'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ url: 'string' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesApiV1Templates: t.procedure
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type(TemplateFileCreatorWithTemplatesSchema).array(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesApiV1TemplatesFieldsFileId: t.procedure
    .input(
      type({
        fileId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': TemplateFieldSchema }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1TemplatesCreate: t.procedure
    .input(
      type({
        filePath: type('string').describe('Path of the file'),
        'templatePath?': type('string').describe('Name of the template'),
        'templateType?': type('string').describe('Type of the template'),
        'templateFields?': type(TemplateFieldSchema).array().describe('Fields of the template'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: TemplateFileSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1TemplatesPath: t.procedure
    .input(
      type({
        'templatePath?': type('string').describe('Path of the template directory'),
        'copySystemTemplates?': type('boolean').describe(
          'Whether to copy the system templates to the template directory',
        ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            template_path: 'string',
            templates: type(TemplateFileCreatorSchema).array(),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1Transferownership: t.procedure
    .input(
      type({
        recipient: type('string').describe('Username of the recipient'),
        path: type('string').describe('Path of the file'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1TransferownershipId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsFilesApiV1TransferownershipId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1Openlocaleditor: t.procedure
    .input(
      type({
        path: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Path of the file'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            userId: 'string | null',
            pathHash: 'string',
            expirationTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            token: 'string',
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1OpenlocaleditorToken: t.procedure
    .input(
      type({
        token: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        path: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Path of the file'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            userId: 'string',
            pathHash: 'string',
            expirationTime: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            token: 'string',
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesApiV1FolderTree: t.procedure
    .input(
      type({
        'path?': 'string',
        'depth?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'withParents?': 'boolean',
      }),
    )
    .output(FolderTreeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1Convert: t.procedure
    .input(
      type({
        fileId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the file to be converted'),
        targetMimeType: type('string').describe(
          'The MIME type to which you want to convert the file',
        ),
        'destination?': type('string | null').describe(
          'The target path of the converted file. Written to a temporary file if left empty',
        ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            path: 'string',
            fileId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1Opened: t.procedure
    .input(
      type({
        fileId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the opened file or folder'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
