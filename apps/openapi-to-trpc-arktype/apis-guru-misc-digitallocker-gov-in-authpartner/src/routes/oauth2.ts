import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessResponseSchema,
  AccessTokenSchema,
  DeviceAccessTokenSchema,
  DeviceAuthorizationCodeResponseSchema,
  DeviceAuthorizationCodeSchema,
  DocTypeResponseSchema,
  FileUploadResponseSchema,
  IssuerResponseSchema,
  RefreshTokenSchema,
  SearchParametersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  getOauth21Authorize: t.procedure
    .input(
      type({
        'client_id?': 'string',
        response_type: 'string',
        redirect_uri: 'string',
        state: 'string',
        'Code_challenge?': type({ 'parameter?': "'Base64URL' | 'SHA256'" }),
        'Code_challenge_method?': type({ 'parameter?': "'S256'" }),
        'dl_flow?': 'string',
        'Verified_mobile?': 'number.integer',
      }),
    )
    .output(
      type({
        'details?': type({
          access_token: 'string',
          expires_in: 'number.integer',
          scope: 'string',
          token_type: 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21Code: t.procedure
    .input(DeviceAuthorizationCodeSchema)
    .output(DeviceAuthorizationCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21FileUpload: t.procedure.output(FileUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth21FileUri: t.procedure.input(type({ uri: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth21Files: t.procedure
    .output(
      type({
        directory: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        items: type(
          type(
            type({
              date: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              description: 'string',
              id: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              issuer: 'string',
              mime: 'string',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              parent: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              size: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              type: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              uri: 'string',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21FilesIssued: t.procedure
    .output(
      type({
        'details?': type({
          date: type('string').describe(
            'This contains the date on which the certificate was last modified in DigiLocker.',
          ),
          description: type('string').describe(
            'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
          ),
          doctype: type('string').describe(
            'A 5 character unique document type provided by DigiLocker.',
          ),
          issuer: type('string').describe('The name of the issuer.'),
          issuerid: type('string').describe('Unique DigiLocker issuer id as mentioned in the URI.'),
          mime: type('string').describe(
            'The list of mime types for the certificate data. This field will contain “application/PDF” or “application/xml”.',
          ),
          name: type('string').describe('The name of the certificate.'),
          parent: type('string').describe('This will be blank.'),
          size: type('string').describe('This will be blank.'),
          type: type('string').describe('String file.'),
          uri: type('string').describe(
            'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API.',
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21FilesId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'details?': type({
          date: type('string').describe(
            'This contains the date of file upload in case of self uploaded documents',
          ),
          description: type('string').describe(
            'This is the descriptive document type stored in DigiLocker such as ‘Income Certificate’ or ‘Driving License’.',
          ),
          id: type('number.integer').describe('The id if this item is a folder.'),
          issuer: type('string').describe(
            'The name of the issuer. This is blank in case of uploaded documents and folders.',
          ),
          mime: type('string').describe(
            'The mime type of the file. This field will contain “application/PDF” for PDF files; “image/png” for PNG files and “image/jpg” or “image/jpeg” for JPG/JPEG files. This will be blank in case of folder.',
          ),
          name: type('string').describe('The name of the file or folder.'),
          parent: type('string').describe('The id of the parent folder.'),
          size: type('string').describe('Size of file or folder.'),
          type: type('string').describe('String dir for folder and string file for file.'),
          uri: type('string').describe(
            'This is the unique identifier of the document shared by the user in DigiLocker. You will use this identifier to get the actual file from DigiLocker using the API. URI will be blank in case of folder.',
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21PullDoctype: t.procedure.output(DocTypeResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauth21PullIssuers: t.procedure.output(IssuerResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauth21PullParameters: t.procedure.output(SearchParametersResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauth21PullPulldocument: t.procedure
    .output(type({ 'details?': type({ uri: 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21Revoke: t.procedure
    .input(
      type({
        token: type('string').describe('The token that needs to be revoked.'),
        'token_type_hint?': type("'refresh_token' | 'access_token'").describe(
          'The type of the above token. The value will be one of access_token or refresh_token. If this parameter is not sent, DigiLocker will look for this token in both access and refresh tokens and then revoke it.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth21Token: t.procedure
    .input(
      type({
        'Get access token using authorization code?': AccessTokenSchema,
        'Get access token using device code and OTP?': DeviceAccessTokenSchema,
        'Get access token using refresh token?': RefreshTokenSchema,
      }),
    )
    .output(AccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21User: t.procedure
    .output(
      type({
        'details?': type({
          digilockerid: type('string').describe(
            'A unique 36 character DigiLocker Id of the user account.',
          ),
          dob: type('string').describe(
            'This is date of birth of the user as registered with DigiLocker in DDMMYYYY format.',
          ),
          'eaadhar?': type("'Y' | 'N'").describe(
            'This indicates whether eAadhaar data is available for this account. Possible values are Y and N.',
          ),
          gender: type("'M' | 'F' | 'T'").describe(
            'This is gender of the user as registered with DigiLocker. The possible values are M, F, T for male, female and transgender respectively.',
          ),
          name: type('string').describe('The name of the user as registered with DigiLocker.'),
          eaadhaar: 'unknown',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth21XmlUri: t.procedure.input(type({ uri: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOauth22FilesIssued: t.procedure
    .output(
      type({
        items: type(
          type(
            type({
              date: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              description: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              doctype: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              issuer: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              issuerid: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'mime?': type(type({})).array(),
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              parent: 'string',
              size: 'string',
              type: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              uri: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        resource: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth22XmlEaadhaar: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
