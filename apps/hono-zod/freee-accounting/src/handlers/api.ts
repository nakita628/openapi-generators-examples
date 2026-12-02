import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  PaymentParamsSchema,
  DealCreateParamsSchema,
  DealUpdateParamsSchema,
  ManualJournalCreateParamsSchema,
  ManualJournalUpdateParamsSchema,
  ItemParamsSchema,
  WalletableCreateParamsSchema,
  WalletableUpdateParamsSchema,
  TransferParamsSchema,
  WalletTxnParamsSchema,
  WalletTxnReconcileDealSchema,
  WalletTxnReconcileAdjustmentDealSchema,
  WalletTxnDealLineSchema,
  WalletTxnTransferFromLineSchema,
  WalletTxnTransferToLineSchema,
  WalletTxnTransferChargeLineSchema,
  ExpenseApplicationCreateParamsSchema,
  ExpenseApplicationUpdateParamsSchema,
  ExpenseApplicationActionCreateParamsSchema,
  ExpenseApplicationParentApprovableRequestUpdateParamsSchema,
  PaymentRequestCreateParamsSchema,
  PaymentRequestUpdateParamsSchema,
  PartnerCreateParamsSchema,
  PartnerUpdateParamsSchema,
  ReceiptUpdateParamsSchema,
  AccountItemCreateParamsSchema,
  AccountItemUpdateParamsSchema,
  ReportJournalsApprovalStatusSchema,
  ReportJournalsDetailAmountBasisSchema,
  ReportJournalsAdjustmentOptionSchema,
  ReportJournalsReceiptsOptionSchema,
  ReportJournalsCostAllocationOptionSchema,
  ReportJournalsReverseJournalOptionSchema,
  ReportJournalsCommentStatusOptionSchema,
  ReportJournalsOrderByOptionSchema,
  ReportJournalsDirectionOptionSchema,
  SectionParamsSchema,
  TagParamsSchema,
  UserParamsSchema,
  PaymentRequestActionCreateParamsSchema,
  ApprovalRequestCreateParamsSchema,
  ApprovalRequestUpdateParamsSchema,
  ApprovalRequestActionCreateParamsSchema,
  RenewCreateParamsSchema,
  RenewUpdateParamsSchema,
  ExpenseApplicationLineTemplateParamsSchema,
  ExpenseApplicationCurrencyParamsSchema,
  ExpenseApplicationFormParamsSchema,
  ExpenseApplicationAmountCalculationCreateParamsSchema,
  PurchaseRequestActionCreateParamsSchema,
  PurchaseRequestCreateParamsSchema,
  PurchaseRequestUpdateParamsSchema,
  SegmentTagParamsSchema,
  AccountGroupCreateParamsSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/1/partners',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
        start_update_date: z
          .string()
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        end_update_date: z
          .string()
          .meta({ examples: ['2024-01-31'] })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64().min(0n).max(9223372036854775808n))
          .meta({ examples: [0] })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(3000n))
          .meta({ examples: [50] })
          .exactOptional(),
        keyword: z
          .string()
          .meta({ examples: ['ABC商店'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/partners',
    sValidator('json', PartnerCreateParamsSchema),
    sValidator(
      'form',
      z
        .object({
          company_id: z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .meta({ description: '事業所ID。作成先の事業所を指定します。', examples: [1] }),
          name: z
            .string()
            .max(255)
            .meta({
              description:
                '取引先名 (255 文字以内、事業所内で重複不可)。取引・請求書で参照される表示名。',
              examples: ['新しい取引先'],
            }),
          code: z
            .string()
            .meta({
              description:
                '取引先コード。事業所設定で「取引先コードの利用」を有効にしている場合は必須で、事業所内で重複不可。無効な事業所では指定するとエラーになります。',
              examples: ['code001'],
            })
            .exactOptional(),
          shortcut1: z
            .string()
            .max(255)
            .meta({
              description: 'ショートカット1 (255 文字以内)。取引先検索用の任意キーワード。',
              examples: ['NEWPARTNER'],
            })
            .exactOptional(),
          shortcut2: z
            .string()
            .max(255)
            .meta({
              description: 'ショートカット2 (255 文字以内)。shortcut1 と併用可能な補助キーワード。',
              examples: ['502'],
            })
            .exactOptional(),
          org_code: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z.coerce
                .bigint()
                .pipe(z.union([z.literal(1n), z.literal(2n)]))
                .nullable()
                .meta({
                  description:
                    '事業所種別。\n<ul>\n  <li>null: 未設定（デフォルト）</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
                  examples: [1],
                }),
            )
            .exactOptional(),
          country_code: z
            .enum(['JP', 'ZZ'])
            .meta({
              description:
                '地域。指定しない場合は JP になります。\n<ul>\n  <li>JP: 国内</li>\n  <li>ZZ: 国外</li>\n</ul>\n',
              examples: ['JP'],
            })
            .exactOptional(),
          long_name: z
            .string()
            .max(255)
            .meta({
              description:
                '正式名称（255 文字以内）。取引先の正式な法人・屋号名称。請求書などの帳票に印字される名称。',
              examples: ['株式会社ABC商店'],
            })
            .exactOptional(),
          name_kana: z
            .string()
            .max(255)
            .meta({
              description:
                'カナ名称（255 文字以内）。取引先名の全角カナ表記。Web 画面のカナ検索で利用されます。',
              examples: ['エービーシーショウテン'],
            })
            .exactOptional(),
          default_title: z
            .string()
            .meta({
              description:
                '敬称。請求書などで取引先名の後ろに付与される敬称。御中、様、(空白) の 3 つから選択します。',
              examples: ['御中'],
            })
            .exactOptional(),
          phone: z
            .string()
            .meta({
              description: '電話番号。取引先の連絡先電話番号。フォーマット制約はありません。',
              examples: ['03-1234-5678'],
            })
            .exactOptional(),
          contact_name: z
            .string()
            .max(255)
            .meta({
              description: '担当者 氏名 (255 文字以内)。取引先窓口の担当者名。',
              examples: ['freee太郎'],
            })
            .exactOptional(),
          email: z
            .string()
            .max(255)
            .meta({
              description:
                '担当者 メールアドレス (255 文字以内)。取引先窓口の担当者メールアドレス。',
              examples: ['contact@example.com'],
            })
            .exactOptional(),
          payer_walletable_id: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n))
                .nullable()
                .meta({
                  description:
                    "振込元口座ID（一括振込ファイル用）。walletable の type が 'bank_account' の口座 ID のみ指定できます。未設定にする場合は null を指定してください。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能で、それ未満の事業所では指定しても無視されます。",
                  examples: [1],
                }),
            )
            .exactOptional(),
          transfer_fee_handling_side: z
            .enum(['payer', 'payee'])
            .meta({
              description:
                '振込手数料負担（一括振込ファイル用）。指定しない場合は payer になります。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能で、それ未満の事業所では指定しても無視されます。\n<ul>\n  <li>payer: 振込元（当方）負担</li>\n  <li>payee: 振込先（先方）負担</li>\n</ul>\n',
              examples: ['payer'],
            })
            .exactOptional(),
          qualified_invoice_issuer: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'インボイス制度適格請求書発行事業者フラグ。デフォルトは false。\n<ul>\n  <li>true: 適格請求書発行事業者</li>\n  <li>false: 非対象事業者</li>\n</ul>\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
              examples: [false],
            })
            .exactOptional(),
          invoice_registration_number: z
            .string()
            .regex(/^T?[1-9][0-9]{12}$/)
            .min(13)
            .max(14)
            .nullable()
            .meta({
              description:
                'インボイス制度適格請求書発行事業者登録番号。先頭 T + 数字 13 桁の固定 14 文字（先頭 T なしの数字 13 桁も許容）。\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
              examples: ['T1000000000001'],
            })
            .exactOptional(),
          address_attributes: z
            .object({
              zipcode: z
                .string()
                .max(8)
                .meta({
                  description: '郵便番号（ハイフン含む可、8 文字以内）。',
                  examples: ['000-0000'],
                })
                .exactOptional(),
              prefecture_code: z.coerce
                .bigint()
                .pipe(z.int64().min(-1n).max(46n))
                .meta({
                  description:
                    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
                  examples: [4],
                })
                .exactOptional(),
              street_name1: z
                .string()
                .max(255)
                .meta({
                  description: '市区町村・番地（255 文字以内）。',
                  examples: ['千代田区丸の内1-1-1'],
                })
                .exactOptional(),
              street_name2: z
                .string()
                .max(255)
                .meta({
                  description: '建物名・部屋番号など（255 文字以内）。',
                  examples: ['freeeビル 10F'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                '住所情報。省略した場合、address_attributes 自体が未設定になります。country_code を指定していれば address_attributes を省略しても地域は反映されます。',
            })
            .exactOptional(),
          partner_doc_setting_attributes: z
            .object({
              sending_method: z
                .enum([
                  'email',
                  'posting',
                  'email_and_posting',
                  'pdf_delivery',
                  'pdf_delivery_and_posting',
                ])
                .nullable()
                .meta({
                  description:
                    '請求書送付方法。null を指定すると未設定になります。\n<ul>\n  <li>email: メール</li>\n  <li>posting: 郵送</li>\n  <li>email_and_posting: メールと郵送</li>\n  <li>pdf_delivery: メール（PDFファイル添付）</li>\n  <li>pdf_delivery_and_posting: メール（PDFファイル添付）と郵送</li>\n</ul>\n',
                  examples: ['posting'],
                })
                .exactOptional(),
            })
            .meta({ description: '請求書送付方法の設定。' })
            .exactOptional(),
          partner_bank_account_attributes: z
            .object({
              bank_name: z
                .string()
                .meta({ description: '銀行名。', examples: ['freee銀行'] })
                .exactOptional(),
              bank_name_kana: z
                .string()
                .meta({ description: '銀行名（カナ）。', examples: ['フリーギンコウ'] })
                .exactOptional(),
              bank_code: z
                .string()
                .meta({
                  description: '銀行コード（4 桁の統一金融機関コード）。',
                  examples: ['0001'],
                })
                .exactOptional(),
              branch_name: z
                .string()
                .meta({ description: '支店名。', examples: ['銀座支店'] })
                .exactOptional(),
              branch_kana: z
                .string()
                .meta({ description: '支店名（カナ）。', examples: ['ギンザシテン'] })
                .exactOptional(),
              branch_code: z
                .string()
                .meta({ description: '支店番号（3 桁）。', examples: ['101'] })
                .exactOptional(),
              account_type: z
                .string()
                .meta({
                  description:
                    '口座種別。指定しない場合は ordinary になります。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
                  examples: ['ordinary'],
                })
                .exactOptional(),
              account_number: z
                .string()
                .meta({ description: '口座番号。', examples: ['1010101'] })
                .exactOptional(),
              long_account_name: z
                .string()
                .meta({ description: '受取人名。', examples: ['freee太郎'] })
                .exactOptional(),
              account_name: z
                .string()
                .meta({
                  description: '受取人名（カナ）。全銀フォーマットで送信する際に使用されます。',
                  examples: ['フリータロウ'],
                })
                .exactOptional(),
            })
            .meta({ description: '銀行口座情報（この取引先の受取口座）。' })
            .exactOptional(),
          payment_term_attributes: z
            .object({
              cutoff_day: z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(32n))
                .meta({
                  description:
                    '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                  examples: [15],
                })
                .exactOptional(),
              additional_months: z.coerce
                .bigint()
                .pipe(z.int64().min(0n).max(6n))
                .meta({
                  description:
                    '支払月。締め日から数えて何ヶ月後に支払うか。当月を指定する場合は 0 を指定してください。',
                  examples: [1],
                })
                .exactOptional(),
              fixed_day: z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(32n))
                .meta({
                  description:
                    '支払日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                  examples: [32],
                })
                .exactOptional(),
            })
            .meta({
              description:
                '支払期日設定。この取引先への支払日を締め日基準で計算するための設定。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day を組み合わせて指定します。',
            })
            .exactOptional(),
          invoice_payment_term_attributes: z
            .object({
              cutoff_day: z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(32n))
                .meta({
                  description:
                    '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                  examples: [15],
                })
                .exactOptional(),
              additional_months: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0).max(6),
                )
                .meta({
                  description:
                    '入金月。締め日から数えて何ヶ月後に入金されるか。当月を指定する場合は 0 を指定してください。',
                  examples: [1],
                })
                .exactOptional(),
              fixed_day: z.coerce
                .bigint()
                .pipe(z.int64().min(1n).max(32n))
                .meta({
                  description:
                    '入金日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                  examples: [32],
                })
                .exactOptional(),
            })
            .meta({
              description:
                '請求の入金期日設定。この取引先からの入金日を締め日基準で計算するための設定。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。',
            })
            .exactOptional(),
        })
        .meta({
          description:
            '取引先作成のリクエストパラメータ。POST /api/1/partners のリクエストボディ。',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/partners/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/partners/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
      }),
    ),
    sValidator('json', PartnerUpdateParamsSchema),
    sValidator(
      'form',
      z
        .object({
          company_id: z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .meta({ description: '事業所ID。取引先が属する事業所を指定します。', examples: [1] }),
          name: z
            .string()
            .max(255)
            .meta({
              description: '取引先名 (255 文字以内、事業所内で重複不可)。',
              examples: ['新しい取引先'],
            }),
          available: z
            .stringbool()
            .meta({
              description:
                '使用可能フラグ。false を指定すると Web 画面の入力候補として表示されなくなります（取引先自体は削除されません）。\n<ul>\n  <li>true: 使用可能</li>\n  <li>false: 使用停止</li>\n</ul>\n',
              examples: [false],
            })
            .exactOptional(),
          shortcut1: z
            .string()
            .max(255)
            .meta({
              description: 'ショートカット1 (255 文字以内)。取引先検索用の任意キーワード。',
              examples: ['NEWPARTNER'],
            })
            .exactOptional(),
          shortcut2: z
            .string()
            .max(255)
            .meta({
              description: 'ショートカット2 (255 文字以内)。shortcut1 と併用可能な補助キーワード。',
              examples: ['502'],
            })
            .exactOptional(),
          org_code: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z.coerce
                .bigint()
                .pipe(z.union([z.literal(1n), z.literal(2n)]))
                .nullable()
                .meta({
                  description:
                    '事業所種別。null を指定すると未設定に戻ります。\n<ul>\n  <li>null: 未設定</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
                  examples: [1],
                }),
            )
            .exactOptional(),
          country_code: z
            .enum(['JP', 'ZZ'])
            .meta({
              description:
                '地域。指定しない場合は JP になります。\n<ul>\n  <li>JP: 国内</li>\n  <li>ZZ: 国外</li>\n</ul>\n',
              examples: ['JP'],
            })
            .exactOptional(),
          long_name: z
            .string()
            .max(255)
            .meta({
              description: '正式名称（255 文字以内）。取引先の正式な法人・屋号名称。',
              examples: ['株式会社ABC商店'],
            })
            .exactOptional(),
          name_kana: z
            .string()
            .max(255)
            .meta({
              description: 'カナ名称（255 文字以内）。取引先名の全角カナ表記。',
              examples: ['エービーシーショウテン'],
            })
            .exactOptional(),
          default_title: z
            .string()
            .meta({
              description: '敬称。御中、様、(空白) の 3 つから選択します。',
              examples: ['御中'],
            })
            .exactOptional(),
          phone: z
            .string()
            .meta({
              description: '電話番号。フォーマット制約はありません。',
              examples: ['03-1234-5678'],
            })
            .exactOptional(),
          contact_name: z
            .string()
            .max(255)
            .meta({ description: '担当者 氏名 (255 文字以内)。', examples: ['freee太郎'] })
            .exactOptional(),
          email: z
            .string()
            .max(255)
            .meta({
              description: '担当者 メールアドレス (255 文字以内)。',
              examples: ['contact@example.com'],
            })
            .exactOptional(),
          payer_walletable_id: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n))
                .nullable()
                .meta({
                  description:
                    "振込元口座ID（一括振込ファイル用）。walletable の type が 'bank_account' の口座 ID のみ指定できます。未設定にする場合は null。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。",
                  examples: [1],
                }),
            )
            .exactOptional(),
          transfer_fee_handling_side: z
            .enum(['payer', 'payee'])
            .meta({
              description:
                '振込手数料負担（一括振込ファイル用）。指定しない場合は payer になります。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。\n<ul>\n  <li>payer: 振込元（当方）負担</li>\n  <li>payee: 振込先（先方）負担</li>\n</ul>\n',
              examples: ['payer'],
            })
            .exactOptional(),
          qualified_invoice_issuer: z
            .stringbool()
            .meta({
              description:
                'インボイス制度適格請求書発行事業者フラグ。\n<ul>\n  <li>true: 適格請求書発行事業者</li>\n  <li>false: 非対象事業者</li>\n</ul>\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
              examples: [false],
            })
            .exactOptional(),
          invoice_registration_number: z
            .string()
            .regex(/^T?[1-9][0-9]{12}$/)
            .min(13)
            .max(14)
            .nullable()
            .meta({
              description:
                'インボイス制度適格請求書発行事業者登録番号。先頭 T + 数字 13 桁の固定 14 文字（先頭 T なしの数字 13 桁も許容）。\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
              examples: ['T1000000000001'],
            })
            .exactOptional(),
          address_attributes: z
            .object({
              zipcode: z
                .string()
                .max(8)
                .meta({
                  description: '郵便番号（ハイフン含む可、8 文字以内）。',
                  examples: ['000-0000'],
                })
                .exactOptional(),
              prefecture_code: z.coerce
                .bigint()
                .pipe(z.int64().min(-1n).max(46n))
                .meta({
                  description:
                    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
                  examples: [4],
                })
                .exactOptional(),
              street_name1: z
                .string()
                .max(255)
                .meta({
                  description: '市区町村・番地（255 文字以内）。',
                  examples: ['千代田区丸の内1-1-1'],
                })
                .exactOptional(),
              street_name2: z
                .string()
                .max(255)
                .meta({
                  description: '建物名・部屋番号など（255 文字以内）。',
                  examples: ['freeeビル 10F'],
                })
                .exactOptional(),
            })
            .meta({
              description: '住所情報。指定した属性のみ更新されます（省略した属性は既存値を維持）。',
            })
            .exactOptional(),
          partner_doc_setting_attributes: z
            .object({
              sending_method: z
                .enum([
                  'email',
                  'posting',
                  'email_and_posting',
                  'pdf_delivery',
                  'pdf_delivery_and_posting',
                ])
                .nullable()
                .meta({
                  description:
                    '請求書送付方法。null を指定すると未設定になります。\n<ul>\n  <li>email: メール</li>\n  <li>posting: 郵送</li>\n  <li>email_and_posting: メールと郵送</li>\n  <li>pdf_delivery: メール（PDFファイル添付）</li>\n  <li>pdf_delivery_and_posting: メール（PDFファイル添付）と郵送</li>\n</ul>\n',
                  examples: ['posting'],
                })
                .exactOptional(),
            })
            .meta({ description: '請求書送付方法の設定。' })
            .exactOptional(),
          partner_bank_account_attributes: z
            .object({
              bank_name: z
                .string()
                .meta({ description: '銀行名。', examples: ['freee銀行'] })
                .exactOptional(),
              bank_name_kana: z
                .string()
                .meta({ description: '銀行名（カナ）。', examples: ['フリーギンコウ'] })
                .exactOptional(),
              bank_code: z
                .string()
                .meta({
                  description: '銀行コード（4 桁の統一金融機関コード）。',
                  examples: ['0001'],
                })
                .exactOptional(),
              branch_name: z
                .string()
                .meta({ description: '支店名。', examples: ['銀座支店'] })
                .exactOptional(),
              branch_kana: z
                .string()
                .meta({ description: '支店名（カナ）。', examples: ['ギンザシテン'] })
                .exactOptional(),
              branch_code: z
                .string()
                .meta({ description: '支店番号（3 桁）。', examples: ['101'] })
                .exactOptional(),
              account_type: z
                .string()
                .meta({
                  description:
                    '口座種別。指定しない場合は既存値を維持します（空文字は ordinary で置き換わります）。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
                  examples: ['ordinary'],
                })
                .exactOptional(),
              account_number: z
                .string()
                .meta({ description: '口座番号。', examples: ['1010101'] })
                .exactOptional(),
              long_account_name: z
                .string()
                .meta({ description: '受取人名。', examples: ['freee太郎'] })
                .exactOptional(),
              account_name: z
                .string()
                .meta({
                  description: '受取人名（カナ）。全銀フォーマットで送信する際に使用されます。',
                  examples: ['フリータロウ'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                '銀行口座情報（この取引先の受取口座）。指定した属性のみ更新されます。account_type に空文字を指定した場合は ordinary で置き換わる点に注意してください。',
            })
            .exactOptional(),
          payment_term_attributes: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .object({
                  cutoff_day: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n).max(32n))
                    .meta({
                      description:
                        '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                      examples: [15],
                    })
                    .exactOptional(),
                  additional_months: z.coerce
                    .bigint()
                    .pipe(z.int64().min(0n).max(6n))
                    .meta({
                      description:
                        '支払月。締め日から数えて何ヶ月後に支払うか。当月を指定する場合は 0 を指定してください。',
                      examples: [1],
                    })
                    .exactOptional(),
                  fixed_day: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n).max(32n))
                    .meta({
                      description:
                        '支払日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                      examples: [32],
                    })
                    .exactOptional(),
                })
                .nullable()
                .meta({
                  description:
                    '支払期日設定。null を指定すると期日設定を未設定に戻します。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります（一部だけの更新はできません）。',
                }),
            )
            .exactOptional(),
          invoice_payment_term_attributes: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .object({
                  cutoff_day: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n).max(32n))
                    .meta({
                      description:
                        '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                      examples: [15],
                    })
                    .exactOptional(),
                  additional_months: z.coerce
                    .bigint()
                    .pipe(z.int64().min(0n).max(6n))
                    .meta({
                      description:
                        '入金月。締め日から数えて何ヶ月後に入金されるか。当月を指定する場合は 0 を指定してください。',
                      examples: [1],
                    })
                    .exactOptional(),
                  fixed_day: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n).max(32n))
                    .meta({
                      description:
                        '入金日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                      examples: [32],
                    })
                    .exactOptional(),
                })
                .nullable()
                .meta({
                  description:
                    '請求の入金期日設定。null を指定すると期日設定を未設定に戻します。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります。',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '取引先更新のリクエストパラメータ。PUT /api/1/partners/{id} および PUT /api/1/partners/code/{code} のリクエストボディ。PATCH 相当の挙動をするため、リクエストに含まれていない属性は既存値が維持されます（payment_term_attributes / invoice_payment_term_attributes のみ null 指定で未設定に戻せます）。',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/partners/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/partners/code/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['code001'] }) })),
    sValidator('json', PartnerUpdateParamsSchema),
    sValidator(
      'form',
      z
        .object({
          company_id: z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .meta({ description: '事業所ID。取引先が属する事業所を指定します。', examples: [1] }),
          name: z
            .string()
            .max(255)
            .meta({
              description: '取引先名 (255 文字以内、事業所内で重複不可)。',
              examples: ['新しい取引先'],
            }),
          available: z
            .stringbool()
            .meta({
              description:
                '使用可能フラグ。false を指定すると Web 画面の入力候補として表示されなくなります（取引先自体は削除されません）。\n<ul>\n  <li>true: 使用可能</li>\n  <li>false: 使用停止</li>\n</ul>\n',
              examples: [false],
            })
            .exactOptional(),
          shortcut1: z
            .string()
            .max(255)
            .meta({
              description: 'ショートカット1 (255 文字以内)。取引先検索用の任意キーワード。',
              examples: ['NEWPARTNER'],
            })
            .exactOptional(),
          shortcut2: z
            .string()
            .max(255)
            .meta({
              description: 'ショートカット2 (255 文字以内)。shortcut1 と併用可能な補助キーワード。',
              examples: ['502'],
            })
            .exactOptional(),
          org_code: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z.coerce
                .bigint()
                .pipe(z.union([z.literal(1n), z.literal(2n)]))
                .nullable()
                .meta({
                  description:
                    '事業所種別。null を指定すると未設定に戻ります。\n<ul>\n  <li>null: 未設定</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
                  examples: [1],
                }),
            )
            .exactOptional(),
          country_code: z
            .enum(['JP', 'ZZ'])
            .meta({
              description:
                '地域。指定しない場合は JP になります。\n<ul>\n  <li>JP: 国内</li>\n  <li>ZZ: 国外</li>\n</ul>\n',
              examples: ['JP'],
            })
            .exactOptional(),
          long_name: z
            .string()
            .max(255)
            .meta({
              description: '正式名称（255 文字以内）。取引先の正式な法人・屋号名称。',
              examples: ['株式会社ABC商店'],
            })
            .exactOptional(),
          name_kana: z
            .string()
            .max(255)
            .meta({
              description: 'カナ名称（255 文字以内）。取引先名の全角カナ表記。',
              examples: ['エービーシーショウテン'],
            })
            .exactOptional(),
          default_title: z
            .string()
            .meta({
              description: '敬称。御中、様、(空白) の 3 つから選択します。',
              examples: ['御中'],
            })
            .exactOptional(),
          phone: z
            .string()
            .meta({
              description: '電話番号。フォーマット制約はありません。',
              examples: ['03-1234-5678'],
            })
            .exactOptional(),
          contact_name: z
            .string()
            .max(255)
            .meta({ description: '担当者 氏名 (255 文字以内)。', examples: ['freee太郎'] })
            .exactOptional(),
          email: z
            .string()
            .max(255)
            .meta({
              description: '担当者 メールアドレス (255 文字以内)。',
              examples: ['contact@example.com'],
            })
            .exactOptional(),
          payer_walletable_id: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n))
                .nullable()
                .meta({
                  description:
                    "振込元口座ID（一括振込ファイル用）。walletable の type が 'bank_account' の口座 ID のみ指定できます。未設定にする場合は null。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。",
                  examples: [1],
                }),
            )
            .exactOptional(),
          transfer_fee_handling_side: z
            .enum(['payer', 'payee'])
            .meta({
              description:
                '振込手数料負担（一括振込ファイル用）。指定しない場合は payer になります。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。\n<ul>\n  <li>payer: 振込元（当方）負担</li>\n  <li>payee: 振込先（先方）負担</li>\n</ul>\n',
              examples: ['payer'],
            })
            .exactOptional(),
          qualified_invoice_issuer: z
            .stringbool()
            .meta({
              description:
                'インボイス制度適格請求書発行事業者フラグ。\n<ul>\n  <li>true: 適格請求書発行事業者</li>\n  <li>false: 非対象事業者</li>\n</ul>\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
              examples: [false],
            })
            .exactOptional(),
          invoice_registration_number: z
            .string()
            .regex(/^T?[1-9][0-9]{12}$/)
            .min(13)
            .max(14)
            .nullable()
            .meta({
              description:
                'インボイス制度適格請求書発行事業者登録番号。先頭 T + 数字 13 桁の固定 14 文字（先頭 T なしの数字 13 桁も許容）。\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
              examples: ['T1000000000001'],
            })
            .exactOptional(),
          address_attributes: z
            .object({
              zipcode: z
                .string()
                .max(8)
                .meta({
                  description: '郵便番号（ハイフン含む可、8 文字以内）。',
                  examples: ['000-0000'],
                })
                .exactOptional(),
              prefecture_code: z.coerce
                .bigint()
                .pipe(z.int64().min(-1n).max(46n))
                .meta({
                  description:
                    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
                  examples: [4],
                })
                .exactOptional(),
              street_name1: z
                .string()
                .max(255)
                .meta({
                  description: '市区町村・番地（255 文字以内）。',
                  examples: ['千代田区丸の内1-1-1'],
                })
                .exactOptional(),
              street_name2: z
                .string()
                .max(255)
                .meta({
                  description: '建物名・部屋番号など（255 文字以内）。',
                  examples: ['freeeビル 10F'],
                })
                .exactOptional(),
            })
            .meta({
              description: '住所情報。指定した属性のみ更新されます（省略した属性は既存値を維持）。',
            })
            .exactOptional(),
          partner_doc_setting_attributes: z
            .object({
              sending_method: z
                .enum([
                  'email',
                  'posting',
                  'email_and_posting',
                  'pdf_delivery',
                  'pdf_delivery_and_posting',
                ])
                .nullable()
                .meta({
                  description:
                    '請求書送付方法。null を指定すると未設定になります。\n<ul>\n  <li>email: メール</li>\n  <li>posting: 郵送</li>\n  <li>email_and_posting: メールと郵送</li>\n  <li>pdf_delivery: メール（PDFファイル添付）</li>\n  <li>pdf_delivery_and_posting: メール（PDFファイル添付）と郵送</li>\n</ul>\n',
                  examples: ['posting'],
                })
                .exactOptional(),
            })
            .meta({ description: '請求書送付方法の設定。' })
            .exactOptional(),
          partner_bank_account_attributes: z
            .object({
              bank_name: z
                .string()
                .meta({ description: '銀行名。', examples: ['freee銀行'] })
                .exactOptional(),
              bank_name_kana: z
                .string()
                .meta({ description: '銀行名（カナ）。', examples: ['フリーギンコウ'] })
                .exactOptional(),
              bank_code: z
                .string()
                .meta({
                  description: '銀行コード（4 桁の統一金融機関コード）。',
                  examples: ['0001'],
                })
                .exactOptional(),
              branch_name: z
                .string()
                .meta({ description: '支店名。', examples: ['銀座支店'] })
                .exactOptional(),
              branch_kana: z
                .string()
                .meta({ description: '支店名（カナ）。', examples: ['ギンザシテン'] })
                .exactOptional(),
              branch_code: z
                .string()
                .meta({ description: '支店番号（3 桁）。', examples: ['101'] })
                .exactOptional(),
              account_type: z
                .string()
                .meta({
                  description:
                    '口座種別。指定しない場合は既存値を維持します（空文字は ordinary で置き換わります）。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
                  examples: ['ordinary'],
                })
                .exactOptional(),
              account_number: z
                .string()
                .meta({ description: '口座番号。', examples: ['1010101'] })
                .exactOptional(),
              long_account_name: z
                .string()
                .meta({ description: '受取人名。', examples: ['freee太郎'] })
                .exactOptional(),
              account_name: z
                .string()
                .meta({
                  description: '受取人名（カナ）。全銀フォーマットで送信する際に使用されます。',
                  examples: ['フリータロウ'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                '銀行口座情報（この取引先の受取口座）。指定した属性のみ更新されます。account_type に空文字を指定した場合は ordinary で置き換わる点に注意してください。',
            })
            .exactOptional(),
          payment_term_attributes: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .object({
                  cutoff_day: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n).max(32n))
                    .meta({
                      description:
                        '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                      examples: [15],
                    })
                    .exactOptional(),
                  additional_months: z.coerce
                    .bigint()
                    .pipe(z.int64().min(0n).max(6n))
                    .meta({
                      description:
                        '支払月。締め日から数えて何ヶ月後に支払うか。当月を指定する場合は 0 を指定してください。',
                      examples: [1],
                    })
                    .exactOptional(),
                  fixed_day: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n).max(32n))
                    .meta({
                      description:
                        '支払日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                      examples: [32],
                    })
                    .exactOptional(),
                })
                .nullable()
                .meta({
                  description:
                    '支払期日設定。null を指定すると期日設定を未設定に戻します。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります（一部だけの更新はできません）。',
                }),
            )
            .exactOptional(),
          invoice_payment_term_attributes: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .object({
                  cutoff_day: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n).max(32n))
                    .meta({
                      description:
                        '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                      examples: [15],
                    })
                    .exactOptional(),
                  additional_months: z.coerce
                    .bigint()
                    .pipe(z.int64().min(0n).max(6n))
                    .meta({
                      description:
                        '入金月。締め日から数えて何ヶ月後に入金されるか。当月を指定する場合は 0 を指定してください。',
                      examples: [1],
                    })
                    .exactOptional(),
                  fixed_day: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n).max(32n))
                    .meta({
                      description:
                        '入金日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                      examples: [32],
                    })
                    .exactOptional(),
                })
                .nullable()
                .meta({
                  description:
                    '請求の入金期日設定。null を指定すると期日設定を未設定に戻します。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります。',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '取引先更新のリクエストパラメータ。PUT /api/1/partners/{id} および PUT /api/1/partners/code/{code} のリクエストボディ。PATCH 相当の挙動をするため、リクエストに含まれていない属性は既存値が維持されます（payment_term_attributes / invoice_payment_term_attributes のみ null 指定で未設定に戻せます）。',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/partners/upsert_by_code',
    sValidator(
      'json',
      z
        .object({
          code: z
            .string()
            .max(255)
            .meta({
              description:
                '取引先コード。upsert のキーになります。事業所内で重複不可。事業所設定で「取引先コードの利用」が有効になっている必要があります。',
              examples: ['code001'],
            }),
          company_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n))
            .meta({ description: '事業所ID。upsert 先の事業所を指定します。', examples: [1] }),
          partner: z
            .object({
              name: z
                .string()
                .max(255)
                .meta({
                  description: '取引先名 (255 文字以内、事業所内で重複不可)。',
                  examples: ['新しい取引先'],
                }),
              available: z
                .boolean()
                .meta({
                  description:
                    '使用可能フラグ。更新経路でのみ有効。\n<ul>\n  <li>true: 使用可能</li>\n  <li>false: 使用停止</li>\n</ul>\n',
                  examples: [false],
                })
                .exactOptional(),
              shortcut1: z
                .string()
                .max(255)
                .meta({
                  description: 'ショートカット1 (255 文字以内)。取引先検索用の任意キーワード。',
                  examples: ['NEWPARTNER'],
                })
                .exactOptional(),
              shortcut2: z
                .string()
                .max(255)
                .meta({
                  description:
                    'ショートカット2 (255 文字以内)。shortcut1 と併用可能な補助キーワード。',
                  examples: ['502'],
                })
                .exactOptional(),
              org_code: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.union([z.literal(1n), z.literal(2n)]))
                .nullable()
                .meta({
                  description:
                    '事業所種別。null を指定すると未設定になります。\n<ul>\n  <li>null: 未設定</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
                  examples: [1],
                })
                .exactOptional(),
              country_code: z
                .enum(['JP', 'ZZ'])
                .meta({
                  description:
                    '地域。指定しない場合は JP になります。\n<ul>\n  <li>JP: 国内</li>\n  <li>ZZ: 国外</li>\n</ul>\n',
                  examples: ['JP'],
                })
                .exactOptional(),
              long_name: z
                .string()
                .max(255)
                .meta({
                  description: '正式名称（255 文字以内）。取引先の正式な法人・屋号名称。',
                  examples: ['株式会社ABC商店'],
                })
                .exactOptional(),
              name_kana: z
                .string()
                .max(255)
                .meta({
                  description: 'カナ名称（255 文字以内）。取引先名の全角カナ表記。',
                  examples: ['エービーシーショウテン'],
                })
                .exactOptional(),
              default_title: z
                .string()
                .meta({
                  description: '敬称。御中、様、(空白) の 3 つから選択します。',
                  examples: ['御中'],
                })
                .exactOptional(),
              phone: z
                .string()
                .meta({
                  description: '電話番号。フォーマット制約はありません。',
                  examples: ['03-1234-5678'],
                })
                .exactOptional(),
              contact_name: z
                .string()
                .max(255)
                .meta({ description: '担当者 氏名 (255 文字以内)。', examples: ['freee太郎'] })
                .exactOptional(),
              email: z
                .string()
                .max(255)
                .meta({
                  description: '担当者 メールアドレス (255 文字以内)。',
                  examples: ['contact@example.com'],
                })
                .exactOptional(),
              payer_walletable_id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(1n))
                .nullable()
                .meta({
                  description:
                    "振込元口座ID（一括振込ファイル用）。walletable の type が 'bank_account' の口座 ID のみ指定できます。未設定にする場合は null。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。",
                  examples: [1],
                })
                .exactOptional(),
              transfer_fee_handling_side: z
                .enum(['payer', 'payee'])
                .meta({
                  description:
                    '振込手数料負担（一括振込ファイル用）。指定しない場合は payer になります。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。\n<ul>\n  <li>payer: 振込元（当方）負担</li>\n  <li>payee: 振込先（先方）負担</li>\n</ul>\n',
                  examples: ['payer'],
                })
                .exactOptional(),
              qualified_invoice_issuer: z
                .boolean()
                .meta({
                  description:
                    'インボイス制度適格請求書発行事業者フラグ。\n<ul>\n  <li>true: 適格請求書発行事業者</li>\n  <li>false: 非対象事業者</li>\n</ul>\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
                  examples: [false],
                })
                .exactOptional(),
              invoice_registration_number: z
                .string()
                .regex(/^T?[1-9][0-9]{12}$/)
                .min(13)
                .max(14)
                .nullable()
                .meta({
                  description:
                    'インボイス制度適格請求書発行事業者登録番号。先頭 T + 数字 13 桁の固定 14 文字（先頭 T なしの数字 13 桁も許容）。\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
                  examples: ['T1000000000001'],
                })
                .exactOptional(),
              address_attributes: z
                .object({
                  zipcode: z
                    .string()
                    .max(8)
                    .meta({
                      description: '郵便番号（ハイフン含む可、8 文字以内）。',
                      examples: ['000-0000'],
                    })
                    .exactOptional(),
                  prefecture_code: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(-1n).max(46n))
                    .meta({
                      description:
                        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
                      examples: [4],
                    })
                    .exactOptional(),
                  street_name1: z
                    .string()
                    .max(255)
                    .meta({
                      description: '市区町村・番地（255 文字以内）。',
                      examples: ['千代田区丸の内1-1-1'],
                    })
                    .exactOptional(),
                  street_name2: z
                    .string()
                    .max(255)
                    .meta({
                      description: '建物名・部屋番号など（255 文字以内）。',
                      examples: ['freeeビル 10F'],
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    '住所情報。更新経路では指定した属性のみ上書きし、省略した属性は既存値を維持します。',
                })
                .exactOptional(),
              partner_doc_setting_attributes: z
                .object({
                  sending_method: z
                    .enum([
                      'email',
                      'posting',
                      'email_and_posting',
                      'pdf_delivery',
                      'pdf_delivery_and_posting',
                    ])
                    .nullable()
                    .meta({
                      description:
                        '請求書送付方法。null を指定すると未設定になります。\n<ul>\n  <li>email: メール</li>\n  <li>posting: 郵送</li>\n  <li>email_and_posting: メールと郵送</li>\n  <li>pdf_delivery: メール（PDFファイル添付）</li>\n  <li>pdf_delivery_and_posting: メール（PDFファイル添付）と郵送</li>\n</ul>\n',
                      examples: ['posting'],
                    })
                    .exactOptional(),
                })
                .meta({ description: '請求書送付方法の設定。' })
                .exactOptional(),
              partner_bank_account_attributes: z
                .object({
                  bank_name: z
                    .string()
                    .meta({ description: '銀行名。', examples: ['freee銀行'] })
                    .exactOptional(),
                  bank_name_kana: z
                    .string()
                    .meta({ description: '銀行名（カナ）。', examples: ['フリーギンコウ'] })
                    .exactOptional(),
                  bank_code: z
                    .string()
                    .meta({
                      description: '銀行コード（4 桁の統一金融機関コード）。',
                      examples: ['0001'],
                    })
                    .exactOptional(),
                  branch_name: z
                    .string()
                    .meta({ description: '支店名。', examples: ['銀座支店'] })
                    .exactOptional(),
                  branch_kana: z
                    .string()
                    .meta({ description: '支店名（カナ）。', examples: ['ギンザシテン'] })
                    .exactOptional(),
                  branch_code: z
                    .string()
                    .meta({ description: '支店番号（3 桁）。', examples: ['101'] })
                    .exactOptional(),
                  account_type: z
                    .enum(['ordinary', 'checking', 'earmarked', 'savings', 'other'])
                    .meta({
                      description:
                        '口座種別。指定しない場合は ordinary になります（更新経路では既存値を維持、空文字は ordinary で置き換わり）。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
                      examples: ['ordinary'],
                    })
                    .exactOptional(),
                  account_number: z
                    .string()
                    .meta({ description: '口座番号。', examples: ['1010101'] })
                    .exactOptional(),
                  long_account_name: z
                    .string()
                    .meta({ description: '受取人名。', examples: ['freee太郎'] })
                    .exactOptional(),
                  account_name: z
                    .string()
                    .meta({
                      description: '受取人名（カナ）。全銀フォーマットで送信する際に使用されます。',
                      examples: ['フリータロウ'],
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    '銀行口座情報（この取引先の受取口座）。更新経路では指定した属性のみ上書きし、省略した属性は既存値を維持します。account_type に空文字を指定した場合は ordinary で置き換わる点に注意してください。',
                })
                .exactOptional(),
              payment_term_attributes: z
                .object({
                  cutoff_day: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(1n).max(32n))
                    .meta({
                      description:
                        '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                      examples: [15],
                    })
                    .exactOptional(),
                  additional_months: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n).max(6n))
                    .meta({
                      description:
                        '支払月。締め日から数えて何ヶ月後に支払うか。当月を指定する場合は 0 を指定してください。',
                      examples: [1],
                    })
                    .exactOptional(),
                  fixed_day: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(1n).max(32n))
                    .meta({
                      description:
                        '支払日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                      examples: [32],
                    })
                    .exactOptional(),
                })
                .nullable()
                .meta({
                  description:
                    '支払期日設定。更新経路では null を指定すると期日設定を未設定に戻せます。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります。',
                })
                .exactOptional(),
              invoice_payment_term_attributes: z
                .object({
                  cutoff_day: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(1n).max(32n))
                    .meta({
                      description:
                        '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                      examples: [15],
                    })
                    .exactOptional(),
                  additional_months: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(0n).max(6n))
                    .meta({
                      description:
                        '入金月。締め日から数えて何ヶ月後に入金されるか。当月を指定する場合は 0 を指定してください。',
                      examples: [1],
                    })
                    .exactOptional(),
                  fixed_day: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64().min(1n).max(32n))
                    .meta({
                      description:
                        '入金日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                      examples: [32],
                    })
                    .exactOptional(),
                })
                .nullable()
                .meta({
                  description:
                    '請求の入金期日設定。更新経路では null を指定すると期日設定を未設定に戻せます。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります。',
                })
                .exactOptional(),
            })
            .meta({
              description:
                '取引先の属性。更新経路では PATCH 相当の挙動で、指定した属性のみ既存値を上書きします（payment_term_attributes / invoice_payment_term_attributes のみ null 指定で未設定に戻せます）。作成経路（該当 code が存在しない場合）では、name 以外の属性は省略時にデフォルト値になります。',
            }),
        })
        .meta({
          description:
            '取引先 upsert のリクエストパラメータ。PUT /api/1/partners/upsert_by_code のリクエストボディ。code をキーに既存レコードを更新し、存在しない場合は新規作成します。partner オブジェクト内で code を指定することはできず、URL 直下の code のみが有効です。',
        }),
    ),
    sValidator(
      'form',
      Paths1api111partners1upsertByCodePutRequestBodyContentApplication1jsonSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/forms/selectables',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        includes: z.literal('account_item').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/account_items/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/account_items/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', AccountItemUpdateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        account_item: z.object({
          name: z
            .string()
            .max(30)
            .meta({
              description:
                '勘定科目名 (30文字以内)\n口座に紐付かない勘定科目の更新時は必須です。\n口座に紐付く勘定科目の更新時は指定することができません。\n',
              examples: ['新しい勘定科目'],
            })
            .exactOptional(),
          shortcut: z
            .string()
            .max(20)
            .meta({ description: 'ショートカット1 (20文字以内)', examples: ['NEWACCOUNTITEM'] })
            .exactOptional(),
          shortcut_num: z
            .string()
            .max(20)
            .meta({ description: 'ショートカット2 (20文字以内)', examples: ['999'] })
            .exactOptional(),
          code: z
            .string()
            .regex(/^[0-9a-zA-Z_-]+$/)
            .max(20)
            .meta({
              description:
                '勘定科目コード (20文字以内)。半角英数字・ハイフン・アンダースコアのみ利用できます。事業所の設定で勘定科目コードを使用する設定にしている場合のみ有効で、設定が無効の場合は指定しても無視されます。',
              examples: ['999'],
            })
            .exactOptional(),
          tax_code: z.coerce
            .bigint()
            .pipe(z.int64().min(0n).max(2147483647n))
            .meta({
              description: '税区分コード 指定できるコードは本APIの注意点をご確認ください。',
              examples: [1],
            }),
          group_name: z
            .string()
            .meta({
              description:
                '決算書表示名（小カテゴリー） Selectablesフォーム用選択項目情報エンドポイント(account_groups.name)で取得可能です',
              examples: ['その他預金'],
            }),
          account_category_id: z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .meta({
              description:
                '勘定科目カテゴリーID Selectablesフォーム用選択項目情報エンドポイント(account_groups.account_category_id)で取得可能です',
              examples: [1],
            }),
          corresponding_income_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: '収入取引相手勘定科目ID', examples: [1] }),
          corresponding_expense_id: z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .meta({ description: '支出取引相手勘定科目ID', examples: [1] }),
          accumulated_dep_account_item_id: z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .meta({ description: '減価償却累計額勘定科目ID（法人のみ利用可能）', examples: [1] })
            .exactOptional(),
          searchable: z.coerce
            .bigint()
            .pipe(z.int64().min(2n).max(3n))
            .meta({
              description:
                '検索可能:2, 検索不可：3(登録時未指定の場合は2で登録されます。更新時未指定の場合はsearchableは変更されません。)',
              examples: [2],
            })
            .exactOptional(),
          items: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  id: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n))
                    .meta({ description: '品目ID', examples: [1] })
                    .exactOptional(),
                }),
              ),
            )
            .meta({ description: '勘定科目に紐付ける品目の一覧' })
            .exactOptional(),
          partners: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  id: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n))
                    .meta({ description: '取引先ID', examples: [1] })
                    .exactOptional(),
                }),
              ),
            )
            .meta({ description: '勘定科目に紐付ける取引先の一覧' })
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/account_items/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/account_items',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        base_date: z.string().exactOptional(),
        start_update_date: z.string().exactOptional(),
        end_update_date: z.string().exactOptional(),
        keyword: z.string().max(255).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/account_items',
    sValidator('json', AccountItemCreateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        account_item: z.object({
          name: z
            .string()
            .max(30)
            .meta({ description: '勘定科目名 (30文字以内)', examples: ['新しい勘定科目'] }),
          shortcut: z
            .string()
            .max(20)
            .meta({ description: 'ショートカット1 (20文字以内)', examples: ['NEWACCOUNTITEM'] })
            .exactOptional(),
          shortcut_num: z
            .string()
            .max(20)
            .meta({ description: 'ショートカット2 (20文字以内)', examples: ['999'] })
            .exactOptional(),
          code: z
            .string()
            .regex(/^[0-9a-zA-Z_-]+$/)
            .max(20)
            .meta({
              description:
                '勘定科目コード (20文字以内)。半角英数字・ハイフン・アンダースコアのみ利用できます。事業所の設定で勘定科目コードを使用する設定にしている場合のみ有効で、設定が無効の場合は指定しても無視されます。',
              examples: ['999'],
            })
            .exactOptional(),
          tax_code: z.coerce
            .bigint()
            .pipe(z.int64().min(0n).max(2147483647n))
            .meta({
              description: '税区分コード 指定できるコードは本APIの注意点をご確認ください。',
              examples: [1],
            }),
          group_name: z
            .string()
            .meta({
              description:
                '決算書表示名（小カテゴリー） Selectablesフォーム用選択項目情報エンドポイント(account_groups.name)で取得可能です',
              examples: ['その他預金'],
            }),
          account_category_id: z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .meta({
              description:
                '勘定科目カテゴリーID Selectablesフォーム用選択項目情報エンドポイント(account_groups.account_category_id)で取得可能です',
              examples: [1],
            }),
          corresponding_income_id: z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .meta({ description: '収入取引相手勘定科目ID', examples: [1] }),
          corresponding_expense_id: z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .meta({ description: '支出取引相手勘定科目ID', examples: [1] }),
          accumulated_dep_account_item_id: z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .meta({ description: '減価償却累計額勘定科目ID（法人のみ利用可能）', examples: [1] })
            .exactOptional(),
          searchable: z.coerce
            .bigint()
            .pipe(z.int64().min(2n).max(3n))
            .meta({
              description:
                '検索可能:2, 検索不可：3(登録時未指定の場合は2で登録されます。更新時未指定の場合はsearchableは変更されません。)',
              examples: [2],
            })
            .exactOptional(),
          items: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  id: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n))
                    .meta({ description: '品目ID', examples: [1] })
                    .exactOptional(),
                }),
              ),
            )
            .meta({ description: '勘定科目に紐付ける品目の一覧' })
            .exactOptional(),
          partners: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  id: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n))
                    .meta({ description: '取引先ID', examples: [1] })
                    .exactOptional(),
                }),
              ),
            )
            .meta({ description: '勘定科目に紐付ける取引先の一覧' })
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/account_items/code/upsert',
    sValidator(
      'json',
      z.object({
        code: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .max(20)
          .meta({
            description:
              '勘定科目コード (20文字以内)。半角英数字・ハイフン・アンダースコアのみ利用できます。このコードをキーに勘定科目を検索し、一致する勘定科目が存在すれば更新、存在しなければ作成します。',
            examples: ['999'],
          }),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        account_item: z.object({
          name: z
            .string()
            .max(30)
            .meta({
              description:
                '勘定科目名 (30文字以内)\n口座に紐付かない勘定科目の更新時は必須です。\n口座に紐付く勘定科目の更新時は指定することができません。\n',
              examples: ['新しい勘定科目'],
            })
            .exactOptional(),
          shortcut: z
            .string()
            .max(20)
            .meta({ description: 'ショートカット1 (20文字以内)', examples: ['NEWACCOUNTITEM'] })
            .exactOptional(),
          shortcut_num: z
            .string()
            .max(20)
            .meta({ description: 'ショートカット2 (20文字以内)', examples: ['999'] })
            .exactOptional(),
          tax_code: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n).max(2147483647n))
            .meta({
              description: '税区分コード 指定できるコードは本APIの注意点をご確認ください。',
              examples: [1],
            }),
          group_name: z
            .string()
            .meta({
              description:
                '決算書表示名（小カテゴリー） Selectablesフォーム用選択項目情報エンドポイント(account_groups.name)で取得可能です',
              examples: ['その他預金'],
            }),
          account_category_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n))
            .meta({
              description:
                '勘定科目カテゴリーID Selectablesフォーム用選択項目情報エンドポイント(account_groups.account_category_id)で取得可能です',
              examples: [1],
            }),
          corresponding_income_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n))
            .meta({ description: '収入取引相手勘定科目ID', examples: [1] }),
          corresponding_expense_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n))
            .meta({ description: '支出取引相手勘定科目ID', examples: [1] }),
          accumulated_dep_account_item_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n))
            .meta({ description: '減価償却累計額勘定科目ID（法人のみ利用可能）', examples: [1] })
            .exactOptional(),
          searchable: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(2n).max(3n))
            .meta({
              description:
                '検索可能:2, 検索不可：3(登録時未指定の場合は2で登録されます。更新時未指定の場合はsearchableは変更されません。)',
              examples: [2],
            })
            .exactOptional(),
          items: z
            .array(
              z.object({
                id: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(1n))
                  .meta({ description: '品目ID', examples: [1] })
                  .exactOptional(),
              }),
            )
            .meta({ description: '勘定科目に紐付ける品目の一覧' })
            .exactOptional(),
          partners: z
            .array(
              z.object({
                id: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(1n))
                  .meta({ description: '取引先ID', examples: [1] })
                  .exactOptional(),
              }),
            )
            .meta({ description: '勘定科目に紐付ける取引先の一覧' })
            .exactOptional(),
        }),
      }),
    ),
    sValidator(
      'form',
      Paths1api111accountItems1code1upsertPutRequestBodyContentApplication1jsonSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/tags',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
        start_update_date: z
          .string()
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        end_update_date: z
          .string()
          .meta({ examples: ['2024-01-31'] })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64().min(0n).max(2147483647n))
          .meta({ examples: [0] })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(3000n))
          .meta({ examples: [50] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/tags',
    sValidator('json', TagParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description: '事業所ID。メモタグを作成・更新する対象の事業所を指定します。',
            examples: [1],
          }),
        name: z
          .string()
          .max(30)
          .meta({
            description:
              'メモタグ名 (30文字以内)。事業所内で重複できません。既に同名のメモタグが存在する場合は 400 エラーになります。',
            examples: ['プロジェクトA'],
          }),
        shortcut1: z
          .string()
          .max(20)
          .meta({
            description:
              'ショートカット１ (20文字以内)。Web画面などでメモタグを検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
            examples: ['PROJECTA'],
          })
          .exactOptional(),
        shortcut2: z
          .string()
          .max(20)
          .meta({
            description:
              'ショートカット２ (20文字以内)。Web画面などでメモタグを検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
            examples: ['101'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/tags/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [101] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/tags/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [101] }),
      }),
    ),
    sValidator('json', TagParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description: '事業所ID。メモタグを作成・更新する対象の事業所を指定します。',
            examples: [1],
          }),
        name: z
          .string()
          .max(30)
          .meta({
            description:
              'メモタグ名 (30文字以内)。事業所内で重複できません。既に同名のメモタグが存在する場合は 400 エラーになります。',
            examples: ['プロジェクトA'],
          }),
        shortcut1: z
          .string()
          .max(20)
          .meta({
            description:
              'ショートカット１ (20文字以内)。Web画面などでメモタグを検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
            examples: ['PROJECTA'],
          })
          .exactOptional(),
        shortcut2: z
          .string()
          .max(20)
          .meta({
            description:
              'ショートカット２ (20文字以内)。Web画面などでメモタグを検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
            examples: ['101'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/tags/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [101] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/sections',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
        start_update_date: z
          .string()
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        end_update_date: z
          .string()
          .meta({ examples: ['2024-01-31'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/sections',
    sValidator('json', SectionParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description: '事業所ID。部門を作成・更新する対象の事業所を指定します。',
            examples: [1],
          }),
        name: z
          .string()
          .max(30)
          .meta({
            description:
              '部門名 (30文字以内)。事業所内で重複できません。既に同名の部門が存在する場合は 400 エラーになります。',
            examples: ['開発部門'],
          }),
        long_name: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              '部門の正式名称 (255文字以内)。作成時に省略した場合は未設定（null）になります。更新時に省略した場合は現在の値を維持し、null を指定した場合は未設定に更新します。',
            examples: ['開発本部'],
          })
          .exactOptional(),
        shortcut1: z
          .string()
          .max(20)
          .nullable()
          .meta({
            description:
              'ショートカット1 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
            examples: ['DEVELOPER'],
          })
          .exactOptional(),
        shortcut2: z
          .string()
          .max(20)
          .nullable()
          .meta({
            description:
              'ショートカット2 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
            examples: ['123'],
          })
          .exactOptional(),
        code: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .max(20)
          .nullable()
          .meta({
            description:
              '部門コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内で重複できません。事業所の設定で部門コードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても無視されます。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
            examples: ['code001'],
          })
          .exactOptional(),
        parent_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '親部門ID。部門階層を利用できるプランでのみ反映されます。更新時に省略した場合は現在の親子関係を維持し、null を指定した場合は親部門との関係を解除します。',
                examples: [101],
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/sections/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [101] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/sections/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [101] }),
      }),
    ),
    sValidator('json', SectionParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description: '事業所ID。部門を作成・更新する対象の事業所を指定します。',
            examples: [1],
          }),
        name: z
          .string()
          .max(30)
          .meta({
            description:
              '部門名 (30文字以内)。事業所内で重複できません。既に同名の部門が存在する場合は 400 エラーになります。',
            examples: ['開発部門'],
          }),
        long_name: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              '部門の正式名称 (255文字以内)。作成時に省略した場合は未設定（null）になります。更新時に省略した場合は現在の値を維持し、null を指定した場合は未設定に更新します。',
            examples: ['開発本部'],
          })
          .exactOptional(),
        shortcut1: z
          .string()
          .max(20)
          .nullable()
          .meta({
            description:
              'ショートカット1 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
            examples: ['DEVELOPER'],
          })
          .exactOptional(),
        shortcut2: z
          .string()
          .max(20)
          .nullable()
          .meta({
            description:
              'ショートカット2 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
            examples: ['123'],
          })
          .exactOptional(),
        code: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .max(20)
          .nullable()
          .meta({
            description:
              '部門コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内で重複できません。事業所の設定で部門コードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても無視されます。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
            examples: ['code001'],
          })
          .exactOptional(),
        parent_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '親部門ID。部門階層を利用できるプランでのみ反映されます。更新時に省略した場合は現在の親子関係を維持し、null を指定した場合は親部門との関係を解除します。',
                examples: [101],
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/sections/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [101] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/sections/code/upsert',
    sValidator(
      'json',
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({
            description: '事業所ID。部門を更新・作成する対象の事業所を指定します。',
            examples: [1],
          }),
        code: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .max(20)
          .meta({
            description:
              '部門コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。更新・作成対象の部門を特定するキーです。このコードを持つ部門が存在する場合は更新し、存在しない場合は新規作成します。',
            examples: ['code001'],
          }),
        section: z
          .object({
            name: z
              .string()
              .max(30)
              .meta({
                description:
                  '部門名 (30文字以内)。事業所内で重複できません。既に同名の部門が存在する場合は 400 エラーになります。',
                examples: ['開発部門'],
              }),
            long_name: z
              .string()
              .max(255)
              .nullable()
              .meta({
                description:
                  '部門の正式名称 (255文字以内)。更新時に省略した場合は現在の値を維持し、null を指定した場合は未設定に更新します。',
                examples: ['開発本部'],
              })
              .exactOptional(),
            shortcut1: z
              .string()
              .max(20)
              .nullable()
              .meta({
                description:
                  'ショートカット1 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
                examples: ['DEVELOPER'],
              })
              .exactOptional(),
            shortcut2: z
              .string()
              .max(20)
              .nullable()
              .meta({
                description:
                  'ショートカット2 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
                examples: ['123'],
              })
              .exactOptional(),
            parent_code: z
              .string()
              .regex(/^[0-9a-zA-Z_-]+$/)
              .max(20)
              .nullable()
              .meta({
                description:
                  '親部門コード。部門階層を利用できるプランでのみ反映されます。更新時に省略した場合は現在の親子関係を維持し、null を指定した場合は親部門との関係を解除します。',
                examples: ['parent001'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              '部門に設定する内容。code（部門コード）はこのオブジェクト内には指定できません（部門コードは変更不可のため、指定すると 400 エラーになります）。',
          }),
      }),
    ),
    sValidator('form', Paths1api111sections1code1upsertPutRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/invoices',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        partner_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        start_issue_date: z.string().exactOptional(),
        end_issue_date: z.string().exactOptional(),
        start_due_date: z.string().exactOptional(),
        end_due_date: z.string().exactOptional(),
        invoice_number: z.string().exactOptional(),
        description: z.string().exactOptional(),
        invoice_status: z
          .enum([
            'draft',
            'applying',
            'remanded',
            'rejected',
            'approved',
            'unsubmitted',
            'submitted',
          ])
          .exactOptional(),
        payment_status: z.enum(['unsettled', 'settled']).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(9223372036854775808n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/invoices/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/quotations',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        partner_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        start_issue_date: z.string().exactOptional(),
        end_issue_date: z.string().exactOptional(),
        quotation_number: z.string().exactOptional(),
        description: z.string().exactOptional(),
        quotation_status: z.enum(['all', 'unsubmitted', 'submitted']).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(9223372036854775808n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/quotations/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/deals',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        partner_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        account_item_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        status: z.enum(['unsettled', 'settled']).exactOptional(),
        type: z.enum(['income', 'expense']).exactOptional(),
        start_issue_date: z.string().exactOptional(),
        end_issue_date: z.string().exactOptional(),
        start_due_date: z.string().exactOptional(),
        end_due_date: z.string().exactOptional(),
        start_renew_date: z.string().exactOptional(),
        end_renew_date: z.string().exactOptional(),
        min_due_amount: z.coerce
          .bigint()
          .pipe(z.int64().min(0n).max(9223372036854775808n))
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(9223372036854775808n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
        accruals: z.enum(['without', 'with']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/deals',
    sValidator('json', DealCreateParamsSchema),
    sValidator(
      'form',
      z.object({
        issue_date: z
          .string()
          .meta({ description: '発生日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        type: z
          .enum(['income', 'expense'])
          .meta({ description: '収支区分 (収入: income, 支出: expense)', examples: ['income'] }),
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        due_date: z
          .string()
          .meta({ description: '支払期日(yyyy-mm-dd)', examples: ['2019-12-17'] })
          .exactOptional(),
        partner_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description: '取引先ID。partner_codeと同時に指定することはできません。',
            examples: [1],
          })
          .exactOptional(),
        partner_code: z
          .string()
          .meta({
            description:
              '取引先コード。利用するには事業所の設定で取引先コードの利用を有効にする必要があります。partner_idと同時に指定することはできません。',
            examples: ['code001'],
          })
          .exactOptional(),
        ref_number: z
          .string()
          .meta({ description: '管理番号', examples: ['1'] })
          .exactOptional(),
        details: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                tax_code: z.coerce
                  .bigint()
                  .pipe(z.int64().min(0n).max(2147483647n))
                  .meta({ description: '税区分コード', examples: [1] }),
                account_item_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      '勘定科目ID。account_item_idまたはaccount_item_codeのいずれかの指定が必要です（同時に指定することはできません）。',
                    examples: [1],
                  })
                  .exactOptional(),
                account_item_code: z
                  .string()
                  .meta({
                    description:
                      '勘定科目コード。利用するには事業所の設定で勘定科目コードの利用を有効にする必要があります。account_item_idまたはaccount_item_codeのいずれかの指定が必要です（同時に指定することはできません）。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                amount: z.coerce
                  .bigint()
                  .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
                  .meta({
                    description:
                      '取引金額（円・税込で指定してください）<br>\nマイナスの値を指定した場合、控除・マイナス行として登録されます。<br>\n上記以外の値を指定した場合、通常行として登録されます。\n',
                    examples: [1],
                  }),
                item_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description: '品目ID。item_codeと同時に指定することはできません。',
                    examples: [1],
                  })
                  .exactOptional(),
                item_code: z
                  .string()
                  .meta({
                    description:
                      '品目コード。利用するには事業所の設定で品目コードの利用を有効にする必要があります。item_idと同時に指定することはできません。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                section_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description: '部門ID。section_codeと同時に指定することはできません。',
                    examples: [1],
                  })
                  .exactOptional(),
                section_code: z
                  .string()
                  .meta({
                    description:
                      '部門コード。利用するには事業所の設定で部門コードの利用を有効にする必要があります。section_idと同時に指定することはできません。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                partner_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(0n))
                      .nullable()
                      .meta({
                        description: '取引先ID。partner_codeと同時に指定することはできません。',
                        examples: [1],
                      }),
                  )
                  .exactOptional(),
                partner_code: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      '取引先コード。利用するには事業所の設定で取引先コードの利用を有効にする必要があります。partner_idと同時に指定することはできません。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                tag_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(1n))
                        .meta({ examples: [1] }),
                    ),
                  )
                  .meta({ description: 'メモタグID' })
                  .exactOptional(),
                segment_1_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      'セグメント１タグID。セグメントタグが利用可能なプランでのみ指定できます。segment_1_tag_codeと同時に指定することはできません。',
                    examples: [1],
                  })
                  .exactOptional(),
                segment_1_tag_code: z
                  .string()
                  .meta({
                    description:
                      'セグメント１タグコード。利用するには事業所の設定でセグメントタグコードの利用を有効にする必要があります。segment_1_tag_idと同時に指定することはできません。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                segment_2_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      'セグメント２タグID。セグメントタグが利用可能なプランでのみ指定できます。segment_2_tag_codeと同時に指定することはできません。',
                    examples: [1],
                  })
                  .exactOptional(),
                segment_2_tag_code: z
                  .string()
                  .meta({
                    description:
                      'セグメント２タグコード。利用するには事業所の設定でセグメントタグコードの利用を有効にする必要があります。segment_2_tag_idと同時に指定することはできません。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                segment_3_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      'セグメント３タグID。セグメントタグが利用可能なプランでのみ指定できます。segment_3_tag_codeと同時に指定することはできません。',
                    examples: [1],
                  })
                  .exactOptional(),
                segment_3_tag_code: z
                  .string()
                  .meta({
                    description:
                      'セグメント３タグコード。利用するには事業所の設定でセグメントタグコードの利用を有効にする必要があります。segment_3_tag_idと同時に指定することはできません。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ description: '備考', examples: ['備考'] })
                  .exactOptional(),
                vat: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({
                    description:
                      '消費税額（円。指定しない場合は自動で計算されます）。 tax_code で税額が不要な税区分を指定する場合は指定できません。',
                    examples: [800],
                  })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: '取引の明細行（最大100行）' }),
        payments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                amount: z.coerce
                  .bigint()
                  .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
                  .meta({ description: '支払金額（円）：payments指定時は必須', examples: [5250] }),
                from_walletable_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      '口座ID（from_walletable_typeがprivate_account_itemの場合は勘定科目ID）：payments指定時は必須',
                    examples: [1],
                  }),
                from_walletable_type: z
                  .enum(['bank_account', 'credit_card', 'wallet', 'private_account_item'])
                  .meta({
                    description:
                      '口座区分 (銀行口座: bank_account, クレジットカード: credit_card, 現金: wallet, プライベート資金: private_account_item)：payments指定時は必須',
                    examples: ['bank_account'],
                  }),
                date: z
                  .string()
                  .meta({
                    description: '支払日 (yyyy-mm-dd)：payments指定時は必須',
                    examples: ['2019-12-17'],
                  }),
              }),
            ),
          )
          .meta({ description: '支払行一覧（配列）：未指定の場合、未決済の取引を作成します。' })
          .exactOptional(),
        receipt_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n))
                .meta({ examples: [1] }),
            ),
          )
          .meta({ description: 'ファイルボックス（証憑ファイル）ID（配列）' })
          .exactOptional(),
        parent_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '作成した取引を紐付ける各種申請のID。承認済みの各種申請を元に取引を作成する場合に指定します。作成した取引は指定した各種申請に紐付き、各種申請APIのレスポンスのdeal_idで確認できます。存在しない・閲覧権限のない各種申請、承認されていない各種申請、すでに取引・振替伝票と紐付いている各種申請を指定した場合はエラーになり、取引は作成されません。指定するには、各種申請を利用できるプランであること、各種申請を閲覧する権限、アプリに read または accounting:approval_requests:read のスコープが必要です (満たさない場合は 403 になります)。',
            examples: [1],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/deals/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        accruals: z.enum(['without', 'with']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/deals/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', DealUpdateParamsSchema),
    sValidator(
      'form',
      z.object({
        issue_date: z
          .string()
          .meta({ description: '発生日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        type: z
          .enum(['income', 'expense'])
          .meta({ description: '収支区分 (収入: income, 支出: expense)', examples: ['income'] }),
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        due_date: z
          .string()
          .meta({ description: '支払期日(yyyy-mm-dd)', examples: ['2019-12-17'] })
          .exactOptional(),
        partner_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description: '取引先ID。partner_codeと同時に指定することはできません。',
            examples: [1],
          })
          .exactOptional(),
        partner_code: z
          .string()
          .meta({
            description:
              '取引先コード。利用するには事業所の設定で取引先コードの利用を有効にする必要があります。partner_idと同時に指定することはできません。',
            examples: ['code001'],
          })
          .exactOptional(),
        ref_number: z
          .string()
          .meta({ description: '管理番号', examples: ['1'] })
          .exactOptional(),
        details: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      '取引行ID: 既存取引行を更新する場合に指定します。IDを指定しない取引行は、新規行として扱われ追加されます。また、detailsに含まれない既存の取引行は削除されます。更新後も残したい行は、必ず取引行IDを指定してdetailsに含めてください。',
                    examples: [1],
                  })
                  .exactOptional(),
                tax_code: z.coerce
                  .bigint()
                  .pipe(z.int64().min(0n).max(2147483647n))
                  .meta({ description: '税区分コード', examples: [1] }),
                account_item_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: '勘定科目ID', examples: [1] }),
                amount: z.coerce
                  .bigint()
                  .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
                  .meta({
                    description:
                      '取引金額（円・税込で指定してください）<br>\nマイナスの値を指定した場合、控除・マイナス行として登録されます。<br>\n上記以外の値を指定した場合、通常行として登録されます。\n',
                    examples: [1],
                  }),
                item_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: '品目ID', examples: [1] })
                  .exactOptional(),
                section_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: '部門ID', examples: [1] })
                  .exactOptional(),
                partner_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(0n))
                      .nullable()
                      .meta({ description: '取引先ID', examples: [1] }),
                  )
                  .exactOptional(),
                tag_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(1n))
                        .meta({ examples: [1] }),
                    ),
                  )
                  .meta({ description: 'メモタグID' })
                  .exactOptional(),
                segment_1_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      'セグメント１タグID。セグメントタグが利用可能なプランでのみ指定できます。',
                    examples: [1],
                  })
                  .exactOptional(),
                segment_2_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      'セグメント２タグID。セグメントタグが利用可能なプランでのみ指定できます。',
                    examples: [1],
                  })
                  .exactOptional(),
                segment_3_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      'セグメント３タグID。セグメントタグが利用可能なプランでのみ指定できます。',
                    examples: [1],
                  })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ description: '備考', examples: ['備考'] })
                  .exactOptional(),
                vat: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({
                    description:
                      '消費税額（円。指定しない場合は自動で計算されます）。 tax_code で税額が不要な税区分を指定する場合は指定できません。',
                    examples: [800],
                  })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              '取引の明細行（最大100行）。detailsに含まれない既存の取引行は削除されます。更新後も残したい行は、必ず取引行ID（id）を指定してdetailsに含めてください。',
          }),
        receipt_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n))
                    .meta({ examples: [1] }),
                ),
              )
              .nullable()
              .meta({
                description:
                  'ファイルボックス（証憑ファイル）ID（配列）。指定した場合、取引に紐づくファイルはこの配列の内容で置き換えられます。指定しない場合は変更されません。',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/deals/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/deals/:id/renews',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', RenewCreateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        update_date: z
          .string()
          .meta({ description: '更新日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        renew_target_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '+更新対象行ID (details(取引の明細行), accruals(債権債務行), renewsのdetails(+更新の明細行)のIDを指定) ',
            examples: [1],
          }),
        details: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                account_item_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: '勘定科目ID', examples: [1] }),
                tax_code: z.coerce
                  .bigint()
                  .pipe(z.int64().min(0n).max(2147483647n))
                  .meta({ description: '税区分コード', examples: [1] }),
                amount: z.coerce
                  .bigint()
                  .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
                  .meta({
                    description:
                      '取引金額（円・税込で指定してください）<br>\nマイナスの値を指定した場合、控除・マイナス行として登録されます。<br>\n上記以外の値を指定した場合、通常行として登録されます。\n',
                    examples: [1080],
                  }),
                vat: z.coerce
                  .bigint()
                  .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
                  .meta({
                    description: '消費税額（円。指定しない場合は自動で計算されます）',
                    examples: [80],
                  })
                  .exactOptional(),
                item_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: '品目ID', examples: [1] })
                  .exactOptional(),
                section_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: '部門ID', examples: [1] })
                  .exactOptional(),
                partner_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(0n))
                      .nullable()
                      .meta({ description: '取引先ID', examples: [1] }),
                  )
                  .exactOptional(),
                tag_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64().min(1n))),
                  )
                  .meta({ description: 'メモタグID', examples: [[1, 2, 3]] })
                  .exactOptional(),
                segment_1_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: 'セグメント１タグID', examples: [1] })
                  .exactOptional(),
                segment_2_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: 'セグメント２タグID', examples: [1] })
                  .exactOptional(),
                segment_3_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: 'セグメント３タグID', examples: [1] })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ description: '備考', examples: ['備考'] })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: '+更新の明細行' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/deals/:id/renews/:renew_id',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64().min(1n)),
        renew_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    sValidator('json', RenewUpdateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        update_date: z
          .string()
          .meta({ description: '更新日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        details: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                account_item_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: '勘定科目ID', examples: [1] }),
                tax_code: z.coerce
                  .bigint()
                  .pipe(z.int64().min(0n).max(2147483647n))
                  .meta({ description: '税区分コード', examples: [1] }),
                amount: z.coerce
                  .bigint()
                  .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
                  .meta({
                    description:
                      '取引金額（円・税込で指定してください）<br>\nマイナスの値を指定した場合、控除・マイナス行として登録されます。<br>\n上記以外の値を指定した場合、通常行として登録されます。\n',
                    examples: [1080],
                  }),
                vat: z.coerce
                  .bigint()
                  .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
                  .meta({
                    description: '消費税額（円。指定しない場合は自動で計算されます）',
                    examples: [80],
                  })
                  .exactOptional(),
                item_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: '品目ID', examples: [1] })
                  .exactOptional(),
                section_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: '部門ID', examples: [1] })
                  .exactOptional(),
                partner_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(0n))
                      .nullable()
                      .meta({ description: '取引先ID', examples: [1] }),
                  )
                  .exactOptional(),
                tag_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64().min(1n))),
                  )
                  .meta({ description: 'メモタグID', examples: [[1, 2, 3]] })
                  .exactOptional(),
                segment_1_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: 'セグメント１タグID', examples: [1] })
                  .exactOptional(),
                segment_2_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: 'セグメント２タグID', examples: [1] })
                  .exactOptional(),
                segment_3_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: 'セグメント３タグID', examples: [1] })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ description: '備考', examples: ['備考'] })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: '+更新の明細行' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/deals/:id/renews/:renew_id',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64().min(1n)),
        renew_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/deals/:id/payments',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', PaymentParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        date: z.string().meta({ description: '支払日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        from_walletable_type: z
          .enum(['bank_account', 'credit_card', 'wallet', 'private_account_item'])
          .meta({
            description:
              '口座区分 (銀行口座: bank_account, クレジットカード: credit_card, 現金: wallet, プライベート資金: private_account_item)',
            examples: ['bank_account'],
          }),
        from_walletable_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description: '口座ID（from_walletable_typeがprivate_account_itemの場合は勘定科目ID）',
            examples: [1],
          }),
        amount: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ description: '支払金額（円）', examples: [10000] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/deals/:id/payments/:payment_id',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64().min(1n)),
        payment_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    sValidator('json', PaymentParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        date: z.string().meta({ description: '支払日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        from_walletable_type: z
          .enum(['bank_account', 'credit_card', 'wallet', 'private_account_item'])
          .meta({
            description:
              '口座区分 (銀行口座: bank_account, クレジットカード: credit_card, 現金: wallet, プライベート資金: private_account_item)',
            examples: ['bank_account'],
          }),
        from_walletable_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description: '口座ID（from_walletable_typeがprivate_account_itemの場合は勘定科目ID）',
            examples: [1],
          }),
        amount: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(9223372036854775808n))
          .meta({ description: '支払金額（円）', examples: [10000] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/deals/:id/payments/:payment_id',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64().min(1n)),
        payment_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/manual_journals',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        start_issue_date: z.string().exactOptional(),
        end_issue_date: z.string().exactOptional(),
        entry_side: z.enum(['credit', 'debit']).exactOptional(),
        account_item_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        min_amount: z.coerce
          .bigint()
          .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
          .exactOptional(),
        max_amount: z.coerce
          .bigint()
          .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        segment_1_tag_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        segment_2_tag_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        segment_3_tag_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        comment_status: z
          .enum([
            'posted_with_mention',
            'raised_with_mention',
            'resolved_with_mention',
            'posted',
            'raised',
            'resolved',
            'none',
          ])
          .exactOptional(),
        comment_important: z.stringbool().exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        txn_number: z.string().exactOptional(),
        ref_number: z.string().exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(9223372036854775808n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/manual_journals',
    sValidator('json', ManualJournalCreateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        issue_date: z
          .string()
          .meta({ description: '振替伝票の発生日（yyyy-mm-dd）', examples: ['2019-12-17'] }),
        adjustment: z
          .stringbool()
          .meta({
            description: '決算整理仕訳フラグ（true: 決算整理仕訳、falseまたは未指定: 日常仕訳）',
            examples: [false],
          })
          .exactOptional(),
        ref_number: z
          .string()
          .max(20)
          .meta({
            description: '利用者が振替伝票を管理するための管理番号（20文字以内）',
            examples: ['123-456'],
          })
          .exactOptional(),
        details: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                entry_side: z
                  .enum(['debit', 'credit'])
                  .meta({
                    description: '貸借区分（debit: 借方、credit: 貸方）',
                    examples: ['debit'],
                  }),
                tax_code: z.coerce
                  .bigint()
                  .pipe(z.int64().min(0n).max(2147483647n))
                  .meta({
                    description:
                      '貸借行に適用する税区分コード。税区分APIで取得したcodeを指定します。',
                    examples: [1],
                  }),
                account_item_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      '勘定科目ID。account_item_codeと同時に指定できません。どちらか一方を指定してください。',
                    examples: [1],
                  })
                  .exactOptional(),
                account_item_code: z
                  .string()
                  .meta({
                    description:
                      '勘定科目コード。事業所の勘定科目コード利用設定が有効な場合に、account_item_idの代わりに指定できます。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                amount: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n).max(9223372036854775808n))
                  .meta({ description: '取引金額（税込・円）', examples: [10800] }),
                vat: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({
                    description:
                      '消費税額（円）。未指定の場合はamountとtax_codeから自動計算されます。',
                    examples: [800],
                  })
                  .exactOptional(),
                partner_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description: '取引先ID。partner_codeと同時に指定できません。',
                    examples: [1],
                  })
                  .exactOptional(),
                partner_code: z
                  .string()
                  .meta({
                    description:
                      '取引先コード。事業所の取引先コード利用設定が有効な場合に、partner_idの代わりに指定できます。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                item_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: '品目ID。item_codeと同時に指定できません。', examples: [1] })
                  .exactOptional(),
                item_code: z
                  .string()
                  .meta({
                    description:
                      '品目コード。事業所の品目コード利用設定が有効な場合に、item_idの代わりに指定できます。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                section_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      '部門ID。section_codeと同時に指定できません。操作ユーザーが利用可能な部門を指定してください。',
                    examples: [1],
                  })
                  .exactOptional(),
                section_code: z
                  .string()
                  .meta({
                    description:
                      '部門コード。事業所の部門コード利用設定が有効な場合に、section_idの代わりに指定できます。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                tag_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(1n))
                        .meta({ examples: [1] }),
                    ),
                  )
                  .meta({ description: '貸借行に付与するメモタグIDの一覧' })
                  .exactOptional(),
                segment_1_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description: 'セグメント1タグID。segment_1_tag_codeと同時に指定できません。',
                    examples: [1],
                  })
                  .exactOptional(),
                segment_2_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description: 'セグメント2タグID。segment_2_tag_codeと同時に指定できません。',
                    examples: [1],
                  })
                  .exactOptional(),
                segment_3_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description: 'セグメント3タグID。segment_3_tag_codeと同時に指定できません。',
                    examples: [1],
                  })
                  .exactOptional(),
                segment_1_tag_code: z
                  .string()
                  .meta({
                    description:
                      'セグメント1タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_1_tag_idの代わりに指定できます。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                segment_2_tag_code: z
                  .string()
                  .meta({
                    description:
                      'セグメント2タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_2_tag_idの代わりに指定できます。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                segment_3_tag_code: z
                  .string()
                  .meta({
                    description:
                      'セグメント3タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_3_tag_idの代わりに指定できます。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ description: '備考', examples: ['備考'] })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description: '貸借行一覧。貸方と借方の合計金額を一致させ、合計100行以内で指定します。',
          }),
        receipt_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n))
                .meta({ examples: [1] }),
            ),
          )
          .meta({
            description:
              '振替伝票に添付するファイルボックス（証憑ファイル）IDの一覧。操作ユーザーが参照可能なファイルを指定してください。',
          })
          .exactOptional(),
        parent_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '作成した振替伝票を紐付ける各種申請のID。承認済みの各種申請を元に振替伝票を作成する場合に指定します。作成した振替伝票は指定した各種申請に紐付き、各種申請APIのレスポンスのmanual_journal_idで確認できます。存在しない・閲覧権限のない各種申請、承認されていない各種申請、すでに取引・振替伝票と紐付いている各種申請を指定した場合はエラーになり、振替伝票は作成されません。指定するには、各種申請を利用できるプランであること、各種申請を閲覧する権限、アプリに read または accounting:approval_requests:read のスコープが必要です (満たさない場合は 403 になります)。',
            examples: [1],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/manual_journals/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/manual_journals/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ManualJournalUpdateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        issue_date: z
          .string()
          .meta({ description: '振替伝票の発生日（yyyy-mm-dd）', examples: ['2019-12-17'] }),
        adjustment: z
          .stringbool()
          .meta({
            description: '決算整理仕訳フラグ（true: 決算整理仕訳、falseまたは未指定: 日常仕訳）',
            examples: [false],
          })
          .exactOptional(),
        ref_number: z
          .string()
          .max(20)
          .meta({
            description: '利用者が振替伝票を管理するための管理番号（20文字以内）',
            examples: ['123-456'],
          })
          .exactOptional(),
        details: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      '貸借行ID。既存行を更新して残す場合に指定します。IDを指定しない行は新規行として追加されます。',
                    examples: [1],
                  })
                  .exactOptional(),
                entry_side: z
                  .enum(['debit', 'credit'])
                  .meta({
                    description: '貸借区分（debit: 借方、credit: 貸方）',
                    examples: ['debit'],
                  }),
                tax_code: z.coerce
                  .bigint()
                  .pipe(z.int64().min(0n).max(2147483647n))
                  .meta({
                    description:
                      '貸借行に適用する税区分コード。税区分APIで取得したcodeを指定します。',
                    examples: [1],
                  }),
                account_item_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      '勘定科目ID。account_item_codeと同時に指定できません。どちらか一方を指定してください。',
                    examples: [1],
                  })
                  .exactOptional(),
                account_item_code: z
                  .string()
                  .meta({
                    description:
                      '勘定科目コード。事業所の勘定科目コード利用設定が有効な場合に、account_item_idの代わりに指定できます。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                amount: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n).max(9223372036854775808n))
                  .meta({ description: '取引金額（税込・円）', examples: [10800] }),
                vat: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({
                    description:
                      '消費税額（円）。未指定の場合はamountとtax_codeから自動計算されます。',
                    examples: [800],
                  })
                  .exactOptional(),
                partner_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description: '取引先ID。partner_codeと同時に指定できません。',
                    examples: [1],
                  })
                  .exactOptional(),
                partner_code: z
                  .string()
                  .meta({
                    description:
                      '取引先コード。事業所の取引先コード利用設定が有効な場合に、partner_idの代わりに指定できます。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                item_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: '品目ID。item_codeと同時に指定できません。', examples: [1] })
                  .exactOptional(),
                item_code: z
                  .string()
                  .meta({
                    description:
                      '品目コード。事業所の品目コード利用設定が有効な場合に、item_idの代わりに指定できます。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                section_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      '部門ID。section_codeと同時に指定できません。操作ユーザーが利用可能な部門を指定してください。',
                    examples: [1],
                  })
                  .exactOptional(),
                section_code: z
                  .string()
                  .meta({
                    description:
                      '部門コード。事業所の部門コード利用設定が有効な場合に、section_idの代わりに指定できます。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                tag_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(1n))
                        .meta({ examples: [1] }),
                    ),
                  )
                  .meta({ description: '貸借行に付与するメモタグIDの一覧' })
                  .exactOptional(),
                segment_1_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description: 'セグメント1タグID。segment_1_tag_codeと同時に指定できません。',
                    examples: [1],
                  })
                  .exactOptional(),
                segment_2_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description: 'セグメント2タグID。segment_2_tag_codeと同時に指定できません。',
                    examples: [1],
                  })
                  .exactOptional(),
                segment_3_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description: 'セグメント3タグID。segment_3_tag_codeと同時に指定できません。',
                    examples: [1],
                  })
                  .exactOptional(),
                segment_1_tag_code: z
                  .string()
                  .meta({
                    description:
                      'セグメント1タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_1_tag_idの代わりに指定できます。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                segment_2_tag_code: z
                  .string()
                  .meta({
                    description:
                      'セグメント2タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_2_tag_idの代わりに指定できます。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                segment_3_tag_code: z
                  .string()
                  .meta({
                    description:
                      'セグメント3タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_3_tag_idの代わりに指定できます。',
                    examples: ['code001'],
                  })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ description: '備考', examples: ['備考'] })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              '貸借行一覧。貸方と借方の合計金額を一致させ、合計100行以内で指定します。ここに含めない既存の貸借行は削除されます。',
          }),
        receipt_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n))
                .meta({ examples: [1] }),
            ),
          )
          .meta({
            description:
              '更新後に振替伝票へ添付するファイルボックス（証憑ファイル）IDの一覧。操作ユーザーが参照可能なファイルを指定してください。',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/manual_journals/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/users',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(3000n)).default(50n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/users/me',
    sValidator(
      'query',
      z.object({
        companies: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .exactOptional(),
        advisor: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/users/me',
    sValidator('json', UserParamsSchema),
    sValidator('form', UserParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/users/capabilities',
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/1/companies', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/1/companies/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        details: z.stringbool().pipe(z.literal(true)).exactOptional(),
        account_items: z.stringbool().pipe(z.literal(true)).exactOptional(),
        taxes: z.stringbool().pipe(z.literal(true)).exactOptional(),
        items: z.stringbool().pipe(z.literal(true)).exactOptional(),
        partners: z.stringbool().pipe(z.literal(true)).exactOptional(),
        sections: z.stringbool().pipe(z.literal(true)).exactOptional(),
        tags: z.stringbool().pipe(z.literal(true)).exactOptional(),
        walletables: z.stringbool().pipe(z.literal(true)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/items',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
        start_update_date: z
          .string()
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        end_update_date: z
          .string()
          .meta({ examples: ['2024-01-31'] })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64().min(0n).max(2147483647n))
          .meta({ examples: [0] })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(3000n))
          .meta({ examples: [50] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/items',
    sValidator('json', ItemParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description: '事業所ID。品目を作成・更新する対象の事業所を指定します。',
            examples: [1],
          }),
        name: z
          .string()
          .max(30)
          .meta({
            description:
              '品目名 (30文字以内)。事業所内で重複できません。既に同名の品目が存在する場合は 400 エラーになります。',
            examples: ['新しい品目'],
          }),
        shortcut1: z
          .string()
          .max(20)
          .meta({
            description:
              'ショートカット１ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
            examples: ['NEWITEM'],
          })
          .exactOptional(),
        shortcut2: z
          .string()
          .max(20)
          .meta({
            description:
              'ショートカット２ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
            examples: ['202'],
          })
          .exactOptional(),
        code: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .max(20)
          .meta({
            description:
              '品目コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内で重複できません。事業所の設定で品目コードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても無視されます。更新時に省略した場合は未設定（null）に更新されます。',
            examples: ['code001'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/items/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [101] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/items/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [101] }),
      }),
    ),
    sValidator('json', ItemParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description: '事業所ID。品目を作成・更新する対象の事業所を指定します。',
            examples: [1],
          }),
        name: z
          .string()
          .max(30)
          .meta({
            description:
              '品目名 (30文字以内)。事業所内で重複できません。既に同名の品目が存在する場合は 400 エラーになります。',
            examples: ['新しい品目'],
          }),
        shortcut1: z
          .string()
          .max(20)
          .meta({
            description:
              'ショートカット１ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
            examples: ['NEWITEM'],
          })
          .exactOptional(),
        shortcut2: z
          .string()
          .max(20)
          .meta({
            description:
              'ショートカット２ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
            examples: ['202'],
          })
          .exactOptional(),
        code: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .max(20)
          .meta({
            description:
              '品目コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内で重複できません。事業所の設定で品目コードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても無視されます。更新時に省略した場合は未設定（null）に更新されます。',
            examples: ['code001'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/items/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [101] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/items/code/upsert',
    sValidator(
      'json',
      z.object({
        code: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .max(20)
          .meta({
            description:
              '品目コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。更新・作成対象の品目を特定するキーです。このコードを持つ品目が存在する場合は更新し、存在しない場合は新規作成します。',
            examples: ['code001'],
          }),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({
            description: '事業所ID。品目を更新・作成する対象の事業所を指定します。',
            examples: [1],
          }),
        item: z
          .object({
            name: z
              .string()
              .max(30)
              .meta({
                description:
                  '品目名 (30文字以内)。事業所内で重複できません。既に同名の品目が存在する場合は 400 エラーになります。',
                examples: ['新しい品目'],
              }),
            shortcut1: z
              .string()
              .max(20)
              .meta({
                description:
                  'ショートカット１ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
                examples: ['NEWITEM'],
              })
              .exactOptional(),
            shortcut2: z
              .string()
              .max(20)
              .meta({
                description:
                  'ショートカット２ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
                examples: ['202'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              '品目に設定する内容。code（品目コード）はこのオブジェクト内には指定できません（品目コードは変更不可のため、指定すると 400 エラーになります）。',
          }),
      }),
    ),
    sValidator('form', Paths1api111items1code1upsertPutRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/1/taxes/codes', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/1/taxes/codes/:code',
    sValidator('param', z.object({ code: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/taxes/companies/:company_id',
    sValidator('param', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator(
      'query',
      z.object({
        display_category: z
          .enum([
            'tax_5',
            'tax_8',
            'tax_r8',
            'tax_10',
            'tax_5_e80',
            'tax_5_e70',
            'tax_5_e50',
            'tax_5_e30',
            'tax_8_e80',
            'tax_8_e70',
            'tax_8_e50',
            'tax_8_e30',
            'tax_r8_e80',
            'tax_r8_e70',
            'tax_r8_e50',
            'tax_r8_e30',
            'tax_10_e80',
            'tax_10_e70',
            'tax_10_e50',
            'tax_10_e30',
          ])
          .exactOptional(),
        available: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/walletables',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        type: z.enum(['bank_account', 'credit_card', 'wallet']).exactOptional(),
        with_balance: z.stringbool().default(false).exactOptional(),
        with_last_synced_at: z.stringbool().default(false).exactOptional(),
        with_sync_status: z.stringbool().default(false).exactOptional(),
        start_update_date: z.string().exactOptional(),
        end_update_date: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/walletables',
    sValidator('json', WalletableCreateParamsSchema),
    sValidator(
      'form',
      z.object({
        name: z
          .string()
          .max(255)
          .meta({
            description:
              '口座名（255文字以内）。事業所内で既存の口座名と重複する場合は 400 エラーになります。',
            examples: ['ＸＸ銀行'],
          }),
        type: z
          .enum(['bank_account', 'credit_card', 'wallet'])
          .meta({
            description:
              '口座種別。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
            examples: ['bank_account'],
          }),
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description: '事業所ID。/api/1/companies（事業所一覧の取得）で取得できます。',
            examples: [1],
          }),
        bank_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '連携サービスID。/api/1/banks（連携サービス一覧の取得）で取得できます。type に bank_account、credit_card を指定する場合は必須です。type に wallet を指定する場合は省略できます（省略時は連携サービスに紐づかない現金口座などとして作成されます）。',
                examples: [1],
              }),
          )
          .exactOptional(),
        is_asset: z
          .stringbool()
          .meta({
            description:
              '口座を資産口座（true、デフォルト）とするか負債口座（false）とするか。<br>\ntype に wallet を指定し、かつ bank_id を省略した場合にのみ有効です。<br>\nbank_id を指定した場合は、資産口座か負債口座かは bank_id に指定したサービスに応じて自動判定され、is_asset に指定した値は無視されます。\n',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/walletables/:type/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64().min(1n)),
        type: z.enum(['bank_account', 'credit_card', 'wallet']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        with_last_synced_at: z.stringbool().default(false).exactOptional(),
        with_sync_status: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/walletables/:type/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        type: z.enum(['bank_account', 'credit_card', 'wallet']),
      }),
    ),
    sValidator('json', WalletableUpdateParamsSchema),
    sValidator(
      'form',
      z.object({
        name: z
          .string()
          .max(255)
          .meta({
            description:
              '口座名（255文字以内）。事業所内で既存の口座名と重複する場合は 400 エラーになります。type や bank_id、資産/負債区分は更新できません（変更したい場合は口座を作り直してください）。',
            examples: ['ＸＸ銀行'],
          }),
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description: '事業所ID。/api/1/companies（事業所一覧の取得）で取得できます。',
            examples: [1],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/walletables/:type/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64().min(1n)),
        type: z.enum(['bank_account', 'credit_card', 'wallet']),
      }),
    ),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/banks',
    sValidator(
      'query',
      z.object({
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(9223372036854775808n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).exactOptional(),
        type: z.enum(['bank_account', 'credit_card', 'wallet']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/banks/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/transfers',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(9223372036854775808n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/transfers',
    sValidator('json', TransferParamsSchema),
    sValidator(
      'form',
      z.object({
        to_walletable_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '振替先口座ID（単一振替先の場合に指定）。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesを利用してください。',
            examples: [1],
            deprecated: true,
          })
          .exactOptional(),
        to_walletable_type: z
          .enum(['bank_account', 'credit_card', 'wallet'])
          .meta({
            description:
              '振替先口座の口座区分（単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesを利用してください。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
            examples: ['bank_account'],
            deprecated: true,
          })
          .exactOptional(),
        from_walletable_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '振替元口座ID。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。',
            examples: [1],
          }),
        from_walletable_type: z
          .enum(['bank_account', 'credit_card', 'wallet'])
          .meta({
            description:
              '振替元口座の口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
            examples: ['credit_card'],
          }),
        amount: z.coerce
          .bigint()
          .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
          .meta({
            description:
              '振替金額（円・単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesの各行amountを利用してください。',
            examples: [5000],
            deprecated: true,
          })
          .exactOptional(),
        from_partner_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(0n))
              .nullable()
              .meta({
                description:
                  '振替元口座行の取引先ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは取引先を外す指定です。作成時にキーを省略するか、0またはnullを指定すると取引先なしになります。「口座振替（口座間移動）での取引先タグ付与ルール」が未設定の場合、既存値と同じIDの指定を除き、取引先の追加・変更・削除はできません。',
                examples: [201],
              }),
          )
          .exactOptional(),
        from_section_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(0n))
              .nullable()
              .meta({
                description:
                  '振替元口座行の部門ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは部門を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。部門の入力が必須（全ての科目）の事業所では、部門なしになる保存はエラーです。',
                examples: [1],
              }),
          )
          .exactOptional(),
        from_item_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(0n))
              .nullable()
              .meta({
                description:
                  '振替元口座行の品目ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは品目を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
                examples: [501],
              }),
          )
          .exactOptional(),
        from_tag_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.coerce.bigint().pipe(z.int64().min(1n))),
              )
              .nullable()
              .meta({
                description:
                  '振替元口座行のメモタグID。更新時にキーを省略すると既存値を引き継ぎます。空配列またはnullはメモタグをすべて外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
                examples: [[1, 2]],
              }),
          )
          .exactOptional(),
        from_segment_1_tag_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(0n))
              .nullable()
              .meta({
                description:
                  '振替元口座行のセグメント１タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                examples: [1],
              }),
          )
          .exactOptional(),
        from_segment_2_tag_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(0n))
              .nullable()
              .meta({
                description:
                  '振替元口座行のセグメント２タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                examples: [1],
              }),
          )
          .exactOptional(),
        from_segment_3_tag_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(0n))
              .nullable()
              .meta({
                description:
                  '振替元口座行のセグメント３タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                examples: [1],
              }),
          )
          .exactOptional(),
        date: z.string().meta({ description: '振替日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        description: z
          .string()
          .meta({
            description:
              '備考（単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesの各行descriptionを利用してください。',
            examples: ['備考'],
            deprecated: true,
          })
          .exactOptional(),
        to_walletables: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.object({
                  type: z
                    .enum(['bank_account', 'credit_card', 'wallet'])
                    .meta({
                      description:
                        '振替先口座の口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
                      examples: ['bank_account'],
                    }),
                  id: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n))
                    .meta({
                      description:
                        '振替先口座ID。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。',
                      examples: [1],
                    }),
                  amount: z.coerce
                    .bigint()
                    .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
                    .meta({
                      description: '振替先口座への振替金額（円）。0円より大きい金額を指定します。',
                      examples: [3000],
                    }),
                  description: z
                    .string()
                    .meta({ description: '備考', examples: ['備考'] })
                    .exactOptional(),
                  partner_id: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(0n))
                        .nullable()
                        .meta({
                          description:
                            '振替先口座行の取引先ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは取引先を外す指定です。作成時にキーを省略するか、0またはnullを指定すると取引先なしになります。「口座振替（口座間移動）での取引先タグ付与ルール」が未設定の場合、既存値と同じIDの指定を除き、取引先の追加・変更・削除はできません。',
                          examples: [201],
                        }),
                    )
                    .exactOptional(),
                  section_id: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(0n))
                        .nullable()
                        .meta({
                          description:
                            '振替先口座行の部門ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは部門を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。部門の入力が必須（全ての科目）の事業所では、部門なしになる保存はエラーです。',
                          examples: [2],
                        }),
                    )
                    .exactOptional(),
                  item_id: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(0n))
                        .nullable()
                        .meta({
                          description:
                            '振替先口座行の品目ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは品目を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
                          examples: [501],
                        }),
                    )
                    .exactOptional(),
                  tag_ids: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.coerce.bigint().pipe(z.int64().min(1n))),
                        )
                        .nullable()
                        .meta({
                          description:
                            '振替先口座行のメモタグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。空配列またはnullはメモタグをすべて外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
                          examples: [[1, 2]],
                        }),
                    )
                    .exactOptional(),
                  segment_1_tag_id: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(0n))
                        .nullable()
                        .meta({
                          description:
                            '振替先口座行のセグメント１タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                          examples: [1],
                        }),
                    )
                    .exactOptional(),
                  segment_2_tag_id: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(0n))
                        .nullable()
                        .meta({
                          description:
                            '振替先口座行のセグメント２タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                          examples: [1],
                        }),
                    )
                    .exactOptional(),
                  segment_3_tag_id: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(0n))
                        .nullable()
                        .meta({
                          description:
                            '振替先口座行のセグメント３タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                          examples: [1],
                        }),
                    )
                    .exactOptional(),
                }),
              )
              .min(1)
              .max(50),
          )
          .meta({
            description:
              '振替先口座行（振替先が複数の場合に指定・最大50行）。単一のto_walletable_id / to_walletable_type / amount / descriptionと同時に指定することはできません。振替元はfrom_walletable_id / from_walletable_typeで共通指定。',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/transfers/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/transfers/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', TransferParamsSchema),
    sValidator(
      'form',
      z.object({
        to_walletable_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '振替先口座ID（単一振替先の場合に指定）。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesを利用してください。',
            examples: [1],
            deprecated: true,
          })
          .exactOptional(),
        to_walletable_type: z
          .enum(['bank_account', 'credit_card', 'wallet'])
          .meta({
            description:
              '振替先口座の口座区分（単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesを利用してください。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
            examples: ['bank_account'],
            deprecated: true,
          })
          .exactOptional(),
        from_walletable_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '振替元口座ID。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。',
            examples: [1],
          }),
        from_walletable_type: z
          .enum(['bank_account', 'credit_card', 'wallet'])
          .meta({
            description:
              '振替元口座の口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
            examples: ['credit_card'],
          }),
        amount: z.coerce
          .bigint()
          .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
          .meta({
            description:
              '振替金額（円・単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesの各行amountを利用してください。',
            examples: [5000],
            deprecated: true,
          })
          .exactOptional(),
        from_partner_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(0n))
              .nullable()
              .meta({
                description:
                  '振替元口座行の取引先ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは取引先を外す指定です。作成時にキーを省略するか、0またはnullを指定すると取引先なしになります。「口座振替（口座間移動）での取引先タグ付与ルール」が未設定の場合、既存値と同じIDの指定を除き、取引先の追加・変更・削除はできません。',
                examples: [201],
              }),
          )
          .exactOptional(),
        from_section_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(0n))
              .nullable()
              .meta({
                description:
                  '振替元口座行の部門ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは部門を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。部門の入力が必須（全ての科目）の事業所では、部門なしになる保存はエラーです。',
                examples: [1],
              }),
          )
          .exactOptional(),
        from_item_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(0n))
              .nullable()
              .meta({
                description:
                  '振替元口座行の品目ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは品目を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
                examples: [501],
              }),
          )
          .exactOptional(),
        from_tag_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.coerce.bigint().pipe(z.int64().min(1n))),
              )
              .nullable()
              .meta({
                description:
                  '振替元口座行のメモタグID。更新時にキーを省略すると既存値を引き継ぎます。空配列またはnullはメモタグをすべて外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
                examples: [[1, 2]],
              }),
          )
          .exactOptional(),
        from_segment_1_tag_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(0n))
              .nullable()
              .meta({
                description:
                  '振替元口座行のセグメント１タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                examples: [1],
              }),
          )
          .exactOptional(),
        from_segment_2_tag_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(0n))
              .nullable()
              .meta({
                description:
                  '振替元口座行のセグメント２タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                examples: [1],
              }),
          )
          .exactOptional(),
        from_segment_3_tag_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(0n))
              .nullable()
              .meta({
                description:
                  '振替元口座行のセグメント３タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                examples: [1],
              }),
          )
          .exactOptional(),
        date: z.string().meta({ description: '振替日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        description: z
          .string()
          .meta({
            description:
              '備考（単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesの各行descriptionを利用してください。',
            examples: ['備考'],
            deprecated: true,
          })
          .exactOptional(),
        to_walletables: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.object({
                  type: z
                    .enum(['bank_account', 'credit_card', 'wallet'])
                    .meta({
                      description:
                        '振替先口座の口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
                      examples: ['bank_account'],
                    }),
                  id: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n))
                    .meta({
                      description:
                        '振替先口座ID。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。',
                      examples: [1],
                    }),
                  amount: z.coerce
                    .bigint()
                    .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
                    .meta({
                      description: '振替先口座への振替金額（円）。0円より大きい金額を指定します。',
                      examples: [3000],
                    }),
                  description: z
                    .string()
                    .meta({ description: '備考', examples: ['備考'] })
                    .exactOptional(),
                  partner_id: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(0n))
                        .nullable()
                        .meta({
                          description:
                            '振替先口座行の取引先ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは取引先を外す指定です。作成時にキーを省略するか、0またはnullを指定すると取引先なしになります。「口座振替（口座間移動）での取引先タグ付与ルール」が未設定の場合、既存値と同じIDの指定を除き、取引先の追加・変更・削除はできません。',
                          examples: [201],
                        }),
                    )
                    .exactOptional(),
                  section_id: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(0n))
                        .nullable()
                        .meta({
                          description:
                            '振替先口座行の部門ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは部門を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。部門の入力が必須（全ての科目）の事業所では、部門なしになる保存はエラーです。',
                          examples: [2],
                        }),
                    )
                    .exactOptional(),
                  item_id: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(0n))
                        .nullable()
                        .meta({
                          description:
                            '振替先口座行の品目ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは品目を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
                          examples: [501],
                        }),
                    )
                    .exactOptional(),
                  tag_ids: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.coerce.bigint().pipe(z.int64().min(1n))),
                        )
                        .nullable()
                        .meta({
                          description:
                            '振替先口座行のメモタグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。空配列またはnullはメモタグをすべて外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
                          examples: [[1, 2]],
                        }),
                    )
                    .exactOptional(),
                  segment_1_tag_id: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(0n))
                        .nullable()
                        .meta({
                          description:
                            '振替先口座行のセグメント１タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                          examples: [1],
                        }),
                    )
                    .exactOptional(),
                  segment_2_tag_id: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(0n))
                        .nullable()
                        .meta({
                          description:
                            '振替先口座行のセグメント２タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                          examples: [1],
                        }),
                    )
                    .exactOptional(),
                  segment_3_tag_id: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(0n))
                        .nullable()
                        .meta({
                          description:
                            '振替先口座行のセグメント３タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                          examples: [1],
                        }),
                    )
                    .exactOptional(),
                }),
              )
              .min(1)
              .max(50),
          )
          .meta({
            description:
              '振替先口座行（振替先が複数の場合に指定・最大50行）。単一のto_walletable_id / to_walletable_type / amount / descriptionと同時に指定することはできません。振替元はfrom_walletable_id / from_walletable_typeで共通指定。',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/transfers/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/wallet_txns',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        walletable_type: z.enum(['bank_account', 'credit_card', 'wallet']).exactOptional(),
        walletable_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        entry_side: z.enum(['income', 'expense']).exactOptional(),
        sort_type: z.string().exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(9223372036854775808n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/wallet_txns',
    sValidator('json', WalletTxnParamsSchema),
    sValidator(
      'form',
      z.object({
        entry_side: z
          .enum(['income', 'expense'])
          .meta({
            description: '入金・出金の区分\n* `income` - 入金\n* `expense` - 出金',
            examples: ['income'],
          }),
        description: z
          .string()
          .meta({
            description: '取引内容（摘要）。未指定の場合は空文字列で登録されます。',
            examples: ['振込 カ）ABC'],
          })
          .exactOptional(),
        amount: z.coerce
          .bigint()
          .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
          .meta({
            description: '取引金額（単位: 円）。入金・出金の区別は entry_side で指定します。',
            examples: [5000],
          }),
        walletable_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '口座ID（walletable_type で指定した口座区分の口座のID）。口座一覧の取得API（GET /api/1/walletables）で確認できます。',
            examples: [1],
          }),
        walletable_type: z
          .enum(['bank_account', 'credit_card', 'wallet'])
          .meta({
            description:
              '口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - 現金・その他の決済口座',
            examples: ['bank_account'],
          }),
        date: z.string().meta({ description: '取引日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        balance: z.coerce
          .bigint()
          .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
          .meta({
            description:
              '残高（単位: 円）。指定しない場合、作成された明細の balance は null になります。',
            examples: [10000],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/wallet_txns/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/wallet_txns/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/wallet_txns/:id/reconcile',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator(
      'json',
      z.strictObject({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        deals: z
          .array(WalletTxnReconcileDealSchema)
          .min(1)
          .meta({ description: '紐づけ対象の取引のリスト' }),
        adjustment_deal: WalletTxnReconcileAdjustmentDealSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/wallet_txns/:id/create_deal',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator(
      'json',
      z.strictObject({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        issue_date: z.iso
          .date()
          .meta({
            description:
              '取引発生日 (yyyy-mm-dd)。明細の取引日以前の日付を指定します。省略時は明細の取引日と同日になります。',
            examples: ['2026-08-24'],
          })
          .exactOptional(),
        ref: z
          .string()
          .max(20)
          .meta({ description: '管理番号', examples: ['REF-001'] })
          .exactOptional(),
        partner_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '取引先ID', examples: [101] })
          .exactOptional(),
        deal_lines: z.array(WalletTxnDealLineSchema).min(1).meta({ description: '取引の内訳行' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/wallet_txns/:id/create_transfer',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator(
      'json',
      z.strictObject({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        transfer_from_line: WalletTxnTransferFromLineSchema,
        transfer_to_lines: z
          .array(WalletTxnTransferToLineSchema)
          .min(1)
          .meta({ description: '振替先。同一口座の重複は指定できません。' }),
        charge_lines: z
          .array(WalletTxnTransferChargeLineSchema)
          .meta({ description: '手数料等の行。省略時は手数料等なしとして扱われます。' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/wallet_txns/:id/create_private_deal',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator(
      'json',
      z.strictObject({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/wallet_txns/:id/ignore',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator(
      'json',
      z.strictObject({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/wallet_txns/:id/reset',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator(
      'json',
      z.strictObject({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/journals',
    sValidator(
      'query',
      z.object({
        download_type: z.enum(['generic', 'generic_v2', 'csv', 'pdf']),
        encoding: z.enum(['sjis', 'utf-8']).exactOptional(),
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        'visible_tags[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'partner',
                'item',
                'tag',
                'section',
                'description',
                'wallet_txn_description',
                'segment_1_tag',
                'segment_2_tag',
                'segment_3_tag',
                'all',
              ]),
            ),
          )
          .exactOptional(),
        'visible_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['deal_id', 'transfer_id', 'manual_journal_id'])),
          )
          .exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/journals/reports/:id/status',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/journals/reports/:id/download',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/journals/search',
    sValidator(
      'json',
      z.strictObject({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID' }),
        start_issue_date: z.iso
          .date()
          .meta({
            description:
              '発生日 開始 (YYYY-MM-DD、両端含む)。deal_ids が指定されていない場合は必須。',
          })
          .exactOptional(),
        end_issue_date: z.iso
          .date()
          .meta({
            description:
              '発生日 終了 (YYYY-MM-DD、両端含む)。deal_ids が指定されていない場合は必須。',
          })
          .exactOptional(),
        deal_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description:
              '取引ID配列。最大 500 件で、超えた場合は 400。複数指定は OR。指定時は発生日範囲を省略可能。両方指定した場合は取引の仕訳のうち発生日範囲内のものだけが返る。',
          })
          .exactOptional(),
        start_created_date: z.iso
          .date()
          .meta({
            description:
              '作成日 開始 (YYYY-MM-DD、両端含む)。仕訳の作成日時 (created_at) を日付単位で絞り込む。',
          })
          .exactOptional(),
        end_created_date: z.iso
          .date()
          .meta({
            description:
              '作成日 終了 (YYYY-MM-DD、両端含む)。仕訳の作成日時 (created_at) を日付単位で絞り込む。',
          })
          .exactOptional(),
        account_item_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              '勘定科目ID (単数)。仕訳帳画面と同様に単数指定のみ。指定した勘定科目が仮払消費税等 / 仮受消費税等の場合、税抜経理の期間は消費税行の元になる明細行 (税額があるもの) も検索対象に含まれます。',
          })
          .exactOptional(),
        partner_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '取引先ID (単数)。' })
          .exactOptional(),
        item_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '品目ID (単数)。' })
          .exactOptional(),
        section_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              '部門ID (単数)。指定した部門が事業所に存在しない場合は 400。閲覧不可な部門を指定した場合は 0 件を返す。',
          })
          .exactOptional(),
        memo_tag_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'メモタグID (単数)。' })
          .exactOptional(),
        segment_tag_1_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'セグメント1タグID (単数)。事業所で当該セグメントが未契約の場合に指定すると 400。',
          })
          .exactOptional(),
        segment_tag_2_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'セグメント2タグID (単数)。事業所で当該セグメントが未契約の場合に指定すると 400。',
          })
          .exactOptional(),
        segment_tag_3_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'セグメント3タグID (単数)。事業所で当該セグメントが未契約の場合に指定すると 400。',
          })
          .exactOptional(),
        tax_code: z
          .int32()
          .meta({
            description: '税区分コード。仕訳内のいずれかの明細行がこの税区分に一致する仕訳を返す。',
          })
          .exactOptional(),
        detail_amount_min: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '明細金額の下限。基準は detail_amount_basis で指定。' })
          .exactOptional(),
        detail_amount_max: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '明細金額の上限。基準は detail_amount_basis で指定。' })
          .exactOptional(),
        detail_amount_basis: ReportJournalsDetailAmountBasisSchema.meta({
          description: '明細金額絞り込みの基準。既定 auto。',
        }).exactOptional(),
        adjustment: ReportJournalsAdjustmentOptionSchema.meta({
          description: '決算整理仕訳による絞り込み。',
        }).exactOptional(),
        approval_status: ReportJournalsApprovalStatusSchema.meta({
          description: '承認ステータスによる絞り込み。',
        }).exactOptional(),
        receipts: ReportJournalsReceiptsOptionSchema.meta({
          description: '証憑 (レシート) 添付有無による絞り込み。',
        }).exactOptional(),
        cost_allocation: ReportJournalsCostAllocationOptionSchema.meta({
          description: '配賦仕訳による絞り込み。',
        }).exactOptional(),
        reverse_journal: ReportJournalsReverseJournalOptionSchema.meta({
          description: '逆仕訳・元仕訳による絞り込み。',
        }).exactOptional(),
        create_user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '作成者ユーザーID。' })
          .exactOptional(),
        current_approver_user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '現在の承認待ちユーザーID (承認申請中のものが対象)。' })
          .exactOptional(),
        last_approver_user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '最終承認者ユーザーID (承認済みのものが対象)。' })
          .exactOptional(),
        comment_status: ReportJournalsCommentStatusOptionSchema.meta({
          description: 'コメントステータスによる絞り込み。',
        }).exactOptional(),
        comment_important: z
          .boolean()
          .meta({
            description:
              '重要コメントで絞り込む。true のときのみ意味を持つ。false は指定なしと同義。',
          })
          .exactOptional(),
        comment_details: z
          .string()
          .meta({ description: 'コメント本文の部分一致検索。' })
          .exactOptional(),
        comment_poster_user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'コメント投稿者ユーザーID。' })
          .exactOptional(),
        comment_recipient_user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'コメント宛先ユーザーID。' })
          .exactOptional(),
        receipt_partner_name: z
          .string()
          .meta({ description: '証憑の発行元名で検索 (部分一致)。' })
          .exactOptional(),
        ref_number: z
          .string()
          .meta({ description: '管理番号 (ref_number) による前方一致検索。' })
          .exactOptional(),
        txn_number: z
          .string()
          .meta({ description: '仕訳番号 (txn_number) による完全一致検索。' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: '明細行の備考による部分一致検索。行単位ではなく仕訳単位で返る。' })
          .exactOptional(),
        wallet_txn_description: z
          .string()
          .meta({
            description:
              '口座明細の取引内容による部分一致検索。口座明細から作られた仕訳のみが対象。',
          })
          .exactOptional(),
        order_by: ReportJournalsOrderByOptionSchema.meta({
          description: '並び順のキー。既定は txn_date。',
        }).exactOptional(),
        direction: ReportJournalsDirectionOptionSchema.meta({
          description: '並び順の方向。既定は asc。',
        }).exactOptional(),
        page_size: z
          .int32()
          .min(1)
          .max(1000)
          .meta({ description: '最大取得件数。既定 100、範囲 1〜1000。' })
          .exactOptional(),
        page_token: z
          .string()
          .meta({
            description:
              'ページネーションのトークン。前レスポンスの next_page_token をそのまま渡す。不透明文字列。',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_bs',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum([
            'partner',
            'item',
            'section',
            'account_item',
            'segment_1_tag',
            'segment_2_tag',
            'segment_3_tag',
          ])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_bs_two_years',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum([
            'partner',
            'item',
            'section',
            'account_item',
            'segment_1_tag',
            'segment_2_tag',
            'segment_3_tag',
          ])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_bs_three_years',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum([
            'partner',
            'item',
            'section',
            'account_item',
            'segment_1_tag',
            'segment_2_tag',
            'segment_3_tag',
          ])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_pl',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum([
            'partner',
            'item',
            'section',
            'account_item',
            'segment_1_tag',
            'segment_2_tag',
            'segment_3_tag',
          ])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        cost_allocation: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_pl_two_years',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum([
            'partner',
            'item',
            'section',
            'account_item',
            'segment_1_tag',
            'segment_2_tag',
            'segment_3_tag',
          ])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        cost_allocation: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_pl_three_years',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum([
            'partner',
            'item',
            'section',
            'account_item',
            'segment_1_tag',
            'segment_2_tag',
            'segment_3_tag',
          ])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        cost_allocation: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_pl_sections',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        section_ids: z.string(),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum([
            'partner',
            'item',
            'account_item',
            'segment_1_tag',
            'segment_2_tag',
            'segment_3_tag',
          ])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        cost_allocation: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_pl_segment_1_tags',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        segment_1_tag_ids: z.string(),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum(['partner', 'item', 'section', 'account_item'])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        cost_allocation: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_pl_segment_2_tags',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        segment_2_tag_ids: z.string(),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum(['partner', 'item', 'section', 'account_item'])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        cost_allocation: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_pl_segment_3_tags',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        segment_3_tag_ids: z.string(),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum(['partner', 'item', 'section', 'account_item'])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        cost_allocation: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_cr',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum([
            'partner',
            'item',
            'section',
            'account_item',
            'segment_1_tag',
            'segment_2_tag',
            'segment_3_tag',
          ])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        cost_allocation: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_cr_two_years',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum([
            'partner',
            'item',
            'section',
            'account_item',
            'segment_1_tag',
            'segment_2_tag',
            'segment_3_tag',
          ])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        cost_allocation: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_cr_three_years',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum([
            'partner',
            'item',
            'section',
            'account_item',
            'segment_1_tag',
            'segment_2_tag',
            'segment_3_tag',
          ])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        cost_allocation: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_cr_sections',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        section_ids: z.string(),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum([
            'partner',
            'item',
            'account_item',
            'segment_1_tag',
            'segment_2_tag',
            'segment_3_tag',
          ])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        cost_allocation: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_cr_segment_1_tags',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        segment_1_tag_ids: z.string(),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum(['partner', 'item', 'section', 'account_item'])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        cost_allocation: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_cr_segment_2_tags',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        segment_2_tag_ids: z.string(),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum(['partner', 'item', 'section', 'account_item'])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        cost_allocation: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_cr_segment_3_tags',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        segment_3_tag_ids: z.string(),
        fiscal_year: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        start_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        end_month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        account_item_display_type: z.enum(['account_item', 'group']).exactOptional(),
        breakdown_display_type: z
          .enum(['partner', 'item', 'section', 'account_item'])
          .exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        item_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        cost_allocation: z.enum(['only', 'without']).exactOptional(),
        approval_flow_status: z.enum(['without_in_progress', 'all']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/general_ledgers',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        start_date: z.iso.date().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        end_date: z.iso.date().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        account_item_name: z.string().exactOptional(),
        tax_name: z
          .enum([
            '課税',
            '対象外',
            '非課税',
            '不課税',
            '輸出等',
            '未選択',
            '課税売上',
            '輸出売上',
            '非課売上',
            '非資売上',
            '有価譲渡',
            '対外売上',
            '課税売返',
            '輸出売返',
            '非課売返',
            '非資売返',
            '課税売倒',
            '輸出売倒',
            '非課売倒',
            '非資売倒',
            '課税売回',
            '課対輸本',
            '非対輸本',
            '共対輸本',
            '課対輸税',
            '非対輸税',
            '共対輸税',
            '地消貨割',
            '課対仕入',
            '非対仕入',
            '共対仕入',
            '非課仕入',
            '対外仕入',
            '課対仕返',
            '非対仕返',
            '共対仕返',
            '非課仕返',
            '課売上一',
            '課売上二',
            '課売上三',
            '課売上四',
            '課売上五',
            '課売上六',
            '課対輸返',
            '非対輸返',
            '共対輸返',
            '課売返一',
            '課売返二',
            '課売返三',
            '課売返四',
            '課売返五',
            '課売返六',
          ])
          .exactOptional(),
        tax_rate: z
          .enum([
            'tax_rate_5',
            'tax_rate_8',
            'tax_rate_10',
            'tax_rate_r8',
            'tax_rate_5_exempt_80',
            'tax_rate_5_exempt_70',
            'tax_rate_5_exempt_50',
            'tax_rate_5_exempt_30',
            'tax_rate_8_exempt_80',
            'tax_rate_8_exempt_70',
            'tax_rate_8_exempt_50',
            'tax_rate_8_exempt_30',
            'tax_rate_10_exempt_80',
            'tax_rate_10_exempt_70',
            'tax_rate_10_exempt_50',
            'tax_rate_10_exempt_30',
            'tax_rate_r8_exempt_80',
            'tax_rate_r8_exempt_70',
            'tax_rate_r8_exempt_50',
            'tax_rate_r8_exempt_30',
          ])
          .exactOptional(),
        adjustment: z.enum(['only', 'without']).exactOptional(),
        cost_allocation: z.enum(['only', 'without']).exactOptional(),
        partner_name: z.string().exactOptional(),
        item_name: z.string().exactOptional(),
        section_name: z.string().exactOptional(),
        tag_name: z.string().exactOptional(),
        segment_tag_1_name: z.string().exactOptional(),
        segment_tag_2_name: z.string().exactOptional(),
        segment_tag_3_name: z.string().exactOptional(),
        approval_flow_status: z.enum(['all', 'without_in_progress']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/receipts',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        start_date: z.string(),
        end_date: z.string(),
        user_name: z.string().exactOptional(),
        number: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        comment_type: z.enum(['posted', 'raised', 'resolved']).exactOptional(),
        comment_important: z.stringbool().exactOptional(),
        category: z
          .enum(['all', 'without_deal', 'with_expense_application_line', 'with_deal', 'ignored'])
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(9223372036854775808n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(3000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/receipts',
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'メモ (255文字以内)', examples: ['タクシー利用'] })
          .exactOptional(),
        receipt: z
          .file()
          .meta({
            description: '証憑ファイル（multipart/form-dataのファイルパートとして送信します）',
          }),
        receipt_metadatum_partner_name: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              '発行元。本APIではmultipart/form-dataで送信するため、更新APIと異なりreceipt_metadatum_のプレフィックスが付いたフラットなキー名で指定します。',
            examples: ['freeeパートナー'],
          })
          .exactOptional(),
        receipt_metadatum_issue_date: z
          .string()
          .nullable()
          .meta({ description: '発行日 (yyyy-mm-dd)', examples: ['2019-12-17'] })
          .exactOptional(),
        receipt_metadatum_amount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(-999999999999n).max(999999999999n))
              .nullable()
              .meta({ description: '金額（円）', examples: [5250] }),
          )
          .exactOptional(),
        qualified_invoice: z
          .enum(['qualified', 'not_qualified', 'unselected'])
          .meta({
            description:
              '適格請求書等（qualified: 該当する、not_qualified: 該当しない、unselected: 未選択）。未指定の場合はOCR解析結果が採用されます。',
            examples: ['qualified'],
          })
          .exactOptional(),
        document_type: z
          .enum(['receipt', 'invoice', 'other'])
          .meta({
            description:
              '書類の種類（receipt: 領収書、invoice: 請求書、other: その他）。未指定の場合はOCR解析結果が採用されます。',
            examples: ['receipt'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/receipts/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/receipts/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ReceiptUpdateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'メモ (255文字以内)', examples: ['タクシー利用'] })
          .exactOptional(),
        receipt_metadatum: z
          .object({
            partner_name: z
              .string()
              .max(255)
              .nullable()
              .meta({ description: '発行元', examples: ['freeeパートナー'] })
              .exactOptional(),
            issue_date: z
              .string()
              .nullable()
              .meta({ description: '発行日 (yyyy-mm-dd)', examples: ['2019-12-17'] })
              .exactOptional(),
            amount: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z.coerce
                  .bigint()
                  .pipe(z.int64().min(-999999999999n).max(999999999999n))
                  .nullable()
                  .meta({ description: '金額（円）', examples: [5250] }),
              )
              .exactOptional(),
          })
          .meta({
            description: '電子帳簿保存法の検索要件に対応するメタデータ（発行元・発行日・金額）',
          })
          .exactOptional(),
        qualified_invoice: z
          .enum(['qualified', 'not_qualified', 'unselected'])
          .meta({
            description:
              '適格請求書等（qualified: 該当する、not_qualified: 該当しない、unselected: 未選択）',
            examples: ['qualified'],
          })
          .exactOptional(),
        invoice_registration_number: z
          .string()
          .regex(/^T?[1-9][0-9]{12}$/)
          .min(13)
          .max(14)
          .meta({
            description:
              'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の14桁の文字列。先頭のTは省略可能です（省略した場合もT付きの登録番号として登録され、レスポンスではT付きの14桁で返ります）\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
            examples: ['T1000000000001'],
          })
          .exactOptional(),
        document_type: z
          .enum(['receipt', 'invoice', 'other'])
          .meta({
            description: '書類の種類（receipt: 領収書、invoice: 請求書、other: その他）',
            examples: ['receipt'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/receipts/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/receipts/:id/download',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/expense_applications',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        status: z
          .enum([
            'draft',
            'in_progress',
            'approved',
            'rejected',
            'feedback',
            'unsettled',
            'settled',
          ])
          .exactOptional(),
        payroll_attached: z.stringbool().exactOptional(),
        start_transaction_date: z.string().exactOptional(),
        end_transaction_date: z.string().exactOptional(),
        application_number: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        title: z.string().max(250).exactOptional(),
        start_issue_date: z.string().exactOptional(),
        end_issue_date: z.string().exactOptional(),
        applicant_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        approver_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        min_amount: z.coerce.bigint().pipe(z.int64().min(0n).max(2147483647n)).exactOptional(),
        max_amount: z.coerce.bigint().pipe(z.int64().min(0n).max(2147483647n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(9223372036854775808n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/expense_applications',
    sValidator('json', ExpenseApplicationCreateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        title: z
          .string()
          .max(250)
          .meta({ description: '申請タイトル (250文字以内)', examples: ['大阪出張'] }),
        issue_date: z
          .string()
          .meta({
            description: '申請日 (yyyy-mm-dd)<br>\n指定しない場合は当日の日付が登録されます。\n',
            examples: ['2019-12-17'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(10000)
          .meta({ description: '備考 (10000文字以内)', examples: ['◯◯連携先ID: cx12345'] })
          .exactOptional(),
        section_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '部門ID', examples: [101] })
          .exactOptional(),
        tag_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n))
                .meta({ examples: [202] }),
            ),
          )
          .meta({ description: 'メモタグID' })
          .exactOptional(),
        purchase_lines: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                receipt_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: 'ファイルボックス（証憑ファイル）ID', examples: [606] })
                  .exactOptional(),
                transaction_date: z
                  .string()
                  .meta({ description: '発生日(yyyy-mm-dd)', examples: ['2019-12-17'] }),
                sub_receipt_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(1n))
                        .meta({ examples: [606] }),
                    ),
                  )
                  .meta({
                    description:
                      '補足資料（配列）\n  receipt_id（証憑ファイル）を指定してください。\n  receipt_id（証憑ファイル）は5個まで指定できます',
                  })
                  .exactOptional(),
                use_currency: z
                  .stringbool()
                  .meta({
                    description:
                      '外貨を利用するか<br>\ntrueを指定する場合は、expense_application_purchase_line_currencyも指定してください。事業所の外貨利用設定が無効な場合は400エラーになります。<br>',
                    examples: [true],
                  })
                  .exactOptional(),
                expense_application_purchase_line_currency: z
                  .object({
                    currency_id: z.coerce
                      .bigint()
                      .pipe(z.int64().min(1n))
                      .meta({
                        description:
                          '通貨ID。事業所で利用可能な通貨を指定します。存在しない通貨IDを指定すると400エラーになります。',
                        examples: [1],
                      })
                      .exactOptional(),
                    currency_code: z
                      .string()
                      .meta({
                        description:
                          '通貨コード（ISO 4217）。currency_idの通貨コードと一致しない場合は400エラーになります。',
                        examples: ['USD'],
                      })
                      .exactOptional(),
                    exchange_rate: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .meta({
                        description:
                          '為替レート（小数点以下4桁まで）。5桁以上を指定すると400エラーになります。',
                        examples: [150.25],
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      '申請行の通貨情報<br>\nuse_currencyにtrueを指定した場合に有効です。',
                  })
                  .exactOptional(),
                expense_application_lines: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        description: z
                          .string()
                          .max(250)
                          .meta({
                            description: '内容 (250文字以内)',
                            examples: ['交通費：新幹線往復（東京〜大阪）'],
                          })
                          .exactOptional(),
                        amount: z.coerce
                          .bigint()
                          .pipe(z.int64().min(0n).max(2147483647n))
                          .meta({
                            description:
                              '金額（円）<br>\nuse_currency・exchange_rate・currency_amountをすべて指定した場合は省略できます。省略した場合は、外貨額と為替レートからサーバーが円換算した金額を設定します。指定した場合は、換算額と異なっていても指定した金額がそのまま保存されます（カード手数料などで換算額と実際の申請金額が異なる場合は、実際の金額を指定してください）。<br>\n上記を指定しない場合は、金額を指定してください。',
                            examples: [15200],
                          })
                          .exactOptional(),
                        expense_application_line_template_id: z.coerce
                          .bigint()
                          .pipe(z.int64().min(1n))
                          .meta({
                            description:
                              '経費科目ID<br>\n申請時（draftにfalseを指定した時）は、経費科目の利用可能範囲（部門・申請者）により、section_idの部門と申請者で利用できない経費科目を指定すると400エラーになります。下書きでは利用可否を検証しません。<br>\n利用可能な経費科目は、経費科目一覧APIのsection_ids[]に部門IDを指定して取得してください。',
                            examples: [505],
                          })
                          .exactOptional(),
                        expense_application_line_currency_amount: z
                          .object({
                            currency_amount: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '外貨額（小数点以下4桁まで）。5桁以上を指定すると400エラーになります。',
                                examples: [100],
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              '明細行の外貨額<br>\n申請行でuse_currencyにtrueを指定した場合に有効です。<br>\n外貨額と為替レートから円換算した金額は、amountを省略した場合にamountへ設定されます。amountを指定した場合も、円換算した金額はレスポンスのsystem_calc_amountとして返ります。円換算時の端数は、事業所の経費精算設定の端数処理に従います。',
                          })
                          .exactOptional(),
                        custom_values: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                key: z
                                  .string()
                                  .regex(/^[a-z][a-z0-9_]*$/)
                                  .max(64)
                                  .meta({
                                    description:
                                      'カスタム申請項目のキー。経費科目APIのカスタム申請項目が返すkeyを指定します。<br>\n明細行の経費科目に存在しないキーを指定した場合は400エラーになります。',
                                    examples: ['travel_days'],
                                  }),
                                type: z
                                  .enum([
                                    'single_line_string',
                                    'multi_line_string',
                                    'date',
                                    'date_range',
                                    'datetime',
                                    'pulldown',
                                    'radio_button',
                                    'checkbox',
                                    'number',
                                  ])
                                  .meta({
                                    description:
                                      'カスタム申請項目の入力形式<br>\n経費科目に登録されているカスタム申請項目の入力形式と一致しない場合は400エラーになります。',
                                    examples: ['number'],
                                  }),
                                value: z
                                  .any()
                                  .nullable()
                                  .meta({
                                    description:
                                      'カスタム申請項目の値。typeによって指定できる形式が変わります。<br>\n<ul>\n  <li>single_line_string: 文字列 (255文字以内)</li>\n  <li>multi_line_string: 文字列 (10000文字以内)</li>\n  <li>date: 文字列 (yyyy-mm-dd)</li>\n  <li>date_range: start_date（開始日 yyyy-mm-dd）とend_date（終了日 yyyy-mm-dd）を持つオブジェクト</li>\n  <li>datetime: 文字列 (yyyy-mm-dd hh:mm)</li>\n  <li>pulldown: 文字列。カスタム申請項目の選択肢のいずれか</li>\n  <li>radio_button: 文字列。カスタム申請項目の選択肢のいずれか</li>\n  <li>checkbox: 文字列の配列。カスタム申請項目の選択肢のうち選択されたもの</li>\n  <li>number: 数値 (10桁以内、小数3桁まで)</li>\n</ul>\nnullまたは未指定の場合は未入力として扱います。入力設定が必須のカスタム申請項目を未入力で申請すると400エラーになります。',
                                    examples: [2],
                                  })
                                  .exactOptional(),
                              }),
                            ),
                          )
                          .meta({
                            description:
                              'カスタム申請項目の値一覧（配列）<br>\n経費科目に設定されたカスタム申請項目に対する入力値を指定します。カスタム申請項目の一覧は経費科目APIから取得してください。<br>\n金額の自動計算が設定された経費科目では、custom_valuesから計算した金額とamountが一致しない場合は400エラーになります（サーバー側の計算結果でamountを上書きすることはありません）。',
                          })
                          .exactOptional(),
                        tag_assignment: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              '明細行の部門・メモタグ・セグメントの付与先<br>\n<ul>\n  <li>application: 申請全体に付与（画面の「申請全体に合わせる」）。申請全体のsection_id・tag_ids・segment_1〜3_tag_idを明細行に適用します。明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定しても無視します。</li>\n  <li>line: 明細に個別付与（画面の「個別付与」）。明細行のsection_id・tag_ids・segment_1〜3_tag_idを明細行に設定します。</li>\n</ul>\n未指定またはnullの場合は申請全体に付与（application）として作成します。<br>\n明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定する場合は、lineを指定してください。tag_assignmentを指定せずにこれらを指定すると400エラーになります。<br>\n上記以外の値を指定すると400エラーになります。',
                            examples: ['line'],
                          })
                          .exactOptional(),
                        section_id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z.coerce
                              .bigint()
                              .pipe(z.int64().min(1n))
                              .nullable()
                              .meta({
                                description:
                                  '明細行の部門ID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合は部門なしになります。<br>\n存在しない部門や、申請者が利用できない部門を指定すると400エラーになります。',
                                examples: [101],
                              }),
                          )
                          .exactOptional(),
                        tag_ids: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.coerce
                                .bigint()
                                .pipe(z.int64().min(1n))
                                .meta({ examples: [202] }),
                            ),
                          )
                          .meta({
                            description:
                              '明細行のメモタグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定の場合はメモタグなしになります。<br>\n存在しないメモタグを指定すると400エラーになります。',
                          })
                          .exactOptional(),
                        segment_1_tag_id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z.coerce
                              .bigint()
                              .pipe(z.int64().min(1n))
                              .nullable()
                              .meta({
                                description:
                                  '明細行のセグメント１タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント１タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント１が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                                examples: [1],
                              }),
                          )
                          .exactOptional(),
                        segment_2_tag_id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z.coerce
                              .bigint()
                              .pipe(z.int64().min(1n))
                              .nullable()
                              .meta({
                                description:
                                  '明細行のセグメント２タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント２タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント２が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                                examples: [2],
                              }),
                          )
                          .exactOptional(),
                        segment_3_tag_id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z.coerce
                              .bigint()
                              .pipe(z.int64().min(1n))
                              .nullable()
                              .meta({
                                description:
                                  '明細行のセグメント３タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント３タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント３が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                                examples: [3],
                              }),
                          )
                          .exactOptional(),
                      }),
                    ),
                  )
                  .meta({ description: '明細行一覧（配列）' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: '経費申請の申請行一覧（配列）' })
          .exactOptional(),
        approval_flow_route_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '申請経路ID<br>\n<ul>\n    <li>経費申請のステータスを申請中として作成する場合は、必ず指定してください。</li>\n    <li>指定する申請経路IDは、申請経路APIを利用して取得してください。</li>\n    <li>\n        未指定の場合は、基本経路を設定している事業所では基本経路が、基本経路を設定していない事業所では利用可能な申請経路の中から最初の申請経路が自動的に使用されます。\n        <ul>\n           <li>意図しない申請経路を持った経費申請の作成を防ぐために、使用する申請経路IDを指定することを推奨します。</li>\n        </ul>\n    </li>\n    <li>\n        法人スタータープラン、法人スタンダードプラン（および旧法人ベーシックプラン）の事業所では以下のデフォルトで用意された申請経路のみ指定できます\n        <ul>\n        <li>指定なし</li>\n        <li>承認者を指定</li>\n        </ul>\n    </li>\n</ul>\n',
            examples: [1],
          })
          .exactOptional(),
        approver_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '承認者のユーザーID<br>\n「承認者を指定」の経路を申請経路として使用する場合に指定してください。<br>\n指定する承認者のユーザーIDは、申請経路APIを利用して取得してください。\n',
            examples: [1],
          })
          .exactOptional(),
        applicant_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
                examples: [1],
              }),
          )
          .exactOptional(),
        approval_flow_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
                examples: [1],
              }),
          )
          .exactOptional(),
        draft: z
          .stringbool()
          .meta({
            description:
              '経費申請のステータス<br>\nfalseを指定した時は申請中（in_progress）で経費申請を作成します。<br>\ntrueを指定した時は下書き（draft）で経費申請を作成します。<br>\n未指定の時は下書きとみなして経費申請を作成します。\n',
            examples: [true],
          })
          .exactOptional(),
        parent_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '親申請ID(法人アドバンスプラン（および旧法人プロフェッショナルプラン）, 法人エンタープライズプラン)<br>\n<ul>\n  <li>承認済みの既存各種申請IDのみ指定可能です。</li>\n  <li>各種申請一覧APIを利用して取得してください。</li>\n  <li>親申請の種別を購買申請にする場合は parent_type に PurchaseRequest を指定してください。</li>\n</ul>\n',
            examples: [2],
          })
          .exactOptional(),
        parent_type: z
          .string()
          .meta({
            description:
              '親申請の種別 (parent_id を指定した場合のみ有効)<br>\n<ul>\n  <li>ApprovalRequest: 各種申請 (parent_type 未指定時のデフォルト)</li>\n  <li>PurchaseRequest: 購買申請</li>\n</ul>\n上記以外の値を指定するとバリデーションエラーになります。\n',
            examples: ['ApprovalRequest'],
          })
          .exactOptional(),
        segment_1_tag_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              'セグメント１タグID<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
            examples: [1],
          })
          .exactOptional(),
        segment_2_tag_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              'セグメント２タグID<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
            examples: [2],
          })
          .exactOptional(),
        segment_3_tag_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              'セグメント３タグID<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
            examples: [3],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/expense_applications/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/expense_applications/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ExpenseApplicationUpdateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        title: z
          .string()
          .max(250)
          .meta({ description: '申請タイトル (250文字以内)', examples: ['大阪出張'] }),
        issue_date: z
          .string()
          .meta({
            description: '申請日 (yyyy-mm-dd)<br>\n指定しない場合は当日の日付が登録されます。\n',
            examples: ['2019-12-17'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(10000)
          .meta({ description: '備考 (10000文字以内)', examples: ['◯◯連携先ID: cx12345'] })
          .exactOptional(),
        section_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '部門ID<br>\n未指定の場合は部門なしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。',
            examples: [101],
          })
          .exactOptional(),
        tag_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n))
                .meta({ examples: [202] }),
            ),
          )
          .meta({
            description:
              'メモタグID<br>\n未指定の場合はメモタグなしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。',
          })
          .exactOptional(),
        purchase_lines: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      '経費申請の申請行ID: 既存申請行を更新する場合に指定します。IDを指定しない申請行は、新規行として扱われ追加されます。また、purchase_linesに含まれない既存の申請行は削除されます。更新後も残したい行は、必ず経費申請の申請行IDを指定してpurchase_linesに含めてください。',
                    examples: [1],
                  })
                  .exactOptional(),
                transaction_date: z
                  .string()
                  .meta({ description: '発生日(yyyy-mm-dd)', examples: ['2019-12-17'] }),
                receipt_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: 'ファイルボックス（証憑ファイル）ID', examples: [606] })
                  .exactOptional(),
                sub_receipt_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(1n))
                        .meta({ examples: [606] }),
                    ),
                  )
                  .meta({
                    description:
                      '補足資料（配列）\n  receipt_id（証憑ファイル）を指定してください。\n  receipt_id（証憑ファイル）は5個まで指定できます',
                  })
                  .exactOptional(),
                use_currency: z
                  .stringbool()
                  .meta({
                    description:
                      '外貨を利用するか<br>\ntrueを指定する場合は、expense_application_purchase_line_currencyも指定してください。事業所の外貨利用設定が無効な場合は400エラーになります。<br>\n更新時、use_currencyを省略した場合は既存の外貨情報が保持されます。falseを指定した場合のみ外貨情報が削除されます。<br>',
                    examples: [true],
                  })
                  .exactOptional(),
                expense_application_purchase_line_currency: z
                  .object({
                    currency_id: z.coerce
                      .bigint()
                      .pipe(z.int64().min(1n))
                      .meta({
                        description:
                          '通貨ID。事業所で利用可能な通貨を指定します。存在しない通貨IDを指定すると400エラーになります。',
                        examples: [1],
                      })
                      .exactOptional(),
                    currency_code: z
                      .string()
                      .meta({
                        description:
                          '通貨コード（ISO 4217）。currency_idの通貨コードと一致しない場合は400エラーになります。',
                        examples: ['USD'],
                      })
                      .exactOptional(),
                    exchange_rate: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .meta({
                        description:
                          '為替レート（小数点以下4桁まで）。5桁以上を指定すると400エラーになります。',
                        examples: [150.25],
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      '申請行の通貨情報<br>\nuse_currencyにtrueを指定した場合に有効です。',
                  })
                  .exactOptional(),
                expense_application_lines: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        id: z.coerce
                          .bigint()
                          .pipe(z.int64().min(1n))
                          .meta({
                            description:
                              '経費申請の明細行ID: 既存明細行を更新する場合に指定します。IDを指定しない明細行は、新規行として扱われ追加されます。また、expense_application_linesに含まれない既存の明細行は削除されます。更新後も残したい行は、必ず経費申請の明細行IDを指定してexpense_application_linesに含めてください。',
                            examples: [1],
                          })
                          .exactOptional(),
                        description: z
                          .string()
                          .max(250)
                          .meta({
                            description: '内容 (250文字以内)',
                            examples: ['交通費：新幹線往復（東京〜大阪）'],
                          })
                          .exactOptional(),
                        amount: z.coerce
                          .bigint()
                          .pipe(z.int64().min(0n).max(2147483647n))
                          .meta({
                            description:
                              '金額（円）<br>\nuse_currency・exchange_rate・currency_amountをすべて指定した場合は省略できます。省略した場合は、外貨額と為替レートからサーバーが円換算した金額を設定します。指定した場合は、換算額と異なっていても指定した金額がそのまま保存されます（カード手数料などで換算額と実際の申請金額が異なる場合は、実際の金額を指定してください）。<br>\n上記を指定しない場合は、金額を指定してください。',
                            examples: [15200],
                          })
                          .exactOptional(),
                        expense_application_line_template_id: z.coerce
                          .bigint()
                          .pipe(z.int64().min(1n))
                          .meta({
                            description:
                              '経費科目ID<br>\n申請時（draftにfalseを指定した時）は、経費科目の利用可能範囲（部門・申請者）により、section_idの部門と申請者で利用できない経費科目を指定すると400エラーになります。下書きでは利用可否を検証しません。<br>\n利用可能な経費科目は、経費科目一覧APIのsection_ids[]に部門IDを指定して取得してください。',
                            examples: [505],
                          })
                          .exactOptional(),
                        expense_application_line_currency_amount: z
                          .object({
                            currency_amount: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '外貨額（小数点以下4桁まで）。5桁以上を指定すると400エラーになります。',
                                examples: [100],
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              '明細行の外貨額<br>\n申請行でuse_currencyにtrueを指定した場合に有効です。<br>\n外貨額と為替レートから円換算した金額は、amountを省略した場合にamountへ設定されます。amountを指定した場合も、円換算した金額はレスポンスのsystem_calc_amountとして返ります。円換算時の端数は、事業所の経費精算設定の端数処理に従います。',
                          })
                          .exactOptional(),
                        custom_values: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                key: z
                                  .string()
                                  .regex(/^[a-z][a-z0-9_]*$/)
                                  .max(64)
                                  .meta({
                                    description:
                                      'カスタム申請項目のキー。経費科目APIのカスタム申請項目が返すkeyを指定します。<br>\n明細行の経費科目に存在しないキーを指定した場合は400エラーになります。',
                                    examples: ['travel_days'],
                                  }),
                                type: z
                                  .enum([
                                    'single_line_string',
                                    'multi_line_string',
                                    'date',
                                    'date_range',
                                    'datetime',
                                    'pulldown',
                                    'radio_button',
                                    'checkbox',
                                    'number',
                                  ])
                                  .meta({
                                    description:
                                      'カスタム申請項目の入力形式<br>\n経費科目に登録されているカスタム申請項目の入力形式と一致しない場合は400エラーになります。',
                                    examples: ['number'],
                                  }),
                                value: z
                                  .any()
                                  .nullable()
                                  .meta({
                                    description:
                                      'カスタム申請項目の値。typeによって指定できる形式が変わります。<br>\n<ul>\n  <li>single_line_string: 文字列 (255文字以内)</li>\n  <li>multi_line_string: 文字列 (10000文字以内)</li>\n  <li>date: 文字列 (yyyy-mm-dd)</li>\n  <li>date_range: start_date（開始日 yyyy-mm-dd）とend_date（終了日 yyyy-mm-dd）を持つオブジェクト</li>\n  <li>datetime: 文字列 (yyyy-mm-dd hh:mm)</li>\n  <li>pulldown: 文字列。カスタム申請項目の選択肢のいずれか</li>\n  <li>radio_button: 文字列。カスタム申請項目の選択肢のいずれか</li>\n  <li>checkbox: 文字列の配列。カスタム申請項目の選択肢のうち選択されたもの</li>\n  <li>number: 数値 (10桁以内、小数3桁まで)</li>\n</ul>\nnullまたは未指定の場合は未入力として扱います。入力設定が必須のカスタム申請項目を未入力で申請すると400エラーになります。',
                                    examples: [2],
                                  })
                                  .exactOptional(),
                              }),
                            ),
                          )
                          .meta({
                            description:
                              'カスタム申請項目の値一覧（配列）<br>\n経費科目に設定されたカスタム申請項目に対する入力値を指定します。カスタム申請項目の一覧は経費科目APIから取得してください。<br>\n明細行のカスタム申請項目の値は、指定したcustom_valuesの内容で置き換えられます。custom_valuesに含まれない既存の値は削除されるため、更新後も残したい値は必ずcustom_valuesに含めてください。<br>\n金額の自動計算が設定された経費科目では、custom_valuesから計算した金額とamountが一致しない場合は400エラーになります（サーバー側の計算結果でamountを上書きすることはありません）。',
                          })
                          .exactOptional(),
                        tag_assignment: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              '明細行の部門・メモタグ・セグメントの付与先<br>\n<ul>\n  <li>application: 申請全体に付与（画面の「申請全体に合わせる」）。申請全体のsection_id・tag_ids・segment_1〜3_tag_idを明細行に適用します。明細に個別付与した部門・メモタグ・セグメントは削除されます。明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定しても無視します。</li>\n  <li>line: 明細に個別付与（画面の「個別付与」）。明細行の部門・メモタグ・セグメントを、明細行のsection_id・tag_ids・segment_1〜3_tag_idの内容で置き換えます。指定しなかった項目は空になるため、更新後も残したい値は必ず指定してください。</li>\n</ul>\n未指定またはnullの場合、既存の明細行の部門・メモタグ・セグメントと付与先は変更しません（申請全体のsection_id・tag_ids・segment_1〜3_tag_idと異なり、省略しても削除されません）。新規に追加する明細行は申請全体に付与（application）として作成します。<br>\nただし未指定またはnullの場合、経費科目の利用可否は明細行の部門ではなく申請全体のsection_idで判定します。個別付与した明細行で部門の利用制限がある経費科目を使っている場合に申請中（draft: false）にするときは、lineを指定し、明細行のsection_id・tag_ids・segment_1〜3_tag_idも指定してください。<br>\n個別付与した明細行を申請全体に合わせるには、applicationを指定してください。<br>\n明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定する場合は、lineを指定してください。tag_assignmentを指定せずにこれらを指定すると400エラーになります。<br>\n上記以外の値を指定すると400エラーになります。',
                            examples: ['line'],
                          })
                          .exactOptional(),
                        section_id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z.coerce
                              .bigint()
                              .pipe(z.int64().min(1n))
                              .nullable()
                              .meta({
                                description:
                                  '明細行の部門ID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合は部門なしになります。<br>\n存在しない部門や、申請者が利用できない部門を指定すると400エラーになります。',
                                examples: [101],
                              }),
                          )
                          .exactOptional(),
                        tag_ids: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.coerce
                                .bigint()
                                .pipe(z.int64().min(1n))
                                .meta({ examples: [202] }),
                            ),
                          )
                          .meta({
                            description:
                              '明細行のメモタグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定の場合はメモタグなしになります。<br>\n存在しないメモタグを指定すると400エラーになります。',
                          })
                          .exactOptional(),
                        segment_1_tag_id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z.coerce
                              .bigint()
                              .pipe(z.int64().min(1n))
                              .nullable()
                              .meta({
                                description:
                                  '明細行のセグメント１タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント１タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント１が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                                examples: [1],
                              }),
                          )
                          .exactOptional(),
                        segment_2_tag_id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z.coerce
                              .bigint()
                              .pipe(z.int64().min(1n))
                              .nullable()
                              .meta({
                                description:
                                  '明細行のセグメント２タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント２タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント２が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                                examples: [2],
                              }),
                          )
                          .exactOptional(),
                        segment_3_tag_id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z.coerce
                              .bigint()
                              .pipe(z.int64().min(1n))
                              .nullable()
                              .meta({
                                description:
                                  '明細行のセグメント３タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント３タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント３が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                                examples: [3],
                              }),
                          )
                          .exactOptional(),
                      }),
                    ),
                  )
                  .meta({ description: '明細行一覧（配列）' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: '経費申請の申請行一覧（配列）' })
          .exactOptional(),
        approval_flow_route_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '申請経路ID<br>\n<ul>\n    <li>経費申請のステータスを申請中として作成する場合は、必ず指定してください。</li>\n    <li>指定する申請経路IDは、申請経路APIを利用して取得してください。</li>\n    <li>\n        未指定の場合は、基本経路を設定している事業所では基本経路が、基本経路を設定していない事業所では利用可能な申請経路の中から最初の申請経路が自動的に使用されます。\n        <ul>\n          <li>意図しない申請経路を持った経費申請の作成を防ぐために、使用する申請経路IDを指定することを推奨します。</li>\n        </ul>\n    </li>\n    <li>\n        法人スタータープラン、法人スタンダードプラン（および旧法人ベーシックプラン）の事業所では以下のデフォルトで用意された申請経路のみ指定できます\n        <ul>\n        <li>指定なし</li>\n        <li>承認者を指定</li>\n        </ul>\n    </li>\n</ul>\n',
            examples: [1],
          })
          .exactOptional(),
        approver_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '承認者のユーザーID<br>\n指定する承認者のユーザーIDは、申請経路APIを利用して取得してください。\n',
            examples: [1],
          })
          .exactOptional(),
        applicant_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
                examples: [1],
              }),
          )
          .exactOptional(),
        approval_flow_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
                examples: [1],
              }),
          )
          .exactOptional(),
        draft: z
          .stringbool()
          .meta({
            description:
              '経費申請のステータス<br>\nfalseを指定した時は申請中（in_progress）で経費申請を更新します。<br>\ntrueを指定した時は下書き（draft）で経費申請を更新します。<br>\n未指定の時は下書きとみなして経費申請を更新します。\n',
            examples: [true],
          })
          .exactOptional(),
        parent_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '親申請ID(法人アドバンスプラン（および旧法人プロフェッショナルプラン）, 法人エンタープライズプラン)<br>\n<ul>\n  <li>承認済みの既存各種申請IDのみ指定可能です。</li>\n  <li>各種申請一覧APIを利用して取得してください。</li>\n  <li>親申請の種別を購買申請にする場合は parent_type に PurchaseRequest を指定してください。</li>\n  <li>null を指定すると、現在設定されている親申請との関連付けを解除します。</li>\n  <li>キーを指定しない場合、親申請は更新されません（他のフィールドと同じキー未指定=更新なしの挙動）。</li>\n</ul>\n',
                examples: [2],
              }),
          )
          .exactOptional(),
        parent_type: z
          .string()
          .meta({
            description:
              '親申請の種別 (parent_id を指定した場合のみ有効)<br>\n<ul>\n  <li>ApprovalRequest: 各種申請 (parent_type 未指定時のデフォルト)</li>\n  <li>PurchaseRequest: 購買申請</li>\n</ul>\n上記以外の値を指定するとバリデーションエラーになります。\n',
            examples: ['ApprovalRequest'],
          })
          .exactOptional(),
        segment_1_tag_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              'セグメント１タグID<br>\n未指定の場合はセグメント１タグなしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
            examples: [1],
          })
          .exactOptional(),
        segment_2_tag_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              'セグメント２タグID<br>\n未指定の場合はセグメント２タグなしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
            examples: [2],
          })
          .exactOptional(),
        segment_3_tag_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              'セグメント３タグID<br>\n未指定の場合はセグメント３タグなしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
            examples: [3],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/expense_applications/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/expense_applications/:id/actions',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ExpenseApplicationActionCreateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        approval_action: z
          .enum(['approve', 'force_approve', 'cancel', 'reject', 'feedback', 'force_feedback'])
          .meta({
            description:
              '操作(approve: 承認する、force_approve: 特権承認する、cancel: 申請を取り消す、reject: 却下する、feedback: 申請者へ差し戻す、force_feedback: 承認済み・却下済みを取り消す)',
            examples: ['approve'],
          }),
        target_step_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '対象承認ステップID 経費申請の取得APIレスポンス.current_step_idを送信してください。',
            examples: [1],
          }),
        target_round: z.coerce
          .bigint()
          .pipe(z.int64().min(0n).max(2147483647n))
          .meta({
            description:
              '対象round。差し戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。経費申請の取得APIレスポンス.current_roundを送信してください。',
            examples: [1],
          }),
        next_approver_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({ description: '次ステップの承認者のユーザーID', examples: [1] }),
          )
          .exactOptional(),
        next_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '次ステップの承認部門ID<br>\n次の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
                examples: [1],
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/expense_applications/:id/parent_approvable_requests',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ExpenseApplicationParentApprovableRequestUpdateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        parent_id: z.preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce
            .bigint()
            .pipe(z.int64().min(1n))
            .nullable()
            .meta({
              description:
                '各種申請ID\n- 経費申請に関連付ける各種申請IDを指定します\n- 閲覧権限のある承認済みの既存各種申請IDのみ指定ができます\n- 既に経費申請に紐付いている各種申請との関連は解除されます\n- 経費申請に紐付く各種申請を解除する場合はnullを指定してください\n',
              examples: [1],
            }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/expense_applications/currencies',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        search_status: z.enum(['usable', 'unusable']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/expense_applications/currencies',
    sValidator('json', ExpenseApplicationCurrencyParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/expense_applications/currencies/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/expense_applications/currencies/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ExpenseApplicationCurrencyParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/expense_applications/currencies/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/expense_applications/form',
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/expense_applications/form',
    sValidator('json', ExpenseApplicationFormParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/expense_applications/amount_calculations',
    sValidator('json', ExpenseApplicationAmountCalculationCreateParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/expense_application_line_templates',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(9223372036854775808n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
        'section_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64().min(1n))),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/expense_application_line_templates',
    sValidator('json', ExpenseApplicationLineTemplateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        name: z
          .string()
          .max(1000)
          .meta({ description: '経費科目名 (1000文字以内)', examples: ['交通費'] }),
        account_item_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '経費科目に紐付ける勘定科目のID。指定した事業所に存在する勘定科目のIDのみ指定可能です（存在しない場合は400エラー）。勘定科目IDは /account_items のAPIから取得可能です。',
            examples: [1],
          }),
        item_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '経費科目に紐付ける品目のID。指定した事業所に存在する品目のIDのみ指定可能です（存在しない場合は400エラー）。勘定科目と品目の紐付けが設定されている事業所では、指定した勘定科目に紐付く品目のみ指定可能です。品目IDは /items のAPIから取得可能です。なお、レスポンスに品目IDは含まれません。',
            examples: [1],
          })
          .exactOptional(),
        tax_code: z.coerce
          .bigint()
          .pipe(z.int64().min(0n).max(2147483647n))
          .meta({
            description:
              '経費科目に紐付ける税区分コード（税区分のdisplay_categoryがtax_5: 5%表示の税区分, tax_r8: 軽減税率8%表示の税区分に該当するtax_codeのみ利用可能です。それ以外のtax_codeを指定した場合は400エラーになります。税区分のdisplay_categoryは /taxes/companies/{company_id}のAPIから取得可能です。）',
            examples: [1],
          }),
        description: z
          .string()
          .max(1000)
          .meta({
            description: '経費科目の説明 (1000文字以内)',
            examples: ['電車、バス、飛行機などの交通費'],
          })
          .exactOptional(),
        line_description: z
          .string()
          .max(1000)
          .meta({
            description:
              '内容の補足 (1000文字以内)。経費申請の作成時に内容欄へ何を入力すべきかを申請者に案内する文言',
            examples: ['移動区間'],
          })
          .exactOptional(),
        required_receipt: z
          .stringbool()
          .meta({
            description:
              '添付ファイルの必須/任意<br>\nfalseを指定した時は申請時の領収書の添付を任意とします。<br>\ntrueを指定した時は申請時の領収書の添付を必須とします。<br>\n未指定の時は申請時の領収書の添付を任意とします。',
            examples: [true],
          })
          .exactOptional(),
        line_content_setting: z
          .enum(['optional', 'required', 'disable'])
          .meta({
            description:
              '内容の入力設定（optional: 経費申請の作成時に内容欄の入力が任意, required: 内容欄の入力が必須, disable: 内容欄を表示しない）<br>\n作成時に未指定の場合はrequiredになります。<br>\n更新時に省略した場合は変更しません（他の基本項目と異なり全置換の対象外です）。',
            examples: ['required'],
          })
          .exactOptional(),
        available_section_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64().min(1n))).max(500),
          )
          .meta({
            description:
              '利用可能な部門IDの配列。経費申請の部門が指定した部門のいずれかの場合に、この経費科目を選択できます（申請者の所属部門ではなく、経費申請で指定した部門で判定します）。<br>\navailable_user_idsと両方を設定した場合は、どちらかの設定に該当すれば選択できます。両方が空の場合は制限なしとなり、全従業員が選択できます。<br>\n空配列を指定すると部門による制限を解除します。更新時に省略した場合は変更しません。',
            examples: [[1, 2]],
          })
          .exactOptional(),
        available_user_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64().min(1n))).max(500),
          )
          .meta({
            description:
              '利用可能な事業所メンバー (ユーザー) IDの配列。経費申請の申請者が指定したメンバーのいずれかの場合に、経費申請の部門に関わらずこの経費科目を選択できます。<br>\navailable_section_idsと両方を設定した場合は、どちらかの設定に該当すれば選択できます。両方が空の場合は制限なしとなり、全従業員が選択できます。<br>\n空配列を指定するとメンバーによる制限を解除します。更新時に省略した場合は変更しません。',
            examples: [[10, 11]],
          })
          .exactOptional(),
        custom_form_parts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.strictObject({
                  id: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n))
                    .meta({
                      description:
                        'カスタム申請項目ID。サーバーが採番し、レスポンスでは常に返します。\n更新時に既存の項目を指す場合だけ指定し、新規に追加する項目では省略します。\n作成時は指定しても無視され、新しいIDが採番されます。取得した経費科目の内容をそのまま送ると、その内容をコピーした経費科目を作成できます。\n経費科目の更新で経費科目が作り直されると振り直されるため、項目を安定して識別する用途にはkeyを使ってください。',
                      examples: [1],
                    })
                    .exactOptional(),
                  key: z
                    .string()
                    .regex(/^[a-z][a-z0-9_]*$/)
                    .min(1)
                    .max(64)
                    .meta({
                      description:
                        'カスタム申請項目を識別する永続キー。英小文字で始まる1〜64文字の半角英小文字・数字・アンダースコアで、経費科目内で一意です。\n金額計算式からはこのキーを {key} の形式で参照します。\nWeb版freee会計で作成した項目など、キーが未設定の項目にはシステムが custom_field_ の後ろにカスタム申請項目IDを付けたキー (例: custom_field_12) を補って返します。\ncustom_field_ で始まるキーはシステム採番に予約されているため、新しい項目には指定できません。既存の項目には取得した値をそのまま送り返せます。',
                      examples: ['transport'],
                    }),
                  name: z
                    .string()
                    .min(1)
                    .max(255)
                    .meta({
                      description: 'カスタム申請項目名 (255文字以内)',
                      examples: ['交通手段'],
                    }),
                  type: z
                    .enum([
                      'single_line_string',
                      'multi_line_string',
                      'date',
                      'date_range',
                      'datetime',
                      'number',
                      'pulldown',
                      'checkbox',
                      'radio_button',
                    ])
                    .meta({
                      description:
                        'カスタム申請項目の入力形式 (single_line_string: 一行文字列, multi_line_string: 複数行文字列, date: 日付, date_range: 期間, datetime: 日時, number: 数値, pulldown: プルダウン, checkbox: チェックボックス, radio_button: ラジオボタン)。\n金額計算式から参照できるのは number (入力された数値)、pulldown (選択された選択肢の calculation_value)、date_range (開始日から終了日までの日数) の項目です。',
                      examples: ['pulldown'],
                    }),
                  required: z
                    .stringbool()
                    .meta({
                      description:
                        '経費申請の作成時にこの項目の入力を必須にするかどうか (true: 必須, false: 任意)',
                      examples: [true],
                    }),
                  annotation: z
                    .string()
                    .max(65535)
                    .nullable()
                    .meta({
                      description: 'カスタム申請項目の補足説明。未設定の場合はnull',
                      examples: ['利用した交通手段を選択してください'],
                    }),
                  default_value: z
                    .union([
                      z.string().max(10000).nullable(),
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ])
                    .nullable()
                    .meta({
                      description:
                        'カスタム申請項目の初期値。typeに応じた値で指定します (single_line_string: 255文字以内の文字列, multi_line_string: 10000文字以内の文字列, number: 整数部10桁・小数部3桁以内の数値)。\nそれ以外のtypeでは初期値を持てないためnullを指定します。未設定の場合はnull',
                      examples: ['電車'],
                    }),
                  unit: z
                    .string()
                    .max(255)
                    .nullable()
                    .meta({
                      description:
                        '数値の単位 (255文字以内)。typeがnumberの場合だけ指定できます。未設定の場合はnull',
                      examples: ['km'],
                    }),
                  options: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.strictObject({
                          value: z
                            .string()
                            .min(1)
                            .meta({ description: '選択肢の表示値', examples: ['電車'] }),
                          calculation_value: z.preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .nullable()
                              .meta({
                                description:
                                  '金額計算式から参照されたときの評価値。計算に使わない選択肢はnull',
                                examples: [100],
                              }),
                          ),
                        }),
                      ),
                    )
                    .meta({
                      description:
                        '選択肢。typeがpulldown、checkbox、radio_buttonの場合に1件以上指定し、それ以外のtypeでは空配列を指定します。\ncalculation_valueはpulldownの選択肢を金額計算式から参照するときの評価値で、計算に使わない場合はすべての選択肢でnullにします。calculation_valueを指定する場合はすべての選択肢に指定します。',
                    }),
                }),
              )
              .max(20),
          )
          .meta({
            description:
              'カスタム申請項目 (20件以内)。配列の並び順が経費申請の作成時の表示順になります。定義はレスポンスと共通で、取得した内容をそのまま送り返せます。\n作成時はidを指定しても無視され、すべて新しい項目として作成されます。\n更新時は指定した内容でカスタム申請項目を全置換します。既存の項目を残す場合はidとkeyを、新しく追加する項目はidを省略してkeyを指定します。\n更新時に省略した場合は変更しません。空配列を指定した場合はカスタム申請項目をすべて削除します。',
          })
          .exactOptional(),
        amount_calculation_setting: z
          .discriminatedUnion('method', [
            z
              .strictObject({
                method: z
                  .literal('none')
                  .meta({ description: '金額設定 (none: 金額設定なし)', examples: ['none'] }),
              })
              .meta({ description: '金額設定なし。申請者が経費申請の作成時に金額を入力します' }),
            z
              .strictObject({
                method: z
                  .literal('fixed')
                  .meta({ description: '金額設定 (fixed: 固定金額)', examples: ['fixed'] }),
                fixed_amount: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: '固定金額 (1以上の整数)', examples: [1200] }),
              })
              .meta({
                description: '固定金額。経費申請の作成時にfixed_amountの金額が自動で入ります',
              }),
            z
              .strictObject({
                method: z
                  .literal('formula')
                  .meta({
                    description: '金額設定 (formula: 計算式から算出)',
                    examples: ['formula'],
                  }),
                rounding: z
                  .enum(['omit', 'round_up', 'round'])
                  .meta({
                    description:
                      '計算結果の端数処理 (omit: 切り捨て, round_up: 切り上げ, round: 四捨五入)。申請フォーム設定のauto_calculation_amount_fractionと同じ語彙です',
                    examples: ['round'],
                  }),
                rules: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z
                      .array(
                        z
                          .strictObject({
                            condition: z
                              .discriminatedUnion('type', [
                                z
                                  .strictObject({
                                    type: z
                                      .literal('applicant_position')
                                      .meta({
                                        description:
                                          '条件の種類 (applicant_position: 申請者の役職による条件)',
                                        examples: ['applicant_position'],
                                      }),
                                    match: z
                                      .enum(['any_of', 'none_of'])
                                      .meta({
                                        description:
                                          '役職の比較方法 (any_of: いずれかに一致, none_of: いずれにも一致しない)',
                                        examples: ['any_of'],
                                      }),
                                    position_ids: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(z.coerce.bigint().pipe(z.int64().min(1n))).min(1),
                                      )
                                      .meta({
                                        description:
                                          '条件に使用する役職IDの配列 (1件以上)。役職IDは人事労務の役職から取得します',
                                        examples: [[3, 7]],
                                      }),
                                  })
                                  .meta({ description: '申請者の役職による条件' }),
                                z
                                  .strictObject({
                                    type: z
                                      .literal('unsupported')
                                      .meta({
                                        description:
                                          '条件の種類 (unsupported: 本APIで表現できない条件)',
                                        examples: ['unsupported'],
                                      }),
                                  })
                                  .meta({
                                    description:
                                      '本APIで表現できない条件。レスポンス専用で、リクエストには指定できません',
                                  }),
                              ])
                              .meta({
                                description:
                                  'ルールの適用条件。typeで条件の種類を表します。\n- applicant_position: 申請者の役職による条件。match と position_ids を持ちます\n- unsupported: 本APIで表現できない条件 (Web版freee会計の旧設定で作成された条件式)。レスポンス専用で、リクエストには指定できません。条件を変更する場合は applicant_position の条件で送り直してください',
                              }),
                            formula: z
                              .string()
                              .min(1)
                              .max(65535)
                              .meta({
                                description:
                                  '条件に一致した場合の金額計算式。次の文法 (EBNF) で表記します。\n<pre>\nformula  = expr ;\nexpr     = term { ( "+" | "-" ) term } ;\nterm     = factor { ( "*" | "/" ) factor } ;\nfactor   = number | variable | "(" expr ")" ;\nvariable = "{" key "}" ;             key はカスタム申請項目の key\nnumber   = digit+ [ "." digit{1,3} ] ;  整数部10桁まで、負数は不可\n</pre>\n四則演算・括弧・符号なし数値・{key} 以外は指定できません。トークンの間の空白は無視し、レスポンスでは空白を除いた式を返します。\n参照できるカスタム申請項目と評価値は次のとおりです。\n- number: 入力された数値\n- pulldown: 選択された選択肢のcalculation_value (calculation_valueがnullの選択肢を持つ項目は参照できません)\n- date_range: 開始日から終了日までの日数\n- それ以外のtypeの項目は参照できません\n評価結果はroundingの指定で整数円に丸めます。\n式が文法に合わない場合は400エラーになり、エラーメッセージにエラーコード・原因のトークン・位置 (先頭を0とした文字位置) を含めます。\n除数が{key}を含まず定数として0になる式 ({amount}/0、{amount}/(1-1) など) も、同じ形式の400エラー (エラーコード division_by_zero、位置は該当する「/」) になります。除数に{key}を含む式は保存でき、申請時に0で割ることになった場合は経費申請の作成・更新が400エラーになります。',
                                examples: ['{transport}*{travel_days}*2'],
                              }),
                          })
                          .meta({ description: '条件付きの金額計算ルール' }),
                      )
                      .max(50),
                  )
                  .meta({
                    description:
                      '条件付きの金額計算ルール (50件以内)。配列の並び順に評価し、最初に条件へ一致したルールの計算式を適用します',
                  }),
                default_formula: z
                  .string()
                  .min(1)
                  .max(65535)
                  .nullable()
                  .meta({
                    description:
                      'どのルールにも一致しない場合に適用する金額計算式。ルールを持たない場合はこの式で金額を算出します。\n式の文法は rules[].formula と同じです。既定の式を持たない場合はnull',
                    examples: ['{transport}*{travel_days}'],
                  }),
              })
              .meta({
                description:
                  '計算式から算出。rulesを先頭から評価し、条件に一致した最初のルールの計算式で金額を算出します。どのルールにも一致しない場合はdefault_formulaを適用します',
              }),
          ])
          .meta({
            description:
              '金額計算設定。methodの値によって指定できるフィールドが変わります。\n- none: 金額設定なし (申請者が金額を入力します)。他のフィールドは持ちません\n- fixed: 固定金額。fixed_amountを持ちます\n- formula: 計算式から算出。rounding、rules、default_formulaを持ちます',
          })
          .meta({
            description:
              '金額計算設定。定義はレスポンスと共通で、取得した内容をそのまま送り返せます。\n計算式はカスタム申請項目のkeyを {key} の形式で参照します。同じリクエストのcustom_form_partsで指定したkeyを参照できます。\n更新時は指定した内容で金額計算設定を全置換します。更新時に省略した場合は変更しません。',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/expense_application_line_templates/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/expense_application_line_templates/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ExpenseApplicationLineTemplateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        name: z
          .string()
          .max(1000)
          .meta({ description: '経費科目名 (1000文字以内)', examples: ['交通費'] }),
        account_item_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '経費科目に紐付ける勘定科目のID。指定した事業所に存在する勘定科目のIDのみ指定可能です（存在しない場合は400エラー）。勘定科目IDは /account_items のAPIから取得可能です。',
            examples: [1],
          }),
        item_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '経費科目に紐付ける品目のID。指定した事業所に存在する品目のIDのみ指定可能です（存在しない場合は400エラー）。勘定科目と品目の紐付けが設定されている事業所では、指定した勘定科目に紐付く品目のみ指定可能です。品目IDは /items のAPIから取得可能です。なお、レスポンスに品目IDは含まれません。',
            examples: [1],
          })
          .exactOptional(),
        tax_code: z.coerce
          .bigint()
          .pipe(z.int64().min(0n).max(2147483647n))
          .meta({
            description:
              '経費科目に紐付ける税区分コード（税区分のdisplay_categoryがtax_5: 5%表示の税区分, tax_r8: 軽減税率8%表示の税区分に該当するtax_codeのみ利用可能です。それ以外のtax_codeを指定した場合は400エラーになります。税区分のdisplay_categoryは /taxes/companies/{company_id}のAPIから取得可能です。）',
            examples: [1],
          }),
        description: z
          .string()
          .max(1000)
          .meta({
            description: '経費科目の説明 (1000文字以内)',
            examples: ['電車、バス、飛行機などの交通費'],
          })
          .exactOptional(),
        line_description: z
          .string()
          .max(1000)
          .meta({
            description:
              '内容の補足 (1000文字以内)。経費申請の作成時に内容欄へ何を入力すべきかを申請者に案内する文言',
            examples: ['移動区間'],
          })
          .exactOptional(),
        required_receipt: z
          .stringbool()
          .meta({
            description:
              '添付ファイルの必須/任意<br>\nfalseを指定した時は申請時の領収書の添付を任意とします。<br>\ntrueを指定した時は申請時の領収書の添付を必須とします。<br>\n未指定の時は申請時の領収書の添付を任意とします。',
            examples: [true],
          })
          .exactOptional(),
        line_content_setting: z
          .enum(['optional', 'required', 'disable'])
          .meta({
            description:
              '内容の入力設定（optional: 経費申請の作成時に内容欄の入力が任意, required: 内容欄の入力が必須, disable: 内容欄を表示しない）<br>\n作成時に未指定の場合はrequiredになります。<br>\n更新時に省略した場合は変更しません（他の基本項目と異なり全置換の対象外です）。',
            examples: ['required'],
          })
          .exactOptional(),
        available_section_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64().min(1n))).max(500),
          )
          .meta({
            description:
              '利用可能な部門IDの配列。経費申請の部門が指定した部門のいずれかの場合に、この経費科目を選択できます（申請者の所属部門ではなく、経費申請で指定した部門で判定します）。<br>\navailable_user_idsと両方を設定した場合は、どちらかの設定に該当すれば選択できます。両方が空の場合は制限なしとなり、全従業員が選択できます。<br>\n空配列を指定すると部門による制限を解除します。更新時に省略した場合は変更しません。',
            examples: [[1, 2]],
          })
          .exactOptional(),
        available_user_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64().min(1n))).max(500),
          )
          .meta({
            description:
              '利用可能な事業所メンバー (ユーザー) IDの配列。経費申請の申請者が指定したメンバーのいずれかの場合に、経費申請の部門に関わらずこの経費科目を選択できます。<br>\navailable_section_idsと両方を設定した場合は、どちらかの設定に該当すれば選択できます。両方が空の場合は制限なしとなり、全従業員が選択できます。<br>\n空配列を指定するとメンバーによる制限を解除します。更新時に省略した場合は変更しません。',
            examples: [[10, 11]],
          })
          .exactOptional(),
        custom_form_parts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.strictObject({
                  id: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n))
                    .meta({
                      description:
                        'カスタム申請項目ID。サーバーが採番し、レスポンスでは常に返します。\n更新時に既存の項目を指す場合だけ指定し、新規に追加する項目では省略します。\n作成時は指定しても無視され、新しいIDが採番されます。取得した経費科目の内容をそのまま送ると、その内容をコピーした経費科目を作成できます。\n経費科目の更新で経費科目が作り直されると振り直されるため、項目を安定して識別する用途にはkeyを使ってください。',
                      examples: [1],
                    })
                    .exactOptional(),
                  key: z
                    .string()
                    .regex(/^[a-z][a-z0-9_]*$/)
                    .min(1)
                    .max(64)
                    .meta({
                      description:
                        'カスタム申請項目を識別する永続キー。英小文字で始まる1〜64文字の半角英小文字・数字・アンダースコアで、経費科目内で一意です。\n金額計算式からはこのキーを {key} の形式で参照します。\nWeb版freee会計で作成した項目など、キーが未設定の項目にはシステムが custom_field_ の後ろにカスタム申請項目IDを付けたキー (例: custom_field_12) を補って返します。\ncustom_field_ で始まるキーはシステム採番に予約されているため、新しい項目には指定できません。既存の項目には取得した値をそのまま送り返せます。',
                      examples: ['transport'],
                    }),
                  name: z
                    .string()
                    .min(1)
                    .max(255)
                    .meta({
                      description: 'カスタム申請項目名 (255文字以内)',
                      examples: ['交通手段'],
                    }),
                  type: z
                    .enum([
                      'single_line_string',
                      'multi_line_string',
                      'date',
                      'date_range',
                      'datetime',
                      'number',
                      'pulldown',
                      'checkbox',
                      'radio_button',
                    ])
                    .meta({
                      description:
                        'カスタム申請項目の入力形式 (single_line_string: 一行文字列, multi_line_string: 複数行文字列, date: 日付, date_range: 期間, datetime: 日時, number: 数値, pulldown: プルダウン, checkbox: チェックボックス, radio_button: ラジオボタン)。\n金額計算式から参照できるのは number (入力された数値)、pulldown (選択された選択肢の calculation_value)、date_range (開始日から終了日までの日数) の項目です。',
                      examples: ['pulldown'],
                    }),
                  required: z
                    .stringbool()
                    .meta({
                      description:
                        '経費申請の作成時にこの項目の入力を必須にするかどうか (true: 必須, false: 任意)',
                      examples: [true],
                    }),
                  annotation: z
                    .string()
                    .max(65535)
                    .nullable()
                    .meta({
                      description: 'カスタム申請項目の補足説明。未設定の場合はnull',
                      examples: ['利用した交通手段を選択してください'],
                    }),
                  default_value: z
                    .union([
                      z.string().max(10000).nullable(),
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ])
                    .nullable()
                    .meta({
                      description:
                        'カスタム申請項目の初期値。typeに応じた値で指定します (single_line_string: 255文字以内の文字列, multi_line_string: 10000文字以内の文字列, number: 整数部10桁・小数部3桁以内の数値)。\nそれ以外のtypeでは初期値を持てないためnullを指定します。未設定の場合はnull',
                      examples: ['電車'],
                    }),
                  unit: z
                    .string()
                    .max(255)
                    .nullable()
                    .meta({
                      description:
                        '数値の単位 (255文字以内)。typeがnumberの場合だけ指定できます。未設定の場合はnull',
                      examples: ['km'],
                    }),
                  options: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.strictObject({
                          value: z
                            .string()
                            .min(1)
                            .meta({ description: '選択肢の表示値', examples: ['電車'] }),
                          calculation_value: z.preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .nullable()
                              .meta({
                                description:
                                  '金額計算式から参照されたときの評価値。計算に使わない選択肢はnull',
                                examples: [100],
                              }),
                          ),
                        }),
                      ),
                    )
                    .meta({
                      description:
                        '選択肢。typeがpulldown、checkbox、radio_buttonの場合に1件以上指定し、それ以外のtypeでは空配列を指定します。\ncalculation_valueはpulldownの選択肢を金額計算式から参照するときの評価値で、計算に使わない場合はすべての選択肢でnullにします。calculation_valueを指定する場合はすべての選択肢に指定します。',
                    }),
                }),
              )
              .max(20),
          )
          .meta({
            description:
              'カスタム申請項目 (20件以内)。配列の並び順が経費申請の作成時の表示順になります。定義はレスポンスと共通で、取得した内容をそのまま送り返せます。\n作成時はidを指定しても無視され、すべて新しい項目として作成されます。\n更新時は指定した内容でカスタム申請項目を全置換します。既存の項目を残す場合はidとkeyを、新しく追加する項目はidを省略してkeyを指定します。\n更新時に省略した場合は変更しません。空配列を指定した場合はカスタム申請項目をすべて削除します。',
          })
          .exactOptional(),
        amount_calculation_setting: z
          .discriminatedUnion('method', [
            z
              .strictObject({
                method: z
                  .literal('none')
                  .meta({ description: '金額設定 (none: 金額設定なし)', examples: ['none'] }),
              })
              .meta({ description: '金額設定なし。申請者が経費申請の作成時に金額を入力します' }),
            z
              .strictObject({
                method: z
                  .literal('fixed')
                  .meta({ description: '金額設定 (fixed: 固定金額)', examples: ['fixed'] }),
                fixed_amount: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: '固定金額 (1以上の整数)', examples: [1200] }),
              })
              .meta({
                description: '固定金額。経費申請の作成時にfixed_amountの金額が自動で入ります',
              }),
            z
              .strictObject({
                method: z
                  .literal('formula')
                  .meta({
                    description: '金額設定 (formula: 計算式から算出)',
                    examples: ['formula'],
                  }),
                rounding: z
                  .enum(['omit', 'round_up', 'round'])
                  .meta({
                    description:
                      '計算結果の端数処理 (omit: 切り捨て, round_up: 切り上げ, round: 四捨五入)。申請フォーム設定のauto_calculation_amount_fractionと同じ語彙です',
                    examples: ['round'],
                  }),
                rules: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z
                      .array(
                        z
                          .strictObject({
                            condition: z
                              .discriminatedUnion('type', [
                                z
                                  .strictObject({
                                    type: z
                                      .literal('applicant_position')
                                      .meta({
                                        description:
                                          '条件の種類 (applicant_position: 申請者の役職による条件)',
                                        examples: ['applicant_position'],
                                      }),
                                    match: z
                                      .enum(['any_of', 'none_of'])
                                      .meta({
                                        description:
                                          '役職の比較方法 (any_of: いずれかに一致, none_of: いずれにも一致しない)',
                                        examples: ['any_of'],
                                      }),
                                    position_ids: z
                                      .preprocess(
                                        (val) =>
                                          val === undefined || Array.isArray(val) ? val : [val],
                                        z.array(z.coerce.bigint().pipe(z.int64().min(1n))).min(1),
                                      )
                                      .meta({
                                        description:
                                          '条件に使用する役職IDの配列 (1件以上)。役職IDは人事労務の役職から取得します',
                                        examples: [[3, 7]],
                                      }),
                                  })
                                  .meta({ description: '申請者の役職による条件' }),
                                z
                                  .strictObject({
                                    type: z
                                      .literal('unsupported')
                                      .meta({
                                        description:
                                          '条件の種類 (unsupported: 本APIで表現できない条件)',
                                        examples: ['unsupported'],
                                      }),
                                  })
                                  .meta({
                                    description:
                                      '本APIで表現できない条件。レスポンス専用で、リクエストには指定できません',
                                  }),
                              ])
                              .meta({
                                description:
                                  'ルールの適用条件。typeで条件の種類を表します。\n- applicant_position: 申請者の役職による条件。match と position_ids を持ちます\n- unsupported: 本APIで表現できない条件 (Web版freee会計の旧設定で作成された条件式)。レスポンス専用で、リクエストには指定できません。条件を変更する場合は applicant_position の条件で送り直してください',
                              }),
                            formula: z
                              .string()
                              .min(1)
                              .max(65535)
                              .meta({
                                description:
                                  '条件に一致した場合の金額計算式。次の文法 (EBNF) で表記します。\n<pre>\nformula  = expr ;\nexpr     = term { ( "+" | "-" ) term } ;\nterm     = factor { ( "*" | "/" ) factor } ;\nfactor   = number | variable | "(" expr ")" ;\nvariable = "{" key "}" ;             key はカスタム申請項目の key\nnumber   = digit+ [ "." digit{1,3} ] ;  整数部10桁まで、負数は不可\n</pre>\n四則演算・括弧・符号なし数値・{key} 以外は指定できません。トークンの間の空白は無視し、レスポンスでは空白を除いた式を返します。\n参照できるカスタム申請項目と評価値は次のとおりです。\n- number: 入力された数値\n- pulldown: 選択された選択肢のcalculation_value (calculation_valueがnullの選択肢を持つ項目は参照できません)\n- date_range: 開始日から終了日までの日数\n- それ以外のtypeの項目は参照できません\n評価結果はroundingの指定で整数円に丸めます。\n式が文法に合わない場合は400エラーになり、エラーメッセージにエラーコード・原因のトークン・位置 (先頭を0とした文字位置) を含めます。\n除数が{key}を含まず定数として0になる式 ({amount}/0、{amount}/(1-1) など) も、同じ形式の400エラー (エラーコード division_by_zero、位置は該当する「/」) になります。除数に{key}を含む式は保存でき、申請時に0で割ることになった場合は経費申請の作成・更新が400エラーになります。',
                                examples: ['{transport}*{travel_days}*2'],
                              }),
                          })
                          .meta({ description: '条件付きの金額計算ルール' }),
                      )
                      .max(50),
                  )
                  .meta({
                    description:
                      '条件付きの金額計算ルール (50件以内)。配列の並び順に評価し、最初に条件へ一致したルールの計算式を適用します',
                  }),
                default_formula: z
                  .string()
                  .min(1)
                  .max(65535)
                  .nullable()
                  .meta({
                    description:
                      'どのルールにも一致しない場合に適用する金額計算式。ルールを持たない場合はこの式で金額を算出します。\n式の文法は rules[].formula と同じです。既定の式を持たない場合はnull',
                    examples: ['{transport}*{travel_days}'],
                  }),
              })
              .meta({
                description:
                  '計算式から算出。rulesを先頭から評価し、条件に一致した最初のルールの計算式で金額を算出します。どのルールにも一致しない場合はdefault_formulaを適用します',
              }),
          ])
          .meta({
            description:
              '金額計算設定。methodの値によって指定できるフィールドが変わります。\n- none: 金額設定なし (申請者が金額を入力します)。他のフィールドは持ちません\n- fixed: 固定金額。fixed_amountを持ちます\n- formula: 計算式から算出。rounding、rules、default_formulaを持ちます',
          })
          .meta({
            description:
              '金額計算設定。定義はレスポンスと共通で、取得した内容をそのまま送り返せます。\n計算式はカスタム申請項目のkeyを {key} の形式で参照します。同じリクエストのcustom_form_partsで指定したkeyを参照できます。\n更新時は指定した内容で金額計算設定を全置換します。更新時に省略した場合は変更しません。',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/expense_application_line_templates/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/payment_requests',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        status: z
          .enum([
            'draft',
            'in_progress',
            'approved',
            'rejected',
            'feedback',
            'unsettled',
            'settled',
          ])
          .exactOptional(),
        start_application_date: z.string().exactOptional(),
        end_application_date: z.string().exactOptional(),
        start_last_approval_date: z.string().exactOptional(),
        end_last_approval_date: z.string().exactOptional(),
        start_issue_date: z.string().exactOptional(),
        end_issue_date: z.string().exactOptional(),
        application_number: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        title: z.string().max(250).exactOptional(),
        applicant_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        approver_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        min_amount: z.coerce.bigint().pipe(z.int64().min(0n).max(2147483647n)).exactOptional(),
        max_amount: z.coerce.bigint().pipe(z.int64().min(0n).max(2147483647n)).exactOptional(),
        partner_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        partner_code: z.string().exactOptional(),
        payment_method: z
          .enum([
            'none',
            'domestic_bank_transfer',
            'abroad_bank_transfer',
            'account_transfer',
            'credit_card',
          ])
          .exactOptional(),
        start_payment_date: z.string().exactOptional(),
        end_payment_date: z.string().exactOptional(),
        document_code: z.string().exactOptional(),
        section_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        partner_name: z.string().exactOptional(),
        approval_flow_route_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        observing: z.enum(['ignore_observing', 'only_observing']).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(9223372036854775808n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/payment_requests',
    sValidator('json', PaymentRequestCreateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        title: z
          .string()
          .meta({ description: '申請タイトル（250文字以内）', examples: ['仕入代金支払い'] }),
        application_date: z
          .string()
          .meta({
            description: '申請日 (yyyy-mm-dd)\n指定しない場合は当日の日付が登録されます。',
            examples: ['2019-12-17'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: '備考。未指定の場合は空文字列になります。',
            examples: ['◯◯連携先ID: cx12345'],
          })
          .exactOptional(),
        payment_request_lines: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                line_type: z
                  .enum(['deal_line', 'negative_line', 'withholding_tax'])
                  .meta({
                    description:
                      '行の種類（デフォルトは `deal_line`）\n* `deal_line` - 支払依頼の通常取引行\n* `negative_line` - 支払依頼の控除・マイナス行\n* `withholding_tax` - 源泉所得税行（1件のみ指定可能）',
                    examples: ['deal_line'],
                  })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ description: '内容', examples: ['原稿料'] })
                  .exactOptional(),
                amount: z.coerce
                  .bigint()
                  .pipe(z.int64().min(0n).max(99999999999n))
                  .meta({
                    description:
                      '金額（円、税込）。申請中 (draft=false) で作成する場合は0より大きい値を指定してください。',
                    examples: [30000],
                  }),
                account_item_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(1n))
                      .nullable()
                      .meta({
                        description:
                          '勘定科目ID（`/api/1/account_items` のレスポンス id で取得できます）',
                        examples: [1],
                      }),
                  )
                  .exactOptional(),
                tax_code: z.coerce
                  .bigint()
                  .pipe(z.int64().min(0n).max(2147483647n))
                  .meta({
                    description:
                      '税区分コード\n勘定科目IDを指定する場合は必須です。税区分コードは `/api/1/taxes/codes` で取得できます。',
                    examples: [1],
                  })
                  .exactOptional(),
                item_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description: '品目ID（`/api/1/items` のレスポンス id で取得できます）',
                    examples: [1],
                  })
                  .exactOptional(),
                section_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description: '部門ID（`/api/1/sections` のレスポンス id で取得できます）',
                    examples: [1],
                  })
                  .exactOptional(),
                tag_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64().min(1n))),
                  )
                  .meta({
                    description:
                      'メモタグID の配列（`/api/1/tags` のレスポンス id で取得できます）',
                    examples: [[1, 2, 3]],
                  })
                  .exactOptional(),
                segment_1_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      'セグメント１タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント１が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                    examples: [1],
                  })
                  .exactOptional(),
                segment_2_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      'セグメント２タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント２が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                    examples: [1],
                  })
                  .exactOptional(),
                segment_3_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      'セグメント３タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント３が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                    examples: [1],
                  })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              '支払依頼の項目行一覧（配列）。最大100行までです。\n通常行 (line_type=`deal_line`) を最低1行含める必要があり、控除・マイナス行 (`negative_line`) や源泉所得税行 (`withholding_tax`) だけで構成することはできません。\n申請中 (draft=false) で作成する場合は、通常行の合計金額が控除・マイナス行と源泉所得税行の合計金額より大きい必要があります。',
          }),
        approver_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '承認者のユーザーID\n「承認者を指定」の申請経路 (resource_type: `selected_user`) を利用する場合に指定してください。\n指定する承認者のユーザーIDは、申請経路取得API (`/api/1/approval_flow_routes`) のレスポンス steps[].users_ids から取得できます。',
            examples: [1],
          })
          .exactOptional(),
        approval_flow_route_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '申請経路ID\n指定する申請経路IDは、申請経路一覧API (`/api/1/approval_flow_routes`) のレスポンス id から取得してください。\nusages に `PaymentRequest` を含む申請経路のみ利用可能です。',
            examples: [1],
          }),
        applicant_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
                examples: [1],
              }),
          )
          .exactOptional(),
        approval_flow_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
                examples: [1],
              }),
          )
          .exactOptional(),
        parent_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '親申請ID\n法人エンタープライズプラン、法人アドバンスプラン（および旧法人プロフェッショナルプラン）で利用できます。\n承認済みの既存各種申請IDまたは購買申請IDのみ指定可能です（各種申請一覧API `/api/1/approval_requests`、購買申請一覧API `/api/1/purchase_requests` で取得できます）。\n親申請の種別を購買申請にする場合は parent_type に `PurchaseRequest` を指定してください。',
                examples: [2],
              }),
          )
          .exactOptional(),
        parent_type: z
          .enum(['ApprovalRequest', 'PurchaseRequest'])
          .nullable()
          .meta({
            description:
              '親申請の種別（parent_id を指定した場合のみ有効）\n* `ApprovalRequest` - 各種申請（parent_type 未指定時のデフォルト）\n* `PurchaseRequest` - 購買申請\n\n上記以外の値を指定するとバリデーションエラーになります。',
            examples: ['ApprovalRequest'],
          })
          .exactOptional(),
        draft: z
          .stringbool()
          .meta({
            description:
              '支払依頼のステータス\n* `true` - 下書き (draft) で支払依頼を作成します\n* `false` - 申請中 (in_progress) で支払依頼を作成します',
            examples: [true],
          }),
        document_code: z
          .string()
          .max(255)
          .meta({ description: '請求書番号（255文字以内）', examples: ['2'] })
          .exactOptional(),
        receipt_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n))
                .meta({ examples: [1] }),
            ),
          )
          .meta({
            description:
              'ファイルボックス（証憑ファイル）ID の配列（`/api/1/receipts` で取得できます）',
          })
          .exactOptional(),
        issue_date: z
          .string()
          .meta({ description: '発生日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        payment_date: z
          .string()
          .nullable()
          .meta({
            description: '支払期限 (yyyy-mm-dd)。指定しない場合は null で登録されます。',
            examples: ['2019-12-17'],
          })
          .exactOptional(),
        payment_method: z
          .enum([
            'none',
            'domestic_bank_transfer',
            'abroad_bank_transfer',
            'account_transfer',
            'credit_card',
          ])
          .meta({
            description:
              '支払方法（デフォルトは `none`）\n* `none` - 指定なし\n* `domestic_bank_transfer` - 国内振込\n* `abroad_bank_transfer` - 国外振込\n* `account_transfer` - 口座振替\n* `credit_card` - クレジットカード',
            examples: ['none'],
          })
          .exactOptional(),
        partner_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description: '支払先の取引先ID（`/api/1/partners` のレスポンス id で取得できます）',
                examples: [201],
              }),
          )
          .exactOptional(),
        partner_code: z
          .string()
          .nullable()
          .meta({
            description:
              '支払先の取引先コード\npartner_id と同時指定した場合は partner_id が優先され、partner_code は無視されます。\n取引先コードを利用するには事業所側で「取引先コードを利用する」設定が有効になっている必要があります。',
            examples: ['code001'],
          })
          .exactOptional(),
        bank_code: z
          .string()
          .max(4)
          .meta({
            description:
              '銀行コード（半角数字1桁〜4桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['0001'],
          })
          .exactOptional(),
        bank_name: z
          .string()
          .max(255)
          .meta({
            description:
              '銀行名（255文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['freee銀行'],
          })
          .exactOptional(),
        bank_name_kana: z
          .string()
          .max(15)
          .meta({
            description:
              '銀行名（カナ）（15文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['フリーギンコウ'],
          })
          .exactOptional(),
        branch_code: z
          .string()
          .max(3)
          .meta({
            description:
              '支店番号（半角数字1桁〜3桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['101'],
          })
          .exactOptional(),
        branch_name: z
          .string()
          .max(255)
          .meta({
            description:
              '支店名（255文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['銀座支店'],
          })
          .exactOptional(),
        branch_kana: z
          .string()
          .max(15)
          .meta({
            description:
              '支店名（カナ）（15文字以内）\n指定可能な文字は、英数・カナ・丸括弧・ハイフン・スペースのみです。\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['ギンザシテン'],
          })
          .exactOptional(),
        account_name: z
          .string()
          .max(48)
          .meta({
            description:
              '受取人名（カナ）（48文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['フリータロウ'],
          })
          .exactOptional(),
        account_number: z
          .string()
          .max(7)
          .meta({
            description:
              '口座番号（半角数字1桁〜7桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['1010101'],
          })
          .exactOptional(),
        account_type: z
          .enum(['ordinary', 'checking', 'earmarked', 'savings', 'other'])
          .meta({
            description:
              '口座種別（デフォルトは `ordinary`）\n* `ordinary` - 普通\n* `checking` - 当座\n* `earmarked` - 納税準備預金\n* `savings` - 貯蓄\n* `other` - その他\n\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['ordinary'],
          })
          .exactOptional(),
        qualified_invoice_status: z
          .enum(['qualified', 'not_qualified', 'unspecified'])
          .meta({
            description:
              '適格請求書発行事業者の区分（キーを省略した場合は `unspecified` が適用されます）\n* `qualified` - 該当する\n* `not_qualified` - 該当しない\n* `unspecified` - 未選択\n\n支払依頼をインボイス要件をみたす申請として扱うかどうかを表します。\n以下の場合は `unspecified` 以外を指定できません:\n- issue_date が 2023年9月30日以前の場合\n- 事業所側のインボイス経過措置の税区分の設定が「使用する」になっていない場合',
            examples: ['qualified'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/payment_requests/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/payment_requests/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', PaymentRequestUpdateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: '事業所ID', examples: [1] }),
        title: z
          .string()
          .meta({
            description:
              '申請タイトル（250文字以内）\n申請中 (in_progress) の支払依頼に対しては更新できません。下書き状態もしくは差戻し状態の場合のみ有効です。',
            examples: ['仕入代金支払い'],
          }),
        application_date: z
          .string()
          .meta({
            description:
              '申請日 (yyyy-mm-dd)\n指定しない場合は当日の日付が登録されます。\n申請中 (in_progress) の支払依頼に対しては更新できません。下書き状態もしくは差戻し状態の場合のみ有効です。',
            examples: ['2019-12-17'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: '備考。未指定の場合は空文字列で登録されます。',
            examples: ['◯◯連携先ID: cx12345'],
          })
          .exactOptional(),
        payment_request_lines: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      '支払依頼の項目行ID\n既存項目行を更新する場合に指定します。ID を指定しない項目行は新規行として追加されます。\npayment_request_lines に含まれない既存の項目行は削除されます。更新後も残したい行は、必ず支払依頼の項目行 ID を指定して payment_request_lines に含めてください。',
                    examples: [1],
                  })
                  .exactOptional(),
                line_type: z
                  .enum(['deal_line', 'negative_line', 'withholding_tax'])
                  .meta({
                    description:
                      '行の種類（デフォルトは `deal_line`）\n* `deal_line` - 支払依頼の通常取引行\n* `negative_line` - 支払依頼の控除・マイナス行\n* `withholding_tax` - 源泉所得税行（1件のみ指定可能）',
                    examples: ['deal_line'],
                  })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ description: '内容', examples: ['原稿料'] })
                  .exactOptional(),
                amount: z.coerce
                  .bigint()
                  .pipe(z.int64().min(0n).max(99999999999n))
                  .meta({
                    description:
                      '金額（円、税込）。申請中 (draft=false) で更新する場合は0より大きい値を指定してください。',
                    examples: [30000],
                  }),
                account_item_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(1n))
                      .nullable()
                      .meta({
                        description:
                          '勘定科目ID（`/api/1/account_items` のレスポンス id で取得できます）',
                        examples: [1],
                      }),
                  )
                  .exactOptional(),
                tax_code: z.coerce
                  .bigint()
                  .pipe(z.int64().min(0n).max(2147483647n))
                  .meta({
                    description:
                      '税区分コード\n勘定科目IDを指定する場合は必須です。税区分コードは `/api/1/taxes/codes` で取得できます。',
                    examples: [1],
                  })
                  .exactOptional(),
                item_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description: '品目ID（`/api/1/items` のレスポンス id で取得できます）',
                    examples: [1],
                  })
                  .exactOptional(),
                section_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description: '部門ID（`/api/1/sections` のレスポンス id で取得できます）',
                    examples: [1],
                  })
                  .exactOptional(),
                tag_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64().min(1n))),
                  )
                  .meta({
                    description:
                      'メモタグID の配列（`/api/1/tags` のレスポンス id で取得できます）',
                    examples: [[1, 2, 3]],
                  })
                  .exactOptional(),
                segment_1_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      'セグメント１タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント１が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                    examples: [1],
                  })
                  .exactOptional(),
                segment_2_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      'セグメント２タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント２が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                    examples: [1],
                  })
                  .exactOptional(),
                segment_3_tag_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description:
                      'セグメント３タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント３が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                    examples: [1],
                  })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              '支払依頼の項目行一覧（配列）。最大100行までです。\n通常行 (line_type=`deal_line`) を最低1行含める必要があり、控除・マイナス行 (`negative_line`) や源泉所得税行 (`withholding_tax`) だけで構成することはできません。\n申請中 (draft=false) で更新する場合は、通常行の合計金額が控除・マイナス行と源泉所得税行の合計金額より大きい必要があります。',
          }),
        approver_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '承認者のユーザーID\n「承認者を指定」の申請経路 (resource_type: `selected_user`) を利用する場合に指定してください。\n指定する承認者のユーザーIDは、申請経路取得API (`/api/1/approval_flow_routes`) のレスポンス steps[].users_ids から取得できます。\n申請中 (in_progress) の支払依頼に対しては更新できません。下書き状態もしくは差戻し状態の場合のみ有効です。',
            examples: [1],
          })
          .exactOptional(),
        approval_flow_route_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '申請経路ID\n指定する申請経路IDは、申請経路一覧API (`/api/1/approval_flow_routes`) のレスポンス id から取得してください。\nusages に `PaymentRequest` を含む申請経路のみ利用可能です。\n申請中 (in_progress) の支払依頼に対しては更新できません。下書き状態もしくは差戻し状態の場合のみ有効です。',
            examples: [1],
          }),
        applicant_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
                examples: [1],
              }),
          )
          .exactOptional(),
        approval_flow_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
                examples: [1],
              }),
          )
          .exactOptional(),
        parent_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '親申請ID\n法人エンタープライズプラン、法人アドバンスプラン（および旧法人プロフェッショナルプラン）で利用できます。\n承認済みの既存各種申請IDまたは購買申請IDのみ指定可能です（各種申請一覧API `/api/1/approval_requests`、購買申請一覧API `/api/1/purchase_requests` で取得できます）。\n* 親申請の種別を購買申請にする場合は parent_type に `PurchaseRequest` を指定してください。\n* `null` を指定すると、現在設定されている親申請との関連付けを解除します。\n* キーを指定しない場合、親申請は更新されません。\n* 親申請の更新には、申請フォームの設定で申請者（申請中の場合は承認者）による親申請の変更が許可されている必要があります。',
                examples: [2],
              }),
          )
          .exactOptional(),
        parent_type: z
          .enum(['ApprovalRequest', 'PurchaseRequest'])
          .nullable()
          .meta({
            description:
              '親申請の種別（parent_id を指定した場合のみ有効）\n* `ApprovalRequest` - 各種申請（parent_type 未指定時のデフォルト）\n* `PurchaseRequest` - 購買申請\n\n上記以外の値を指定するとバリデーションエラーになります。',
            examples: ['ApprovalRequest'],
          })
          .exactOptional(),
        draft: z
          .stringbool()
          .meta({
            description:
              '支払依頼のステータス\n* `true` - 下書き (draft) で支払依頼を更新します\n* `false` - 申請中 (in_progress) で支払依頼を更新します',
            examples: [true],
          }),
        document_code: z
          .string()
          .max(255)
          .meta({ description: '請求書番号（255文字以内）', examples: ['2'] })
          .exactOptional(),
        receipt_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n))
                .meta({ examples: [1] }),
            ),
          )
          .meta({
            description:
              'ファイルボックス（証憑ファイル）ID の配列（`/api/1/receipts` で取得できます）',
          })
          .exactOptional(),
        issue_date: z
          .string()
          .meta({ description: '発生日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        payment_date: z
          .string()
          .nullable()
          .meta({
            description: '支払期限 (yyyy-mm-dd)。指定しない場合は null で登録されます。',
            examples: ['2019-12-17'],
          })
          .exactOptional(),
        payment_method: z
          .enum([
            'none',
            'domestic_bank_transfer',
            'abroad_bank_transfer',
            'account_transfer',
            'credit_card',
          ])
          .meta({
            description:
              '支払方法（デフォルトは `none`）\n* `none` - 指定なし\n* `domestic_bank_transfer` - 国内振込\n* `abroad_bank_transfer` - 国外振込\n* `account_transfer` - 口座振替\n* `credit_card` - クレジットカード',
            examples: ['none'],
          })
          .exactOptional(),
        partner_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description: '支払先の取引先ID（`/api/1/partners` のレスポンス id で取得できます）',
                examples: [201],
              }),
          )
          .exactOptional(),
        partner_code: z
          .string()
          .nullable()
          .meta({
            description:
              '支払先の取引先コード\npartner_id と同時指定した場合は partner_id が優先され、partner_code は無視されます。\n取引先コードを利用するには事業所側で「取引先コードを利用する」設定が有効になっている必要があります。',
            examples: ['code001'],
          })
          .exactOptional(),
        bank_code: z
          .string()
          .max(4)
          .meta({
            description:
              '銀行コード（半角数字1桁〜4桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['0001'],
          })
          .exactOptional(),
        bank_name: z
          .string()
          .max(255)
          .meta({
            description:
              '銀行名（255文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['freee銀行'],
          })
          .exactOptional(),
        bank_name_kana: z
          .string()
          .max(15)
          .meta({
            description:
              '銀行名（カナ）（15文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['フリーギンコウ'],
          })
          .exactOptional(),
        branch_code: z
          .string()
          .max(3)
          .meta({
            description:
              '支店番号（半角数字1桁〜3桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['101'],
          })
          .exactOptional(),
        branch_name: z
          .string()
          .max(255)
          .meta({
            description:
              '支店名（255文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['銀座支店'],
          })
          .exactOptional(),
        branch_kana: z
          .string()
          .max(15)
          .meta({
            description:
              '支店名（カナ）（15文字以内）\n指定可能な文字は、英数・カナ・丸括弧・ハイフン・スペースのみです。\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['ギンザシテン'],
          })
          .exactOptional(),
        account_name: z
          .string()
          .max(48)
          .meta({
            description:
              '受取人名（カナ）（48文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['フリータロウ'],
          })
          .exactOptional(),
        account_number: z
          .string()
          .max(7)
          .meta({
            description:
              '口座番号（半角数字1桁〜7桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['1010101'],
          })
          .exactOptional(),
        account_type: z
          .enum(['ordinary', 'checking', 'earmarked', 'savings', 'other'])
          .meta({
            description:
              '口座種別（デフォルトは `ordinary`）\n* `ordinary` - 普通\n* `checking` - 当座\n* `earmarked` - 納税準備預金\n* `savings` - 貯蓄\n* `other` - その他\n\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
            examples: ['ordinary'],
          })
          .exactOptional(),
        qualified_invoice_status: z
          .enum(['qualified', 'not_qualified', 'unspecified'])
          .meta({
            description:
              '適格請求書発行事業者の区分（キーを省略した場合は `unspecified` が適用されます）\n* `qualified` - 該当する\n* `not_qualified` - 該当しない\n* `unspecified` - 未選択\n\n支払依頼をインボイス要件をみたす申請として扱うかどうかを表します。\n以下の場合は `unspecified` 以外を指定できません:\n- issue_date が 2023年9月30日以前の場合\n- 事業所側のインボイス経過措置の税区分の設定が「使用する」になっていない場合',
            examples: ['qualified'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/payment_requests/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/payment_requests/:id/actions',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', PaymentRequestActionCreateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        approval_action: z
          .enum(['approve', 'force_approve', 'cancel', 'reject', 'feedback', 'force_feedback'])
          .meta({
            description:
              '承認操作\n* `approve` - 承認する\n* `force_approve` - 特権承認する\n* `cancel` - 申請を取り消す\n* `reject` - 却下する\n* `feedback` - 申請者へ差し戻す\n* `force_feedback` - 承認済み・却下済みを取り消す\n\n承認操作は申請ステータスが `in_progress` (申請中) / `approved` (承認済) / `rejected` (却下) のもののみが対象です。',
            examples: ['approve'],
          }),
        target_step_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '対象承認ステップID。支払依頼の取得API (`GET /api/1/payment_requests/{id}`) のレスポンス current_step_id を送信してください。',
            examples: [1],
          }),
        target_round: z.coerce
          .bigint()
          .pipe(z.int64().min(0n).max(2147483647n))
          .meta({
            description:
              '対象 round。支払依頼の取得API (`GET /api/1/payment_requests/{id}`) のレスポンス current_round を送信してください。\n差し戻し等により申請が step の最初からやり直しになると round の値が増えます。',
            examples: [1],
          }),
        next_approver_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '次ステップの承認者のユーザーID\n次の承認ステップが「申請時にメンバー指定」(resource_type: `selected_user`) の場合に、承認させるユーザーを指定してください。\n該当しない場合は null を指定するか省略できます。',
                examples: [1],
              }),
          )
          .exactOptional(),
        next_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '次ステップの承認部門ID<br>\n次の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
                examples: [1],
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/approval_requests',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        status: z
          .enum(['draft', 'in_progress', 'approved', 'rejected', 'feedback'])
          .exactOptional(),
        application_number: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        title: z.string().exactOptional(),
        form_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        start_application_date: z.string().exactOptional(),
        end_application_date: z.string().exactOptional(),
        applicant_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        min_amount: z.coerce
          .bigint()
          .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
          .exactOptional(),
        max_amount: z.coerce
          .bigint()
          .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
          .exactOptional(),
        approver_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(2147483647n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/approval_requests',
    sValidator('json', ApprovalRequestCreateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        application_date: z
          .string()
          .meta({
            description: '申請日 (yyyy-mm-dd)<br>\n指定しない場合は当日の日付が登録されます。\n',
            examples: ['2019-12-17'],
          })
          .exactOptional(),
        approval_flow_route_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '申請経路ID', examples: [1] }),
        form_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '申請フォームID', examples: [1] }),
        approver_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '承認者のユーザーID', examples: [1] })
          .exactOptional(),
        applicant_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
                examples: [1],
              }),
          )
          .exactOptional(),
        approval_flow_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
                examples: [1],
              }),
          )
          .exactOptional(),
        draft: z
          .stringbool()
          .meta({
            description:
              '各種申請のステータス<br>\nfalseを指定した時は申請中（in_progress）で各種申請を作成します。<br>\ntrueを指定した時は下書き（draft）で各種申請を作成します。\n',
            examples: [true],
          }),
        parent_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '親申請ID(既存各種申請IDのみ指定可能です。)', examples: [2] })
          .exactOptional(),
        request_items: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              id: z.coerce
                .bigint()
                .pipe(z.int64().min(1n))
                .meta({ description: '項目ID', examples: [1] })
                .exactOptional(),
              type: z
                .enum([
                  'title',
                  'single_line',
                  'multi_line',
                  'select',
                  'checkbox',
                  'date',
                  'amount',
                  'receipt',
                  'section',
                  'partner',
                ])
                .meta({
                  description:
                    '項目タイプ(title: 申請タイトル, single_line: 自由記述形式 1行, multi_line: 自由記述形式 複数行, select: プルダウン, checkbox: 複数選択, date: 日付, amount: 金額, receipt: 添付ファイル, section: 部門ID, partner: 取引先ID)',
                })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: '項目の値', examples: ['申請理由'] })
                .exactOptional(),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/approval_requests/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/approval_requests/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ApprovalRequestUpdateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        application_date: z
          .string()
          .meta({
            description: '申請日 (yyyy-mm-dd)<br>\n指定しない場合は当日の日付が登録されます。\n',
            examples: ['2019-12-17'],
          })
          .exactOptional(),
        approval_flow_route_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '申請経路ID', examples: [1] }),
        approver_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '承認者のユーザーID', examples: [1] })
          .exactOptional(),
        applicant_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
                examples: [1],
              }),
          )
          .exactOptional(),
        approval_flow_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
                examples: [1],
              }),
          )
          .exactOptional(),
        draft: z
          .stringbool()
          .meta({
            description:
              '各種申請のステータス<br>\nfalseを指定した時は申請中（in_progress）で各種申請を更新します。<br>\ntrueを指定した時は下書き（draft）で各種申請を更新します。\n',
            examples: [true],
          }),
        request_items: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              id: z.coerce
                .bigint()
                .pipe(z.int64().min(1n))
                .meta({ description: '項目ID', examples: [1] })
                .exactOptional(),
              type: z
                .enum([
                  'title',
                  'single_line',
                  'multi_line',
                  'select',
                  'checkbox',
                  'date',
                  'amount',
                  'receipt',
                  'section',
                  'partner',
                ])
                .meta({
                  description:
                    '項目タイプ(title: 申請タイトル, single_line: 自由記述形式 1行, multi_line: 自由記述形式 複数行, select: プルダウン, checkbox: 複数選択, date: 日付, amount: 金額, receipt: 添付ファイル, section: 部門ID, partner: 取引先ID)',
                })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: '項目の値', examples: ['申請理由'] })
                .exactOptional(),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/approval_requests/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/approval_requests/:id/actions',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ApprovalRequestActionCreateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        approval_action: z
          .enum(['approve', 'force_approve', 'cancel', 'reject', 'feedback', 'force_feedback'])
          .meta({
            description:
              '操作(approve: 承認する、force_approve: 特権承認する、cancel: 申請を取り消す、reject: 却下する、feedback: 申請者へ差し戻す、force_feedback: 承認済み・却下済みを取り消す)',
            examples: ['approve'],
          }),
        target_step_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({
            description:
              '対象承認ステップID 各種申請の取得APIレスポンス.current_step_idを送信してください。',
            examples: [1],
          }),
        target_round: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(2147483647),
          )
          .meta({
            description:
              '対象round。差し戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。各種申請の取得APIレスポンス.current_roundを送信してください。',
            examples: [1],
          }),
        next_approver_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({ description: '次ステップの承認者のユーザーID', examples: [1] }),
          )
          .exactOptional(),
        next_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '次ステップの承認部門ID<br>\n次の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
                examples: [1],
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/approval_requests/forms',
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/approval_requests/forms/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/purchase_requests',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/purchase_requests',
    sValidator('json', PurchaseRequestCreateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        purchase_request_form_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '購買申請の申請フォームID', examples: [1] }),
        status: z
          .enum(['draft', 'in_progress'])
          .meta({
            description:
              '申請ステータス<br>\ndraft を指定した時は下書きで購買申請を作成します。<br>\nin_progress を指定した時は申請中で購買申請を作成します。\n',
            examples: ['draft'],
          }),
        applicant_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({ description: '申請者グループID', examples: [1] }),
          )
          .exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({ description: '申請タイトル', examples: ['大阪出張'] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: '申請の説明', examples: ['出張に伴う備品購入'] })
          .exactOptional(),
        occurrence_start_date: z
          .string()
          .nullable()
          .meta({ description: '発生開始日 (yyyy-mm-dd)', examples: ['2019-12-17'] })
          .exactOptional(),
        occurrence_end_date: z
          .string()
          .nullable()
          .meta({ description: '発生終了日 (yyyy-mm-dd)', examples: ['2019-12-20'] })
          .exactOptional(),
        approval_flow_route_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '申請経路ID（申請フォーム詳細の取得APIのレスポンスの flow_routes の id を指定してください。申請経路一覧の取得API /api/1/approval_flow_routes のレスポンスの id とは異なる値です）',
                examples: [1],
              }),
          )
          .exactOptional(),
        approval_flow_approver_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({ description: '申請経路の承認者ユーザーID', examples: [1] }),
          )
          .exactOptional(),
        approval_flow_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({ description: '申請経路の承認グループID', examples: [1] }),
          )
          .exactOptional(),
        observer_user_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64().min(1n))
                .meta({ examples: [1] }),
            ),
          )
          .meta({ description: '閲覧者のユーザーID' })
          .exactOptional(),
        parent_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({ description: '親申請ID', examples: [1] }),
          )
          .exactOptional(),
        parent_type: z
          .string()
          .nullable()
          .meta({ description: '親申請の種別', examples: ['PurchaseRequest'] })
          .exactOptional(),
        resubmission_from_purchase_request_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({ description: '再決裁元の購買申請ID', examples: [1] }),
          )
          .exactOptional(),
        purchase_request_lines: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                line_order: z.coerce
                  .bigint()
                  .pipe(z.int64().min(0n))
                  .meta({ description: '行番号', examples: [0] })
                  .exactOptional(),
                amount: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: '金額', examples: [1000] }),
                content: z
                  .string()
                  .meta({ description: '内容', examples: ['備品購入'] })
                  .exactOptional(),
                selected_payment_methods: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ examples: ['cash'] })),
                  )
                  .meta({ description: '選択された支払方法' })
                  .exactOptional(),
                receipt_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(1n))
                        .meta({ examples: [1] }),
                    ),
                  )
                  .meta({ description: 'ファイルボックス（証憑ファイル）ID（配列）' })
                  .exactOptional(),
                receipt_field_values: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        field_id: z.coerce
                          .bigint()
                          .pipe(z.int64().min(1n))
                          .meta({ description: 'ファイル添付項目ID', examples: [1] }),
                        receipt_ids: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.coerce
                                .bigint()
                                .pipe(z.int64().min(1n))
                                .meta({ examples: [1] }),
                            ),
                          )
                          .meta({ description: 'ファイルボックス（証憑ファイル）ID（配列）' })
                          .exactOptional(),
                      }),
                    ),
                  )
                  .meta({ description: 'ファイル添付項目の値一覧（配列）' })
                  .exactOptional(),
                section_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(1n))
                      .nullable()
                      .meta({ description: '部門ID', examples: [1] }),
                  )
                  .exactOptional(),
                partner_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(1n))
                      .nullable()
                      .meta({ description: '取引先ID', examples: [1] }),
                  )
                  .exactOptional(),
                item_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(1n))
                      .nullable()
                      .meta({ description: '品目ID', examples: [1] }),
                  )
                  .exactOptional(),
                tag_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(1n))
                        .meta({ examples: [1] }),
                    ),
                  )
                  .meta({ description: 'メモタグID（配列）' })
                  .exactOptional(),
                segment_1_tag_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(1n))
                      .nullable()
                      .meta({ description: 'セグメント1タグID', examples: [1] }),
                  )
                  .exactOptional(),
                segment_2_tag_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(1n))
                      .nullable()
                      .meta({ description: 'セグメント2タグID', examples: [1] }),
                  )
                  .exactOptional(),
                segment_3_tag_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(1n))
                      .nullable()
                      .meta({ description: 'セグメント3タグID', examples: [1] }),
                  )
                  .exactOptional(),
                scheduled_purchase_date: z
                  .string()
                  .nullable()
                  .meta({ description: '購入予定日 (yyyy-mm-dd)', examples: ['2019-12-17'] })
                  .exactOptional(),
                scheduled_purchase_end_date: z
                  .string()
                  .nullable()
                  .meta({ description: '購入予定終了日 (yyyy-mm-dd)', examples: ['2019-12-20'] })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: '購買申請の項目行一覧（配列）' })
          .exactOptional(),
        purchase_request_custom_values: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: 'カスタム項目値ID', examples: [1] })
                  .exactOptional(),
                custom_form_part_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: 'カスタムフォーム項目ID', examples: [1] }),
                json_value: z
                  .object({
                    single_line_string: z
                      .string()
                      .nullable()
                      .meta({ description: '1行テキスト' })
                      .exactOptional(),
                    multi_line_string: z
                      .string()
                      .nullable()
                      .meta({ description: '複数行テキスト' })
                      .exactOptional(),
                    single_date: z
                      .string()
                      .nullable()
                      .meta({ description: '日付 (yyyy-mm-dd)', examples: ['2019-12-17'] })
                      .exactOptional(),
                    date_range: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .object({
                            start_date: z
                              .string()
                              .nullable()
                              .meta({
                                description: '開始日 (yyyy-mm-dd)',
                                examples: ['2019-12-17'],
                              })
                              .exactOptional(),
                            end_date: z
                              .string()
                              .nullable()
                              .meta({
                                description: '終了日 (yyyy-mm-dd)',
                                examples: ['2019-12-20'],
                              })
                              .exactOptional(),
                          })
                          .nullable()
                          .meta({ description: '日付期間' }),
                      )
                      .exactOptional(),
                    number: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          )
                          .nullable()
                          .meta({ description: '数値' }),
                      )
                      .exactOptional(),
                    pulldown: z
                      .string()
                      .nullable()
                      .meta({ description: 'プルダウン値' })
                      .exactOptional(),
                    checkbox: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({ description: 'チェックボックス値（配列）' })
                      .exactOptional(),
                    radio_button: z
                      .string()
                      .nullable()
                      .meta({ description: 'ラジオボタン値' })
                      .exactOptional(),
                  })
                  .meta({ description: 'カスタム項目の値(項目種別により形式が異なる)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'カスタム項目の値一覧（配列）' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/purchase_requests/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/purchase_requests/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', PurchaseRequestUpdateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        purchase_request_form_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '購買申請の申請フォームID', examples: [1] }),
        status: z
          .enum(['draft', 'in_progress'])
          .meta({
            description:
              '申請ステータス<br>\ndraft を指定した時は下書きで購買申請を更新します。<br>\nin_progress を指定した時は申請中で購買申請を更新します。\n',
            examples: ['draft'],
          }),
        applicant_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({ description: '申請者グループID', examples: [1] }),
          )
          .exactOptional(),
        title: z
          .string()
          .meta({ description: '申請タイトル', examples: ['大阪出張'] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: '申請の説明', examples: ['出張に伴う備品購入'] })
          .exactOptional(),
        occurrence_start_date: z
          .string()
          .nullable()
          .meta({ description: '発生開始日 (yyyy-mm-dd)', examples: ['2019-12-17'] })
          .exactOptional(),
        occurrence_end_date: z
          .string()
          .nullable()
          .meta({ description: '発生終了日 (yyyy-mm-dd)', examples: ['2019-12-20'] })
          .exactOptional(),
        approval_flow_route_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({
                description:
                  '申請経路ID（申請フォーム詳細の取得APIのレスポンスの flow_routes の id を指定してください。申請経路一覧の取得API /api/1/approval_flow_routes のレスポンスの id とは異なる値です）',
                examples: [1],
              }),
          )
          .exactOptional(),
        approval_flow_approver_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({ description: '申請経路の承認者ユーザーID', examples: [1] }),
          )
          .exactOptional(),
        approval_flow_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({ description: '申請経路の承認グループID', examples: [1] }),
          )
          .exactOptional(),
        purchase_request_lines: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({
                    description: '購買申請の項目行ID（新規行の場合は指定しない）',
                    examples: [1],
                  })
                  .exactOptional(),
                line_order: z.coerce
                  .bigint()
                  .pipe(z.int64().min(0n))
                  .meta({ description: '行番号', examples: [0] })
                  .exactOptional(),
                amount: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: '金額', examples: [1000] }),
                content: z
                  .string()
                  .meta({ description: '内容', examples: ['備品購入'] })
                  .exactOptional(),
                selected_payment_methods: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ examples: ['cash'] })),
                  )
                  .meta({ description: '選択された支払方法' })
                  .exactOptional(),
                receipt_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(1n))
                        .meta({ examples: [1] }),
                    ),
                  )
                  .meta({ description: 'ファイルボックス（証憑ファイル）ID（配列）' })
                  .exactOptional(),
                receipt_field_values: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        field_id: z.coerce
                          .bigint()
                          .pipe(z.int64().min(1n))
                          .meta({ description: 'ファイル添付項目ID', examples: [1] }),
                        receipt_ids: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.coerce
                                .bigint()
                                .pipe(z.int64().min(1n))
                                .meta({ examples: [1] }),
                            ),
                          )
                          .meta({ description: 'ファイルボックス（証憑ファイル）ID（配列）' })
                          .exactOptional(),
                      }),
                    ),
                  )
                  .meta({ description: 'ファイル添付項目の値一覧（配列）' })
                  .exactOptional(),
                section_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(1n))
                      .nullable()
                      .meta({ description: '部門ID', examples: [1] }),
                  )
                  .exactOptional(),
                partner_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(1n))
                      .nullable()
                      .meta({ description: '取引先ID', examples: [1] }),
                  )
                  .exactOptional(),
                item_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(1n))
                      .nullable()
                      .meta({ description: '品目ID', examples: [1] }),
                  )
                  .exactOptional(),
                tag_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.coerce
                        .bigint()
                        .pipe(z.int64().min(1n))
                        .meta({ examples: [1] }),
                    ),
                  )
                  .meta({ description: 'メモタグID（配列）' })
                  .exactOptional(),
                segment_1_tag_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(1n))
                      .nullable()
                      .meta({ description: 'セグメント1タグID', examples: [1] }),
                  )
                  .exactOptional(),
                segment_2_tag_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(1n))
                      .nullable()
                      .meta({ description: 'セグメント2タグID', examples: [1] }),
                  )
                  .exactOptional(),
                segment_3_tag_id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z.coerce
                      .bigint()
                      .pipe(z.int64().min(1n))
                      .nullable()
                      .meta({ description: 'セグメント3タグID', examples: [1] }),
                  )
                  .exactOptional(),
                scheduled_purchase_date: z
                  .string()
                  .nullable()
                  .meta({ description: '購入予定日 (yyyy-mm-dd)', examples: ['2019-12-17'] })
                  .exactOptional(),
                scheduled_purchase_end_date: z
                  .string()
                  .nullable()
                  .meta({ description: '購入予定終了日 (yyyy-mm-dd)', examples: ['2019-12-20'] })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: '購買申請の項目行一覧（配列）' })
          .exactOptional(),
        purchase_request_custom_values: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: 'カスタム項目値ID', examples: [1] })
                  .exactOptional(),
                custom_form_part_id: z.coerce
                  .bigint()
                  .pipe(z.int64().min(1n))
                  .meta({ description: 'カスタムフォーム項目ID', examples: [1] }),
                json_value: z
                  .object({
                    single_line_string: z
                      .string()
                      .nullable()
                      .meta({ description: '1行テキスト' })
                      .exactOptional(),
                    multi_line_string: z
                      .string()
                      .nullable()
                      .meta({ description: '複数行テキスト' })
                      .exactOptional(),
                    single_date: z
                      .string()
                      .nullable()
                      .meta({ description: '日付 (yyyy-mm-dd)', examples: ['2019-12-17'] })
                      .exactOptional(),
                    date_range: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .object({
                            start_date: z
                              .string()
                              .nullable()
                              .meta({
                                description: '開始日 (yyyy-mm-dd)',
                                examples: ['2019-12-17'],
                              })
                              .exactOptional(),
                            end_date: z
                              .string()
                              .nullable()
                              .meta({
                                description: '終了日 (yyyy-mm-dd)',
                                examples: ['2019-12-20'],
                              })
                              .exactOptional(),
                          })
                          .nullable()
                          .meta({ description: '日付期間' }),
                      )
                      .exactOptional(),
                    number: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          )
                          .nullable()
                          .meta({ description: '数値' }),
                      )
                      .exactOptional(),
                    pulldown: z
                      .string()
                      .nullable()
                      .meta({ description: 'プルダウン値' })
                      .exactOptional(),
                    checkbox: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({ description: 'チェックボックス値（配列）' })
                      .exactOptional(),
                    radio_button: z
                      .string()
                      .nullable()
                      .meta({ description: 'ラジオボタン値' })
                      .exactOptional(),
                  })
                  .meta({ description: 'カスタム項目の値(項目種別により形式が異なる)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'カスタム項目の値一覧（配列）' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/purchase_requests/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/purchase_requests/forms',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        status: z.enum(['draft', 'active', 'deleted']).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/purchase_requests/forms/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/purchase_requests/:id/actions',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', PurchaseRequestActionCreateParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        do_action: z
          .enum(['apply', 'approve', 'reject', 'feedback'])
          .meta({
            description:
              '操作(apply: 申請する、approve: 承認する、reject: 却下する、feedback: 申請者へ差し戻す)',
            examples: ['approve'],
          }),
        next_approver_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({ description: '次の承認ステップの承認者のユーザーID', examples: [1] }),
          )
          .exactOptional(),
        next_group_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n))
              .nullable()
              .meta({ description: '次の承認ステップの承認グループID', examples: [1] }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/purchase_requests/:purchase_request_id/purchase_budget',
    sValidator(
      'param',
      z.object({ purchase_request_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
    ),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/approval_flow_routes',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        included_user_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
        usage: z
          .enum([
            'TxnApproval',
            'ExpenseApplication',
            'PaymentRequest',
            'ApprovalRequest',
            'DocApproval',
          ])
          .exactOptional(),
        request_form_id: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/approval_flow_routes/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/segments/:segment_id/tags',
    sValidator(
      'param',
      z.object({
        segment_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(3n))
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
        offset: z.coerce
          .bigint()
          .pipe(z.int64().min(0n).max(9223372036854775808n))
          .meta({ examples: [0] })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(500n))
          .meta({ examples: [20] })
          .exactOptional(),
        start_update_date: z
          .string()
          .meta({ examples: ['2026-07-01'] })
          .exactOptional(),
        end_update_date: z
          .string()
          .meta({ examples: ['2026-07-31'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/segments/:segment_id/tags',
    sValidator(
      'param',
      z.object({
        segment_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(3n))
          .meta({ examples: [1] }),
      }),
    ),
    sValidator('json', SegmentTagParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: 'セグメントタグを作成・更新する対象の事業所ID', examples: [1] }),
        name: z
          .string()
          .max(100)
          .meta({
            description:
              'セグメントタグ名 (100文字以内)。事業所内の同じセグメント区分で重複できません。',
            examples: ['プロジェクトA'],
          }),
        description: z
          .string()
          .max(30)
          .nullable()
          .meta({
            description: '備考 (30文字以内)。省略した場合は未設定（null）になります。',
            examples: ['新規事業の収支管理用'],
          })
          .exactOptional(),
        shortcut1: z
          .string()
          .max(20)
          .nullable()
          .meta({
            description:
              'ショートカット1 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。省略した場合は未設定（null）になります。',
            examples: ['PROJECT'],
          })
          .exactOptional(),
        shortcut2: z
          .string()
          .max(20)
          .nullable()
          .meta({
            description:
              'ショートカット2 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。省略した場合は未設定（null）になります。',
            examples: ['123'],
          })
          .exactOptional(),
        code: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .max(20)
          .nullable()
          .meta({
            description:
              'セグメントタグコード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内の同じセグメント区分で重複できません。事業所の設定でセグメントタグコードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても保存されません。省略した場合は未設定（null）になります。',
            examples: ['code001'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/segments/:segment_id/tags/:id',
    sValidator(
      'param',
      z.object({
        segment_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(3n))
          .meta({ examples: [1] }),
        id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [101] }),
      }),
    ),
    sValidator('json', SegmentTagParamsSchema),
    sValidator(
      'form',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ description: 'セグメントタグを作成・更新する対象の事業所ID', examples: [1] }),
        name: z
          .string()
          .max(100)
          .meta({
            description:
              'セグメントタグ名 (100文字以内)。事業所内の同じセグメント区分で重複できません。',
            examples: ['プロジェクトA'],
          }),
        description: z
          .string()
          .max(30)
          .nullable()
          .meta({
            description: '備考 (30文字以内)。省略した場合は未設定（null）になります。',
            examples: ['新規事業の収支管理用'],
          })
          .exactOptional(),
        shortcut1: z
          .string()
          .max(20)
          .nullable()
          .meta({
            description:
              'ショートカット1 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。省略した場合は未設定（null）になります。',
            examples: ['PROJECT'],
          })
          .exactOptional(),
        shortcut2: z
          .string()
          .max(20)
          .nullable()
          .meta({
            description:
              'ショートカット2 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。省略した場合は未設定（null）になります。',
            examples: ['123'],
          })
          .exactOptional(),
        code: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .max(20)
          .nullable()
          .meta({
            description:
              'セグメントタグコード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内の同じセグメント区分で重複できません。事業所の設定でセグメントタグコードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても保存されません。省略した場合は未設定（null）になります。',
            examples: ['code001'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/segments/:segment_id/tags/:id',
    sValidator(
      'param',
      z.object({
        segment_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(3n))
          .meta({ examples: [1] }),
        id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [101] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/segments/:segment_id/tags/code/upsert',
    sValidator(
      'param',
      z.object({
        segment_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(3n))
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: 'セグメントタグを更新・作成する対象の事業所ID', examples: [1] }),
        code: z
          .string()
          .regex(/^[0-9a-zA-Z_-]+$/)
          .max(20)
          .meta({
            description:
              'セグメントタグコード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。更新・作成対象を特定するキーであり、このコード自体は変更できません。',
            examples: ['code001'],
          }),
        segment_tag: z
          .object({
            name: z
              .string()
              .max(100)
              .meta({
                description:
                  'セグメントタグ名 (100文字以内)。事業所内の同じセグメント区分で重複できません。',
                examples: ['プロジェクトA'],
              }),
            description: z
              .string()
              .max(30)
              .nullable()
              .meta({
                description: '備考 (30文字以内)。省略した場合は未設定（null）になります。',
                examples: ['新規事業の収支管理用'],
              })
              .exactOptional(),
            shortcut1: z
              .string()
              .max(20)
              .nullable()
              .meta({
                description:
                  'ショートカット1 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。省略した場合は未設定（null）になります。',
                examples: ['PROJECT'],
              })
              .exactOptional(),
            shortcut2: z
              .string()
              .max(20)
              .nullable()
              .meta({
                description:
                  'ショートカット2 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。省略した場合は未設定（null）になります。',
                examples: ['123'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'セグメントタグに設定する内容。code（セグメントタグコード）はこのオブジェクト内には指定できません。',
          }),
      }),
    ),
    sValidator(
      'form',
      Paths1api111segments1SegmentId1tags1code1upsertPutRequestBodyContentApplication1jsonSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/fixed_assets',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce
          .bigint()
          .pipe(z.int64().min(1n))
          .meta({ examples: [1000001] }),
        target_date: z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(2147483647n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(200n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/1/account_groups', sValidator('json', AccountGroupCreateParamsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/1/user_matchers',
    sValidator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(30n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        walletable: z.string().exactOptional(),
        description: z.string().exactOptional(),
        active: z.enum(['active', 'inactive', 'all']).default('active').exactOptional(),
        act: z.coerce
          .bigint()
          .pipe(
            z.union([
              z.literal(0n),
              z.literal(1n),
              z.literal(2n),
              z.literal(3n),
              z.literal(4n),
              z.literal(5n),
              z.literal(6n),
              z.literal(7n),
              z.literal(8n),
              z.literal(9n),
              z.literal(10n),
              z.literal(11n),
              z.literal(12n),
            ]),
          )
          .exactOptional(),
        created_by: z.coerce
          .bigint()
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .exactOptional(),
        min_amount: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        max_amount: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        min_priority: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        max_priority: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        min_corrected_wallet_txn_count: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        max_corrected_wallet_txn_count: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        min_corrected_wallet_txn_count_percentage: z.coerce
          .bigint()
          .pipe(z.int64())
          .exactOptional(),
        max_corrected_wallet_txn_count_percentage: z.coerce
          .bigint()
          .pipe(z.int64())
          .exactOptional(),
        card_label_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        entry_side_str: z.enum(['income', 'expense']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/user_matchers',
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator(
      'json',
      z.object({
        act: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(10),
            z.literal(11),
            z.literal(12),
          ])
          .meta({
            description:
              '登録タイプ\n* 0: 取引を推測する(manual_standard)\n* 1: 取引を登録する(auto_standard)\n* 2: 振替を推測する(manual_transfer)\n* 3: 振替を登録する(auto_transfer)\n* 4: 無視する取引を登録する(auto_ignore)\n* 10: 無視する取引を推測する(manual_ignore)\n* 11: プライベート取引を推測する(manual_private)\n* 12: プライベート取引を登録する(auto_private)\n\nこのAPIでは以下のactは非対応です:\n5(manual_template), 6(manual_scrub), 7(auto_scrub), 8(manual_output_zengin_scrub), 9(auto_output_zengin_scrub)\n',
            examples: [1],
          }),
        active: z
          .boolean()
          .meta({ description: '有効/無効\n* true: 有効\n* false: 無効\n', examples: [true] }),
        condition: z
          .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .meta({
            description:
              'マッチ条件\n* 0: 部分一致(partial)\n* 1: 前方一致(forward)\n* 2: 後方一致(backward)\n* 3: 完全一致(exact)\n* 4: 指定なし(wildcard)\n',
            examples: [0],
          }),
        description: z
          .string()
          .meta({
            description:
              '説明文。明細の取引内容とマッチングする文字列を指定します。condition=4(指定なし)の場合は無視されます。',
            examples: ['スターバックス'],
          }),
        entry_side_str: z
          .enum(['income', 'expense'])
          .meta({
            description: '入金/出金\n* income: 入金\n* expense: 出金\n',
            examples: ['expense'],
          }),
        priority: z.int().meta({ description: '優先度', examples: [10] }),
        tax_name: z
          .string()
          .nullable()
          .meta({
            description:
              '税区分名\nact=0,1(取引を推測/登録)の場合は必須。他のactでは指定しても無視されます。\n',
            examples: ['課対仕入10%'],
          })
          .exactOptional(),
        walletable: z
          .string()
          .nullable()
          .meta({
            description: '口座名。事業所に登録されている口座の名前を指定します。',
            examples: ['事業用口座'],
          })
          .exactOptional(),
        card_label: z
          .string()
          .nullable()
          .meta({ description: 'カードラベル', examples: ['本人'] })
          .exactOptional(),
        card_label_id: z
          .int()
          .nullable()
          .meta({ description: 'カードラベルID', examples: [1] })
          .exactOptional(),
        transfer_walletable: z
          .string()
          .nullable()
          .meta({
            description:
              '振替先口座名\nact=2,3(振替を推測/登録)の場合に使用。他のactでは指定しても無視されます。\n',
            examples: ['事業用クレジットカード'],
          })
          .exactOptional(),
        min_amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: '最小金額 (単位: 円)', examples: [1000] })
          .exactOptional(),
        max_amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: '最大金額 (単位: 円)', examples: [10000] })
          .exactOptional(),
        deal_description: z
          .string()
          .nullable()
          .meta({
            description:
              '取引の備考\nact=4,10,11,12(無視/プライベート)では指定しても無視されます。\n',
            examples: ['打ち合わせ用コーヒー代'],
          })
          .exactOptional(),
        qualified_invoice_setting: z
          .enum(['non_qualified', 'qualified', 'depends_on_partner'])
          .nullable()
          .meta({
            description:
              '適格請求書等\n* non_qualified: 該当しない\n* qualified: 該当する\n* depends_on_partner: 取引先情報に準拠\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\ndepends_on_partnerを指定する場合は、partner_nameの指定が必要です。\n',
            examples: ['qualified'],
          })
          .exactOptional(),
        suggest_tax_from_walletable_invoice: z
          .boolean()
          .nullable()
          .meta({
            description:
              '購入データ原本に準拠\n* true: 準拠する\n* false: 準拠しない\nact=0,1(取引を推測/登録)かつ購入データ原本に対応した口座を指定した場合のみ使用可能。それ以外では指定しても無視されます。\n',
            examples: [false],
          })
          .exactOptional(),
        account_item_name: z
          .string()
          .nullable()
          .meta({
            description:
              '勘定科目名\nact=0,1(取引を推測/登録)の場合は必須。他のactでは指定しても無視されます。\n',
            examples: ['会議費'],
          })
          .exactOptional(),
        partner_name: z
          .string()
          .nullable()
          .meta({
            description:
              '取引先名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
            examples: ['スターバックス'],
          })
          .exactOptional(),
        item_name: z
          .string()
          .nullable()
          .meta({
            description:
              '品目名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
            examples: ['コーヒー豆'],
          })
          .exactOptional(),
        section_name: z
          .string()
          .nullable()
          .meta({
            description:
              '部門名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
            examples: ['営業部'],
          })
          .exactOptional(),
        division_tag_1_name: z
          .string()
          .nullable()
          .meta({
            description:
              'セグメント1タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
            examples: ['東日本'],
          })
          .exactOptional(),
        division_tag_2_name: z
          .string()
          .nullable()
          .meta({
            description:
              'セグメント2タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
            examples: ['小売事業'],
          })
          .exactOptional(),
        division_tag_3_name: z
          .string()
          .nullable()
          .meta({
            description:
              'セグメント3タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
            examples: ['第一営業所'],
          })
          .exactOptional(),
        default_tag_names: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'メモタグ名の配列\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
            examples: [['出張', '会議']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/user_matchers/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/user_matchers/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator(
      'json',
      z.object({
        act: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(10),
            z.literal(11),
            z.literal(12),
          ])
          .meta({
            description:
              '登録タイプ\n* 0: 取引を推測する(manual_standard)\n* 1: 取引を登録する(auto_standard)\n* 2: 振替を推測する(manual_transfer)\n* 3: 振替を登録する(auto_transfer)\n* 4: 無視する取引を登録する(auto_ignore)\n* 10: 無視する取引を推測する(manual_ignore)\n* 11: プライベート取引を推測する(manual_private)\n* 12: プライベート取引を登録する(auto_private)\n\nこのAPIでは以下のactは非対応です:\n5(manual_template), 6(manual_scrub), 7(auto_scrub), 8(manual_output_zengin_scrub), 9(auto_output_zengin_scrub)\n',
            examples: [1],
          }),
        active: z
          .boolean()
          .meta({ description: '有効/無効\n* true: 有効\n* false: 無効\n', examples: [true] }),
        condition: z
          .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .meta({
            description:
              'マッチ条件\n* 0: 部分一致(partial)\n* 1: 前方一致(forward)\n* 2: 後方一致(backward)\n* 3: 完全一致(exact)\n* 4: 指定なし(wildcard)\n',
            examples: [0],
          }),
        description: z
          .string()
          .meta({
            description:
              '説明文。明細の取引内容とマッチングする文字列を指定します。condition=4(指定なし)の場合は無視されます。',
            examples: ['スターバックス'],
          }),
        entry_side_str: z
          .enum(['income', 'expense'])
          .meta({
            description: '入金/出金\n* income: 入金\n* expense: 出金\n',
            examples: ['expense'],
          }),
        priority: z.int().meta({ description: '優先度', examples: [10] }),
        tax_name: z
          .string()
          .nullable()
          .meta({
            description:
              '税区分名\nact=0,1(取引を推測/登録)の場合は必須。他のactでは指定しても無視されます。\n',
            examples: ['課対仕入10%'],
          })
          .exactOptional(),
        walletable: z
          .string()
          .nullable()
          .meta({
            description: '口座名。事業所に登録されている口座の名前を指定します。',
            examples: ['事業用口座'],
          })
          .exactOptional(),
        card_label: z
          .string()
          .nullable()
          .meta({ description: 'カードラベル', examples: ['本人'] })
          .exactOptional(),
        card_label_id: z
          .int()
          .nullable()
          .meta({ description: 'カードラベルID', examples: [1] })
          .exactOptional(),
        transfer_walletable: z
          .string()
          .nullable()
          .meta({
            description:
              '振替先口座名\nact=2,3(振替を推測/登録)の場合に使用。他のactでは指定しても無視されます。\n',
            examples: ['事業用クレジットカード'],
          })
          .exactOptional(),
        min_amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: '最小金額 (単位: 円)', examples: [1000] })
          .exactOptional(),
        max_amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: '最大金額 (単位: 円)', examples: [10000] })
          .exactOptional(),
        deal_description: z
          .string()
          .nullable()
          .meta({
            description:
              '取引の備考\nact=4,10,11,12(無視/プライベート)では指定しても無視されます。\n',
            examples: ['打ち合わせ用コーヒー代'],
          })
          .exactOptional(),
        qualified_invoice_setting: z
          .enum(['non_qualified', 'qualified', 'depends_on_partner'])
          .nullable()
          .meta({
            description:
              '適格請求書等\n* non_qualified: 該当しない\n* qualified: 該当する\n* depends_on_partner: 取引先情報に準拠\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\ndepends_on_partnerを指定する場合は、partner_nameの指定が必要です。\n',
            examples: ['qualified'],
          })
          .exactOptional(),
        suggest_tax_from_walletable_invoice: z
          .boolean()
          .nullable()
          .meta({
            description:
              '購入データ原本に準拠\n* true: 準拠する\n* false: 準拠しない\nact=0,1(取引を推測/登録)かつ購入データ原本に対応した口座を指定した場合のみ使用可能。それ以外では指定しても無視されます。\n',
            examples: [false],
          })
          .exactOptional(),
        account_item_name: z
          .string()
          .nullable()
          .meta({
            description:
              '勘定科目名\nact=0,1(取引を推測/登録)の場合は必須。他のactでは指定しても無視されます。\n',
            examples: ['会議費'],
          })
          .exactOptional(),
        partner_name: z
          .string()
          .nullable()
          .meta({
            description:
              '取引先名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
            examples: ['スターバックス'],
          })
          .exactOptional(),
        item_name: z
          .string()
          .nullable()
          .meta({
            description:
              '品目名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
            examples: ['コーヒー豆'],
          })
          .exactOptional(),
        section_name: z
          .string()
          .nullable()
          .meta({
            description:
              '部門名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
            examples: ['営業部'],
          })
          .exactOptional(),
        division_tag_1_name: z
          .string()
          .nullable()
          .meta({
            description:
              'セグメント1タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
            examples: ['東日本'],
          })
          .exactOptional(),
        division_tag_2_name: z
          .string()
          .nullable()
          .meta({
            description:
              'セグメント2タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
            examples: ['小売事業'],
          })
          .exactOptional(),
        division_tag_3_name: z
          .string()
          .nullable()
          .meta({
            description:
              'セグメント3タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
            examples: ['第一営業所'],
          })
          .exactOptional(),
        default_tag_names: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'メモタグ名の配列\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
            examples: [['出張', '会議']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/user_matchers/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/user_matchers/apply',
    sValidator(
      'json',
      z.strictObject({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: '事業所ID', examples: [1] }),
        wallet_txn_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .min(1)
          .max(1000)
          .meta({
            description: '自動登録ルールを適用する明細IDのリスト',
            examples: [[123456789, 123456790]],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
