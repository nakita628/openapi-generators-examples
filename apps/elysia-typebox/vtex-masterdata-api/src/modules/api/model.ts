import { t, type UnwrapSchema } from 'elysia'
import {
  ListdataentitySchema,
  ListversionSchema,
  PutscoresRequestSchema,
} from '../../components/schemas'

export const ApiModel = {
  ListdataentitiesHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
  }),
  ListdataentitiesResponse200: t.Array(ListdataentitySchema),
  GetdataentitystructureParams: t.Object({ acronym: t.String({ default: '{{acronym}}' }) }),
  GetdataentitystructureHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
  }),
  CreateorupdateentiredocumentParams: t.Object({ acronym: t.String({ default: '{{acronym}}' }) }),
  CreateorupdateentiredocumentHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
  }),
  CreateorupdateentiredocumentBody: t.Object({}),
  CreatenewdocumentParams: t.Object({ acronym: t.String({ default: '{{acronym}}' }) }),
  CreatenewdocumentHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
  }),
  CreatenewdocumentBody: t.Object({}),
  CreateorupdatepartialdocumentParams: t.Object({ acronym: t.String({ default: '{{acronym}}' }) }),
  CreateorupdatepartialdocumentHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
  }),
  CreateorupdatepartialdocumentBody: t.Object({}),
  GetdocumentParams: t.Object({
    acronym: t.String({ default: '{{acronym}}' }),
    id: t.String({ default: '{{id}}' }),
  }),
  GetdocumentHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
  }),
  UpdateentiredocumentParams: t.Object({
    acronym: t.String({ default: '{{acronym}}' }),
    id: t.String({ default: '{{id}}' }),
  }),
  UpdateentiredocumentHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
  }),
  UpdateentiredocumentBody: t.Object({}),
  DeletedocumentParams: t.Object({
    acronym: t.String({ default: '{{acronym}}' }),
    id: t.String({ default: '{{id}}' }),
  }),
  DeletedocumentHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
  }),
  UpdatepartialdocumentParams: t.Object({
    acronym: t.String({ default: '{{acronym}}' }),
    id: t.String({ default: '{{id}}' }),
  }),
  UpdatepartialdocumentHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
  }),
  UpdatepartialdocumentBody: t.Object({}),
  ValidateDocumentbyClustersParams: t.Object({
    acronym: t.String({ default: '{{acronym}}' }),
    id: t.String({ default: '{{id}}' }),
  }),
  ValidateDocumentbyClustersHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
  }),
  ValidateDocumentbyClustersBody: t.Array(t.Unknown()),
  PutscoresParams: t.Object({
    acronym: t.String({ default: '{{acronym}}' }),
    id: t.String({ default: '{{id}}' }),
  }),
  PutscoresHeaders: t.Object({ accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }) }),
  PutscoresBody: t.Array(PutscoresRequestSchema, { description: '' }),
  PutscorebyfieldParams: t.Object({
    acronym: t.String({ default: '{{acronym}}' }),
    id: t.String({ default: '{{id}}' }),
    'field-name': t.String({ default: '{{field-name}}' }),
  }),
  PutscorebyfieldHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
  }),
  DeletescorebyfieldParams: t.Object({
    acronym: t.String({ default: '{{acronym}}' }),
    id: t.String({ default: '{{id}}' }),
    'field-name': t.String({ default: '{{field-name}}' }),
  }),
  DeletescorebyfieldHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
  }),
  ListversionsParams: t.Object({
    acronym: t.String({ default: '{{acronym}}' }),
    id: t.String({ default: '{{id}}' }),
  }),
  ListversionsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
  }),
  ListversionsResponse200: t.Array(ListversionSchema),
  GetversionParams: t.Object({
    acronym: t.String({ default: '{{acronym}}' }),
    id: t.String({ default: '{{id}}' }),
    versionId: t.String({ default: '{{versionId}}' }),
  }),
  GetversionHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
  }),
  PutversionParams: t.Object({
    acronym: t.String({ default: '{{acronym}}' }),
    id: t.String({ default: '{{id}}' }),
    versionId: t.String({ default: '{{versionId}}' }),
  }),
  PutversionHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
  }),
  SaveattachmentParams: t.Object({
    acronym: t.String({ default: '{{acronym}}' }),
    id: t.String({ default: '{{id}}' }),
    field: t.String({ default: '{{field}}' }),
  }),
  SaveattachmentBody: t.Form({ file: t.Files() }),
  RetrieveattachmentParams: t.Object({
    acronym: t.String({ default: '{{acronym}}' }),
    id: t.String({ default: '{{id}}' }),
    field: t.String({ default: '{{field}}' }),
    'file-name': t.String({ default: '{{file-name}}' }),
  }),
  ScrolldocumentsParams: t.Object({ acronym: t.String({ default: '{{acronym}}' }) }),
  ScrolldocumentsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
  }),
  ScrolldocumentsResponse429: t.Unknown(),
  SearchdocumentsParams: t.Object({ acronym: t.String({ default: '{{acronym}}' }) }),
  SearchdocumentsQuery: t.Object({
    _fields: t.Optional(t.String({ default: 'email,firstName,document' })),
    _where: t.Optional(t.String({ default: 'firstName is not null' })),
    _schema: t.Optional(t.String({ default: '{{schema}}' })),
    _keyword: t.Optional(t.String({ default: 'String to search' })),
    _sort: t.Optional(t.String({ default: 'firstName ASC' })),
  }),
  SearchdocumentsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/vnd.vtex.ds.v10+json' }),
    'rest-range': t.String({ default: 'resources=0-10' }),
  }),
  SearchdocumentsResponse503: t.Unknown(),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
