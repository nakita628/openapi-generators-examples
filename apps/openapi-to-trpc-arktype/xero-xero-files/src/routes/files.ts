import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociationSchema,
  FileObjectSchema,
  FilesSchema,
  ObjectGroupSchema,
  ObjectTypeSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const FilesRouter = t.router({
  getFiles: t.procedure
    .input(
      type({
        'pagesize?': 'number.integer <= 100',
        'page?': 'number.integer >= 1',
        'sort?': "'Name' | 'Size' | 'CreatedDateUTC'",
        'direction?': "'ASC' | 'DESC'",
      }),
    )
    .output(FilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFiles: t.procedure.output(FileObjectSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFilesFileId: t.procedure
    .input(type({ FileId: 'string.uuid' }))
    .output(FileObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesFileId: t.procedure
    .input(
      type({
        FileId: 'string.uuid',
        'Name?': type('string').describe('File Name'),
        'MimeType?': type('string').describe(
          'MimeType of the file (image/png, image/jpeg, application/pdf, etc..)',
        ),
        'Size?': type('number.integer').describe('Numeric value in bytes'),
        'CreatedDateUtc?': type('string').describe('Created date in UTC'),
        'UpdatedDateUtc?': type('string').describe('Updated date in UTC'),
        'User?': UserSchema,
        'Id?': type('string.uuid').describe("File object's UUID"),
        'FolderId?': type('string.uuid').describe("Folder relation object's UUID"),
        id: 'unknown',
        name: 'unknown',
        manufacturer: 'unknown',
        releaseDate: 'unknown',
      }),
    )
    .output(FileObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileId: t.procedure.input(type({ FileId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFilesFolderId: t.procedure
    .input(type({ FolderId: 'string.uuid' }))
    .output(FileObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdContent: t.procedure.input(type({ FileId: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFilesFileIdAssociations: t.procedure
    .input(type({ FileId: 'string.uuid' }))
    .output(type(AssociationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdAssociations: t.procedure
    .input(
      type({
        FileId: 'string.uuid',
        'SendWithObject?': type('boolean').describe(
          'Boolean flag to determines whether the file is sent with the document it is attached to on client facing communications. Note- The SendWithObject element is only returned when using /Associations/{ObjectId} endpoint.',
        ),
        'Name?': type('string').describe(
          'The name of the associated file. Note- The Name element is only returned when using /Associations/{ObjectId} endpoint.',
        ),
        'Size?': type('number.integer').describe(
          'The size of the associated file in bytes. Note- The Size element is only returned when using /Associations/{ObjectId} endpoint.',
        ),
        'CreatedDateUtc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date the file was created (UTC). Note- The CreatedDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
        ),
        'AssociationDateUtc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date the file was associated with the object (UTC). Note- The AssociationDateUtc element is only returned when using /Associations/{ObjectId} endpoint.',
        ),
        'ObjectId?': type('string.uuid').describe(
          'The identifier of the object that the file is being associated with (e.g. InvoiceID, BankTransactionID, ContactID)',
        ),
        'ObjectGroup?': ObjectGroupSchema,
        'ObjectType?': ObjectTypeSchema,
      }),
    )
    .output(AssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdAssociationsObjectId: t.procedure
    .input(type({ FileId: 'string.uuid', ObjectId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
