import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BlankEnumSchema,
  LocationSchema,
  NestedContactSchema,
  NullEnumSchema,
  PaginatedSignatureListSchema,
  SignatureSchema,
  SourceEnumSchema,
} from '../components'

const t = initTRPC.create()

export const signaturesRouter = t.router({
  getSignatures: t.procedure
    .input(
      type({
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': 'string',
        'created_at__gt_or_isnull?': 'string',
        'created_at__gte?': 'string',
        'created_at__gte_or_isnull?': 'string',
        'created_at__lt?': 'string',
        'created_at__lt_or_isnull?': 'string',
        'created_at__lte?': 'string',
        'created_at__lte_or_isnull?': 'string',
        'created_by?': 'string.uuid',
        'created_by__in?': 'string',
        'cursor?': 'number.integer',
        'filename?': 'string',
        'filename__icontains?': 'string',
        'filename__iexact?': 'string',
        'filename__iregex?': 'string',
        'filename__istartswith?': 'string',
        'filename__search?': 'string',
        'format?': "'json' | 'xlsx'",
        'mimetype?': 'string',
        'ordering?': 'string',
        'page_size?': 'number.integer',
        'search?': 'string',
        'source?': "'web' | 'mobile' | 'integration'",
        'task?': 'string',
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': 'string',
        'updated_at__gt_or_isnull?': 'string',
        'updated_at__gte?': 'string',
        'updated_at__gte_or_isnull?': 'string',
        'updated_at__lt?': 'string',
        'updated_at__lt_or_isnull?': 'string',
        'updated_at__lte?': 'string',
        'updated_at__lte_or_isnull?': 'string',
      }),
    )
    .output(PaginatedSignatureListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignatures: t.procedure
    .input(
      type({
        'format?': "'json' | 'xlsx'",
        'account?': 'string.url',
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_by: 'string.url',
        'documents?': 'string.url[]',
        file: 'string.url',
        file_name: 'string',
        file_upload: 'string.url',
        id: 'string.uuid',
        'location?': type(LocationSchema).or('null'),
        mimetype: 'string',
        signer: NestedContactSchema,
        'source?': type(type(type(SourceEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or(
          'null',
        ),
        task: 'string.url',
        thumbnail: 'string.url',
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: 'string.url',
      }),
    )
    .output(SignatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignaturesBatchDelete: t.procedure
    .input(
      type({ 'format?': "'json' | 'xlsx'", account: 'string.url', signatures: 'string.url[]' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignaturesId: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .output(SignatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSignaturesId: t.procedure
    .input(type({ 'format?': "'json' | 'xlsx'", id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
