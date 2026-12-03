import { t, type UnwrapSchema } from 'elysia'

export const LawsModel = {
  getLawsQuery: t.Object({
    law_id: t.Optional(t.String()),
    law_num: t.Optional(t.String()),
    law_num_era: t.Optional(
      t.UnionEnum(['Meiji', 'Taisho', 'Showa', 'Heisei', 'Reiwa'], {
        title: 'law_num_era',
        description: '法令番号の元号',
        default: undefined,
      }),
    ),
    law_num_num: t.Optional(t.String()),
    law_num_type: t.Optional(
      t.UnionEnum(
        [
          'Constitution',
          'Act',
          'CabinetOrder',
          'ImperialOrder',
          'MinisterialOrdinance',
          'Rule',
          'Misc',
        ],
        {
          title: 'law_num_type',
          description:
            '法令番号の法令種別:\n  * `Constitution`         - 憲法\n  * `Act`                  - 法律\n  * `CabinetOrder`         - 政令\n  * `ImperialOrder`        - 勅令\n  * `MinisterialOrdinance` - 府省令\n  * `Rule`                 - 規則\n  * `Misc`                 - その他',
          default: undefined,
        },
      ),
    ),
    law_num_year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    law_title: t.Optional(t.String()),
    law_title_kana: t.Optional(t.String()),
    law_type: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'Constitution',
            'Act',
            'CabinetOrder',
            'ImperialOrder',
            'MinisterialOrdinance',
            'Rule',
            'Misc',
          ],
          {
            title: 'law_type',
            description:
              '法令種別:\n  * `Constitution`         - 憲法\n  * `Act`                  - 法律\n  * `CabinetOrder`         - 政令\n  * `ImperialOrder`        - 勅令\n  * `MinisterialOrdinance` - 府省令\n  * `Rule`                 - 規則\n  * `Misc`                 - その他',
            default: undefined,
          },
        ),
      ),
    ),
    amendment_law_id: t.Optional(t.String()),
    asof: t.Optional(t.Date()),
    category_cd: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            '001',
            '002',
            '003',
            '004',
            '005',
            '006',
            '007',
            '008',
            '009',
            '010',
            '011',
            '012',
            '013',
            '014',
            '015',
            '016',
            '017',
            '018',
            '019',
            '020',
            '021',
            '022',
            '023',
            '024',
            '025',
            '026',
            '027',
            '028',
            '029',
            '030',
            '031',
            '032',
            '033',
            '034',
            '035',
            '036',
            '037',
            '038',
            '039',
            '040',
            '041',
            '042',
            '043',
            '044',
            '045',
            '046',
            '047',
            '048',
            '049',
            '050',
          ],
          {
            title: 'category_cd',
            description:
              '事項別分類コード:<br>\n  * `001` - 憲法\n  * `002` - 刑事\n  * `003` - 財務通則\n  * `004` - 水産業\n  * `005` - 観光\n  * `006` - 国会\n  * `007` - 警察\n  * `008` - 国有財産\n  * `009` - 鉱業\n  * `010` - 郵務\n  * `011` - 行政組織\n  * `012` - 消防\n  * `013` - 国税\n  * `014` - 工業\n  * `015` - 電気通信\n  * `016` - 国家公務員\n  * `017` - 国土開発\n  * `018` - 事業\n  * `019` - 商業\n  * `020` - 労働\n  * `021` - 行政手続\n  * `022` - 土地\n  * `023` - 国債\n  * `024` - 金融・保険\n  * `025` - 環境保全\n  * `026` - 統計\n  * `027` - 都市計画\n  * `028` - 教育\n  * `029` - 外国為替・貿易\n  * `030` - 厚生\n  * `031` - 地方自治\n  * `032` - 道路\n  * `033` - 文化\n  * `034` - 陸運\n  * `035` - 社会福祉\n  * `036` - 地方財政\n  * `037` - 河川\n  * `038` - 産業通則\n  * `039` - 海運\n  * `040` - 社会保険\n  * `041` - 司法\n  * `042` - 災害対策\n  * `043` - 農業\n  * `044` - 航空\n  * `045` - 防衛\n  * `046` - 民事\n  * `047` - 建築・住宅\n  * `048` - 林業\n  * `049` - 貨物運送\n  * `050` - 外事',
            default: undefined,
          },
        ),
      ),
    ),
    mission: t.Optional(
      t.Array(
        t.UnionEnum(['New', 'Partial'], {
          title: 'mission',
          description:
            '新規制定又は被改正法令（`New`）・一部改正法令（`Partial`）\n  * `New`      - 新規制定\n  * `Partial`  - 一部改正',
          default: undefined,
        }),
      ),
    ),
    omit_current_revision_info: t.Optional(t.Boolean()),
    promulgation_date_from: t.Optional(t.Date()),
    promulgation_date_to: t.Optional(t.Date()),
    repeal_status: t.Optional(
      t.Array(
        t.UnionEnum(['None', 'Repeal', 'Expire', 'Suspend', 'LossOfEffectiveness'], {
          title: 'repeal_status',
          description:
            '廃止等の状態:\n  * `None`                - 廃止・失効等の状態なし\n  * `Repeal`              - 廃止\n  * `Expire`              - 失効\n  * `Suspend`             - 停止\n  * `LossOfEffectiveness` - 実効性喪失',
          default: undefined,
        }),
      ),
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    order: t.Optional(t.String()),
    response_format: t.Optional(
      t.Union([
        t.UnionEnum(['json', 'xml'], {
          title: 'response_format',
          description: 'レスポンス形式（`json` 又は `xml`）',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
  }),
} as const

export type LawsModel = { [k in keyof typeof LawsModel]: UnwrapSchema<(typeof LawsModel)[k]> }
