import { t, type UnwrapSchema } from 'elysia'

export const MetadataModel = {
  getMetadataTxsLabelsQuery: t.Object({
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 21474836, default: 1 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
  }),
  getMetadataTxsLabelsResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getMetadataTxsLabelsResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getMetadataTxsLabelsResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getMetadataTxsLabelsResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getMetadataTxsLabelsResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getMetadataTxsLabelsResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getMetadataTxsLabelsByLabelParams: t.Object({ label: t.String() }),
  getMetadataTxsLabelsByLabelQuery: t.Object({
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 21474836, default: 1 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
  }),
  getMetadataTxsLabelsByLabelResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getMetadataTxsLabelsByLabelResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getMetadataTxsLabelsByLabelResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getMetadataTxsLabelsByLabelResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getMetadataTxsLabelsByLabelResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getMetadataTxsLabelsByLabelResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
  getMetadataTxsLabelsByLabelCborParams: t.Object({ label: t.String() }),
  getMetadataTxsLabelsByLabelCborQuery: t.Object({
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 21474836, default: 1 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
  }),
  getMetadataTxsLabelsByLabelCborResponse400: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 400 }),
    error: t.String({ example: 'Bad Request' }),
    message: t.String({ example: 'Backend did not understand your request.' }),
  }),
  getMetadataTxsLabelsByLabelCborResponse403: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
    error: t.String({ example: 'Forbidden' }),
    message: t.String({ example: 'Invalid project token.' }),
  }),
  getMetadataTxsLabelsByLabelCborResponse404: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 404 }),
    error: t.String({ example: 'Not Found' }),
    message: t.String({ example: 'The requested component has not been found.' }),
  }),
  getMetadataTxsLabelsByLabelCborResponse418: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 418 }),
    error: t.String({ example: 'Requested Banned' }),
    message: t.String({ example: 'IP has been auto-banned for flooding.' }),
  }),
  getMetadataTxsLabelsByLabelCborResponse429: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
    error: t.String({ example: 'Project Over Limit' }),
    message: t.String({ example: 'Usage is over limit.' }),
  }),
  getMetadataTxsLabelsByLabelCborResponse500: t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 500 }),
    error: t.String({ example: 'Internal Server Error' }),
    message: t.String({ example: 'An unexpected response was received from the backend.' }),
  }),
} as const

export type MetadataModel = {
  [k in keyof typeof MetadataModel]: UnwrapSchema<(typeof MetadataModel)[k]>
}
