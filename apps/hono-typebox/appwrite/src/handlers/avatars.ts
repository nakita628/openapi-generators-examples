import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const avatarsHandler = new Hono()
  .get(
    '/avatars/browsers/:code',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/avatars/credit-cards/:code',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/avatars/favicon', tbValidator('query', Type.Object({ url: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/avatars/flags/:code',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/avatars/image',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/avatars/initials',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/avatars/qr',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
