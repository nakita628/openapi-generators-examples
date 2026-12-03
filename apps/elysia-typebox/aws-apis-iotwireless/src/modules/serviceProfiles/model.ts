import { t, type UnwrapSchema } from 'elysia'
import {
  AddGwMetadataSchema,
  DrMaxBoxSchema,
  DrMinBoxSchema,
  PrAllowedSchema,
  RaAllowedSchema,
  TagSchema,
} from '../../components/schemas'

export const ServiceProfilesModel = {
  ListServiceProfilesQuery: t.Object({
    nextToken: t.Optional(t.String({ maxLength: 4096 })),
    maxResults: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 250,
        description: 'The maximum number of results to return in this operation.',
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListServiceProfilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateServiceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateServiceProfileBody: t.Object({
    Name: t.Optional(t.String({ maxLength: 256, description: 'The name of the new resource.' })),
    LoRaWAN: t.Optional(
      t.Object(
        {
          AddGwMetadata: t.Optional(t.Intersect([AddGwMetadataSchema, t.Unknown()])),
          DrMin: t.Optional(t.Intersect([DrMinBoxSchema, t.Unknown()])),
          DrMax: t.Optional(t.Intersect([DrMaxBoxSchema, t.Unknown()])),
          PrAllowed: t.Optional(t.Intersect([PrAllowedSchema, t.Unknown()])),
          RaAllowed: t.Optional(t.Intersect([RaAllowedSchema, t.Unknown()])),
        },
        { description: 'LoRaWANServiceProfile object.' },
      ),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      }),
    ),
    ClientRequestToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-_]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      }),
    ),
  }),
  GetServiceProfileParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  GetServiceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteServiceProfileParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  DeleteServiceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ServiceProfilesModel = {
  [k in keyof typeof ServiceProfilesModel]: UnwrapSchema<(typeof ServiceProfilesModel)[k]>
}
