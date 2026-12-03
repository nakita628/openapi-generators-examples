import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const avatarsHandler = new Hono()
  .get(
    '/avatars/browsers/:code',
    describeRoute({
      summary: 'Get browser icon',
      operationId: 'avatarsGetBrowser',
      tags: ['avatars'],
      description:
        'You can use this endpoint to show different browser icons to your users. The code argument receives the browser code as it appears in your user [GET /account/sessions](https://appwrite.io/docs/references/cloud/client-web/account#getSessions) endpoint. Use width, height and quality arguments to change the output settings.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 100x100px.',
      responses: { '200': { description: 'Image' } },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          code: Type.Union([
            Type.Literal('aa'),
            Type.Literal('an'),
            Type.Literal('ch'),
            Type.Literal('ci'),
            Type.Literal('cm'),
            Type.Literal('cr'),
            Type.Literal('ff'),
            Type.Literal('sf'),
            Type.Literal('mf'),
            Type.Literal('ps'),
            Type.Literal('oi'),
            Type.Literal('om'),
            Type.Literal('op'),
            Type.Literal('on'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          width: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          height: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quality: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/avatars/credit-cards/:code',
    describeRoute({
      summary: 'Get credit card icon',
      operationId: 'avatarsGetCreditCard',
      tags: ['avatars'],
      description:
        'The credit card endpoint will return you the icon of the credit card provider you need. Use width, height and quality arguments to change the output settings.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 100x100px.\n',
      responses: { '200': { description: 'Image' } },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          code: Type.Union([
            Type.Literal('amex'),
            Type.Literal('argencard'),
            Type.Literal('cabal'),
            Type.Literal('cencosud'),
            Type.Literal('diners'),
            Type.Literal('discover'),
            Type.Literal('elo'),
            Type.Literal('hipercard'),
            Type.Literal('jcb'),
            Type.Literal('mastercard'),
            Type.Literal('naranja'),
            Type.Literal('targeta-shopping'),
            Type.Literal('unionpay'),
            Type.Literal('visa'),
            Type.Literal('mir'),
            Type.Literal('maestro'),
            Type.Literal('rupay'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          width: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          height: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quality: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/avatars/favicon',
    describeRoute({
      summary: 'Get favicon',
      operationId: 'avatarsGetFavicon',
      tags: ['avatars'],
      description:
        'Use this endpoint to fetch the favorite icon (AKA favicon) of any remote website URL.\n\nThis endpoint does not follow HTTP redirects.',
      responses: { '200': { description: 'Image' } },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ url: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/avatars/flags/:code',
    describeRoute({
      summary: 'Get country flag',
      operationId: 'avatarsGetFlag',
      tags: ['avatars'],
      description:
        'You can use this endpoint to show different country flags icons to your users. The code argument receives the 2 letter country code. Use width, height and quality arguments to change the output settings. Country codes follow the [ISO 3166-1](https://en.wikipedia.org/wiki/ISO_3166-1) standard.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 100x100px.\n',
      responses: { '200': { description: 'Image' } },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          code: Type.Union([
            Type.Literal('af'),
            Type.Literal('ao'),
            Type.Literal('al'),
            Type.Literal('ad'),
            Type.Literal('ae'),
            Type.Literal('ar'),
            Type.Literal('am'),
            Type.Literal('ag'),
            Type.Literal('au'),
            Type.Literal('at'),
            Type.Literal('az'),
            Type.Literal('bi'),
            Type.Literal('be'),
            Type.Literal('bj'),
            Type.Literal('bf'),
            Type.Literal('bd'),
            Type.Literal('bg'),
            Type.Literal('bh'),
            Type.Literal('bs'),
            Type.Literal('ba'),
            Type.Literal('by'),
            Type.Literal('bz'),
            Type.Literal('bo'),
            Type.Literal('br'),
            Type.Literal('bb'),
            Type.Literal('bn'),
            Type.Literal('bt'),
            Type.Literal('bw'),
            Type.Literal('cf'),
            Type.Literal('ca'),
            Type.Literal('ch'),
            Type.Literal('cl'),
            Type.Literal('cn'),
            Type.Literal('ci'),
            Type.Literal('cm'),
            Type.Literal('cd'),
            Type.Literal('cg'),
            Type.Literal('co'),
            Type.Literal('km'),
            Type.Literal('cv'),
            Type.Literal('cr'),
            Type.Literal('cu'),
            Type.Literal('cy'),
            Type.Literal('cz'),
            Type.Literal('de'),
            Type.Literal('dj'),
            Type.Literal('dm'),
            Type.Literal('dk'),
            Type.Literal('do'),
            Type.Literal('dz'),
            Type.Literal('ec'),
            Type.Literal('eg'),
            Type.Literal('er'),
            Type.Literal('es'),
            Type.Literal('ee'),
            Type.Literal('et'),
            Type.Literal('fi'),
            Type.Literal('fj'),
            Type.Literal('fr'),
            Type.Literal('fm'),
            Type.Literal('ga'),
            Type.Literal('gb'),
            Type.Literal('ge'),
            Type.Literal('gh'),
            Type.Literal('gn'),
            Type.Literal('gm'),
            Type.Literal('gw'),
            Type.Literal('gq'),
            Type.Literal('gr'),
            Type.Literal('gd'),
            Type.Literal('gt'),
            Type.Literal('gy'),
            Type.Literal('hn'),
            Type.Literal('hr'),
            Type.Literal('ht'),
            Type.Literal('hu'),
            Type.Literal('id'),
            Type.Literal('in'),
            Type.Literal('ie'),
            Type.Literal('ir'),
            Type.Literal('iq'),
            Type.Literal('is'),
            Type.Literal('il'),
            Type.Literal('it'),
            Type.Literal('jm'),
            Type.Literal('jo'),
            Type.Literal('jp'),
            Type.Literal('kz'),
            Type.Literal('ke'),
            Type.Literal('kg'),
            Type.Literal('kh'),
            Type.Literal('ki'),
            Type.Literal('kn'),
            Type.Literal('kr'),
            Type.Literal('kw'),
            Type.Literal('la'),
            Type.Literal('lb'),
            Type.Literal('lr'),
            Type.Literal('ly'),
            Type.Literal('lc'),
            Type.Literal('li'),
            Type.Literal('lk'),
            Type.Literal('ls'),
            Type.Literal('lt'),
            Type.Literal('lu'),
            Type.Literal('lv'),
            Type.Literal('ma'),
            Type.Literal('mc'),
            Type.Literal('md'),
            Type.Literal('mg'),
            Type.Literal('mv'),
            Type.Literal('mx'),
            Type.Literal('mh'),
            Type.Literal('mk'),
            Type.Literal('ml'),
            Type.Literal('mt'),
            Type.Literal('mm'),
            Type.Literal('me'),
            Type.Literal('mn'),
            Type.Literal('mz'),
            Type.Literal('mr'),
            Type.Literal('mu'),
            Type.Literal('mw'),
            Type.Literal('my'),
            Type.Literal('na'),
            Type.Literal('ne'),
            Type.Literal('ng'),
            Type.Literal('ni'),
            Type.Literal('nl'),
            Type.Literal('no'),
            Type.Literal('np'),
            Type.Literal('nr'),
            Type.Literal('nz'),
            Type.Literal('om'),
            Type.Literal('pk'),
            Type.Literal('pa'),
            Type.Literal('pe'),
            Type.Literal('ph'),
            Type.Literal('pw'),
            Type.Literal('pg'),
            Type.Literal('pl'),
            Type.Literal('pf'),
            Type.Literal('kp'),
            Type.Literal('pt'),
            Type.Literal('py'),
            Type.Literal('qa'),
            Type.Literal('ro'),
            Type.Literal('ru'),
            Type.Literal('rw'),
            Type.Literal('sa'),
            Type.Literal('sd'),
            Type.Literal('sn'),
            Type.Literal('sg'),
            Type.Literal('sb'),
            Type.Literal('sl'),
            Type.Literal('sv'),
            Type.Literal('sm'),
            Type.Literal('so'),
            Type.Literal('rs'),
            Type.Literal('ss'),
            Type.Literal('st'),
            Type.Literal('sr'),
            Type.Literal('sk'),
            Type.Literal('si'),
            Type.Literal('se'),
            Type.Literal('sz'),
            Type.Literal('sc'),
            Type.Literal('sy'),
            Type.Literal('td'),
            Type.Literal('tg'),
            Type.Literal('th'),
            Type.Literal('tj'),
            Type.Literal('tm'),
            Type.Literal('tl'),
            Type.Literal('to'),
            Type.Literal('tt'),
            Type.Literal('tn'),
            Type.Literal('tr'),
            Type.Literal('tv'),
            Type.Literal('tz'),
            Type.Literal('ug'),
            Type.Literal('ua'),
            Type.Literal('uy'),
            Type.Literal('us'),
            Type.Literal('uz'),
            Type.Literal('va'),
            Type.Literal('vc'),
            Type.Literal('ve'),
            Type.Literal('vn'),
            Type.Literal('vu'),
            Type.Literal('ws'),
            Type.Literal('ye'),
            Type.Literal('za'),
            Type.Literal('zm'),
            Type.Literal('zw'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          width: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          height: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quality: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/avatars/image',
    describeRoute({
      summary: 'Get image from URL',
      operationId: 'avatarsGetImage',
      tags: ['avatars'],
      description:
        'Use this endpoint to fetch a remote image URL and crop it to any image size you want. This endpoint is very useful if you need to crop and display remote images in your app or in case you want to make sure a 3rd party image is properly served using a TLS protocol.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 400x400px.\n\nThis endpoint does not follow HTTP redirects.',
      responses: { '200': { description: 'Image' } },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          url: Type.String(),
          width: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '400' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          height: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '400' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/avatars/initials',
    describeRoute({
      summary: 'Get user initials',
      operationId: 'avatarsGetInitials',
      tags: ['avatars'],
      description:
        "Use this endpoint to show your user initials avatar icon on your website or app. By default, this route will try to print your logged-in user name or email initials. You can also overwrite the user name if you pass the 'name' parameter. If no name is given and no user is logged, an empty avatar will be returned.\n\nYou can use the color and background params to change the avatar colors. By default, a random theme will be selected. The random theme will persist for the user's initials when reloading the same theme will always return for the same initials.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 100x100px.\n",
      responses: { '200': { description: 'Image' } },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ default: '' })),
          width: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          height: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          background: Type.Optional(Type.String({ default: '' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/avatars/qr',
    describeRoute({
      summary: 'Get QR code',
      operationId: 'avatarsGetQR',
      tags: ['avatars'],
      description:
        'Converts a given plain text to a QR code image. You can use the query parameters to change the size and style of the resulting image.\n',
      responses: { '200': { description: 'Image' } },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.String(),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '400' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          margin: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          download: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
