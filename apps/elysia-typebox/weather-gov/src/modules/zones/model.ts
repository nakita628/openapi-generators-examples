import { t, type UnwrapSchema } from 'elysia'

export const ZonesModel = {
  zone_listQuery: t.Object({
    id: t.Optional(
      t.Array(
        t.String({
          pattern:
            '^(A[KLMNRSZ]|C[AOT]|D[CE]|F[LM]|G[AMU]|I[ADLN]|K[SY]|L[ACEHMOS]|M[ADEHINOPST]|N[CDEHJMVY]|O[HKR]|P[AHKMRSWZ]|S[CDL]|T[NX]|UT|V[AIT]|W[AIVY]|[HR]I)[CZ]\\d{3}$',
          description:
            'UGC identifier for a NWS forecast zone or county.\nThe first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations).\nThe third letter will be Z for public/fire zone or C for county.\n',
        }),
      ),
    ),
    area: t.Optional(
      t.Array(
        t.Union(
          [
            t.UnionEnum(
              [
                'AL',
                'AK',
                'AS',
                'AR',
                'AZ',
                'CA',
                'CO',
                'CT',
                'DE',
                'DC',
                'FL',
                'GA',
                'GU',
                'HI',
                'ID',
                'IL',
                'IN',
                'IA',
                'KS',
                'KY',
                'LA',
                'ME',
                'MD',
                'MA',
                'MI',
                'MN',
                'MS',
                'MO',
                'MT',
                'NE',
                'NV',
                'NH',
                'NJ',
                'NM',
                'NY',
                'NC',
                'ND',
                'OH',
                'OK',
                'OR',
                'PA',
                'PR',
                'RI',
                'SC',
                'SD',
                'TN',
                'TX',
                'UT',
                'VT',
                'VI',
                'VA',
                'WA',
                'WV',
                'WI',
                'WY',
                'MP',
                'PW',
                'FM',
                'MH',
              ],
              { default: undefined },
            ),
            t.UnionEnum(
              [
                'AM',
                'AN',
                'GM',
                'LC',
                'LE',
                'LH',
                'LM',
                'LO',
                'LS',
                'PH',
                'PK',
                'PM',
                'PS',
                'PZ',
                'SL',
              ],
              {
                description:
                  'Marine area code as defined in NWS Directive 10-302:\n* AM: Western North Atlantic Ocean and along U.S. East Coast south of Currituck Beach Light NC following the coastline into Gulf of Mexico to Ocean Reef FL including the Caribbean\n* AN: Western North Atlantic Ocean and along U.S. East Coast from Canadian border south to Currituck Beach Light NC\n* GM: Gulf of Mexico and along the U.S. Gulf Coast from the Mexican border to Ocean Reef FL\n* LC: Lake St. Clair\n* LE: Lake Erie\n* LH: Lake Huron\n* LM: Lake Michigan\n* LO: Lake Ontario\n* LS: Lake Superior\n* PH: Central Pacific Ocean including Hawaiian waters\n* PK: North Pacific Ocean near Alaska and along Alaska coastline including the Bering Sea and the Gulf of Alaska\n* PM: Western Pacific Ocean including Mariana Island waters\n* PS: South Central Pacific Ocean including American Samoa waters\n* PZ: Eastern North Pacific Ocean and along U.S. West Coast from Canadian border to Mexican border\n* SL: St. Lawrence River above St. Regis\n',
                default: undefined,
              },
            ),
          ],
          { description: 'State/territory codes and marine area codes' },
        ),
      ),
    ),
    region: t.Optional(
      t.Array(
        t.Union([
          t.UnionEnum(['AR', 'CR', 'ER', 'PR', 'SR', 'WR'], {
            description:
              'Land region code. These correspond to the six NWS regional headquarters:\n* AR: Alaska Region\n* CR: Central Region\n* ER: Eastern Region\n* PR: Pacific Region\n* SR: Southern Region\n* WR: Western Region\n',
            default: undefined,
          }),
          t.UnionEnum(['AL', 'AT', 'GL', 'GM', 'PA', 'PI'], {
            description:
              'Marine region code. These are groups of marine areas combined.\n* AL: Alaska waters (PK)\n* AT: Atlantic Ocean (AM, AN)\n* GL: Great Lakes (LC, LE, LH, LM, LO, LS, SL)\n* GM: Gulf of Mexico (GM)\n* PA: Eastern Pacific Ocean and U.S. West Coast (PZ)\n* PI: Central and Western Pacific (PH, PM, PS)\n',
            default: undefined,
          }),
        ]),
      ),
    ),
    type: t.Optional(
      t.Array(
        t.UnionEnum(
          ['land', 'marine', 'forecast', 'public', 'coastal', 'offshore', 'fire', 'county'],
          { default: undefined },
        ),
      ),
    ),
    point: t.Optional(t.String({ pattern: '^(-?\\d+(?:\\.\\d+)?),(-?\\d+(?:\\.\\d+)?)$' })),
    include_geometry: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    effective: t.Optional(t.Date()),
  }),
  zone_list_typeParams: t.Object({
    type: t.UnionEnum(
      ['land', 'marine', 'forecast', 'public', 'coastal', 'offshore', 'fire', 'county'],
      { default: undefined },
    ),
  }),
  zone_list_typeQuery: t.Object({
    id: t.Optional(
      t.Array(
        t.String({
          pattern:
            '^(A[KLMNRSZ]|C[AOT]|D[CE]|F[LM]|G[AMU]|I[ADLN]|K[SY]|L[ACEHMOS]|M[ADEHINOPST]|N[CDEHJMVY]|O[HKR]|P[AHKMRSWZ]|S[CDL]|T[NX]|UT|V[AIT]|W[AIVY]|[HR]I)[CZ]\\d{3}$',
          description:
            'UGC identifier for a NWS forecast zone or county.\nThe first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations).\nThe third letter will be Z for public/fire zone or C for county.\n',
        }),
      ),
    ),
    area: t.Optional(
      t.Array(
        t.Union(
          [
            t.UnionEnum(
              [
                'AL',
                'AK',
                'AS',
                'AR',
                'AZ',
                'CA',
                'CO',
                'CT',
                'DE',
                'DC',
                'FL',
                'GA',
                'GU',
                'HI',
                'ID',
                'IL',
                'IN',
                'IA',
                'KS',
                'KY',
                'LA',
                'ME',
                'MD',
                'MA',
                'MI',
                'MN',
                'MS',
                'MO',
                'MT',
                'NE',
                'NV',
                'NH',
                'NJ',
                'NM',
                'NY',
                'NC',
                'ND',
                'OH',
                'OK',
                'OR',
                'PA',
                'PR',
                'RI',
                'SC',
                'SD',
                'TN',
                'TX',
                'UT',
                'VT',
                'VI',
                'VA',
                'WA',
                'WV',
                'WI',
                'WY',
                'MP',
                'PW',
                'FM',
                'MH',
              ],
              { default: undefined },
            ),
            t.UnionEnum(
              [
                'AM',
                'AN',
                'GM',
                'LC',
                'LE',
                'LH',
                'LM',
                'LO',
                'LS',
                'PH',
                'PK',
                'PM',
                'PS',
                'PZ',
                'SL',
              ],
              {
                description:
                  'Marine area code as defined in NWS Directive 10-302:\n* AM: Western North Atlantic Ocean and along U.S. East Coast south of Currituck Beach Light NC following the coastline into Gulf of Mexico to Ocean Reef FL including the Caribbean\n* AN: Western North Atlantic Ocean and along U.S. East Coast from Canadian border south to Currituck Beach Light NC\n* GM: Gulf of Mexico and along the U.S. Gulf Coast from the Mexican border to Ocean Reef FL\n* LC: Lake St. Clair\n* LE: Lake Erie\n* LH: Lake Huron\n* LM: Lake Michigan\n* LO: Lake Ontario\n* LS: Lake Superior\n* PH: Central Pacific Ocean including Hawaiian waters\n* PK: North Pacific Ocean near Alaska and along Alaska coastline including the Bering Sea and the Gulf of Alaska\n* PM: Western Pacific Ocean including Mariana Island waters\n* PS: South Central Pacific Ocean including American Samoa waters\n* PZ: Eastern North Pacific Ocean and along U.S. West Coast from Canadian border to Mexican border\n* SL: St. Lawrence River above St. Regis\n',
                default: undefined,
              },
            ),
          ],
          { description: 'State/territory codes and marine area codes' },
        ),
      ),
    ),
    region: t.Optional(
      t.Array(
        t.Union([
          t.UnionEnum(['AR', 'CR', 'ER', 'PR', 'SR', 'WR'], {
            description:
              'Land region code. These correspond to the six NWS regional headquarters:\n* AR: Alaska Region\n* CR: Central Region\n* ER: Eastern Region\n* PR: Pacific Region\n* SR: Southern Region\n* WR: Western Region\n',
            default: undefined,
          }),
          t.UnionEnum(['AL', 'AT', 'GL', 'GM', 'PA', 'PI'], {
            description:
              'Marine region code. These are groups of marine areas combined.\n* AL: Alaska waters (PK)\n* AT: Atlantic Ocean (AM, AN)\n* GL: Great Lakes (LC, LE, LH, LM, LO, LS, SL)\n* GM: Gulf of Mexico (GM)\n* PA: Eastern Pacific Ocean and U.S. West Coast (PZ)\n* PI: Central and Western Pacific (PH, PM, PS)\n',
            default: undefined,
          }),
        ]),
      ),
    ),
    type: t.Optional(
      t.Array(
        t.UnionEnum(
          ['land', 'marine', 'forecast', 'public', 'coastal', 'offshore', 'fire', 'county'],
          { default: undefined },
        ),
      ),
    ),
    point: t.Optional(t.String({ pattern: '^(-?\\d+(?:\\.\\d+)?),(-?\\d+(?:\\.\\d+)?)$' })),
    include_geometry: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    effective: t.Optional(t.Date()),
  }),
  zoneParams: t.Object({
    type: t.UnionEnum(
      ['land', 'marine', 'forecast', 'public', 'coastal', 'offshore', 'fire', 'county'],
      { default: undefined },
    ),
    zoneId: t.String({
      pattern:
        '^(A[KLMNRSZ]|C[AOT]|D[CE]|F[LM]|G[AMU]|I[ADLN]|K[SY]|L[ACEHMOS]|M[ADEHINOPST]|N[CDEHJMVY]|O[HKR]|P[AHKMRSWZ]|S[CDL]|T[NX]|UT|V[AIT]|W[AIVY]|[HR]I)[CZ]\\d{3}$',
      description:
        'UGC identifier for a NWS forecast zone or county.\nThe first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations).\nThe third letter will be Z for public/fire zone or C for county.\n',
    }),
  }),
  zoneQuery: t.Object({ effective: t.Optional(t.Date()) }),
  zone_forecastParams: t.Object({
    type: t.String(),
    zoneId: t.String({
      pattern:
        '^(A[KLMNRSZ]|C[AOT]|D[CE]|F[LM]|G[AMU]|I[ADLN]|K[SY]|L[ACEHMOS]|M[ADEHINOPST]|N[CDEHJMVY]|O[HKR]|P[AHKMRSWZ]|S[CDL]|T[NX]|UT|V[AIT]|W[AIVY]|[HR]I)[CZ]\\d{3}$',
      description:
        'UGC identifier for a NWS forecast zone or county.\nThe first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations).\nThe third letter will be Z for public/fire zone or C for county.\n',
    }),
  }),
  transmitter_zoneParams: t.Object({
    type: t.Literal('county'),
    zoneId: t.String({
      pattern:
        '^(A[KLMNRSZ]|C[AOT]|D[CE]|F[LM]|G[AMU]|I[ADLN]|K[SY]|L[ACEHMOS]|M[ADEHINOPST]|N[CDEHJMVY]|O[HKR]|P[AHKMRSWZ]|S[CDL]|T[NX]|UT|V[AIT]|W[AIVY]|[HR]I)[CZ]\\d{3}$',
      description:
        'UGC identifier for a NWS forecast zone or county.\nThe first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations).\nThe third letter will be Z for public/fire zone or C for county.\n',
    }),
  }),
  zone_obsParams: t.Object({
    zoneId: t.String({
      pattern:
        '^(A[KLMNRSZ]|C[AOT]|D[CE]|F[LM]|G[AMU]|I[ADLN]|K[SY]|L[ACEHMOS]|M[ADEHINOPST]|N[CDEHJMVY]|O[HKR]|P[AHKMRSWZ]|S[CDL]|T[NX]|UT|V[AIT]|W[AIVY]|[HR]I)[CZ]\\d{3}$',
      description:
        'UGC identifier for a NWS forecast zone or county.\nThe first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations).\nThe third letter will be Z for public/fire zone or C for county.\n',
    }),
  }),
  zone_obsQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
  }),
  zone_stationsParams: t.Object({
    zoneId: t.String({
      pattern:
        '^(A[KLMNRSZ]|C[AOT]|D[CE]|F[LM]|G[AMU]|I[ADLN]|K[SY]|L[ACEHMOS]|M[ADEHINOPST]|N[CDEHJMVY]|O[HKR]|P[AHKMRSWZ]|S[CDL]|T[NX]|UT|V[AIT]|W[AIVY]|[HR]I)[CZ]\\d{3}$',
      description:
        'UGC identifier for a NWS forecast zone or county.\nThe first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations).\nThe third letter will be Z for public/fire zone or C for county.\n',
    }),
  }),
  zone_stationsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 500 })),
    cursor: t.Optional(t.String()),
  }),
} as const

export type ZonesModel = { [k in keyof typeof ZonesModel]: UnwrapSchema<(typeof ZonesModel)[k]> }
