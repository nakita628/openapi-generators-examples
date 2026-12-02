import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaymentParamsSchema,
  DealCreateParamsSchema,
  DealUpdateParamsSchema,
  ManualJournalCreateParamsSchema,
  ManualJournalUpdateParamsSchema,
  ItemParamsSchema,
  WalletableCreateParamsSchema,
  WalletableUpdateParamsSchema,
  WalletableUpdateResponseSchema,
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
  AccountItemsResponseSchema,
  AccountItemResponseSchema,
  AccountItemUpdateParamsSchema,
  BankSchema,
  BankResponseSchema,
  JournalsResponseSchema,
  ReportJournalsJournalSchema,
  ReportJournalsApprovalStatusSchema,
  ReportJournalsDetailAmountBasisSchema,
  ReportJournalsAdjustmentOptionSchema,
  ReportJournalsReceiptsOptionSchema,
  ReportJournalsCostAllocationOptionSchema,
  ReportJournalsReverseJournalOptionSchema,
  ReportJournalsCommentStatusOptionSchema,
  ReportJournalsOrderByOptionSchema,
  ReportJournalsDirectionOptionSchema,
  JournalStatusResponseSchema,
  TrialBsResponseSchema,
  TrialBsTwoYearsResponseSchema,
  TrialBsThreeYearsResponseSchema,
  TrialPlResponseSchema,
  TrialPlTwoYearsResponseSchema,
  TrialPlThreeYearsResponseSchema,
  TrialPlSectionsResponseSchema,
  TrialPlSegment1TagsResponseSchema,
  TrialPlSegment2TagsResponseSchema,
  TrialPlSegment3TagsResponseSchema,
  TrialCrResponseSchema,
  TrialCrTwoYearsResponseSchema,
  TrialCrThreeYearsResponseSchema,
  TrialCrSectionsResponseSchema,
  TrialCrSegment1TagsResponseSchema,
  TrialCrSegment2TagsResponseSchema,
  TrialCrSegment3TagsResponseSchema,
  SectionParamsSchema,
  SectionSchema,
  SectionResponseSchema,
  DealCreateResponseSchema,
  DealSchema,
  DealResponseSchema,
  SelectablesIndexResponseSchema,
  ItemSchema,
  ItemResponseSchema,
  ManualJournalSchema,
  ManualJournalResponseSchema,
  TagParamsSchema,
  TagSchema,
  TagResponseSchema,
  CompanyIndexResponseSchema,
  CompanyResponseSchema,
  UnauthorizedErrorSchema,
  ForbiddenErrorSchema,
  BadRequestErrorSchema,
  BadRequestNotFoundErrorSchema,
  ConflictErrorSchema,
  TooManyRequestsErrorSchema,
  InternalServerErrorSchema,
  ServiceUnavailableErrorSchema,
  MessagesErrorSchema,
  PartnersResponseSchema,
  PartnerResponseSchema,
  TaxSchema,
  TaxResponseSchema,
  WalletableSchema,
  WalletableCreateResponseSchema,
  WalletTxnSchema,
  WalletTxnResponseSchema,
  TransferSchema,
  TransferResponseSchema,
  UserParamsSchema,
  UserSchema,
  UserResponseSchema,
  MeResponseSchema,
  UserCapabilitySchema,
  UserCapabilityJustConfirmSchema,
  UserCapabilityJustCreateSchema,
  UserCapabilityJustCreateReadSchema,
  UserCapabilityJustReadSchema,
  UserCapabilityJustReadUpdateSchema,
  UserCapabilityJustReadUpdateDestroySchema,
  UserCapabilityJustReadWriteSchema,
  UserCapabilityJustUpdateSchema,
  UserCapabilityJustWriteSchema,
  UserCapabilityWithSelfOnlySchema,
  UserCapabilityWithConfirmSchema,
  UserCapabilityWithSyncSchema,
  UserCapabilityWithWriteSchema,
  ReceiptSchema,
  ReceiptResponseSchema,
  ExpenseApplicationsIndexResponseSchema,
  ExpenseApplicationResponseSchema,
  ExpenseApplicationLineTemplateSchema,
  ExpenseApplicationLineTemplateResponseSchema,
  PaymentRequestResponseSchema,
  PaymentRequestsIndexResponseSchema,
  PaymentRequestActionCreateParamsSchema,
  ApprovalRequestCreateParamsSchema,
  ApprovalRequestUpdateParamsSchema,
  ApprovalRequestActionCreateParamsSchema,
  RenewCreateParamsSchema,
  RenewUpdateParamsSchema,
  ExpenseApplicationLineTemplateParamsSchema,
  ExpenseApplicationCurrencySchema,
  ExpenseApplicationCurrencyParamsSchema,
  ExpenseApplicationCurrenciesIndexResponseSchema,
  ExpenseApplicationFormSchema,
  ExpenseApplicationFormParamsSchema,
  ExpenseApplicationAmountCalculationCreateParamsSchema,
  ExpenseApplicationAmountCalculationResponseSchema,
  ApprovalRequestsIndexResponseSchema,
  ApprovalRequestResponseSchema,
  ApprovalRequestFormIndexResponseSchema,
  ApprovalRequestFormResponseSchema,
  PurchaseRequestsIndexResponseSchema,
  PurchaseRequestDetailResponseSchema,
  PurchaseRequestFormIndexResponseSchema,
  PurchaseRequestFormDetailResponseSchema,
  PurchaseRequestActionCreateParamsSchema,
  PurchaseRequestCreateParamsSchema,
  PurchaseRequestUpdateParamsSchema,
  PurchaseRequestPurchaseBudgetResponseSchema,
  ApprovalFlowRoutesIndexResponseSchema,
  ApprovalFlowRouteResponseSchema,
  SegmentTagSchema,
  SegmentTagResponseSchema,
  SegmentTagParamsSchema,
  InvoiceIndexResponseSchema,
  InvoiceResponseSchema,
  QuotationIndexResponseSchema,
  QuotationResponseSchema,
  FixedAssetResponseSchema,
  GeneralLedgersResponseSchema,
  AccountGroupCreateParamsSchema,
  AccountGroupCreateResponseSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/1/partners',
    describeRoute({
      tags: ['Partners'],
      summary: '取引先一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所に登録されている取引先の一覧を取得します。取引・請求書・支払依頼などの取引先マスタとして参照する用途を想定しています。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>アーカイブされた取引先は含まれません。</li>\n  <li>keyword は、取引先コード・取引先名・正式名称・カナ名称・ショートカット1・2 のいずれかへの部分一致で絞り込みます。半角スペース・全角スペース・タブで区切ると AND 検索になります。</li>\n  <li>start_update_date / end_update_date で更新日を範囲指定できます。JST の日付を <code>yyyy-mm-dd</code> で指定してください。</li>\n  <li>取引先コード（code）は、事業所設定で「取引先コードの利用」が有効な場合のみ実際の値が返り、無効な場合は null が返ります。</li>\n  <li>振込元口座ID（payer_walletable_id）、振込手数料負担（transfer_fee_handling_side）は法人スタータープラン（および旧法人プロフェッショナルプラン）以上の事業所でのみ返却されます。</li>\n</ul>',
      operationId: 'get_partners',
      responses: {
        '200': {
          description: '取引先一覧の取得に成功しました。',
          content: { 'application/json': { schema: resolver(PartnersResponseSchema) } },
        },
        '400': {
          description: 'リクエストパラメータが不正です。日付形式や範囲などを確認してください。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または取引先マスタへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'start_update_date?': 'string',
        'end_update_date?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 3000n || ctx.mustBe('at most 3000')),
        'keyword?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/partners',
    describeRoute({
      tags: ['Partners'],
      summary: '取引先の作成',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所に新しい取引先を作成します。取引や請求書で参照する取引先マスタを新規登録する用途で利用します。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>取引先名称（name）は事業所内で重複できません。すでに同名の取引先が存在するとエラーになります。</li>\n  <li>code は、事業所設定で「取引先コードの利用」を有効にしている場合のみ利用可能です。\n    <ul>\n      <li>有効時は code の指定が必須で、name・code いずれも重複不可です。</li>\n      <li>無効時に code を指定するとエラーになります。</li>\n    </ul>\n  </li>\n  <li>作成された取引先の available（使用可能フラグ）は常に true になります。</li>\n  <li>以下の属性は法人スタータープラン（および旧法人プロフェッショナルプラン）以上の事業所でのみ設定・返却されます。無料プラン等では指定しても無視されます。\n    <ul>\n      <li>振込元口座ID（payer_walletable_id）</li>\n      <li>振込手数料負担（transfer_fee_handling_side）</li>\n      <li>支払期日設定（payment_term_attributes）</li>\n      <li>請求の入金期日設定（invoice_payment_term_attributes）</li>\n    </ul>\n  </li>\n</ul>',
      operationId: 'create_partner',
      responses: {
        '201': {
          description: '取引先の作成に成功しました。作成された取引先が返ります。',
          content: { 'application/json': { schema: resolver(PartnerResponseSchema) } },
        },
        '400': {
          description:
            'バリデーションエラー。取引先名の重複、code の指定漏れ・重複、期日設定の値不正などを確認してください。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または取引先マスタへの書き込み権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', PartnerCreateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID。作成先の事業所を指定します。'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            '取引先名 (255 文字以内、事業所内で重複不可)。取引・請求書で参照される表示名。',
          ),
        'code?': type('string').describe(
          '取引先コード。事業所設定で「取引先コードの利用」を有効にしている場合は必須で、事業所内で重複不可。無効な事業所では指定するとエラーになります。',
        ),
        'shortcut1?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('ショートカット1 (255 文字以内)。取引先検索用の任意キーワード。'),
        'shortcut2?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('ショートカット2 (255 文字以内)。shortcut1 と併用可能な補助キーワード。'),
        'org_code?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .to('1n | 2n'),
          )
            .or('null')
            .describe(
              '事業所種別。\n<ul>\n  <li>null: 未設定（デフォルト）</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
            ),
        ),
        'country_code?': type("'JP' | 'ZZ'").describe(
          '地域。指定しない場合は JP になります。\n<ul>\n  <li>JP: 国内</li>\n  <li>ZZ: 国外</li>\n</ul>\n',
        ),
        'long_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            '正式名称（255 文字以内）。取引先の正式な法人・屋号名称。請求書などの帳票に印字される名称。',
          ),
        'name_kana?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'カナ名称（255 文字以内）。取引先名の全角カナ表記。Web 画面のカナ検索で利用されます。',
          ),
        'default_title?': type('string').describe(
          '敬称。請求書などで取引先名の後ろに付与される敬称。御中、様、(空白) の 3 つから選択します。',
        ),
        'phone?': type('string').describe(
          '電話番号。取引先の連絡先電話番号。フォーマット制約はありません。',
        ),
        'contact_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('担当者 氏名 (255 文字以内)。取引先窓口の担当者名。'),
        'email?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('担当者 メールアドレス (255 文字以内)。取引先窓口の担当者メールアドレス。'),
        'payer_walletable_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              "振込元口座ID（一括振込ファイル用）。walletable の type が 'bank_account' の口座 ID のみ指定できます。未設定にする場合は null を指定してください。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能で、それ未満の事業所では指定しても無視されます。",
            ),
        ),
        'transfer_fee_handling_side?': type("'payer' | 'payee'").describe(
          '振込手数料負担（一括振込ファイル用）。指定しない場合は payer になります。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能で、それ未満の事業所では指定しても無視されます。\n<ul>\n  <li>payer: 振込元（当方）負担</li>\n  <li>payee: 振込先（先方）負担</li>\n</ul>\n',
        ),
        'qualified_invoice_issuer?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'インボイス制度適格請求書発行事業者フラグ。デフォルトは false。\n<ul>\n  <li>true: 適格請求書発行事業者</li>\n  <li>false: 非対象事業者</li>\n</ul>\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
          ),
        'invoice_registration_number?': type(
          type('string')
            .and(/^T?[1-9][0-9]{12}$/)
            .narrow((data, ctx) => [...data].length >= 13 || ctx.mustBe('at least 13 characters'))
            .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters')),
        )
          .or('null')
          .describe(
            'インボイス制度適格請求書発行事業者登録番号。先頭 T + 数字 13 桁の固定 14 文字（先頭 T なしの数字 13 桁も許容）。\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
          ),
        'address_attributes?': type({
          'zipcode?': type('string')
            .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
            .describe('郵便番号（ハイフン含む可、8 文字以内）。'),
          'prefecture_code?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
            .narrow((data, ctx) => data <= 46n || ctx.mustBe('at most 46'))
            .describe(
              '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
            ),
          'street_name1?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('市区町村・番地（255 文字以内）。'),
          'street_name2?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('建物名・部屋番号など（255 文字以内）。'),
        }).describe(
          '住所情報。省略した場合、address_attributes 自体が未設定になります。country_code を指定していれば address_attributes を省略しても地域は反映されます。',
        ),
        'partner_doc_setting_attributes?': type({
          'sending_method?': type(
            "'email' | 'posting' | 'email_and_posting' | 'pdf_delivery' | 'pdf_delivery_and_posting' | null",
          ).describe(
            '請求書送付方法。null を指定すると未設定になります。\n<ul>\n  <li>email: メール</li>\n  <li>posting: 郵送</li>\n  <li>email_and_posting: メールと郵送</li>\n  <li>pdf_delivery: メール（PDFファイル添付）</li>\n  <li>pdf_delivery_and_posting: メール（PDFファイル添付）と郵送</li>\n</ul>\n',
          ),
        }).describe('請求書送付方法の設定。'),
        'partner_bank_account_attributes?': type({
          'bank_name?': type('string').describe('銀行名。'),
          'bank_name_kana?': type('string').describe('銀行名（カナ）。'),
          'bank_code?': type('string').describe('銀行コード（4 桁の統一金融機関コード）。'),
          'branch_name?': type('string').describe('支店名。'),
          'branch_kana?': type('string').describe('支店名（カナ）。'),
          'branch_code?': type('string').describe('支店番号（3 桁）。'),
          'account_type?': type('string').describe(
            '口座種別。指定しない場合は ordinary になります。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
          ),
          'account_number?': type('string').describe('口座番号。'),
          'long_account_name?': type('string').describe('受取人名。'),
          'account_name?': type('string').describe(
            '受取人名（カナ）。全銀フォーマットで送信する際に使用されます。',
          ),
        }).describe('銀行口座情報（この取引先の受取口座）。'),
        'payment_term_attributes?': type({
          'cutoff_day?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 32n || ctx.mustBe('at most 32'))
            .describe(
              '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
            ),
          'additional_months?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 6n || ctx.mustBe('at most 6'))
            .describe(
              '支払月。締め日から数えて何ヶ月後に支払うか。当月を指定する場合は 0 を指定してください。',
            ),
          'fixed_day?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 32n || ctx.mustBe('at most 32'))
            .describe(
              '支払日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
            ),
        }).describe(
          '支払期日設定。この取引先への支払日を締め日基準で計算するための設定。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day を組み合わせて指定します。',
        ),
        'invoice_payment_term_attributes?': type({
          'cutoff_day?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 32n || ctx.mustBe('at most 32'))
            .describe(
              '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
            ),
          'additional_months?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 6')
            .describe(
              '入金月。締め日から数えて何ヶ月後に入金されるか。当月を指定する場合は 0 を指定してください。',
            ),
          'fixed_day?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 32n || ctx.mustBe('at most 32'))
            .describe(
              '入金日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
            ),
        }).describe(
          '請求の入金期日設定。この取引先からの入金日を締め日基準で計算するための設定。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。',
        ),
      }).describe('取引先作成のリクエストパラメータ。POST /api/1/partners のリクエストボディ。'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/partners/:id',
    describeRoute({
      tags: ['Partners'],
      summary: '取引先の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の取引先 1 件を ID を指定して取得します。取引先の詳細確認や、更新前の現在値取得に利用します。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>取引先コード（code）は、事業所設定で「取引先コードの利用」が有効な場合のみ実際の値が返り、無効な場合は null が返ります。</li>\n  <li>アーカイブ済みの取引先は取得対象になり得ますが、更新・削除はできません。</li>\n  <li>以下の属性は法人スタータープラン（および旧法人プロフェッショナルプラン）以上の事業所でのみ返却されます。\n    <ul>\n      <li>振込元口座ID（payer_walletable_id）</li>\n      <li>振込手数料負担（transfer_fee_handling_side）</li>\n      <li>支払期日設定（payment_term_attributes）</li>\n      <li>請求の入金期日設定（invoice_payment_term_attributes）</li>\n    </ul>\n  </li>\n</ul>',
      operationId: 'get_partner',
      responses: {
        '200': {
          description: '取引先の取得に成功しました。',
          content: { 'application/json': { schema: resolver(PartnerResponseSchema) } },
        },
        '400': {
          description: 'リクエストパラメータが不正です。company_id や id を確認してください。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または取引先マスタへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description:
            '指定した取引先が存在しません。既に削除されているか、事業所内に存在しない ID が指定された可能性があります。',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/partners/:id',
    describeRoute({
      tags: ['Partners'],
      summary: '取引先の更新',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した取引先の情報を更新します。id で更新対象を特定します。取引先コード（code）をキーに更新したい場合は <code>PUT /api/1/partners/code/{code}</code> を利用してください。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>取引先名称（name）は事業所内で重複できません。</li>\n  <li>取引先コード（code）は本 API では指定・更新できません（指定するとエラーになります）。code をキーに更新したい場合は <code>PUT /api/1/partners/code/{code}</code> を、code 自体を新しい値に変更する用途は本 API ではサポートしていません。</li>\n  <li>本 API は PATCH 相当の挙動をします。リクエストに含まれていない属性は更新されず、既存値が保持されます。属性を「未設定に戻したい」場合は、payment_term_attributes / invoice_payment_term_attributes のみ null を指定できます（他の属性は未設定化の指定不可）。</li>\n  <li>以下の属性は法人スタータープラン（および旧法人プロフェッショナルプラン）以上の事業所でのみ設定できます。無料プラン等では指定しても無視されます。\n    <ul>\n      <li>振込元口座ID（payer_walletable_id）</li>\n      <li>振込手数料負担（transfer_fee_handling_side）</li>\n      <li>支払期日設定（payment_term_attributes）</li>\n      <li>請求の入金期日設定（invoice_payment_term_attributes）</li>\n    </ul>\n  </li>\n  <li>アーカイブ済みの取引先は更新できません。Web 画面からアーカイブを解除してから再度お試しください。</li>\n</ul>',
      operationId: 'update_partner',
      responses: {
        '200': {
          description: '取引先の更新に成功しました。更新後の取引先が返ります。',
          content: { 'application/json': { schema: resolver(PartnerResponseSchema) } },
        },
        '400': {
          description:
            'バリデーションエラー。取引先名の重複、code の指定不可、期日設定の値不正、アーカイブ済み取引先への操作などを確認してください。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または取引先マスタへの書き込み権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description:
            '指定した取引先が存在しません。既に削除されているか、事業所内に存在しない ID が指定された可能性があります。',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', PartnerUpdateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID。取引先が属する事業所を指定します。'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('取引先名 (255 文字以内、事業所内で重複不可)。'),
        'available?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '使用可能フラグ。false を指定すると Web 画面の入力候補として表示されなくなります（取引先自体は削除されません）。\n<ul>\n  <li>true: 使用可能</li>\n  <li>false: 使用停止</li>\n</ul>\n',
          ),
        'shortcut1?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('ショートカット1 (255 文字以内)。取引先検索用の任意キーワード。'),
        'shortcut2?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('ショートカット2 (255 文字以内)。shortcut1 と併用可能な補助キーワード。'),
        'org_code?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .to('1n | 2n'),
          )
            .or('null')
            .describe(
              '事業所種別。null を指定すると未設定に戻ります。\n<ul>\n  <li>null: 未設定</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
            ),
        ),
        'country_code?': type("'JP' | 'ZZ'").describe(
          '地域。指定しない場合は JP になります。\n<ul>\n  <li>JP: 国内</li>\n  <li>ZZ: 国外</li>\n</ul>\n',
        ),
        'long_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('正式名称（255 文字以内）。取引先の正式な法人・屋号名称。'),
        'name_kana?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('カナ名称（255 文字以内）。取引先名の全角カナ表記。'),
        'default_title?': type('string').describe('敬称。御中、様、(空白) の 3 つから選択します。'),
        'phone?': type('string').describe('電話番号。フォーマット制約はありません。'),
        'contact_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('担当者 氏名 (255 文字以内)。'),
        'email?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('担当者 メールアドレス (255 文字以内)。'),
        'payer_walletable_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              "振込元口座ID（一括振込ファイル用）。walletable の type が 'bank_account' の口座 ID のみ指定できます。未設定にする場合は null。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。",
            ),
        ),
        'transfer_fee_handling_side?': type("'payer' | 'payee'").describe(
          '振込手数料負担（一括振込ファイル用）。指定しない場合は payer になります。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。\n<ul>\n  <li>payer: 振込元（当方）負担</li>\n  <li>payee: 振込先（先方）負担</li>\n</ul>\n',
        ),
        'qualified_invoice_issuer?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'インボイス制度適格請求書発行事業者フラグ。\n<ul>\n  <li>true: 適格請求書発行事業者</li>\n  <li>false: 非対象事業者</li>\n</ul>\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
          ),
        'invoice_registration_number?': type(
          type('string')
            .and(/^T?[1-9][0-9]{12}$/)
            .narrow((data, ctx) => [...data].length >= 13 || ctx.mustBe('at least 13 characters'))
            .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters')),
        )
          .or('null')
          .describe(
            'インボイス制度適格請求書発行事業者登録番号。先頭 T + 数字 13 桁の固定 14 文字（先頭 T なしの数字 13 桁も許容）。\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
          ),
        'address_attributes?': type({
          'zipcode?': type('string')
            .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
            .describe('郵便番号（ハイフン含む可、8 文字以内）。'),
          'prefecture_code?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
            .narrow((data, ctx) => data <= 46n || ctx.mustBe('at most 46'))
            .describe(
              '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
            ),
          'street_name1?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('市区町村・番地（255 文字以内）。'),
          'street_name2?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('建物名・部屋番号など（255 文字以内）。'),
        }).describe('住所情報。指定した属性のみ更新されます（省略した属性は既存値を維持）。'),
        'partner_doc_setting_attributes?': type({
          'sending_method?': type(
            "'email' | 'posting' | 'email_and_posting' | 'pdf_delivery' | 'pdf_delivery_and_posting' | null",
          ).describe(
            '請求書送付方法。null を指定すると未設定になります。\n<ul>\n  <li>email: メール</li>\n  <li>posting: 郵送</li>\n  <li>email_and_posting: メールと郵送</li>\n  <li>pdf_delivery: メール（PDFファイル添付）</li>\n  <li>pdf_delivery_and_posting: メール（PDFファイル添付）と郵送</li>\n</ul>\n',
          ),
        }).describe('請求書送付方法の設定。'),
        'partner_bank_account_attributes?': type({
          'bank_name?': type('string').describe('銀行名。'),
          'bank_name_kana?': type('string').describe('銀行名（カナ）。'),
          'bank_code?': type('string').describe('銀行コード（4 桁の統一金融機関コード）。'),
          'branch_name?': type('string').describe('支店名。'),
          'branch_kana?': type('string').describe('支店名（カナ）。'),
          'branch_code?': type('string').describe('支店番号（3 桁）。'),
          'account_type?': type('string').describe(
            '口座種別。指定しない場合は既存値を維持します（空文字は ordinary で置き換わります）。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
          ),
          'account_number?': type('string').describe('口座番号。'),
          'long_account_name?': type('string').describe('受取人名。'),
          'account_name?': type('string').describe(
            '受取人名（カナ）。全銀フォーマットで送信する際に使用されます。',
          ),
        }).describe(
          '銀行口座情報（この取引先の受取口座）。指定した属性のみ更新されます。account_type に空文字を指定した場合は ordinary で置き換わる点に注意してください。',
        ),
        'payment_term_attributes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'cutoff_day?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow((data, ctx) => data <= 32n || ctx.mustBe('at most 32'))
                .describe(
                  '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                ),
              'additional_months?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .narrow((data, ctx) => data <= 6n || ctx.mustBe('at most 6'))
                .describe(
                  '支払月。締め日から数えて何ヶ月後に支払うか。当月を指定する場合は 0 を指定してください。',
                ),
              'fixed_day?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow((data, ctx) => data <= 32n || ctx.mustBe('at most 32'))
                .describe(
                  '支払日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                ),
            }),
          )
            .or('null')
            .describe(
              '支払期日設定。null を指定すると期日設定を未設定に戻します。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります（一部だけの更新はできません）。',
            ),
        ),
        'invoice_payment_term_attributes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'cutoff_day?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow((data, ctx) => data <= 32n || ctx.mustBe('at most 32'))
                .describe(
                  '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                ),
              'additional_months?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .narrow((data, ctx) => data <= 6n || ctx.mustBe('at most 6'))
                .describe(
                  '入金月。締め日から数えて何ヶ月後に入金されるか。当月を指定する場合は 0 を指定してください。',
                ),
              'fixed_day?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow((data, ctx) => data <= 32n || ctx.mustBe('at most 32'))
                .describe(
                  '入金日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                ),
            }),
          )
            .or('null')
            .describe(
              '請求の入金期日設定。null を指定すると期日設定を未設定に戻します。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります。',
            ),
        ),
      }).describe(
        '取引先更新のリクエストパラメータ。PUT /api/1/partners/{id} および PUT /api/1/partners/code/{code} のリクエストボディ。PATCH 相当の挙動をするため、リクエストに含まれていない属性は既存値が維持されます（payment_term_attributes / invoice_payment_term_attributes のみ null 指定で未設定に戻せます）。',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/partners/:id',
    describeRoute({
      tags: ['Partners'],
      summary: '取引先の削除',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の取引先を削除します。取引で参照されている取引先は削除できないため、削除に失敗した場合は該当取引先の参照を先に解消してください。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>削除された取引先は復元できません。使用停止のみ行いたい場合は、代わりに PUT で <code>available</code> を <code>false</code> に更新することを検討してください。</li>\n  <li>アーカイブ済みの取引先は削除できません。Web 画面からアーカイブを解除してから再度お試しください。</li>\n</ul>',
      operationId: 'destroy_partner',
      responses: {
        '204': {
          description: '取引先の削除に成功しました。レスポンスボディはありません。',
          content: {},
        },
        '400': {
          description:
            '削除に失敗しました。取引での参照が残っている、アーカイブ済み取引先が指定されているなどが考えられます。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または取引先マスタへの書き込み権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description:
            '指定した取引先が存在しません。既に削除されているか、事業所内に存在しない ID が指定された可能性があります。',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/partners/code/:code',
    describeRoute({
      tags: ['Partners'],
      summary: '取引先コードでの取引先の更新',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>取引先コード（code）をキーに、指定した取引先の情報を更新します。取引先 ID を持たず取引先コードで運用しているシステムからの更新用途を想定しています。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本 API を利用するには、事業所設定で「取引先コードの利用」を有効にしている必要があります。無効な事業所への呼び出しはエラーになります。</li>\n  <li>code に日本語や記号を含む場合は、URL エンコードして URL に含めてください。</li>\n  <li>取引先名称（name）は事業所内で重複できません。</li>\n  <li>本 API では id の指定はできません（指定するとエラーになります）。</li>\n  <li>本 API は PATCH 相当の挙動をします。リクエストに含まれていない属性は更新されず、既存値が保持されます。payment_term_attributes / invoice_payment_term_attributes に null を指定すると期日設定を未設定に戻せます。</li>\n  <li>以下の属性は法人スタータープラン（および旧法人プロフェッショナルプラン）以上の事業所でのみ設定できます。\n    <ul>\n      <li>振込元口座ID（payer_walletable_id）</li>\n      <li>振込手数料負担（transfer_fee_handling_side）</li>\n      <li>支払期日設定（payment_term_attributes）</li>\n      <li>請求の入金期日設定（invoice_payment_term_attributes）</li>\n    </ul>\n  </li>\n</ul>',
      operationId: 'update_partner_by_code',
      responses: {
        '200': {
          description: '取引先の更新に成功しました。更新後の取引先が返ります。',
          content: { 'application/json': { schema: resolver(PartnerResponseSchema) } },
        },
        '400': {
          description:
            'バリデーションエラー。取引先コードの利用が無効、id 指定不可、取引先名の重複、期日設定の値不正などを確認してください。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または取引先マスタへの書き込み権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description:
            '指定した取引先コードに該当する取引先が存在しません。存在しない場合に作成もしたい場合は <code>PUT /api/1/partners/upsert_by_code</code> を利用してください。',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('param', type({ code: 'string' })),
    validator('json', PartnerUpdateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID。取引先が属する事業所を指定します。'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('取引先名 (255 文字以内、事業所内で重複不可)。'),
        'available?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '使用可能フラグ。false を指定すると Web 画面の入力候補として表示されなくなります（取引先自体は削除されません）。\n<ul>\n  <li>true: 使用可能</li>\n  <li>false: 使用停止</li>\n</ul>\n',
          ),
        'shortcut1?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('ショートカット1 (255 文字以内)。取引先検索用の任意キーワード。'),
        'shortcut2?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('ショートカット2 (255 文字以内)。shortcut1 と併用可能な補助キーワード。'),
        'org_code?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .to('1n | 2n'),
          )
            .or('null')
            .describe(
              '事業所種別。null を指定すると未設定に戻ります。\n<ul>\n  <li>null: 未設定</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
            ),
        ),
        'country_code?': type("'JP' | 'ZZ'").describe(
          '地域。指定しない場合は JP になります。\n<ul>\n  <li>JP: 国内</li>\n  <li>ZZ: 国外</li>\n</ul>\n',
        ),
        'long_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('正式名称（255 文字以内）。取引先の正式な法人・屋号名称。'),
        'name_kana?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('カナ名称（255 文字以内）。取引先名の全角カナ表記。'),
        'default_title?': type('string').describe('敬称。御中、様、(空白) の 3 つから選択します。'),
        'phone?': type('string').describe('電話番号。フォーマット制約はありません。'),
        'contact_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('担当者 氏名 (255 文字以内)。'),
        'email?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('担当者 メールアドレス (255 文字以内)。'),
        'payer_walletable_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              "振込元口座ID（一括振込ファイル用）。walletable の type が 'bank_account' の口座 ID のみ指定できます。未設定にする場合は null。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。",
            ),
        ),
        'transfer_fee_handling_side?': type("'payer' | 'payee'").describe(
          '振込手数料負担（一括振込ファイル用）。指定しない場合は payer になります。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。\n<ul>\n  <li>payer: 振込元（当方）負担</li>\n  <li>payee: 振込先（先方）負担</li>\n</ul>\n',
        ),
        'qualified_invoice_issuer?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'インボイス制度適格請求書発行事業者フラグ。\n<ul>\n  <li>true: 適格請求書発行事業者</li>\n  <li>false: 非対象事業者</li>\n</ul>\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
          ),
        'invoice_registration_number?': type(
          type('string')
            .and(/^T?[1-9][0-9]{12}$/)
            .narrow((data, ctx) => [...data].length >= 13 || ctx.mustBe('at least 13 characters'))
            .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters')),
        )
          .or('null')
          .describe(
            'インボイス制度適格請求書発行事業者登録番号。先頭 T + 数字 13 桁の固定 14 文字（先頭 T なしの数字 13 桁も許容）。\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
          ),
        'address_attributes?': type({
          'zipcode?': type('string')
            .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
            .describe('郵便番号（ハイフン含む可、8 文字以内）。'),
          'prefecture_code?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
            .narrow((data, ctx) => data <= 46n || ctx.mustBe('at most 46'))
            .describe(
              '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
            ),
          'street_name1?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('市区町村・番地（255 文字以内）。'),
          'street_name2?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('建物名・部屋番号など（255 文字以内）。'),
        }).describe('住所情報。指定した属性のみ更新されます（省略した属性は既存値を維持）。'),
        'partner_doc_setting_attributes?': type({
          'sending_method?': type(
            "'email' | 'posting' | 'email_and_posting' | 'pdf_delivery' | 'pdf_delivery_and_posting' | null",
          ).describe(
            '請求書送付方法。null を指定すると未設定になります。\n<ul>\n  <li>email: メール</li>\n  <li>posting: 郵送</li>\n  <li>email_and_posting: メールと郵送</li>\n  <li>pdf_delivery: メール（PDFファイル添付）</li>\n  <li>pdf_delivery_and_posting: メール（PDFファイル添付）と郵送</li>\n</ul>\n',
          ),
        }).describe('請求書送付方法の設定。'),
        'partner_bank_account_attributes?': type({
          'bank_name?': type('string').describe('銀行名。'),
          'bank_name_kana?': type('string').describe('銀行名（カナ）。'),
          'bank_code?': type('string').describe('銀行コード（4 桁の統一金融機関コード）。'),
          'branch_name?': type('string').describe('支店名。'),
          'branch_kana?': type('string').describe('支店名（カナ）。'),
          'branch_code?': type('string').describe('支店番号（3 桁）。'),
          'account_type?': type('string').describe(
            '口座種別。指定しない場合は既存値を維持します（空文字は ordinary で置き換わります）。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
          ),
          'account_number?': type('string').describe('口座番号。'),
          'long_account_name?': type('string').describe('受取人名。'),
          'account_name?': type('string').describe(
            '受取人名（カナ）。全銀フォーマットで送信する際に使用されます。',
          ),
        }).describe(
          '銀行口座情報（この取引先の受取口座）。指定した属性のみ更新されます。account_type に空文字を指定した場合は ordinary で置き換わる点に注意してください。',
        ),
        'payment_term_attributes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'cutoff_day?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow((data, ctx) => data <= 32n || ctx.mustBe('at most 32'))
                .describe(
                  '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                ),
              'additional_months?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .narrow((data, ctx) => data <= 6n || ctx.mustBe('at most 6'))
                .describe(
                  '支払月。締め日から数えて何ヶ月後に支払うか。当月を指定する場合は 0 を指定してください。',
                ),
              'fixed_day?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow((data, ctx) => data <= 32n || ctx.mustBe('at most 32'))
                .describe(
                  '支払日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                ),
            }),
          )
            .or('null')
            .describe(
              '支払期日設定。null を指定すると期日設定を未設定に戻します。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります（一部だけの更新はできません）。',
            ),
        ),
        'invoice_payment_term_attributes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'cutoff_day?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow((data, ctx) => data <= 32n || ctx.mustBe('at most 32'))
                .describe(
                  '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                ),
              'additional_months?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .narrow((data, ctx) => data <= 6n || ctx.mustBe('at most 6'))
                .describe(
                  '入金月。締め日から数えて何ヶ月後に入金されるか。当月を指定する場合は 0 を指定してください。',
                ),
              'fixed_day?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow((data, ctx) => data <= 32n || ctx.mustBe('at most 32'))
                .describe(
                  '入金日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                ),
            }),
          )
            .or('null')
            .describe(
              '請求の入金期日設定。null を指定すると期日設定を未設定に戻します。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります。',
            ),
        ),
      }).describe(
        '取引先更新のリクエストパラメータ。PUT /api/1/partners/{id} および PUT /api/1/partners/code/{code} のリクエストボディ。PATCH 相当の挙動をするため、リクエストに含まれていない属性は既存値が維持されます（payment_term_attributes / invoice_payment_term_attributes のみ null 指定で未設定に戻せます）。',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/partners/upsert_by_code',
    describeRoute({
      tags: ['Partners'],
      summary: '取引先の更新（存在しない場合は作成）',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>取引先コード（code）をキーに、指定した取引先の情報を更新します。該当する取引先が存在しない場合は新規作成します（upsert）。同期処理を伴う外部システムとの連携で、取引先マスタを一括で登録・更新する用途を想定しています。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本 API を利用するには、事業所設定で「取引先コードの利用」を有効にしている必要があります。無効な事業所への呼び出しはエラーになります。</li>\n  <li>取引先名称（name）は事業所内で重複できません。</li>\n  <li>partner オブジェクト内で code を指定することはできません（変更不可）。URL パスの code のみが有効です。</li>\n  <li>更新レスポンスは 200 OK、新規作成レスポンスは 201 Created で返ります。作成・更新のどちらが行われたかは HTTP ステータスコードで判別してください。</li>\n  <li>更新時は PATCH 相当の挙動をします。リクエストに含まれていない属性は既存値が保持されます。payment_term_attributes / invoice_payment_term_attributes に null を指定すると期日設定を未設定に戻せます。</li>\n  <li>以下の属性は法人スタータープラン（および旧法人プロフェッショナルプラン）以上の事業所でのみ設定できます。\n    <ul>\n      <li>振込元口座ID（payer_walletable_id）</li>\n      <li>振込手数料負担（transfer_fee_handling_side）</li>\n      <li>支払期日設定（payment_term_attributes）</li>\n      <li>請求の入金期日設定（invoice_payment_term_attributes）</li>\n    </ul>\n  </li>\n</ul>',
      operationId: 'api/v1/partners#upsert_by_code',
      responses: {
        '200': {
          description: '既存の取引先を更新しました。更新後の取引先が返ります。',
          content: { 'application/json': { schema: resolver(PartnerResponseSchema) } },
        },
        '201': {
          description:
            '該当する取引先コードが存在しなかったため、新規作成しました。作成された取引先が返ります。',
          content: { 'application/json': { schema: resolver(PartnerResponseSchema) } },
        },
        '400': {
          description:
            'バリデーションエラー。取引先コードの利用が無効、partner 内での code 指定、取引先名の重複、期日設定の値不正などを確認してください。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または取引先マスタへの書き込み権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description:
            '更新経路でリソース解決に失敗した場合に返る可能性があります。通常は 200 / 201 のいずれかが返ります。',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'json',
      type({
        code: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            '取引先コード。upsert のキーになります。事業所内で重複不可。事業所設定で「取引先コードの利用」が有効になっている必要があります。',
          ),
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID。upsert 先の事業所を指定します。'),
        partner: type({
          name: type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('取引先名 (255 文字以内、事業所内で重複不可)。'),
          'available?': type('boolean').describe(
            '使用可能フラグ。更新経路でのみ有効。\n<ul>\n  <li>true: 使用可能</li>\n  <li>false: 使用停止</li>\n</ul>\n',
          ),
          'shortcut1?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('ショートカット1 (255 文字以内)。取引先検索用の任意キーワード。'),
          'shortcut2?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('ショートカット2 (255 文字以内)。shortcut1 と併用可能な補助キーワード。'),
          'org_code?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .to('1n | 2n'),
          )
            .or('null')
            .describe(
              '事業所種別。null を指定すると未設定になります。\n<ul>\n  <li>null: 未設定</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
            ),
          'country_code?': type("'JP' | 'ZZ'").describe(
            '地域。指定しない場合は JP になります。\n<ul>\n  <li>JP: 国内</li>\n  <li>ZZ: 国外</li>\n</ul>\n',
          ),
          'long_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('正式名称（255 文字以内）。取引先の正式な法人・屋号名称。'),
          'name_kana?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('カナ名称（255 文字以内）。取引先名の全角カナ表記。'),
          'default_title?': type('string').describe(
            '敬称。御中、様、(空白) の 3 つから選択します。',
          ),
          'phone?': type('string').describe('電話番号。フォーマット制約はありません。'),
          'contact_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('担当者 氏名 (255 文字以内)。'),
          'email?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('担当者 メールアドレス (255 文字以内)。'),
          'payer_walletable_id?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              "振込元口座ID（一括振込ファイル用）。walletable の type が 'bank_account' の口座 ID のみ指定できます。未設定にする場合は null。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。",
            ),
          'transfer_fee_handling_side?': type("'payer' | 'payee'").describe(
            '振込手数料負担（一括振込ファイル用）。指定しない場合は payer になります。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。\n<ul>\n  <li>payer: 振込元（当方）負担</li>\n  <li>payee: 振込先（先方）負担</li>\n</ul>\n',
          ),
          'qualified_invoice_issuer?': type('boolean').describe(
            'インボイス制度適格請求書発行事業者フラグ。\n<ul>\n  <li>true: 適格請求書発行事業者</li>\n  <li>false: 非対象事業者</li>\n</ul>\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
          ),
          'invoice_registration_number?': type(
            type('string')
              .and(/^T?[1-9][0-9]{12}$/)
              .narrow((data, ctx) => [...data].length >= 13 || ctx.mustBe('at least 13 characters'))
              .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters')),
          )
            .or('null')
            .describe(
              'インボイス制度適格請求書発行事業者登録番号。先頭 T + 数字 13 桁の固定 14 文字（先頭 T なしの数字 13 桁も許容）。\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
            ),
          'address_attributes?': type({
            'zipcode?': type('string')
              .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
              .describe('郵便番号（ハイフン含む可、8 文字以内）。'),
            'prefecture_code?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
              .narrow((data, ctx) => data <= 46n || ctx.mustBe('at most 46'))
              .describe(
                '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
              ),
            'street_name1?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('市区町村・番地（255 文字以内）。'),
            'street_name2?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('建物名・部屋番号など（255 文字以内）。'),
          }).describe(
            '住所情報。更新経路では指定した属性のみ上書きし、省略した属性は既存値を維持します。',
          ),
          'partner_doc_setting_attributes?': type({
            'sending_method?': type(
              "'email' | 'posting' | 'email_and_posting' | 'pdf_delivery' | 'pdf_delivery_and_posting' | null",
            ).describe(
              '請求書送付方法。null を指定すると未設定になります。\n<ul>\n  <li>email: メール</li>\n  <li>posting: 郵送</li>\n  <li>email_and_posting: メールと郵送</li>\n  <li>pdf_delivery: メール（PDFファイル添付）</li>\n  <li>pdf_delivery_and_posting: メール（PDFファイル添付）と郵送</li>\n</ul>\n',
            ),
          }).describe('請求書送付方法の設定。'),
          'partner_bank_account_attributes?': type({
            'bank_name?': type('string').describe('銀行名。'),
            'bank_name_kana?': type('string').describe('銀行名（カナ）。'),
            'bank_code?': type('string').describe('銀行コード（4 桁の統一金融機関コード）。'),
            'branch_name?': type('string').describe('支店名。'),
            'branch_kana?': type('string').describe('支店名（カナ）。'),
            'branch_code?': type('string').describe('支店番号（3 桁）。'),
            'account_type?': type(
              "'ordinary' | 'checking' | 'earmarked' | 'savings' | 'other'",
            ).describe(
              '口座種別。指定しない場合は ordinary になります（更新経路では既存値を維持、空文字は ordinary で置き換わり）。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
            ),
            'account_number?': type('string').describe('口座番号。'),
            'long_account_name?': type('string').describe('受取人名。'),
            'account_name?': type('string').describe(
              '受取人名（カナ）。全銀フォーマットで送信する際に使用されます。',
            ),
          }).describe(
            '銀行口座情報（この取引先の受取口座）。更新経路では指定した属性のみ上書きし、省略した属性は既存値を維持します。account_type に空文字を指定した場合は ordinary で置き換わる点に注意してください。',
          ),
          'payment_term_attributes?': type(
            type({
              'cutoff_day?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow((data, ctx) => data <= 32n || ctx.mustBe('at most 32'))
                .describe(
                  '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                ),
              'additional_months?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .narrow((data, ctx) => data <= 6n || ctx.mustBe('at most 6'))
                .describe(
                  '支払月。締め日から数えて何ヶ月後に支払うか。当月を指定する場合は 0 を指定してください。',
                ),
              'fixed_day?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow((data, ctx) => data <= 32n || ctx.mustBe('at most 32'))
                .describe(
                  '支払日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                ),
            }),
          )
            .or('null')
            .describe(
              '支払期日設定。更新経路では null を指定すると期日設定を未設定に戻せます。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります。',
            ),
          'invoice_payment_term_attributes?': type(
            type({
              'cutoff_day?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow((data, ctx) => data <= 32n || ctx.mustBe('at most 32'))
                .describe(
                  '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                ),
              'additional_months?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .narrow((data, ctx) => data <= 6n || ctx.mustBe('at most 6'))
                .describe(
                  '入金月。締め日から数えて何ヶ月後に入金されるか。当月を指定する場合は 0 を指定してください。',
                ),
              'fixed_day?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .narrow((data, ctx) => data <= 32n || ctx.mustBe('at most 32'))
                .describe(
                  '入金日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                ),
            }),
          )
            .or('null')
            .describe(
              '請求の入金期日設定。更新経路では null を指定すると期日設定を未設定に戻せます。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります。',
            ),
        }).describe(
          '取引先の属性。更新経路では PATCH 相当の挙動で、指定した属性のみ既存値を上書きします（payment_term_attributes / invoice_payment_term_attributes のみ null 指定で未設定に戻せます）。作成経路（該当 code が存在しない場合）では、name 以外の属性は省略時にデフォルト値になります。',
        ),
      }).describe(
        '取引先 upsert のリクエストパラメータ。PUT /api/1/partners/upsert_by_code のリクエストボディ。code をキーに既存レコードを更新し、存在しない場合は新規作成します。partner オブジェクト内で code を指定することはできず、URL 直下の code のみが有効です。',
      ),
    ),
    validator('form', Paths1api111partners1upsertByCodePutRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/forms/selectables',
    describeRoute({
      tags: ['Selectables'],
      summary: 'フォーム用選択項目情報の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所で勘定科目の入力フォームを構築するための、勘定科目カテゴリー、勘定科目、デフォルト税区分、決算書表示名を取得します。</p>\n\n<h2 id="_2">注意点</h2>\n\n<ul>\n  <li><code>includes</code> に <code>account_item</code> を指定した場合に、<code>account_categories</code> と <code>account_groups</code> を返します。</li>\n  <li><code>includes</code> を指定しない場合、レスポンスは空のオブジェクトになります。</li>\n</ul>',
      operationId: 'get_forms_selectables',
      responses: {
        '200': {
          description: 'フォーム用選択項目情報の取得に成功',
          content: { 'application/json': { schema: resolver(SelectablesIndexResponseSchema) } },
        },
        '400': {
          description: 'リクエストパラメータが不正',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: 'アクセストークンが無効',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所へのアクセス権限がない',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: 'サーバー内部エラー',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'includes?': "'account_item'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/account_items/:id',
    describeRoute({
      tags: ['Account items'],
      summary: '勘定科目の取得',
      description:
        '\n<h2 id="">概要</h2>\n\n<p>指定した勘定科目を取得する</p>\n<p>事業所の設定で勘定科目コードを使用する設定にしている場合、レスポンスで勘定科目コード(code)を返します</p>',
      operationId: 'get_account_item',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(AccountItemResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/account_items/:id',
    describeRoute({
      tags: ['Account items'],
      summary: '勘定科目の更新',
      description:
        '\n<h2 id="">概要</h2>\n\n<p>指定した勘定科目を更新する</p>\n\n<h2 id="_2">注意点</h2>\n<p>tax_codeは、指定した事業所の税区分一覧の取得APIでavailableの値がtrue、かつ経過措置税区分ではない5%の税区分を確認して、そのcodeを指定して勘定科目の更新をしてください。例 課対仕入の場合、34を指定してください</p>\n<p>codeを利用するには、事業所の設定で勘定科目コードを使用する設定にする必要があります。</p>',
      operationId: 'update_account_item',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(AccountItemResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '503': {
          description: '',
          content: { 'application/json': { schema: resolver(ServiceUnavailableErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', AccountItemUpdateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        account_item: type({
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
            .describe(
              '勘定科目名 (30文字以内)\n口座に紐付かない勘定科目の更新時は必須です。\n口座に紐付く勘定科目の更新時は指定することができません。\n',
            ),
          'shortcut?': type('string')
            .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
            .describe('ショートカット1 (20文字以内)'),
          'shortcut_num?': type('string')
            .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
            .describe('ショートカット2 (20文字以内)'),
          'code?': type('string')
            .and(/^[0-9a-zA-Z_-]+$/)
            .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
            .describe(
              '勘定科目コード (20文字以内)。半角英数字・ハイフン・アンダースコアのみ利用できます。事業所の設定で勘定科目コードを使用する設定にしている場合のみ有効で、設定が無効の場合は指定しても無視されます。',
            ),
          tax_code: type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
            .describe('税区分コード 指定できるコードは本APIの注意点をご確認ください。'),
          group_name: type('string').describe(
            '決算書表示名（小カテゴリー） Selectablesフォーム用選択項目情報エンドポイント(account_groups.name)で取得可能です',
          ),
          account_category_id: type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe(
              '勘定科目カテゴリーID Selectablesフォーム用選択項目情報エンドポイント(account_groups.account_category_id)で取得可能です',
            ),
          corresponding_income_id: type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('収入取引相手勘定科目ID'),
          corresponding_expense_id: type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe('支出取引相手勘定科目ID'),
          'accumulated_dep_account_item_id?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe('減価償却累計額勘定科目ID（法人のみ利用可能）'),
          'searchable?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 2n || ctx.mustBe('at least 2'))
            .narrow((data, ctx) => data <= 3n || ctx.mustBe('at most 3'))
            .describe(
              '検索可能:2, 検索不可：3(登録時未指定の場合は2で登録されます。更新時未指定の場合はsearchableは変更されません。)',
            ),
          'items?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'id?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                    .describe('品目ID'),
                }),
              ).array(),
            )
            .describe('勘定科目に紐付ける品目の一覧'),
          'partners?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'id?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                    .describe('取引先ID'),
                }),
              ).array(),
            )
            .describe('勘定科目に紐付ける取引先の一覧'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/account_items/:id',
    describeRoute({
      tags: ['Account items'],
      summary: '勘定科目の削除',
      description:
        '\n<h2 id="">概要</h2>\n\n<p>指定した勘定科目を削除する</p>\n<h2 id="">注意点</h2>\n<ul>\n  <li>削除できる勘定科目は、追加で作成したカスタム勘定科目のみです。</li>\n  <li>デフォルトで存在する勘定科目や口座の勘定科目は削除できません。</li>\n</ul>',
      operationId: 'destroy_account_item',
      responses: {
        '204': { description: '', content: {} },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/account_items',
    describeRoute({
      tags: ['Account items'],
      summary: '勘定科目一覧の取得',
      description:
        '\n<h2 id="">概要</h2>\n\n<p>指定した事業所の勘定科目一覧を取得する</p>\n\n<h2 id="_2">定義</h2>\n\n<ul>\n<li>default_tax_code : リクエストした日時を基準とした税区分コード</li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<p>default_tax_code は勘定科目作成・更新時に利用するものではありません</p>\n<p>事業所の設定で勘定科目コードを使用する設定にしている場合、レスポンスで勘定科目コード(code)を返します</p>',
      operationId: 'get_account_items',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(AccountItemsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'base_date?': 'string',
        'start_update_date?': 'string',
        'end_update_date?': 'string',
        'keyword?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/account_items',
    describeRoute({
      tags: ['Account items'],
      summary: '勘定科目の作成',
      description:
        '\n<h2 id="">概要</h2>\n\n<p>指定した事業所の勘定科目を作成する</p>\n\n<h2 id="_2">注意点</h2>\n<p>tax_codeは、指定した事業所の税区分一覧の取得APIでavailableの値がtrue、かつ経過措置税区分ではない5%の税区分を確認して、そのcodeを指定して勘定科目の作成をしてください。例 課対仕入の場合、34を指定してください</p>\n<p>codeを利用するには、事業所の設定で勘定科目コードを使用する設定にする必要があります。</p>',
      operationId: 'create_account_item',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(AccountItemResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', AccountItemCreateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        account_item: type({
          name: type('string')
            .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
            .describe('勘定科目名 (30文字以内)'),
          'shortcut?': type('string')
            .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
            .describe('ショートカット1 (20文字以内)'),
          'shortcut_num?': type('string')
            .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
            .describe('ショートカット2 (20文字以内)'),
          'code?': type('string')
            .and(/^[0-9a-zA-Z_-]+$/)
            .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
            .describe(
              '勘定科目コード (20文字以内)。半角英数字・ハイフン・アンダースコアのみ利用できます。事業所の設定で勘定科目コードを使用する設定にしている場合のみ有効で、設定が無効の場合は指定しても無視されます。',
            ),
          tax_code: type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
            .describe('税区分コード 指定できるコードは本APIの注意点をご確認ください。'),
          group_name: type('string').describe(
            '決算書表示名（小カテゴリー） Selectablesフォーム用選択項目情報エンドポイント(account_groups.name)で取得可能です',
          ),
          account_category_id: type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe(
              '勘定科目カテゴリーID Selectablesフォーム用選択項目情報エンドポイント(account_groups.account_category_id)で取得可能です',
            ),
          corresponding_income_id: type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe('収入取引相手勘定科目ID'),
          corresponding_expense_id: type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe('支出取引相手勘定科目ID'),
          'accumulated_dep_account_item_id?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe('減価償却累計額勘定科目ID（法人のみ利用可能）'),
          'searchable?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 2n || ctx.mustBe('at least 2'))
            .narrow((data, ctx) => data <= 3n || ctx.mustBe('at most 3'))
            .describe(
              '検索可能:2, 検索不可：3(登録時未指定の場合は2で登録されます。更新時未指定の場合はsearchableは変更されません。)',
            ),
          'items?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'id?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                    .describe('品目ID'),
                }),
              ).array(),
            )
            .describe('勘定科目に紐付ける品目の一覧'),
          'partners?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'id?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                    .describe('取引先ID'),
                }),
              ).array(),
            )
            .describe('勘定科目に紐付ける取引先の一覧'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/account_items/code/upsert',
    describeRoute({
      tags: ['Account items'],
      summary: '勘定科目の更新（存在しない場合は作成）',
      description:
        '\n<h2 id="">概要</h2>\n\n<p>勘定科目コードをキーに、指定した勘定科目の情報を更新（存在しない場合は作成）する</p>\n<p>リクエストのトップレベルのcodeに指定した勘定科目コードに一致する勘定科目が存在する場合は更新（ステータスコード200）、存在しない場合は作成（ステータスコード201）します</p>\n\n<h2 id="_2">注意点</h2>\n<p>本APIを利用するには、事業所の設定で勘定科目コードを使用する設定にする必要があります。設定が無効の場合はエラー（ステータスコード400）になります。</p>\n<p>更新対象を特定する勘定科目コードはトップレベルのcodeで指定してください。account_item.codeは指定できません（指定した場合はエラーになります）。</p>\n<p>tax_codeは、指定した事業所の税区分一覧の取得APIでavailableの値がtrue、かつ経過措置税区分ではない5%の税区分を確認して、そのcodeを指定して勘定科目の更新をしてください。例 課対仕入の場合、34を指定してください</p>',
      operationId: 'api/v1/account_items#upsert_by_code',
      responses: {
        '200': {
          description: '既存の勘定科目を更新した場合',
          content: { 'application/json': { schema: resolver(AccountItemResponseSchema) } },
        },
        '201': {
          description: '勘定科目を新規に作成した場合',
          content: { 'application/json': { schema: resolver(AccountItemResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '503': {
          description: '',
          content: { 'application/json': { schema: resolver(ServiceUnavailableErrorSchema) } },
        },
      },
    }),
    validator(
      'json',
      type({
        code: type('string')
          .and(/^[0-9a-zA-Z_-]+$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe(
            '勘定科目コード (20文字以内)。半角英数字・ハイフン・アンダースコアのみ利用できます。このコードをキーに勘定科目を検索し、一致する勘定科目が存在すれば更新、存在しなければ作成します。',
          ),
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        account_item: type({
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
            .describe(
              '勘定科目名 (30文字以内)\n口座に紐付かない勘定科目の更新時は必須です。\n口座に紐付く勘定科目の更新時は指定することができません。\n',
            ),
          'shortcut?': type('string')
            .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
            .describe('ショートカット1 (20文字以内)'),
          'shortcut_num?': type('string')
            .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
            .describe('ショートカット2 (20文字以内)'),
          tax_code: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
            .describe('税区分コード 指定できるコードは本APIの注意点をご確認ください。'),
          group_name: type('string').describe(
            '決算書表示名（小カテゴリー） Selectablesフォーム用選択項目情報エンドポイント(account_groups.name)で取得可能です',
          ),
          account_category_id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe(
              '勘定科目カテゴリーID Selectablesフォーム用選択項目情報エンドポイント(account_groups.account_category_id)で取得可能です',
            ),
          corresponding_income_id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe('収入取引相手勘定科目ID'),
          corresponding_expense_id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe('支出取引相手勘定科目ID'),
          'accumulated_dep_account_item_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe('減価償却累計額勘定科目ID（法人のみ利用可能）'),
          'searchable?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 2n || ctx.mustBe('at least 2'))
            .narrow((data, ctx) => data <= 3n || ctx.mustBe('at most 3'))
            .describe(
              '検索可能:2, 検索不可：3(登録時未指定の場合は2で登録されます。更新時未指定の場合はsearchableは変更されません。)',
            ),
          'items?': type(
            type({
              'id?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .describe('品目ID'),
            }),
          )
            .array()
            .describe('勘定科目に紐付ける品目の一覧'),
          'partners?': type(
            type({
              'id?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .describe('取引先ID'),
            }),
          )
            .array()
            .describe('勘定科目に紐付ける取引先の一覧'),
        }),
      }),
    ),
    validator(
      'form',
      Paths1api111accountItems1code1upsertPutRequestBodyContentApplication1jsonSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/tags',
    describeRoute({
      tags: ['Tags'],
      summary: 'メモタグ一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所に登録されているメモタグの一覧を取得します。取引や口座振替の明細に付与するメモタグを確認する用途を想定しています。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>start_update_date / end_update_date でメモタグの更新日を範囲指定して絞り込めます。JST の日付を <code>yyyy-mm-dd</code> で指定してください（どちらも指定日を含みます）。</li>\n  <li>結果はメモタグIDの昇順で返します。</li>\n</ul>',
      operationId: 'get_tags',
      responses: {
        '200': {
          description: 'メモタグ一覧の取得に成功しました。',
          content: {
            'application/json': {
              schema: resolver(type({ tags: type(TagSchema).array().describe('メモタグの一覧') })),
            },
          },
        },
        '400': {
          description: 'リクエストパラメータが不正です。日付形式や範囲などを確認してください。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所またはメモタグへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'start_update_date?': 'string',
        'end_update_date?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 3000n || ctx.mustBe('at most 3000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/tags',
    describeRoute({
      tags: ['Tags'],
      summary: 'メモタグの作成',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所に新しいメモタグを作成します。作成したメモタグは取引や口座振替の明細に付与できます。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>メモタグ名（name）は事業所内で重複できません。既に同名のメモタグが存在する場合は 400 エラーになります。</li>\n  <li>shortcut1 / shortcut2 は、Web画面などでメモタグを検索する際のキーワードとして使用します。</li>\n</ul>',
      operationId: 'create_tag',
      responses: {
        '201': {
          description: 'メモタグの作成に成功しました。作成されたメモタグを返します。',
          content: { 'application/json': { schema: resolver(TagResponseSchema) } },
        },
        '400': {
          description:
            'リクエストパラメータが不正です。メモタグ名の重複や文字数制限などを確認してください。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所またはメモタグへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', TagParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID。メモタグを作成・更新する対象の事業所を指定します。'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe(
            'メモタグ名 (30文字以内)。事業所内で重複できません。既に同名のメモタグが存在する場合は 400 エラーになります。',
          ),
        'shortcut1?': type('string')
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe(
            'ショートカット１ (20文字以内)。Web画面などでメモタグを検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
          ),
        'shortcut2?': type('string')
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe(
            'ショートカット２ (20文字以内)。Web画面などでメモタグを検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/tags/:id',
    describeRoute({
      tags: ['Tags'],
      summary: 'メモタグの取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所のメモタグを 1 件取得します。メモタグID（id）はメモタグ一覧の取得 API で確認できます。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>存在しないか既に削除されたメモタグIDを指定した場合は 404 を返します。</li>\n</ul>',
      operationId: 'get_tag',
      responses: {
        '200': {
          description: 'メモタグの取得に成功しました。',
          content: { 'application/json': { schema: resolver(TagResponseSchema) } },
        },
        '400': {
          description: 'リクエストパラメータが不正です。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所またはメモタグへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '指定したメモタグIDに該当するメモタグが存在しないか、既に削除されています。',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/tags/:id',
    describeRoute({
      tags: ['Tags'],
      summary: 'メモタグの更新',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所のメモタグを更新します。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>リクエストボディで shortcut1 / shortcut2 を省略した場合は未設定（null）に更新されます。値を維持したい場合は、現在の値も含めて指定してください。</li>\n  <li>メモタグ名（name）は事業所内で重複できません。別のメモタグと同名になる更新は 400 エラーになります。</li>\n  <li>存在しないか既に削除されたメモタグIDを指定した場合は 404 を返します。</li>\n</ul>',
      operationId: 'update_tag',
      responses: {
        '200': {
          description: 'メモタグの更新に成功しました。更新後のメモタグを返します。',
          content: { 'application/json': { schema: resolver(TagResponseSchema) } },
        },
        '400': {
          description:
            'リクエストパラメータが不正です。メモタグ名の重複や文字数制限などを確認してください。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所またはメモタグへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '指定したメモタグIDに該当するメモタグが存在しないか、既に削除されています。',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', TagParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID。メモタグを作成・更新する対象の事業所を指定します。'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe(
            'メモタグ名 (30文字以内)。事業所内で重複できません。既に同名のメモタグが存在する場合は 400 エラーになります。',
          ),
        'shortcut1?': type('string')
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe(
            'ショートカット１ (20文字以内)。Web画面などでメモタグを検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
          ),
        'shortcut2?': type('string')
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe(
            'ショートカット２ (20文字以内)。Web画面などでメモタグを検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/tags/:id',
    describeRoute({
      tags: ['Tags'],
      summary: 'メモタグの削除',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所のメモタグを削除します。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>取引または配賦基準で使用されているメモタグは削除できず、400 エラーになります。</li>\n  <li>存在しないか既に削除されたメモタグIDを指定した場合は 404 を返します。</li>\n</ul>',
      operationId: 'destroy_tag',
      responses: {
        '204': {
          description: 'メモタグの削除に成功しました。レスポンスボディはありません。',
          content: {},
        },
        '400': {
          description:
            'リクエストパラメータが不正、または取引や配賦基準で使用中のメモタグのため削除できません。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所またはメモタグへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '指定したメモタグIDに該当するメモタグが存在しないか、既に削除されています。',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/sections',
    describeRoute({
      tags: ['Sections'],
      summary: '部門一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所に登録されている部門の一覧を取得します。取引や振替伝票の明細に付与する部門マスタを参照する用途を想定しています。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>start_update_date / end_update_date で部門の更新日を範囲指定して絞り込めます。JST の日付を <code>yyyy-mm-dd</code> で指定してください（どちらも指定日を含みます）。部門階層を利用している場合、階層構造を維持するため、更新日が範囲外の親部門を含むことがあります。</li>\n  <li>部門階層を利用できるプランでは indent_count と parent_id を返します。利用できないプランでは、これらのキー自体が返りません。</li>\n  <li>部門コード（code）は、事業所の設定で部門コードを使用する設定にしている場合のみレスポンスに含まれます。設定が無効の場合は code キー自体が返りません。</li>\n</ul>',
      operationId: 'get_sections',
      responses: {
        '200': {
          description: '部門一覧の取得に成功しました。',
          content: {
            'application/json': {
              schema: resolver(
                type({ sections: type(SectionSchema).array().describe('部門の一覧') }),
              ),
            },
          },
        },
        '400': {
          description: 'リクエストパラメータが不正です。日付形式などを確認してください。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または部門マスタへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'start_update_date?': 'string',
        'end_update_date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/sections',
    describeRoute({
      tags: ['Sections'],
      summary: '部門の作成',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所に新しい部門を作成します。作成された部門は使用設定（available）が true の状態で登録され、取引作成時などに指定できるようになります。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>部門名（name）は事業所内で重複できません。既に同名の部門が存在する場合は 400 エラーになります。</li>\n  <li>部門コード（code）を利用するには、事業所の設定で部門コードを使用する設定にする必要があります。設定が無効の場合、code を指定しても無視され保存されません。</li>\n  <li>親部門ID（parent_id）は部門階層を利用できるプランでのみ反映されます。利用できないプランでは指定しても親子関係は作成されません。</li>\n</ul>',
      operationId: 'create_section',
      responses: {
        '201': {
          description: '部門の作成に成功しました。作成された部門を返します。',
          content: { 'application/json': { schema: resolver(SectionResponseSchema) } },
        },
        '400': {
          description:
            'リクエストパラメータが不正です。部門名・部門コードの重複や文字数制限などを確認してください。',
          content: {
            'application/json': {
              schema: resolver(type(BadRequestErrorSchema).or(MessagesErrorSchema)),
            },
          },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または部門マスタへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description:
            '指定した親部門が存在しないか、既に削除されています。部門一覧を再取得してIDを確認してください。',
          content: {
            'application/json': {
              schema: resolver(type(BadRequestNotFoundErrorSchema).or(MessagesErrorSchema)),
            },
          },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', SectionParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID。部門を作成・更新する対象の事業所を指定します。'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe(
            '部門名 (30文字以内)。事業所内で重複できません。既に同名の部門が存在する場合は 400 エラーになります。',
          ),
        'long_name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            '部門の正式名称 (255文字以内)。作成時に省略した場合は未設定（null）になります。更新時に省略した場合は現在の値を維持し、null を指定した場合は未設定に更新します。',
          ),
        'shortcut1?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
        )
          .or('null')
          .describe(
            'ショートカット1 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
          ),
        'shortcut2?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
        )
          .or('null')
          .describe(
            'ショートカット2 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
          ),
        'code?': type(
          type('string')
            .and(/^[0-9a-zA-Z_-]+$/)
            .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        )
          .or('null')
          .describe(
            '部門コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内で重複できません。事業所の設定で部門コードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても無視されます。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
          ),
        'parent_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '親部門ID。部門階層を利用できるプランでのみ反映されます。更新時に省略した場合は現在の親子関係を維持し、null を指定した場合は親部門との関係を解除します。',
            ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/sections/:id',
    describeRoute({
      tags: ['Sections'],
      summary: '部門の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の部門を 1 件取得します。部門ID（id）は部門一覧の取得APIで確認できます。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>部門階層を利用できるプランでは indent_count と parent_id を返します。利用できないプランでは、これらのキー自体が返りません。</li>\n  <li>部門コード（code）は、事業所の設定で部門コードを使用する設定にしている場合のみレスポンスに含まれます。設定が無効の場合は code キー自体が返りません。</li>\n  <li>存在しないか既に削除された部門IDを指定した場合は 404 を返します。</li>\n</ul>',
      operationId: 'get_section',
      responses: {
        '200': {
          description: '部門の取得に成功しました。',
          content: { 'application/json': { schema: resolver(SectionResponseSchema) } },
        },
        '400': {
          description: 'リクエストパラメータが不正です。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または部門マスタへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description:
            '指定した部門が存在しないか、既に削除されています。部門一覧を再取得してIDを確認してください。',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/sections/:id',
    describeRoute({
      tags: ['Sections'],
      summary: '部門の更新',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の部門を更新します。このAPIは部門の作成は行いません。部門コードをキーに更新（存在しない場合は作成）したい場合は PUT /api/1/sections/code/upsert を利用してください。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>部門名（name）は事業所内で重複できません。別の部門と同名になる更新は 400 エラーになります。</li>\n  <li>long_name と parent_id は、省略した場合に現在の値・親子関係を維持します。null を指定すると未設定・親部門なしに更新します。</li>\n  <li>shortcut1 / shortcut2 / code は、省略または null を指定した場合に未設定（null）へ更新されます。値を維持したい場合は現在の値を指定してください。</li>\n  <li>部門コード（code）は、事業所の設定で部門コードを使用する設定にしている場合のみ更新されます。設定が無効の場合、code を指定しても無視されます。</li>\n  <li>親部門ID（parent_id）は部門階層を利用できるプランでのみ反映されます。</li>\n</ul>',
      operationId: 'update_section',
      responses: {
        '200': {
          description: '部門の更新に成功しました。更新後の部門を返します。',
          content: { 'application/json': { schema: resolver(SectionResponseSchema) } },
        },
        '400': {
          description:
            'リクエストパラメータが不正です。部門名・部門コードの重複や文字数制限などを確認してください。',
          content: {
            'application/json': {
              schema: resolver(type(BadRequestErrorSchema).or(MessagesErrorSchema)),
            },
          },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を更新する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または部門マスタへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description:
            '指定した部門が存在しないか、既に削除されています。部門一覧を再取得してIDを確認してください。\nparent_id で指定した親部門が存在しないか、既に削除されている場合もこのエラーになります。',
          content: {
            'application/json': {
              schema: resolver(type(BadRequestNotFoundErrorSchema).or(MessagesErrorSchema)),
            },
          },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', SectionParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID。部門を作成・更新する対象の事業所を指定します。'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe(
            '部門名 (30文字以内)。事業所内で重複できません。既に同名の部門が存在する場合は 400 エラーになります。',
          ),
        'long_name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            '部門の正式名称 (255文字以内)。作成時に省略した場合は未設定（null）になります。更新時に省略した場合は現在の値を維持し、null を指定した場合は未設定に更新します。',
          ),
        'shortcut1?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
        )
          .or('null')
          .describe(
            'ショートカット1 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
          ),
        'shortcut2?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
        )
          .or('null')
          .describe(
            'ショートカット2 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
          ),
        'code?': type(
          type('string')
            .and(/^[0-9a-zA-Z_-]+$/)
            .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        )
          .or('null')
          .describe(
            '部門コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内で重複できません。事業所の設定で部門コードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても無視されます。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
          ),
        'parent_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '親部門ID。部門階層を利用できるプランでのみ反映されます。更新時に省略した場合は現在の親子関係を維持し、null を指定した場合は親部門との関係を解除します。',
            ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/sections/:id',
    describeRoute({
      tags: ['Sections'],
      summary: '部門の削除',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の部門を削除します。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>取引明細・申請・配賦設定などで使用されている部門は削除できず、400 エラーになります。部門を入力候補から外したい場合は、Web画面から使用設定（available）を「使用しない」に変更してください。</li>\n  <li>存在しないか既に削除された部門IDを指定した場合は 404 を返します。</li>\n</ul>',
      operationId: 'destroy_section',
      responses: {
        '204': {
          description: '部門の削除に成功しました。レスポンスボディはありません。',
          content: {},
        },
        '400': {
          description:
            '部門が取引明細や設定などで使用されているため削除できません。エラーメッセージで利用箇所を確認してください。',
          content: {
            'application/json': {
              schema: resolver(type(BadRequestErrorSchema).or(MessagesErrorSchema)),
            },
          },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を更新する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または部門マスタへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description:
            '指定した部門が存在しないか、既に削除されています。部門一覧を再取得してIDを確認してください。',
          content: {
            'application/json': {
              schema: resolver(type(BadRequestNotFoundErrorSchema).or(MessagesErrorSchema)),
            },
          },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/sections/code/upsert',
    describeRoute({
      tags: ['Sections'],
      summary: '部門の更新（存在しない場合は作成）',
      description:
        '<h2 id="_1">概要</h2>\n<p>部門コード（code）をキーに、指定した部門の情報を更新します。該当する部門が存在しない場合は新規作成します（upsert）。外部システムとの連携で、部門マスタを一括で登録・更新する用途を想定しています。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIを利用するには、事業所の設定で部門コードを使用する設定にする必要があります。設定が無効な事業所への呼び出しは 400 エラーになります。</li>\n  <li>section オブジェクト内で code を指定することはできません（部門コードは変更不可）。指定した場合は 400 エラーになります。リクエストボディ直下の code のみが有効です。</li>\n  <li>更新レスポンスは 200 OK、新規作成レスポンスは 201 Created で返ります。作成・更新のどちらが行われたかは HTTP ステータスコードで判別してください。</li>\n  <li>long_name と parent_code は、省略した場合に現在の値・親子関係を維持します。null を指定すると未設定・親部門なしに更新します。</li>\n  <li>shortcut1 / shortcut2 は、省略または null を指定した場合に未設定（null）へ更新されます。値を維持したい場合は現在の値を指定してください。</li>\n  <li>部門名（name）は事業所内で重複できません。別の部門と同名になる場合は 400 エラーになります。</li>\n</ul>',
      operationId: 'api/v1/sections#upsert_by_code',
      responses: {
        '200': {
          description: '部門の更新に成功しました。更新後の部門を返します。',
          content: { 'application/json': { schema: resolver(SectionResponseSchema) } },
        },
        '201': {
          description:
            '指定した部門コードの部門が存在しなかったため、部門を新規作成しました。作成された部門を返します。',
          content: { 'application/json': { schema: resolver(SectionResponseSchema) } },
        },
        '400': {
          description:
            'リクエストパラメータが不正です。部門コードを使用する設定、部門名の重複、文字数制限などを確認してください。\nparent_code で指定した親部門が存在しない場合もこのエラーになります。',
          content: {
            'application/json': {
              schema: resolver(type(BadRequestErrorSchema).or(MessagesErrorSchema)),
            },
          },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を更新する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または部門マスタへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'json',
      type({
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID。部門を更新・作成する対象の事業所を指定します。'),
        code: type('string')
          .and(/^[0-9a-zA-Z_-]+$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe(
            '部門コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。更新・作成対象の部門を特定するキーです。このコードを持つ部門が存在する場合は更新し、存在しない場合は新規作成します。',
          ),
        section: type({
          name: type('string')
            .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
            .describe(
              '部門名 (30文字以内)。事業所内で重複できません。既に同名の部門が存在する場合は 400 エラーになります。',
            ),
          'long_name?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          )
            .or('null')
            .describe(
              '部門の正式名称 (255文字以内)。更新時に省略した場合は現在の値を維持し、null を指定した場合は未設定に更新します。',
            ),
          'shortcut1?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
            ),
          )
            .or('null')
            .describe(
              'ショートカット1 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
            ),
          'shortcut2?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
            ),
          )
            .or('null')
            .describe(
              'ショートカット2 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
            ),
          'parent_code?': type(
            type('string')
              .and(/^[0-9a-zA-Z_-]+$/)
              .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
          )
            .or('null')
            .describe(
              '親部門コード。部門階層を利用できるプランでのみ反映されます。更新時に省略した場合は現在の親子関係を維持し、null を指定した場合は親部門との関係を解除します。',
            ),
        }).describe(
          '部門に設定する内容。code（部門コード）はこのオブジェクト内には指定できません（部門コードは変更不可のため、指定すると 400 エラーになります）。',
        ),
      }),
    ),
    validator('form', Paths1api111sections1code1upsertPutRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/invoices',
    describeRoute({
      tags: ['Invoices'],
      summary: '請求書一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の請求書一覧を取得する</p>\n\n<h2 id="_2">注意点</h2>\n\n<ul>\n<li>partner_id と partner_code は同時に指定できません。どちらか一方のみ指定してください。</li>\n<li>partner_code は、事業所で取引先コードの利用設定が有効な場合のみ指定できます。無効な事業所で指定した場合はエラーになります。</li>\n<li>APIを利用するユーザーに閲覧権限のない部門が紐づく請求書は、取得結果に含まれません。</li>\n</ul>\n',
      operationId: 'get_invoices',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(InvoiceIndexResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'partner_code?': 'string',
        'start_issue_date?': 'string',
        'end_issue_date?': 'string',
        'start_due_date?': 'string',
        'end_due_date?': 'string',
        'invoice_number?': 'string',
        'description?': 'string',
        'invoice_status?':
          "'draft' | 'applying' | 'remanded' | 'rejected' | 'approved' | 'unsubmitted' | 'submitted'",
        'payment_status?': "'unsettled' | 'settled'",
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/invoices/:id',
    describeRoute({
      tags: ['Invoices'],
      summary: '請求書の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の請求書を取得する</p>\n\n<h2 id="_2">注意点</h2>\n\n<ul>\n<li>APIを利用するユーザーに閲覧権限のない部門が紐づく請求書を指定した場合は、存在しない請求書としてエラーになります。</li>\n</ul>',
      operationId: 'get_invoice',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(InvoiceResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/quotations',
    describeRoute({
      tags: ['Quotations'],
      summary: '見積書一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の見積書一覧を取得する</p>\n\n<h2 id="_2">注意点</h2>\n\n<ul>\n<li>partner_id と partner_code は同時に指定できません。どちらか一方のみ指定してください。</li>\n<li>partner_code は、事業所で取引先コードの利用設定が有効な場合のみ指定できます。無効な事業所で指定した場合はエラーになります。</li>\n<li>APIを利用するユーザーに閲覧権限のない部門が紐づく見積書は、取得結果に含まれません。</li>\n</ul>\n',
      operationId: 'get_quotations',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(QuotationIndexResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'partner_code?': 'string',
        'start_issue_date?': 'string',
        'end_issue_date?': 'string',
        'quotation_number?': 'string',
        'description?': 'string',
        'quotation_status?': "'all' | 'unsubmitted' | 'submitted'",
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/quotations/:id',
    describeRoute({
      tags: ['Quotations'],
      summary: '見積書の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の見積書詳細を取得する</p>\n\n<h2 id="_2">注意点</h2>\n\n<ul>\n<li>APIを利用するユーザーに閲覧権限のない部門が紐づく見積書を指定した場合は、存在しない見積書としてエラーになります。</li>\n</ul>',
      operationId: 'get_quotation',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(QuotationResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/deals',
    describeRoute({
      tags: ['Deals'],
      summary: '取引（収入・支出）一覧の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の取引（収入・支出）一覧を取得する</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>issue_date : 発生日</p>\n</li>\n<li>\n<p>due_date : 支払期日</p>\n</li>\n<li>\n<p>amount : 金額</p>\n</li>\n<li>\n<p>due_amount : 支払残額</p>\n</li>\n<li>\n<p>type</p>\n<ul>\n<li>income : 収入</li>\n<li>expense : 支出</li>\n</ul>\n</li>\n<li>\n<p>details : 取引の明細行</p>\n</li>\n<li>\n<p>accruals : 取引の債権債務行</p>\n</li>\n<li>\n<p>renews : 取引の+更新行</p>\n</li>\n<li>\n<p>payments : 取引の支払行</p>\n</li>\n<li>\n<p>from_walletable_type</p>\n<ul>\n<li>bank_account : 銀行口座</li>\n<li>credit_card : クレジットカード</li>\n<li>wallet : 現金</li>\n<li>private_account_item : プライベート資金（法人の場合は役員貸付金もしくは役員借入金、個人の場合は事業主貸もしくは事業主借）</li>\n</ul>\n</li>\n</ul>\n<h2 id="_3">注意点</h2>\n<ul>\n<li>セグメントタグ情報は法人アドバンスプラン（および旧法人プロフェッショナルプラン）以上で利用可能です。利用可能なセグメントの数は、法人アドバンスプラン（および旧法人プロフェッショナルプラン）の場合は1つ、法人エンタープライズプランの場合は3つです。</li>\n<li>partner_codeを利用するには、事業所の設定から取引先コードの利用を有効にする必要があります。またpartner_codeとpartner_idは同時に指定することはできません。</li>\n</ul>',
      operationId: 'get_deals',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  deals: type(DealSchema).array(),
                  meta: type({
                    total_count: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                      .describe('検索条件に合致する取引の総数'),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'account_item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'partner_code?': 'string',
        'status?': "'unsettled' | 'settled'",
        'type?': "'income' | 'expense'",
        'start_issue_date?': 'string',
        'end_issue_date?': 'string',
        'start_due_date?': 'string',
        'end_due_date?': 'string',
        'start_renew_date?': 'string',
        'end_renew_date?': 'string',
        'min_due_amount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'accruals?': "'without' | 'with'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/deals',
    describeRoute({
      tags: ['Deals'],
      summary: '取引（収入・支出）の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の取引（収入・支出）を作成する</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>issue_date : 発生日</p>\n</li>\n<li>\n<p>due_date : 支払期日</p>\n</li>\n<li>\n<p>amount : 金額</p>\n</li>\n<li>\n<p>due_amount : 支払残額</p>\n</li>\n<li>\n<p>type</p>\n<ul>\n<li>income : 収入</li>\n<li>expense : 支出</li>\n</ul>\n</li>\n<li>\n<p>ref_number : 管理番号</p>\n</li>\n<li>\n<p>details : 取引の明細行(最大100行)</p>\n</li>\n<li>\n<p>payments : 取引の支払行</p>\n</li>\n<li>\n<p>receipt_ids : ファイルボックス（証憑ファイル）ID</p>\n</li>\n<li>\n<p>from_walletable_type</p>\n<ul>\n<li>bank_account : 銀行口座</li>\n<li>credit_card : クレジットカード</li>\n<li>wallet : 現金</li>\n<li>private_account_item : プライベート資金（法人の場合は役員貸付金もしくは役員借入金、個人の場合は事業主貸もしくは事業主借）</li>\n</ul>\n</li>\n</ul>\n<h2 id="_3">注意点</h2>\n<ul>\n    <li><p>本APIでは+更新行(renews)の操作ができません。取引（収入・支出）の+更新の作成APIをご利用ください。</p></li>\n    <li><p>セグメントタグ情報は法人アドバンスプラン（および旧法人プロフェッショナルプラン）以上で利用可能です。利用可能なセグメントの数は、法人アドバンスプラン（および旧法人プロフェッショナルプラン）の場合は1つ、法人エンタープライズプランの場合は3つです。</p></li>\n    <li>\n        <p>partner_codeを利用するには、事業所の設定から取引先コードの利用を有効にする必要があります。またpartner_codeとpartner_idは同時に指定することはできません。</p></li>\n    <li>\n        <p>account_item_codeを利用するには、事業所の設定から勘定科目コードの利用を有効にする必要があります。またaccount_item_codeとaccount_item_idは同時に指定することはできません。</p></li>\n    <li>\n        <p>item_codeを利用するには、事業所の設定から品目コードの利用を有効にする必要があります。またitem_codeとitem_idは同時に指定することはできません。</p></li>\n    <li>\n        <p>section_codeを利用するには、事業所の設定から部門コードの利用を有効にする必要があります。またsection_codeとsection_idは同時に指定することはできません。</p></li>\n    <li>\n        <p>segment_1_tag_codeを利用するには、事業所の設定からセグメントタグコードの利用を有効にする必要があります。またsegment_1_tag_codeとsegment_1_tag_idは同時に指定することはできません。</p></li>\n    <li>\n        <p>segment_2_tag_codeを利用するには、事業所の設定からセグメントタグコードの利用を有効にする必要があります。またsegment_2_tag_codeとsegment_2_tag_idは同時に指定することはできません。</p></li>\n    <li>\n        <p>segment_3_tag_codeを利用するには、事業所の設定からセグメントタグコードの利用を有効にする必要があります。またsegment_3_tag_codeとsegment_3_tag_idは同時に指定することはできません。</p></li>\n    <li>\n        <p>本APIでは取引の明細行(details)は、最大100行までになります。</p>\n    </li>\n</ul>\n',
      operationId: 'create_deal',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(DealCreateResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', DealCreateParamsSchema),
    validator(
      'form',
      type({
        issue_date: type('string').describe('発生日 (yyyy-mm-dd)'),
        type: type("'income' | 'expense'").describe('収支区分 (収入: income, 支出: expense)'),
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        'due_date?': type('string').describe('支払期日(yyyy-mm-dd)'),
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('取引先ID。partner_codeと同時に指定することはできません。'),
        'partner_code?': type('string').describe(
          '取引先コード。利用するには事業所の設定で取引先コードの利用を有効にする必要があります。partner_idと同時に指定することはできません。',
        ),
        'ref_number?': type('string').describe('管理番号'),
        details: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                tax_code: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
                  .describe('税区分コード'),
                'account_item_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    '勘定科目ID。account_item_idまたはaccount_item_codeのいずれかの指定が必要です（同時に指定することはできません）。',
                  ),
                'account_item_code?': type('string').describe(
                  '勘定科目コード。利用するには事業所の設定で勘定科目コードの利用を有効にする必要があります。account_item_idまたはaccount_item_codeのいずれかの指定が必要です（同時に指定することはできません）。',
                ),
                amount: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow(
                    (data, ctx) =>
                      data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
                  )
                  .narrow(
                    (data, ctx) =>
                      data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                  )
                  .describe(
                    '取引金額（円・税込で指定してください）<br>\nマイナスの値を指定した場合、控除・マイナス行として登録されます。<br>\n上記以外の値を指定した場合、通常行として登録されます。\n',
                  ),
                'item_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('品目ID。item_codeと同時に指定することはできません。'),
                'item_code?': type('string').describe(
                  '品目コード。利用するには事業所の設定で品目コードの利用を有効にする必要があります。item_idと同時に指定することはできません。',
                ),
                'section_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('部門ID。section_codeと同時に指定することはできません。'),
                'section_code?': type('string').describe(
                  '部門コード。利用するには事業所の設定で部門コードの利用を有効にする必要があります。section_idと同時に指定することはできません。',
                ),
                'partner_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                  )
                    .or('null')
                    .describe('取引先ID。partner_codeと同時に指定することはできません。'),
                ),
                'partner_code?': type('string | null').describe(
                  '取引先コード。利用するには事業所の設定で取引先コードの利用を有効にする必要があります。partner_idと同時に指定することはできません。',
                ),
                'tag_ids?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                    ).array(),
                  )
                  .describe('メモタグID'),
                'segment_1_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    'セグメント１タグID。セグメントタグが利用可能なプランでのみ指定できます。segment_1_tag_codeと同時に指定することはできません。',
                  ),
                'segment_1_tag_code?': type('string').describe(
                  'セグメント１タグコード。利用するには事業所の設定でセグメントタグコードの利用を有効にする必要があります。segment_1_tag_idと同時に指定することはできません。',
                ),
                'segment_2_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    'セグメント２タグID。セグメントタグが利用可能なプランでのみ指定できます。segment_2_tag_codeと同時に指定することはできません。',
                  ),
                'segment_2_tag_code?': type('string').describe(
                  'セグメント２タグコード。利用するには事業所の設定でセグメントタグコードの利用を有効にする必要があります。segment_2_tag_idと同時に指定することはできません。',
                ),
                'segment_3_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    'セグメント３タグID。セグメントタグが利用可能なプランでのみ指定できます。segment_3_tag_codeと同時に指定することはできません。',
                  ),
                'segment_3_tag_code?': type('string').describe(
                  'セグメント３タグコード。利用するには事業所の設定でセグメントタグコードの利用を有効にする必要があります。segment_3_tag_idと同時に指定することはできません。',
                ),
                'description?': type('string').describe('備考'),
                'vat?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe(
                    '消費税額（円。指定しない場合は自動で計算されます）。 tax_code で税額が不要な税区分を指定する場合は指定できません。',
                  ),
              }),
            ).array(),
          )
          .describe('取引の明細行（最大100行）'),
        'payments?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                amount: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow(
                    (data, ctx) =>
                      data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
                  )
                  .narrow(
                    (data, ctx) =>
                      data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                  )
                  .describe('支払金額（円）：payments指定時は必須'),
                from_walletable_id: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    '口座ID（from_walletable_typeがprivate_account_itemの場合は勘定科目ID）：payments指定時は必須',
                  ),
                from_walletable_type: type(
                  "'bank_account' | 'credit_card' | 'wallet' | 'private_account_item'",
                ).describe(
                  '口座区分 (銀行口座: bank_account, クレジットカード: credit_card, 現金: wallet, プライベート資金: private_account_item)：payments指定時は必須',
                ),
                date: type('string').describe('支払日 (yyyy-mm-dd)：payments指定時は必須'),
              }),
            ).array(),
          )
          .describe('支払行一覧（配列）：未指定の場合、未決済の取引を作成します。'),
        'receipt_ids?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
            ).array(),
          )
          .describe('ファイルボックス（証憑ファイル）ID（配列）'),
        'parent_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '作成した取引を紐付ける各種申請のID。承認済みの各種申請を元に取引を作成する場合に指定します。作成した取引は指定した各種申請に紐付き、各種申請APIのレスポンスのdeal_idで確認できます。存在しない・閲覧権限のない各種申請、承認されていない各種申請、すでに取引・振替伝票と紐付いている各種申請を指定した場合はエラーになり、取引は作成されません。指定するには、各種申請を利用できるプランであること、各種申請を閲覧する権限、アプリに read または accounting:approval_requests:read のスコープが必要です (満たさない場合は 403 になります)。',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/deals/:id',
    describeRoute({
      tags: ['Deals'],
      summary: '取引（収入・支出）の取得',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の取引（収入・支出）を取得する</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>issue_date : 発生日</p>\n</li>\n<li>\n<p>due_date : 支払期日</p>\n</li>\n<li>\n<p>amount : 金額</p>\n</li>\n<li>\n<p>due_amount : 支払残額</p>\n</li>\n<li>\n<p>type</p>\n<ul>\n<li>income : 収入</li>\n<li>expense : 支出</li>\n</ul>\n</li>\n<li>\n<p>details : 取引の明細行</p>\n</li>\n<li>\n<p>accruals : 取引の債権債務行</p>\n</li>\n<li>\n<p>renews : 取引の+更新行</p>\n</li>\n<li>\n<p>payments : 取引の支払行</p>\n</li>\n<li>\n<p>from_walletable_type</p>\n<ul>\n<li>bank_account : 銀行口座</li>\n<li>credit_card : クレジットカード</li>\n<li>wallet : 現金</li>\n<li>private_account_item : プライベート資金（法人の場合は役員貸付金もしくは役員借入金、個人の場合は事業主貸もしくは事業主借）</li>\n</ul>\n</li>\n</ul>\n<h2 id="_3">注意点</h2>\n<ul>\n<li>セグメントタグ情報は法人アドバンスプラン（および旧法人プロフェッショナルプラン）以上で利用可能です。利用可能なセグメントの数は、法人アドバンスプラン（および旧法人プロフェッショナルプラン）の場合は1つ、法人エンタープライズプランの場合は3つです。</li>\n</ul>',
      operationId: 'get_deal',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(DealResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'accruals?': "'without' | 'with'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/deals/:id',
    describeRoute({
      tags: ['Deals'],
      summary: '取引（収入・支出）の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の取引（収入・支出）を更新する</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>issue_date : 発生日</p>\n</li>\n<li>\n<p>due_date : 支払期日</p>\n</li>\n<li>\n<p>amount : 金額</p>\n</li>\n<li>\n<p>due_amount : 支払残額</p>\n</li>\n<li>\n<p>type</p>\n<ul>\n<li>income : 収入</li>\n<li>expense : 支出</li>\n</ul>\n</li>\n<li>\n<p>details : 取引の明細行(最大100行)</p>\n</li>\n<li>\n<p>renews : 取引の+更新行</p>\n</li>\n<li>\n<p>payments : 取引の支払行</p>\n</li>\n<li>\n<p>from_walletable_type</p>\n<ul>\n<li>bank_account : 銀行口座</li>\n<li>credit_card : クレジットカード</li>\n<li>wallet : 現金</li>\n<li>private_account_item : プライベート資金（法人の場合は役員貸付金もしくは役員借入金、個人の場合は事業主貸もしくは事業主借）</li>\n</ul>\n</li>\n<li>\n<p>receipt_ids : ファイルボックス（証憑ファイル）ID</p>\n</li>\n</ul>\n<h2 id="_3">注意点</h2>\n<ul>\n    <li><p>本APIでは支払行(payments)の操作ができません。取引（収入・支出）の支払行の作成・更新・削除APIをご利用ください。</p></li>\n    <li><p>本APIでは+更新行(renews)の操作ができません。取引（収入・支出）の+更新の作成・更新・削除APIをご利用ください。</p></li>\n    <li><p>本APIでは収入／支出の切替えができません。既存の取引を削除後、再度作成してください。</p></li>\n    <li><p>本APIで取引を更新すると、消費税の計算方法は必ず内税方式が選択されます。</p></li>\n    <li><p>セグメントタグ情報は法人アドバンスプラン（および旧法人プロフェッショナルプラン）以上で利用可能です。利用可能なセグメントの数は、法人アドバンスプラン（および旧法人プロフェッショナルプラン）の場合は1つ、法人エンタープライズプランの場合は3つです。</p></li>\n    <li><p>partner_codeを利用するには、事業所の設定から取引先コードの利用を有効にする必要があります。またpartner_codeとpartner_idは同時に指定することはできません。</p></li>\n    <li><p>freee請求書から登録された取引は品目・部門・メモタグ・セグメント1、2、3のみ更新可能です。</p></li>\n    <li>\n        <p>本APIでは取引の明細行(details)は、最大100行までになります。</p>\n    </li>\n</ul>',
      operationId: 'update_deal',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(DealResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', DealUpdateParamsSchema),
    validator(
      'form',
      type({
        issue_date: type('string').describe('発生日 (yyyy-mm-dd)'),
        type: type("'income' | 'expense'").describe('収支区分 (収入: income, 支出: expense)'),
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        'due_date?': type('string').describe('支払期日(yyyy-mm-dd)'),
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('取引先ID。partner_codeと同時に指定することはできません。'),
        'partner_code?': type('string').describe(
          '取引先コード。利用するには事業所の設定で取引先コードの利用を有効にする必要があります。partner_idと同時に指定することはできません。',
        ),
        'ref_number?': type('string').describe('管理番号'),
        details: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    '取引行ID: 既存取引行を更新する場合に指定します。IDを指定しない取引行は、新規行として扱われ追加されます。また、detailsに含まれない既存の取引行は削除されます。更新後も残したい行は、必ず取引行IDを指定してdetailsに含めてください。',
                  ),
                tax_code: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
                  .describe('税区分コード'),
                account_item_id: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('勘定科目ID'),
                amount: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow(
                    (data, ctx) =>
                      data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
                  )
                  .narrow(
                    (data, ctx) =>
                      data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                  )
                  .describe(
                    '取引金額（円・税込で指定してください）<br>\nマイナスの値を指定した場合、控除・マイナス行として登録されます。<br>\n上記以外の値を指定した場合、通常行として登録されます。\n',
                  ),
                'item_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('品目ID'),
                'section_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('部門ID'),
                'partner_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                  )
                    .or('null')
                    .describe('取引先ID'),
                ),
                'tag_ids?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                    ).array(),
                  )
                  .describe('メモタグID'),
                'segment_1_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    'セグメント１タグID。セグメントタグが利用可能なプランでのみ指定できます。',
                  ),
                'segment_2_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    'セグメント２タグID。セグメントタグが利用可能なプランでのみ指定できます。',
                  ),
                'segment_3_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    'セグメント３タグID。セグメントタグが利用可能なプランでのみ指定できます。',
                  ),
                'description?': type('string').describe('備考'),
                'vat?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe(
                    '消費税額（円。指定しない場合は自動で計算されます）。 tax_code で税額が不要な税区分を指定する場合は指定できません。',
                  ),
              }),
            ).array(),
          )
          .describe(
            '取引の明細行（最大100行）。detailsに含まれない既存の取引行は削除されます。更新後も残したい行は、必ず取引行ID（id）を指定してdetailsに含めてください。',
          ),
        'receipt_ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
              ).array(),
            ),
          )
            .or('null')
            .describe(
              'ファイルボックス（証憑ファイル）ID（配列）。指定した場合、取引に紐づくファイルはこの配列の内容で置き換えられます。指定しない場合は変更されません。',
            ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/deals/:id',
    describeRoute({
      tags: ['Deals'],
      summary: '取引（収入・支出）の削除',
      description: '<h2 id="">概要</h2>\n<p>指定した取引（収入・支出）を削除する</p>\n',
      operationId: 'destroy_deal',
      responses: {
        '204': { description: '', content: {} },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/deals/:id/renews',
    describeRoute({
      tags: ['Renews'],
      summary: '取引（収入・支出）の+更新の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の取引（収入・支出）の+更新を作成する</p>\n<h2 id="_2">定義</h2>\n<ul> <li> <p>issue_date : 発生日</p> </li>\n<li> <p>due_date : 支払期日</p> </li>\n<li> <p>amount : 金額</p> </li>\n<li> <p>due_amount : 支払残額</p> </li>\n<li> <p>type</p>\n<ul> <li>income : 収入</li>\n<li>expense : 支出</li> </ul> </li>\n<li> <p>details : 取引の明細行</p> </li>\n<li> <p>accruals : 取引の債権債務行</p> </li>\n<li> <p>renews : 取引の+更新行</p> </li>\n<li> <p>payments : 取引の支払行</p> </li>\n<li> <p>from_walletable_type</p>\n<ul> <li>bank_account : 銀行口座</li>\n<li>credit_card : クレジットカード</li>\n<li>wallet : 現金</li>\n<li>private_account_item : プライベート資金（法人の場合は役員貸付金もしくは役員借入金、個人の場合は事業主貸もしくは事業主借）</li>\n</ul> </li> </ul>\n<h2 id="_3">注意点</h2>\n<ul> <li>本APIではdetails(取引の明細行)、accruals(債権債務行)、renewsのdetails(+更新の明細行)のみ操作可能です。</li>\n<li>本APIで取引を更新すると、消費税の計算方法は必ず内税方式が選択されます。</li> </ul>\n',
      operationId: 'create_deal_renew',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(DealResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', RenewCreateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        update_date: type('string').describe('更新日 (yyyy-mm-dd)'),
        renew_target_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '+更新対象行ID (details(取引の明細行), accruals(債権債務行), renewsのdetails(+更新の明細行)のIDを指定) ',
          ),
        details: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                account_item_id: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('勘定科目ID'),
                tax_code: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
                  .describe('税区分コード'),
                amount: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow(
                    (data, ctx) =>
                      data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
                  )
                  .narrow(
                    (data, ctx) =>
                      data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                  )
                  .describe(
                    '取引金額（円・税込で指定してください）<br>\nマイナスの値を指定した場合、控除・マイナス行として登録されます。<br>\n上記以外の値を指定した場合、通常行として登録されます。\n',
                  ),
                'vat?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow(
                    (data, ctx) =>
                      data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
                  )
                  .narrow(
                    (data, ctx) =>
                      data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                  )
                  .describe('消費税額（円。指定しない場合は自動で計算されます）'),
                'item_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('品目ID'),
                'section_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('部門ID'),
                'partner_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                  )
                    .or('null')
                    .describe('取引先ID'),
                ),
                'tag_ids?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                    ).array(),
                  )
                  .describe('メモタグID'),
                'segment_1_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('セグメント１タグID'),
                'segment_2_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('セグメント２タグID'),
                'segment_3_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('セグメント３タグID'),
                'description?': type('string').describe('備考'),
              }),
            ).array(),
          )
          .describe('+更新の明細行'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/deals/:id/renews/:renew_id',
    describeRoute({
      tags: ['Renews'],
      summary: '取引（収入・支出）の+更新の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の取引（収入・支出）の+更新を更新する</p>\n<h2 id="_2">定義</h2>\n<ul> <li> <p>issue_date : 発生日</p> </li>\n<li> <p>due_date : 支払期日</p> </li>\n<li> <p>amount : 金額</p> </li>\n<li> <p>due_amount : 支払残額</p> </li>\n<li> <p>type</p>\n<ul> <li>income : 収入</li>\n<li>expense : 支出</li> </ul> </li>\n<li> <p>details : 取引の明細行</p> </li>\n<li> <p>accruals : 取引の債権債務行</p> </li>\n<li> <p>renews : 取引の+更新行</p> </li>\n<li> <p>payments : 取引の支払行</p> </li>\n<li> <p>from_walletable_type</p>\n<ul> <li>bank_account : 銀行口座</li>\n<li>credit_card : クレジットカード</li>\n<li>wallet : 現金</li>\n<li>private_account_item : プライベート資金（法人の場合は役員貸付金もしくは役員借入金、個人の場合は事業主貸もしくは事業主借）</li>\n</ul> </li> </ul>\n<h2 id="_3">注意点</h2>\n<ul> <li>本APIでは+更新の更新のみ可能です。取引や支払行に対する更新はできません。</li> <li>renew_idにはrenewsのid(+更新ID)を指定してください。renewsのdetailsのid(+更新の明細行ID)を指定できません。</li> <li>月締めされている仕訳に紐づく＋更新行の編集・削除はできません。</li> <li>承認済み仕訳に紐づく＋更新行の編集・削除は管理者権限のユーザーのみ可能です。</li>\n<li>本APIで取引を更新すると、消費税の計算方法は必ず内税方式が選択されます。</li> </ul>\n',
      operationId: 'update_deal_renew',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(DealResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        renew_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', RenewUpdateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        update_date: type('string').describe('更新日 (yyyy-mm-dd)'),
        details: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                account_item_id: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('勘定科目ID'),
                tax_code: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
                  .describe('税区分コード'),
                amount: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow(
                    (data, ctx) =>
                      data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
                  )
                  .narrow(
                    (data, ctx) =>
                      data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                  )
                  .describe(
                    '取引金額（円・税込で指定してください）<br>\nマイナスの値を指定した場合、控除・マイナス行として登録されます。<br>\n上記以外の値を指定した場合、通常行として登録されます。\n',
                  ),
                'vat?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow(
                    (data, ctx) =>
                      data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
                  )
                  .narrow(
                    (data, ctx) =>
                      data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                  )
                  .describe('消費税額（円。指定しない場合は自動で計算されます）'),
                'item_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('品目ID'),
                'section_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('部門ID'),
                'partner_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                  )
                    .or('null')
                    .describe('取引先ID'),
                ),
                'tag_ids?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                    ).array(),
                  )
                  .describe('メモタグID'),
                'segment_1_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('セグメント１タグID'),
                'segment_2_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('セグメント２タグID'),
                'segment_3_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('セグメント３タグID'),
                'description?': type('string').describe('備考'),
              }),
            ).array(),
          )
          .describe('+更新の明細行'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/deals/:id/renews/:renew_id',
    describeRoute({
      tags: ['Renews'],
      summary: '取引（収入・支出）の+更新の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の取引（収入・支出）の+更新を削除する</p>\n<h2 id="_3">注意点</h2>\n<ul> <li>本APIでは+更新の削除のみ可能です。取引や支払行に対する削除はできません。</li> <li>renew_idにはrenewsのid(+更新ID)を指定してください。renewsのdetailsのid(+更新の明細行ID)を指定できません。</li>\n<li>月締めされている仕訳に紐づく＋更新行の編集・削除はできません。</li> <li>承認済み仕訳に紐づく＋更新行の編集・削除は管理者権限のユーザーのみ可能です。</li>\n<li>本APIで取引を更新すると、消費税の計算方法は必ず内税方式が選択されます。</li> </ul>\n',
      operationId: 'delete_deal_renew',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(DealResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        renew_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/deals/:id/payments',
    describeRoute({
      tags: ['Payments'],
      summary: '取引（収入・支出）の支払行の作成',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の取引（収入・支出）の支払行を作成する</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>issue_date : 発生日</p>\n</li>\n<li>\n<p>due_date : 支払期日</p>\n</li>\n<li>\n<p>amount : 金額</p>\n</li>\n<li>\n<p>due_amount : 支払残額</p>\n</li>\n<li>\n<p>type</p>\n<ul>\n<li>income : 収入</li>\n<li>expense : 支出</li>\n</ul>\n</li>\n<li> <p>details : 取引の明細行</p> </li>\n<li> <p>renews : 取引の+更新行</p> </li>\n<li> <p>payments : 取引の支払行</p> </li>\n<li>\n<p>from_walletable_type</p>\n<ul>\n<li>bank_account : 銀行口座</li>\n<li>credit_card : クレジットカード</li>\n<li>wallet : 現金</li>\n<li>private_account_item : プライベート資金（法人の場合は役員貸付金もしくは役員借入金、個人の場合は事業主貸もしくは事業主借）</li>\n</ul>\n</li>\n</ul>',
      operationId: 'create_deal_payment',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(DealResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', PaymentParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        date: type('string').describe('支払日 (yyyy-mm-dd)'),
        from_walletable_type: type(
          "'bank_account' | 'credit_card' | 'wallet' | 'private_account_item'",
        ).describe(
          '口座区分 (銀行口座: bank_account, クレジットカード: credit_card, 現金: wallet, プライベート資金: private_account_item)',
        ),
        from_walletable_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('口座ID（from_walletable_typeがprivate_account_itemの場合は勘定科目ID）'),
        amount: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          )
          .describe('支払金額（円）'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/deals/:id/payments/:payment_id',
    describeRoute({
      tags: ['Payments'],
      summary: '取引（収入・支出）の支払行の更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の取引（収入・支出）の支払行を更新する</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>issue_date : 発生日</p>\n</li>\n<li>\n<p>due_date : 支払期日</p>\n</li>\n<li>\n<p>amount : 金額</p>\n</li>\n<li>\n<p>due_amount : 支払残額</p>\n</li>\n<li>\n<p>type</p>\n<ul>\n<li>income : 収入</li>\n<li>expense : 支出</li>\n</ul>\n</li>\n<li>\n<p>details : 取引の明細行</p>\n</li>\n<li>\n<p>renews : 取引の+更新行</p>\n</li>\n<li>\n<p>payments : 取引の支払行</p>\n</li>\n<li>\n<p>from_walletable_type</p>\n<ul>\n<li>bank_account : 銀行口座</li>\n<li>credit_card : クレジットカード</li>\n<li>wallet : 現金</li>\n<li>private_account_item : プライベート資金（法人の場合は役員貸付金もしくは役員借入金、個人の場合は事業主貸もしくは事業主借）</li>\n</ul>\n</li>\n</ul>',
      operationId: 'update_deal_payment',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(DealResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        payment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', PaymentParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        date: type('string').describe('支払日 (yyyy-mm-dd)'),
        from_walletable_type: type(
          "'bank_account' | 'credit_card' | 'wallet' | 'private_account_item'",
        ).describe(
          '口座区分 (銀行口座: bank_account, クレジットカード: credit_card, 現金: wallet, プライベート資金: private_account_item)',
        ),
        from_walletable_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('口座ID（from_walletable_typeがprivate_account_itemの場合は勘定科目ID）'),
        amount: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          )
          .describe('支払金額（円）'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/deals/:id/payments/:payment_id',
    describeRoute({
      tags: ['Payments'],
      summary: '取引（収入・支出）の支払行の削除',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の取引（収入・支出）の支払行を削除する</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>issue_date : 発生日</p>\n</li>\n<li>\n<p>due_date : 支払期日</p>\n</li>\n<li>\n<p>amount : 金額</p>\n</li>\n<li>\n<p>due_amount : 支払残額</p>\n</li>\n<li>\n<p>type</p>\n<ul>\n<li>income : 収入</li>\n<li>expense : 支出</li>\n</ul>\n</li>\n<li>\n<p>details : 取引の明細行</p>\n</li>\n</ul>',
      operationId: 'destroy_deal_payment',
      responses: {
        '204': { description: '', content: {} },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        payment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/manual_journals',
    describeRoute({
      tags: ['ManualJournals'],
      summary: '振替伝票一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の振替伝票を、発生日・勘定科目・金額・取引先などの条件で絞り込んで取得します。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>振替伝票は売掛・買掛レポートには反映されません。債権・債務データの登録には取引APIを使用してください。</li>\n  <li>事業所の仕訳番号形式が有効な場合のみ、<code>txn_number</code>に仕訳番号が入ります。</li>\n  <li>セグメントタグは法人アドバンスプラン（旧法人プロフェッショナルプランを含む）以上で利用できます。法人アドバンスプランではセグメント1、法人エンタープライズプランではセグメント1〜3を利用できます。</li>\n  <li><code>partner_code</code>を利用するには、事業所の取引先コード利用設定を有効にしてください。<code>partner_id</code>と<code>partner_code</code>は同時に指定できません。</li>\n</ul>',
      operationId: 'get_manual_journals',
      responses: {
        '200': {
          description: '振替伝票の一覧',
          content: {
            'application/json': {
              schema: resolver(type({ manual_journals: type(ManualJournalSchema).array() })),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'start_issue_date?': 'string',
        'end_issue_date?': 'string',
        'entry_side?': "'credit' | 'debit'",
        'account_item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'min_amount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow(
            (data, ctx) =>
              data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
          )
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'max_amount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow(
            (data, ctx) =>
              data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
          )
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'segment_1_tag_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'segment_2_tag_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'segment_3_tag_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'comment_status?':
          "'posted_with_mention' | 'raised_with_mention' | 'resolved_with_mention' | 'posted' | 'raised' | 'resolved' | 'none'",
        'comment_important?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'adjustment?': "'only' | 'without'",
        'txn_number?': 'string',
        'ref_number?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/manual_journals',
    describeRoute({
      tags: ['ManualJournals'],
      summary: '振替伝票の作成',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所に、貸借が一致する振替伝票を作成します。各貸借行の金額は税込・円で指定します。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>振替伝票は売掛・買掛レポートには反映されません。債権・債務データの登録には取引APIを使用してください。</li>\n  <li>貸借行は貸方・借方の合計で100行まで指定でき、貸方と借方の金額合計を一致させる必要があります。</li>\n  <li>勘定科目は<code>account_item_id</code>または<code>account_item_code</code>のどちらか一方を指定してください。コードを利用するには事業所の勘定科目コード利用設定を有効にしてください。</li>\n  <li>取引先・品目・部門・セグメントタグも、IDとコードを同時に指定できません。各コードを利用するには、対応する事業所のコード利用設定を有効にしてください。</li>\n  <li>セグメントタグは法人アドバンスプラン（旧法人プロフェッショナルプランを含む）以上で利用できます。</li>\n</ul>\n\n',
      operationId: 'create_manual_journal',
      responses: {
        '201': {
          description: '作成した振替伝票',
          content: { 'application/json': { schema: resolver(ManualJournalResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '503': {
          description: '',
          content: { 'application/json': { schema: resolver(ServiceUnavailableErrorSchema) } },
        },
      },
    }),
    validator('json', ManualJournalCreateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        issue_date: type('string').describe('振替伝票の発生日（yyyy-mm-dd）'),
        'adjustment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('決算整理仕訳フラグ（true: 決算整理仕訳、falseまたは未指定: 日常仕訳）'),
        'ref_number?': type('string')
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe('利用者が振替伝票を管理するための管理番号（20文字以内）'),
        details: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                entry_side: type("'debit' | 'credit'").describe(
                  '貸借区分（debit: 借方、credit: 貸方）',
                ),
                tax_code: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
                  .describe('貸借行に適用する税区分コード。税区分APIで取得したcodeを指定します。'),
                'account_item_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    '勘定科目ID。account_item_codeと同時に指定できません。どちらか一方を指定してください。',
                  ),
                'account_item_code?': type('string').describe(
                  '勘定科目コード。事業所の勘定科目コード利用設定が有効な場合に、account_item_idの代わりに指定できます。',
                ),
                amount: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .narrow(
                    (data, ctx) =>
                      data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                  )
                  .describe('取引金額（税込・円）'),
                'vat?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('消費税額（円）。未指定の場合はamountとtax_codeから自動計算されます。'),
                'partner_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('取引先ID。partner_codeと同時に指定できません。'),
                'partner_code?': type('string').describe(
                  '取引先コード。事業所の取引先コード利用設定が有効な場合に、partner_idの代わりに指定できます。',
                ),
                'item_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('品目ID。item_codeと同時に指定できません。'),
                'item_code?': type('string').describe(
                  '品目コード。事業所の品目コード利用設定が有効な場合に、item_idの代わりに指定できます。',
                ),
                'section_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    '部門ID。section_codeと同時に指定できません。操作ユーザーが利用可能な部門を指定してください。',
                  ),
                'section_code?': type('string').describe(
                  '部門コード。事業所の部門コード利用設定が有効な場合に、section_idの代わりに指定できます。',
                ),
                'tag_ids?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                    ).array(),
                  )
                  .describe('貸借行に付与するメモタグIDの一覧'),
                'segment_1_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('セグメント1タグID。segment_1_tag_codeと同時に指定できません。'),
                'segment_2_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('セグメント2タグID。segment_2_tag_codeと同時に指定できません。'),
                'segment_3_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('セグメント3タグID。segment_3_tag_codeと同時に指定できません。'),
                'segment_1_tag_code?': type('string').describe(
                  'セグメント1タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_1_tag_idの代わりに指定できます。',
                ),
                'segment_2_tag_code?': type('string').describe(
                  'セグメント2タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_2_tag_idの代わりに指定できます。',
                ),
                'segment_3_tag_code?': type('string').describe(
                  'セグメント3タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_3_tag_idの代わりに指定できます。',
                ),
                'description?': type('string').describe('備考'),
              }),
            ).array(),
          )
          .describe('貸借行一覧。貸方と借方の合計金額を一致させ、合計100行以内で指定します。'),
        'receipt_ids?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
            ).array(),
          )
          .describe(
            '振替伝票に添付するファイルボックス（証憑ファイル）IDの一覧。操作ユーザーが参照可能なファイルを指定してください。',
          ),
        'parent_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '作成した振替伝票を紐付ける各種申請のID。承認済みの各種申請を元に振替伝票を作成する場合に指定します。作成した振替伝票は指定した各種申請に紐付き、各種申請APIのレスポンスのmanual_journal_idで確認できます。存在しない・閲覧権限のない各種申請、承認されていない各種申請、すでに取引・振替伝票と紐付いている各種申請を指定した場合はエラーになり、振替伝票は作成されません。指定するには、各種申請を利用できるプランであること、各種申請を閲覧する権限、アプリに read または accounting:approval_requests:read のスコープが必要です (満たさない場合は 403 になります)。',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/manual_journals/:id',
    describeRoute({
      tags: ['ManualJournals'],
      summary: '振替伝票の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所と振替伝票IDに一致する振替伝票を取得します。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>事業所の仕訳番号形式が有効な場合のみ、<code>txn_number</code>に仕訳番号が入ります。</li>\n  <li>セグメントタグは契約プランで利用可能なものだけがレスポンスに含まれます。</li>\n  <li>各種コードは、対応する事業所のコード利用設定が有効な場合だけレスポンスに含まれます。</li>\n</ul>',
      operationId: 'get_manual_journal',
      responses: {
        '200': {
          description: '指定した振替伝票',
          content: { 'application/json': { schema: resolver(ManualJournalResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/manual_journals/:id',
    describeRoute({
      tags: ['ManualJournals'],
      summary: '振替伝票の更新',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した振替伝票を、リクエストに含めた貸借行の内容で更新します。各貸借行の金額は税込・円で指定します。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li><code>details</code>に含まれない既存の貸借行は削除されます。残す行は貸借行IDを指定して必ず<code>details</code>に含めてください。</li>\n  <li>貸借行IDを指定した行は更新され、指定しない行は新規行として追加されます。</li>\n  <li>貸借行は貸方・借方の合計で100行まで指定でき、貸方と借方の金額合計を一致させる必要があります。</li>\n  <li>勘定科目・取引先・品目・部門・セグメントタグは、IDとコードを同時に指定できません。コードを利用するには、対応する事業所のコード利用設定を有効にしてください。</li>\n  <li>承認済みの振替伝票は、事業所設定と操作ユーザーの権限によって更新できない場合があります。</li>\n</ul>\n\n',
      operationId: 'update_manual_journal',
      responses: {
        '200': {
          description: '更新した振替伝票',
          content: { 'application/json': { schema: resolver(ManualJournalResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', ManualJournalUpdateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        issue_date: type('string').describe('振替伝票の発生日（yyyy-mm-dd）'),
        'adjustment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('決算整理仕訳フラグ（true: 決算整理仕訳、falseまたは未指定: 日常仕訳）'),
        'ref_number?': type('string')
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe('利用者が振替伝票を管理するための管理番号（20文字以内）'),
        details: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    '貸借行ID。既存行を更新して残す場合に指定します。IDを指定しない行は新規行として追加されます。',
                  ),
                entry_side: type("'debit' | 'credit'").describe(
                  '貸借区分（debit: 借方、credit: 貸方）',
                ),
                tax_code: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
                  .describe('貸借行に適用する税区分コード。税区分APIで取得したcodeを指定します。'),
                'account_item_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    '勘定科目ID。account_item_codeと同時に指定できません。どちらか一方を指定してください。',
                  ),
                'account_item_code?': type('string').describe(
                  '勘定科目コード。事業所の勘定科目コード利用設定が有効な場合に、account_item_idの代わりに指定できます。',
                ),
                amount: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .narrow(
                    (data, ctx) =>
                      data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                  )
                  .describe('取引金額（税込・円）'),
                'vat?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('消費税額（円）。未指定の場合はamountとtax_codeから自動計算されます。'),
                'partner_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('取引先ID。partner_codeと同時に指定できません。'),
                'partner_code?': type('string').describe(
                  '取引先コード。事業所の取引先コード利用設定が有効な場合に、partner_idの代わりに指定できます。',
                ),
                'item_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('品目ID。item_codeと同時に指定できません。'),
                'item_code?': type('string').describe(
                  '品目コード。事業所の品目コード利用設定が有効な場合に、item_idの代わりに指定できます。',
                ),
                'section_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    '部門ID。section_codeと同時に指定できません。操作ユーザーが利用可能な部門を指定してください。',
                  ),
                'section_code?': type('string').describe(
                  '部門コード。事業所の部門コード利用設定が有効な場合に、section_idの代わりに指定できます。',
                ),
                'tag_ids?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                    ).array(),
                  )
                  .describe('貸借行に付与するメモタグIDの一覧'),
                'segment_1_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('セグメント1タグID。segment_1_tag_codeと同時に指定できません。'),
                'segment_2_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('セグメント2タグID。segment_2_tag_codeと同時に指定できません。'),
                'segment_3_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('セグメント3タグID。segment_3_tag_codeと同時に指定できません。'),
                'segment_1_tag_code?': type('string').describe(
                  'セグメント1タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_1_tag_idの代わりに指定できます。',
                ),
                'segment_2_tag_code?': type('string').describe(
                  'セグメント2タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_2_tag_idの代わりに指定できます。',
                ),
                'segment_3_tag_code?': type('string').describe(
                  'セグメント3タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_3_tag_idの代わりに指定できます。',
                ),
                'description?': type('string').describe('備考'),
              }),
            ).array(),
          )
          .describe(
            '貸借行一覧。貸方と借方の合計金額を一致させ、合計100行以内で指定します。ここに含めない既存の貸借行は削除されます。',
          ),
        'receipt_ids?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
            ).array(),
          )
          .describe(
            '更新後に振替伝票へ添付するファイルボックス（証憑ファイル）IDの一覧。操作ユーザーが参照可能なファイルを指定してください。',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/manual_journals/:id',
    describeRoute({
      tags: ['ManualJournals'],
      summary: '振替伝票の削除',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所と振替伝票IDに一致する振替伝票を削除します。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>承認済みの振替伝票は、事業所設定と操作ユーザーの権限によって削除できない場合があります。</li>\n</ul>',
      operationId: 'destroy_manual_journal',
      responses: {
        '204': { description: '削除成功（レスポンスボディなし）', content: {} },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/users',
    describeRoute({
      tags: ['Users'],
      summary: '事業所に所属するユーザー一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所に所属するユーザーの一覧を取得する</p>\n\n<p>事業所のメンバーのユーザーID・メールアドレス・氏名を確認できます。取引や申請などの担当者（user_id）を指定する前に、対象ユーザーのIDを調べる用途で使用します。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>各ユーザーの権限は返りません。ログインユーザー自身の権限を確認する場合は「ログインユーザーの権限の取得 (/api/1/users/capabilities)」を使用してください。</li>\n</ul>',
      operationId: 'get_users',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(type({ users: type(UserSchema).array() })) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 3000n || ctx.mustBe('at most 3000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/users/me',
    describeRoute({
      tags: ['Users'],
      summary: 'ログインユーザーの取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>アクセストークンに紐づくログインユーザーの情報を取得する</p>\n\n<p>API連携アプリの認可後に、操作しているユーザー本人の情報（ユーザーID・メールアドレス・氏名）や、そのユーザーが所属する事業所の一覧を確認する用途で使用します。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>companiesパラメータを指定しない場合は、ユーザーの基本情報のみが返ります（レスポンスにcompaniesは含まれません）。</li>\n  <li>advisorパラメータはcompaniesと同時に指定してください。companiesを指定せずにadvisorを指定した場合は400エラーになります。</li>\n  <li>companies・advisorはパラメータの指定有無で判定されます。falseを指定した場合もtrueと同様に扱われるため、事業所一覧が不要な場合はパラメータ自体を省略してください。</li>\n</ul>',
      operationId: 'get_users_me',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(MeResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'companies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
        'advisor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/users/me',
    describeRoute({
      tags: ['Users'],
      summary: 'ログインユーザーの更新',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>アクセストークンに紐づくログインユーザーの基本情報（表示名・氏名・カナ氏名）を更新する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>更新できるのはログインユーザー自身の情報のみです。他のユーザーの情報は更新できません（ユーザーIDの指定はありません）。</li>\n  <li>リクエストボディでキーを省略した項目は更新されません。項目を未設定に戻す場合は空文字を指定してください。</li>\n</ul>',
      operationId: 'update_user',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(UserResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', UserParamsSchema),
    validator('form', UserParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/users/capabilities',
    describeRoute({
      tags: ['Users'],
      summary: 'ログインユーザーの権限の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所におけるログインユーザーの権限を取得する</p>\n\n<p>機能（レスポンスの各キー）ごとに、閲覧 (read)・作成 (create)・更新 (update)・削除 (destroy) などの操作が許可されているかどうかがbooleanで返ります。APIで取引や申請などを操作する前に、必要な権限があるかを確認する用途で使用します。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>ログインユーザーが所属していない事業所のcompany_idを指定した場合は404エラーになります。</li>\n  <li>一部の機能では、read/create/update/destroy以外のキー（例: 操作可能な範囲を表すallowed_target、操作可否を表すwrite/confirm）が返ります。各機能のスキーマを参照してください。</li>\n</ul>',
      operationId: 'get_users_capabilities',
      responses: {
        '200': {
          description:
            '<p>レスポンスの各キーは以下の項目と対応しています。</p>\n<p>詳細は <a href="https://support.freee.co.jp/hc/ja/articles/210265673">https://support.freee.co.jp/hc/ja/articles/210265673</a> を参照してください。</p>\n<table>\n  <thead>\n    <tr>\n      <th style="padding: 5px">キー</th>\n      <th style="padding: 5px">対応する項目</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td style="padding: 5px">wallet_txns</td>\n      <td style="padding: 5px">自動で経理 / 取得した明細</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">deals</td>\n      <td style="padding: 5px">取引</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">deal_linkage</td>\n      <td style="padding: 5px">取引連携（freee請求書など、freee会計以外から連携させる取引）</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">transfers</td>\n      <td style="padding: 5px">口座振替</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">docs</td>\n      <td style="padding: 5px">見積書・納品書・請求書・領収書・発注書</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">receipts</td>\n      <td style="padding: 5px">ファイルボックス</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">receipt_stream_editor</td>\n      <td style="padding: 5px">連続取引登録</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">spreadsheets</td>\n      <td style="padding: 5px">エクセルインポート</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">expense_applications</td>\n      <td style="padding: 5px">経費精算</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">expense_application_sync_payroll</td>\n      <td style="padding: 5px">経費精算の給与連携</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">manage_bulk_expense_application_approvals</td>\n      <td style="padding: 5px">経費精算の一括承認</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">payment_requests</td>\n      <td style="padding: 5px">支払依頼</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">payment_request_templates</td>\n      <td style="padding: 5px">支払テンプレート</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">approval_requests</td>\n      <td style="padding: 5px">各種申請</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">purchase_requests</td>\n      <td style="padding: 5px">購買申請</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">suspense_payments</td>\n      <td style="padding: 5px">仮払金</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">reports</td>\n      <td style="padding: 5px">収益 / 費用レポート</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">reports_income_expense</td>\n      <td style="padding: 5px">損益レポート</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">reports_receivables</td>\n      <td style="padding: 5px">入金管理レポート</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">reports_payables</td>\n      <td style="padding: 5px">支払管理レポート(一括振込ファイルを含む)</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">reports_purchase_budgets</td>\n      <td style="padding: 5px">購買進捗モニター</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">reports_cash_balance</td>\n      <td style="padding: 5px">現預金レポート/資金繰りレポート</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">reports_managements_planning</td>\n      <td style="padding: 5px">経営プランニング</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">reports_managements_navigation</td>\n      <td style="padding: 5px">経営ナビゲーション</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">reports_managements_introduction</td>\n      <td style="padding: 5px">経営プランニング・経営ナビゲーションの紹介ページ</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">reports_custom_reports_aggregate</td>\n      <td style="padding: 5px">カスタムレポート</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">reports_pl</td>\n      <td style="padding: 5px">損益計算書(月次推移/試算表)</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">reports_bs</td>\n      <td style="padding: 5px">貸借対照表(月次推移/試算表)</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">reports_general_ledgers</td>\n      <td style="padding: 5px">総勘定元帳</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">reports_journals</td>\n      <td style="padding: 5px">仕訳帳</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">manual_journals</td>\n      <td style="padding: 5px">振替伝票</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">fixed_assets</td>\n      <td style="padding: 5px">固定資産台帳</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">inventory_refreshes</td>\n      <td style="padding: 5px">在庫棚卸</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">biz_allocations</td>\n      <td style="padding: 5px">家事按分</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">payment_records</td>\n      <td style="padding: 5px">支払調書</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">annual_reports</td>\n      <td style="padding: 5px">決算書、確定申告書類</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">consolidation</td>\n      <td style="padding: 5px">連結会計</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">tax_reports</td>\n      <td style="padding: 5px">消費税区分別表・消費税集計表</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">consumption_entries</td>\n      <td style="padding: 5px">消費税申告書</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">tax_return</td>\n      <td style="padding: 5px">連携用データ</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">account_item_statements</td>\n      <td style="padding: 5px">勘定科目内訳明細書</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">month_end</td>\n      <td style="padding: 5px">月締め</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">year_end</td>\n      <td style="padding: 5px">年度締め</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">walletables</td>\n      <td style="padding: 5px">口座 / 口座の同期</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">companies</td>\n      <td style="padding: 5px">事業所の設定</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">invitations</td>\n      <td style="padding: 5px">メンバー招待</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">access_controls</td>\n      <td style="padding: 5px">権限管理</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">sign_in_logs</td>\n      <td style="padding: 5px">ログイン履歴</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">user_attribute_logs</td>\n      <td style="padding: 5px">ユーザー更新履歴</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">app_role_logs</td>\n      <td style="padding: 5px">権限変更履歴</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">txn_relationship_logs</td>\n      <td style="padding: 5px">仕訳関連履歴</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">backups</td>\n      <td style="padding: 5px">バックアップ</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">opening_balances</td>\n      <td style="padding: 5px">開始残高の設定</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">system_conversion</td>\n      <td style="padding: 5px">乗り換え設定</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">resets</td>\n      <td style="padding: 5px">リセット</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">partners</td>\n      <td style="padding: 5px">取引先</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">items</td>\n      <td style="padding: 5px">品目</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">sections</td>\n      <td style="padding: 5px">部門</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">tags</td>\n      <td style="padding: 5px">メモタグ</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">account_items</td>\n      <td style="padding: 5px">勘定科目</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">taxes</td>\n      <td style="padding: 5px">税区分</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">payroll_item_sets</td>\n      <td style="padding: 5px">給与連携の設定</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">user_matchers</td>\n      <td style="padding: 5px">自動登録ルール</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">deal_templates</td>\n      <td style="padding: 5px">取引テンプレート</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">manual_journal_templates</td>\n      <td style="padding: 5px">振替伝票テンプレート</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">cost_allocations</td>\n      <td style="padding: 5px">部門配賦</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">approval_flow_routes</td>\n      <td style="padding: 5px">承認経路</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">expense_application_templates</td>\n      <td style="padding: 5px">経費科目</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">request_forms</td>\n      <td style="padding: 5px">申請フォーム</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">system_messages_for_admin</td>\n      <td style="padding: 5px">管理者向けお知らせ</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">company_internal_announcements</td>\n      <td style="padding: 5px"><a href="https://support.freee.co.jp/hc/ja/articles/900002322383#:~:text=%E7%A4%BE%E5%86%85%E5%90%91%E3%81%91%E3%81%AE%E3%82%A2%E3%83%8A%E3%82%A6%E3%83%B3%E3%82%B9%E3%82%92%E6%8E%B2%E7%A4%BA%E3%81%A7%E3%81%8D%E3%82%8B%E6%A9%9F%E8%83%BD%E3%81%A7%E3%81%99%E3%80%82" target="_blank">アナウンス</a></td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">doc_change_logs</td>\n      <td style="padding: 5px">受発注書類変更履歴</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">entries_reviews</td>\n      <td style="padding: 5px">記帳レビュー</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">freee_cards_stream</td>\n      <td style="padding: 5px">freeeカードで経理</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">proxy_application_settings</td>\n      <td style="padding: 5px">代理申請の設定</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">workflows</td>\n      <td style="padding: 5px">仕訳承認</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">oauth_applications</td>\n      <td style="padding: 5px">アプリ利用</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">oauth_authorizations</td>\n      <td style="padding: 5px">アプリ認可</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">division_tag_1</td>\n      <td style="padding: 5px">セグメント1</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">division_tag_2</td>\n      <td style="padding: 5px">セグメント2</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">division_tag_3</td>\n      <td style="padding: 5px">セグメント3</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">currencies</td>\n      <td style="padding: 5px">外貨（通貨の設定）</td>\n    </tr>\n    <tr>\n      <td style="padding: 5px">bank_accountant_staff_users</td>\n      <td style="padding: 5px">アドバイザー事業所内でのメンバー管理</td>\n    </tr>\n  </tbody>\n</table>\n',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  wallet_txns: UserCapabilityWithConfirmSchema,
                  deals: UserCapabilityWithSelfOnlySchema,
                  deal_linkage: UserCapabilitySchema,
                  transfers: UserCapabilityWithSelfOnlySchema,
                  docs: UserCapabilityWithSelfOnlySchema,
                  receipts: UserCapabilityWithSelfOnlySchema,
                  receipt_folders: UserCapabilityJustReadWriteSchema,
                  receipt_stream_editor: UserCapabilityJustReadSchema,
                  spreadsheets: UserCapabilityJustCreateReadSchema,
                  expense_applications: UserCapabilityWithSelfOnlySchema,
                  expense_application_sync_payroll: UserCapabilityJustCreateSchema,
                  manage_bulk_expense_application_approvals: UserCapabilityJustWriteSchema,
                  payment_requests: UserCapabilityWithSelfOnlySchema,
                  payment_request_templates: UserCapabilityWithSelfOnlySchema,
                  approval_requests: UserCapabilityWithSelfOnlySchema,
                  purchase_requests: UserCapabilityWithSelfOnlySchema,
                  suspense_payments: UserCapabilityWithSelfOnlySchema,
                  reports: UserCapabilityJustReadSchema,
                  reports_income_expense: UserCapabilityJustReadSchema,
                  reports_receivables: UserCapabilityJustReadSchema,
                  reports_payables: UserCapabilityJustReadWriteSchema,
                  reports_purchase_budgets: UserCapabilityJustReadWriteSchema,
                  reports_cash_balance: UserCapabilityJustReadSchema,
                  reports_managements_planning: UserCapabilityJustReadWriteSchema,
                  reports_managements_navigation: UserCapabilityJustReadWriteSchema,
                  reports_managements_introduction: UserCapabilityJustReadSchema,
                  reports_custom_reports_aggregate: UserCapabilityJustReadSchema,
                  reports_pl: UserCapabilityJustReadSchema,
                  reports_bs: UserCapabilityJustReadSchema,
                  reports_general_ledgers: UserCapabilityJustReadSchema,
                  reports_journals: UserCapabilityJustReadSchema,
                  manual_journals: UserCapabilityWithSelfOnlySchema,
                  fixed_assets: UserCapabilitySchema,
                  inventory_refreshes: UserCapabilitySchema,
                  biz_allocations: UserCapabilitySchema,
                  payment_records: UserCapabilitySchema,
                  annual_reports: UserCapabilityJustReadSchema,
                  consolidation: UserCapabilityJustReadSchema,
                  tax_reports: UserCapabilityJustReadSchema,
                  consumption_entries: UserCapabilityJustReadSchema,
                  tax_return: UserCapabilityJustReadSchema,
                  account_item_statements: UserCapabilityJustReadSchema,
                  month_end: UserCapabilityJustReadSchema,
                  year_end: UserCapabilityJustReadUpdateSchema,
                  walletables: UserCapabilityWithSyncSchema,
                  companies: UserCapabilityJustReadUpdateSchema,
                  invitations: UserCapabilitySchema,
                  access_controls: UserCapabilityWithWriteSchema,
                  sign_in_logs: UserCapabilityJustReadSchema,
                  user_attribute_logs: UserCapabilityJustReadSchema,
                  app_role_logs: UserCapabilityJustReadSchema,
                  txn_relationship_logs: UserCapabilityJustReadSchema,
                  backups: UserCapabilityJustReadSchema,
                  opening_balances: UserCapabilityJustReadUpdateSchema,
                  system_conversion: UserCapabilityJustReadSchema,
                  resets: UserCapabilityJustReadSchema,
                  partners: UserCapabilitySchema,
                  items: UserCapabilitySchema,
                  sections: UserCapabilitySchema,
                  tags: UserCapabilitySchema,
                  account_items: UserCapabilitySchema,
                  taxes: UserCapabilityJustReadUpdateSchema,
                  payroll_item_sets: UserCapabilitySchema,
                  user_matchers: UserCapabilitySchema,
                  deal_templates: UserCapabilitySchema,
                  manual_journal_templates: UserCapabilitySchema,
                  cost_allocations: UserCapabilityJustReadUpdateSchema,
                  approval_flow_routes: UserCapabilitySchema,
                  expense_application_templates: UserCapabilitySchema,
                  request_forms: UserCapabilitySchema,
                  system_messages_for_admin: UserCapabilityJustReadSchema,
                  company_internal_announcements: UserCapabilityJustUpdateSchema,
                  doc_change_logs: UserCapabilityJustReadSchema,
                  workflows: UserCapabilityJustReadUpdateDestroySchema,
                  oauth_applications: UserCapabilitySchema,
                  oauth_authorizations: UserCapabilitySchema,
                  division_tag_1: UserCapabilitySchema,
                  division_tag_2: UserCapabilitySchema,
                  division_tag_3: UserCapabilitySchema,
                  currencies: UserCapabilitySchema,
                  entries_reviews: UserCapabilityJustReadSchema,
                  freee_cards_stream: UserCapabilityJustConfirmSchema,
                  proxy_application_settings: UserCapabilitySchema,
                  bank_accountant_staff_users: UserCapabilitySchema,
                }),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/companies',
    describeRoute({
      tags: ['Companies'],
      summary: '事業所一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>アクセストークンのユーザーが所属するすべての事業所の一覧を取得する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIで取得できるのは事業所の基本情報（ID・名称・事業所番号・ユーザー権限）のみです。会計年度や設定情報を含む詳細は事業所の取得（GET /api/1/companies/{id}）を利用してください。</li>\n  <li>他のAPIのパラメータとして利用する事業所ID（company_id）は、本APIのレスポンスの id を指定します。</li>\n</ul>',
      operationId: 'get_companies',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(CompanyIndexResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/companies/:id',
    describeRoute({
      tags: ['Companies'],
      summary: '事業所の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の詳細情報（名称・連絡先・各種設定・会計年度の一覧）を取得する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>クエリパラメータを指定しない場合は事業所の基本情報と会計年度の一覧のみを返します。勘定科目・税区分コード・品目・取引先・部門・メモタグ・口座の一覧が必要な場合は、details または対応する個別のクエリパラメータを指定してください。</li>\n  <li>details および個別指定のクエリパラメータに指定できる値は true のみです。一覧を含めない場合は、false を指定するのではなくパラメータ自体を省略してください。</li>\n  <li>アクセストークンのユーザーが所属していない事業所IDを指定した場合は 400 (存在しない事業所のid) を返します。所属する事業所のIDは事業所一覧の取得（GET /api/1/companies）で確認できます。</li>\n</ul>',
      operationId: 'get_company',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(CompanyResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'details?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
        'account_items?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
        'taxes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
        'items?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
        'partners?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
        'sections?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
        'tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
        'walletables?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/items',
    describeRoute({
      tags: ['Items'],
      summary: '品目一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所に登録されている品目の一覧を取得します。取引や振替伝票の明細に付与する品目マスタとして参照する用途を想定しています。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>使用設定（available）が false の品目も含めて返します。</li>\n  <li>start_update_date / end_update_date で品目の更新日を範囲指定して絞り込めます。JST の日付を <code>yyyy-mm-dd</code> で指定してください（どちらも指定日を含みます）。</li>\n  <li>品目コード（code）は、事業所の設定で品目コードを使用する設定にしている場合のみレスポンスに含まれます。設定が無効の場合は code キー自体が返りません。</li>\n</ul>',
      operationId: 'get_items',
      responses: {
        '200': {
          description: '品目一覧の取得に成功しました。',
          content: {
            'application/json': {
              schema: resolver(type({ items: type(ItemSchema).array().describe('品目の一覧') })),
            },
          },
        },
        '400': {
          description: 'リクエストパラメータが不正です。日付形式や範囲などを確認してください。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または品目マスタへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'start_update_date?': 'string',
        'end_update_date?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 3000n || ctx.mustBe('at most 3000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/items',
    describeRoute({
      tags: ['Items'],
      summary: '品目の作成',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所に新しい品目を作成します。作成された品目は使用設定（available）が true の状態で登録され、取引作成時などに指定できるようになります。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>品目名（name）は事業所内で重複できません。既に同名の品目が存在する場合は 400 エラーになります。</li>\n  <li>品目コード（code）を利用するには、事業所の設定で品目コードを使用する設定にする必要があります。設定が無効の場合、code を指定しても無視され保存されません。</li>\n  <li>品目コード（code）は事業所内で重複できません。</li>\n</ul>',
      operationId: 'create_item',
      responses: {
        '201': {
          description: '品目の作成に成功しました。作成された品目を返します。',
          content: { 'application/json': { schema: resolver(ItemResponseSchema) } },
        },
        '400': {
          description:
            'リクエストパラメータが不正です。品目名の重複や文字数制限などを確認してください。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または品目マスタへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', ItemParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID。品目を作成・更新する対象の事業所を指定します。'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe(
            '品目名 (30文字以内)。事業所内で重複できません。既に同名の品目が存在する場合は 400 エラーになります。',
          ),
        'shortcut1?': type('string')
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe(
            'ショートカット１ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
          ),
        'shortcut2?': type('string')
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe(
            'ショートカット２ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
          ),
        'code?': type('string')
          .and(/^[0-9a-zA-Z_-]+$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe(
            '品目コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内で重複できません。事業所の設定で品目コードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても無視されます。更新時に省略した場合は未設定（null）に更新されます。',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/items/:id',
    describeRoute({
      tags: ['Items'],
      summary: '品目の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の品目を 1 件取得します。品目ID（id）は品目一覧の取得 API で確認できます。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>品目コード（code）は、事業所の設定で品目コードを使用する設定にしている場合のみレスポンスに含まれます。設定が無効の場合は code キー自体が返りません。</li>\n  <li>存在しないか既に削除された品目IDを指定した場合は 404 を返します。</li>\n</ul>',
      operationId: 'get_item',
      responses: {
        '200': {
          description: '品目の取得に成功しました。',
          content: { 'application/json': { schema: resolver(ItemResponseSchema) } },
        },
        '400': {
          description: 'リクエストパラメータが不正です。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または品目マスタへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '指定した品目IDに該当する品目が存在しないか、既に削除されています。',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/items/:id',
    describeRoute({
      tags: ['Items'],
      summary: '品目の更新',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の品目を更新します。この API は品目の作成は行いません。品目コードをキーに更新（存在しない場合は作成）したい場合は <code>PUT /api/1/items/code/upsert</code> を利用してください。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>リクエストボディで省略した任意項目（shortcut1・shortcut2・code）は未設定（null）に更新されます。値を維持したい場合は、現在の値も含めてすべての項目を指定してください。</li>\n  <li>品目名（name）は事業所内で重複できません。別の品目と同名になる更新は 400 エラーになります。</li>\n  <li>品目コード（code）は、事業所の設定で品目コードを使用する設定にしている場合のみ更新されます。設定が無効の場合、code を指定しても無視されます。</li>\n  <li>存在しない品目IDを指定した場合はエラーになります。品目IDは品目一覧の取得 API で事前に確認してください。</li>\n</ul>',
      operationId: 'update_item',
      responses: {
        '200': {
          description: '品目の更新に成功しました。更新後の品目を返します。',
          content: { 'application/json': { schema: resolver(ItemResponseSchema) } },
        },
        '400': {
          description:
            'リクエストパラメータが不正です。品目名の重複や文字数制限などを確認してください。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または品目マスタへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', ItemParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID。品目を作成・更新する対象の事業所を指定します。'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe(
            '品目名 (30文字以内)。事業所内で重複できません。既に同名の品目が存在する場合は 400 エラーになります。',
          ),
        'shortcut1?': type('string')
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe(
            'ショートカット１ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
          ),
        'shortcut2?': type('string')
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe(
            'ショートカット２ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
          ),
        'code?': type('string')
          .and(/^[0-9a-zA-Z_-]+$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe(
            '品目コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内で重複できません。事業所の設定で品目コードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても無視されます。更新時に省略した場合は未設定（null）に更新されます。',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/items/:id',
    describeRoute({
      tags: ['Items'],
      summary: '品目の削除',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の品目を削除します。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>取引などで既に使用されている品目は削除できず、400 エラーになります。品目を無効にしたい場合は、Web 画面から使用設定（available）を「使用しない」に変更してください。</li>\n  <li>存在しないか既に削除された品目IDを指定した場合は 404 を返します。</li>\n</ul>',
      operationId: 'destroy_item',
      responses: {
        '204': {
          description: '品目の削除に成功しました。レスポンスボディはありません。',
          content: {},
        },
        '400': {
          description:
            'リクエストパラメータが不正、または取引などで使用中の品目のため削除できません。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または品目マスタへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '指定した品目IDに該当する品目が存在しないか、既に削除されています。',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/items/code/upsert',
    describeRoute({
      tags: ['Items'],
      summary: '品目の更新（存在しない場合は作成）',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>品目コード（code）をキーに、指定した品目の情報を更新します。該当する品目が存在しない場合は新規作成します（upsert）。外部システムとの連携で、品目マスタを一括で登録・更新する用途を想定しています。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本 API を利用するには、事業所の設定で品目コードを使用する設定にする必要があります。設定が無効な事業所への呼び出しは 400 エラーになります。</li>\n  <li>item オブジェクト内で code を指定することはできません（品目コードは変更不可）。指定した場合は 400 エラーになります。リクエストボディ直下の code のみが有効です。</li>\n  <li>更新レスポンスは 200 OK、新規作成レスポンスは 201 Created で返ります。作成・更新のどちらが行われたかは HTTP ステータスコードで判別してください。</li>\n  <li>更新時、item オブジェクト内で省略した任意項目（shortcut1・shortcut2）は未設定（null）に更新されます。値を維持したい場合は、現在の値も含めてすべての項目を指定してください。</li>\n  <li>品目名（name）は事業所内で重複できません。別の品目と同名になる場合は 400 エラーになります。</li>\n</ul>',
      operationId: 'api/v1/items#upsert_by_code',
      responses: {
        '200': {
          description: '品目の更新に成功しました。更新後の品目を返します。',
          content: { 'application/json': { schema: resolver(ItemResponseSchema) } },
        },
        '201': {
          description:
            '指定した品目コードの品目が存在しなかったため、品目を新規作成しました。作成された品目を返します。',
          content: { 'application/json': { schema: resolver(ItemResponseSchema) } },
        },
        '400': {
          description:
            'リクエストパラメータが不正です。品目コードを使用する設定が無効、item 内での code 指定、品目名の重複などを確認してください。',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description:
            'アクセストークンが不正、期限切れ、または対象事業所を参照する権限がありません。',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所または品目マスタへのアクセス権限がありません。',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: 'サーバ内部エラー。時間を空けて再試行してください。',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'json',
      type({
        code: type('string')
          .and(/^[0-9a-zA-Z_-]+$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe(
            '品目コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。更新・作成対象の品目を特定するキーです。このコードを持つ品目が存在する場合は更新し、存在しない場合は新規作成します。',
          ),
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID。品目を更新・作成する対象の事業所を指定します。'),
        item: type({
          name: type('string')
            .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
            .describe(
              '品目名 (30文字以内)。事業所内で重複できません。既に同名の品目が存在する場合は 400 エラーになります。',
            ),
          'shortcut1?': type('string')
            .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
            .describe(
              'ショートカット１ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
            ),
          'shortcut2?': type('string')
            .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
            .describe(
              'ショートカット２ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
            ),
        }).describe(
          '品目に設定する内容。code（品目コード）はこのオブジェクト内には指定できません（品目コードは変更不可のため、指定すると 400 エラーになります）。',
        ),
      }),
    ),
    validator('form', Paths1api111items1code1upsertPutRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/taxes/codes',
    describeRoute({
      tags: ['Taxes'],
      summary: '税区分一覧の取得（廃止予定）',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>税区分一覧を取得する</p>\n\n<p>税区分コード（code）は、取引の作成（POST /api/1/deals）や振替伝票の作成（POST /api/1/manual_journals）などで税区分を指定する際に tax_code として利用します。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>このAPIは廃止予定のため非推奨です。/api/1/taxes/companies/{company_id}（指定した事業所の税区分一覧の取得）をご利用ください。</li>\n  <li>本APIは事業所の設定に依存しない共通の税区分マスタを返します。事業所ごとの使用設定（available）や表示カテゴリ（display_category）を確認する場合は /api/1/taxes/companies/{company_id} をご利用ください。</li>\n  <li>API利用上の非推奨税区分（課税、非課税、不課税、輸出等、未選択、課税8%）は返りません。</li>\n</ul>',
      operationId: 'get_tax_codes',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(type({ taxes: type(TaxSchema).array() })) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/taxes/codes/:code',
    describeRoute({
      tags: ['Taxes'],
      summary: '税区分の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定したコードに対応する税区分を取得する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>存在しないコード、またはAPI利用上の非推奨税区分（課税、非課税、不課税、輸出等、未選択、課税8%）のコードを指定した場合は404エラーが返ります。</li>\n</ul>',
      operationId: 'get_tax_code',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TaxResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        code: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/taxes/companies/:company_id',
    describeRoute({
      tags: ['Taxes'],
      summary: '指定した事業所の税区分一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の税区分一覧を取得する</p>\n\n<p>税区分コード（code）は、取引の作成（POST /api/1/deals）や振替伝票の作成（POST /api/1/manual_journals）などで税区分を指定する際に tax_code として利用します。事業所で利用できる税区分と使用設定（available）を確認するために本APIをご利用ください。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>一覧には事業所の設定で「使用しない」となっている税区分も含まれます。available=true を指定すると、使用する設定の税区分のみに絞り込めます。</li>\n  <li>display_category が null の税区分は、税率を持たない税区分（未選択、対象外など）です。</li>\n</ul>',
      operationId: 'get_taxes_companies',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  taxes: type(
                    type({
                      code: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .narrow(
                          (data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'),
                        )
                        .describe(
                          '税区分コード。取引の作成（POST /api/1/deals）や振替伝票の作成（POST /api/1/manual_journals）などで税区分を指定する際に tax_code として利用します。',
                        ),
                      name: type('string').describe('税区分名（システム識別名）'),
                      name_ja: type('string').describe(
                        '税区分名（日本語表示用）。freee会計の画面上で表示される名称です。',
                      ),
                      display_category: type(
                        type.enumerated(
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
                        ),
                      )
                        .or('null')
                        .describe(
                          '税区分の表示カテゴリ（ tax_5: 5%表示の税区分、 tax_8: 8%表示の税区分、 tax_r8: 軽減税率8%表示の税区分、 tax_10: 10%表示の税区分、 tax_5_e80: インボイス経過措置5%表示80%控除の税区分、 tax_5_e70: インボイス経過措置5%表示70%控除の税区分、 tax_5_e50: インボイス経過措置5%表示50%控除の税区分、 tax_5_e30: インボイス経過措置5%表示30%控除の税区分、 tax_8_e80: インボイス経過措置8%表示80%控除の税区分、 tax_8_e70: インボイス経過措置8%表示70%控除の税区分、 tax_8_e50: インボイス経過措置8%表示50%控除の税区分、 tax_8_e30: インボイス経過措置8%表示30%控除の税区分、 tax_r8_e80: インボイス経過措置軽減税率8%表示80%控除の税区分、 tax_r8_e70: インボイス経過措置軽減税率8%表示70%控除の税区分、 tax_r8_e50: インボイス経過措置軽減税率8%表示50%控除の税区分、 tax_r8_e30: インボイス経過措置軽減税率8%表示30%控除の税区分、 tax_10_e80: インボイス経過措置10%表示80%控除の税区分、 tax_10_e70: インボイス経過措置10%表示70%控除の税区分、 tax_10_e50: インボイス経過措置10%表示50%控除の税区分、 tax_10_e30: インボイス経過措置10%表示30%控除の税区分、 null: 税率未設定税区分）',
                        ),
                      available: type('boolean').describe(
                        '税区分の使用設定（true: 使用する、false: 使用しない）。事業所の設定（税区分の使用設定および税率別の表示設定）を反映します。false の税区分はfreee会計の画面上の税区分の選択肢に表示されません。',
                      ),
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        'display_category?': type.enumerated(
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
        ),
        'available?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/walletables',
    describeRoute({
      tags: ['Walletables'],
      summary: '口座一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の口座（銀行口座・クレジットカード・その他の決済口座）の一覧を取得する</p>\n\n<p>取得できる口座は、リクエストしたユーザーが所属するグループ管理（work_group）で参照可能な口座に限られます。</p>\n\n<p>ここで取得できる口座IDと種別（type）は、取引の作成（POST /api/1/deals）・口座振替（POST /api/1/transfers）・入出金明細の取得（GET /api/1/wallet_txns）などで from_walletable_type / to_walletable_type と ID を指定する際に利用します。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>type を指定しない場合は、bank_account・credit_card・wallet の全種別を返します。</li>\n  <li>残高情報（walletable_balance / last_balance）、最終同期成功日時（last_synced_at）、同期ステータス（sync_status）は、いずれもオプションのため、それぞれ with_balance / with_last_synced_at / with_sync_status を true にした場合のみレスポンスに含まれます。</li>\n  <li>同期に対応した金融機関の口座（銀行口座・クレジットカード）は本APIでは作成できません。web画面で登録してください。</li>\n  <li>walletable_balance（登録残高）・last_balance（同期残高）はいずれも円単位です。</li>\n</ul>',
      operationId: 'get_walletables',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  walletables: type(WalletableSchema).array().describe('口座一覧'),
                  'meta?': type({
                    'up_to_date?': type('boolean').describe(
                      '集計結果が最新かどうか。false の場合、直近の取引が残高計算に反映されていない可能性があります。',
                    ),
                  }).describe('メタ情報'),
                }),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'type?': "'bank_account' | 'credit_card' | 'wallet'",
        'with_balance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'with_last_synced_at?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'with_sync_status?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start_update_date?': 'string',
        'end_update_date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/walletables',
    describeRoute({
      tags: ['Walletables'],
      summary: '口座の作成',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所に口座を作成する</p>\n\n<p>作成した口座は、取引の作成（POST /api/1/deals）や口座振替（POST /api/1/transfers）などで from_walletable_type / to_walletable_type と ID を指定して利用できます。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>同期に対応した金融機関の口座はこのAPIでは作成できません。web画面で登録してください。</li>\n  <li>type に bank_account / credit_card を指定する場合は bank_id が必須です。type に wallet を指定する場合は bank_id を省略できます。</li>\n  <li>type に wallet を指定し、かつ bank_id を省略した場合のみ、is_asset で資産口座（true）と負債口座（false）を選択できます。bank_id を指定した場合は、資産口座か負債口座かは bank_id で指定したサービスに応じて自動判定され、is_asset は無視されます。</li>\n  <li>既存の口座と重複する口座名を指定した場合は 400 エラーが返ります。</li>\n</ul>',
      operationId: 'create_walletable',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(WalletableCreateResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', WalletableCreateParamsSchema),
    validator(
      'form',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            '口座名（255文字以内）。事業所内で既存の口座名と重複する場合は 400 エラーになります。',
          ),
        type: type("'bank_account' | 'credit_card' | 'wallet'").describe(
          '口座種別。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
        ),
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID。/api/1/companies（事業所一覧の取得）で取得できます。'),
        'bank_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '連携サービスID。/api/1/banks（連携サービス一覧の取得）で取得できます。type に bank_account、credit_card を指定する場合は必須です。type に wallet を指定する場合は省略できます（省略時は連携サービスに紐づかない現金口座などとして作成されます）。',
            ),
        ),
        'is_asset?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '口座を資産口座（true、デフォルト）とするか負債口座（false）とするか。<br>\ntype に wallet を指定し、かつ bank_id を省略した場合にのみ有効です。<br>\nbank_id を指定した場合は、資産口座か負債口座かは bank_id に指定したサービスに応じて自動判定され、is_asset に指定した値は無視されます。\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/walletables/:type/:id',
    describeRoute({
      tags: ['Walletables'],
      summary: '口座の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の口座を1件取得する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>指定した口座が存在しない、またはリクエストしたユーザーのグループ管理（work_group）で参照できない口座を指定した場合は 404 エラーが返ります。</li>\n  <li>残高情報（walletable_balance / last_balance）は常に含まれます。最終同期成功日時（last_synced_at）と同期ステータス（sync_status）は、それぞれ with_last_synced_at / with_sync_status を true にした場合のみレスポンスに含まれます。</li>\n</ul>',
      operationId: 'get_walletable',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  walletable: WalletableSchema,
                  'meta?': type({
                    'up_to_date?': type('boolean').describe(
                      '集計結果が最新かどうか。false の場合、直近の取引が残高計算に反映されていない可能性があります。',
                    ),
                  }).describe('メタ情報'),
                }),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        type: "'bank_account' | 'credit_card' | 'wallet'",
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'with_last_synced_at?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'with_sync_status?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/walletables/:type/:id',
    describeRoute({
      tags: ['Walletables'],
      summary: '口座の更新',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の口座の口座名を更新する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>更新できるのは口座名（name）のみです。type や bank_id、資産/負債区分の変更はできません。</li>\n  <li>既存の口座と重複する口座名を指定した場合は 400 エラーが返ります。</li>\n  <li>指定した口座が存在しない、またはリクエストしたユーザーのグループ管理（work_group）で参照できない口座を指定した場合は 404 エラーが返ります。</li>\n</ul>',
      operationId: 'update_walletable',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  walletable: WalletableUpdateResponseSchema,
                  'meta?': type({
                    'up_to_date?': type('boolean').describe(
                      '集計結果が最新かどうか。false の場合、直近の取引が残高計算に反映されていない可能性があります。',
                    ),
                  }).describe('メタ情報'),
                }),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        type: "'bank_account' | 'credit_card' | 'wallet'",
      }),
    ),
    validator('json', WalletableUpdateParamsSchema),
    validator(
      'form',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            '口座名（255文字以内）。事業所内で既存の口座名と重複する場合は 400 エラーになります。type や bank_id、資産/負債区分は更新できません（変更したい場合は口座を作り直してください）。',
          ),
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID。/api/1/companies（事業所一覧の取得）で取得できます。'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/walletables/:type/:id',
    describeRoute({
      tags: ['Walletables'],
      summary: '口座の削除',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の口座を削除する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>削除を実行するには、当該口座に関連する仕訳データを事前に削除する必要があります。仕訳が残っている場合は 400 エラーが返ります。</li>\n  <li>当該口座に仕訳が残っていないか確認するには、レポートの「仕訳帳」等を参照し、必要に応じて、「取引」や「口座振替」も削除します。</li>\n  <li>指定した口座が存在しない、またはリクエストしたユーザーのグループ管理（work_group）で参照できない口座を指定した場合は 404 エラーが返ります。</li>\n</ul>',
      operationId: 'destroy_walletable',
      responses: {
        '204': { description: '', content: {} },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        type: "'bank_account' | 'credit_card' | 'wallet'",
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/banks',
    describeRoute({
      tags: ['Banks'],
      summary: '連携サービス一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>freee会計に口座として登録できる連携サービス（銀行口座・クレジットカード・その他の決済口座）の一覧を取得する</p>\n\n<h2 id="_2">注意点</h2>\n\n<ul>\n<li>連携サービスはfreeeが管理する事業所に依存しないマスタデータのため、company_idパラメータの指定は不要です。</li>\n\n<li>typeパラメータは指定必須です。未指定または定義されていない値を指定した場合は、ステータスコード400のエラーが返ります。</li>\n\n<li>取得結果は連携サービス名(カナ)の昇順（name_kanaが同一の場合はidの昇順）で返ります。</li>\n\n<li>取得したidは、口座の作成（POST /api/1/walletables）のbank_idパラメータに指定して利用します。</li>\n</ul>',
      operationId: 'get_banks',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(type({ banks: type(BankSchema).array() })) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'type?': "'bank_account' | 'credit_card' | 'wallet'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/banks/:id',
    describeRoute({
      tags: ['Banks'],
      summary: '連携サービスの取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定したIDの連携サービス（銀行口座・クレジットカード・その他の決済口座）を取得する</p>\n\n<h2 id="_2">注意点</h2>\n\n<ul>\n<li>連携サービスはfreeeが管理する事業所に依存しないマスタデータのため、company_idパラメータの指定は不要です。</li>\n\n<li>存在しないID、または連携が終了したサービスのIDを指定した場合は、ステータスコード404のエラーが返ります。</li>\n</ul>',
      operationId: 'get_bank',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(BankResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/transfers',
    describeRoute({
      tags: ['Transfers'],
      summary: '取引（振替）一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の取引（振替）一覧を取得する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>振替元・振替先に指定できる口座のIDと口座区分（type）は、口座一覧の取得（GET /api/1/walletables）で確認できます。</li>\n  <li>振替先口座はレスポンスの to_walletables（複数行）で返します。amount / to_walletable_type / to_walletable_id / description は振替先の複数指定に対応していない旧形式のフィールド（廃止予定）で、振替先が複数ある場合、amount は全行の合計金額（支払手数料が設定されている場合は手数料分を加算した金額）、to_walletable_type / to_walletable_id は金額が最大の行の値、description は各行の備考を結合した文字列を返します。</li>\n</ul>',
      operationId: 'get_transfers',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({ transfers: type(TransferSchema).array().describe('取引（振替）の一覧') }),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'start_date?': 'string',
        'end_date?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/transfers',
    describeRoute({
      tags: ['Transfers'],
      summary: '取引（振替）の作成',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の取引（振替）を作成する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>振替元・振替先に指定できる口座のIDと口座区分（type）は、口座一覧の取得（GET /api/1/walletables）で確認できます。</li>\n  <li>振替先が1つの場合は to_walletable_type / to_walletable_id / amount（必要に応じて description）を指定します。振替先が複数の場合は to_walletables（最大50行）を指定します。両方を同時に指定することはできません。</li>\n  <li>to_walletables を指定する場合、振替元は from_walletable_type / from_walletable_id で共通指定し、各行の amount には0円より大きい金額を指定します。複数行で同一の振替先口座は指定できません。</li>\n</ul>',
      operationId: 'create_transfer',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(TransferResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', TransferParamsSchema),
    validator(
      'form',
      type({
        'to_walletable_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '振替先口座ID（単一振替先の場合に指定）。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesを利用してください。',
          ),
        'to_walletable_type?': type("'bank_account' | 'credit_card' | 'wallet'").describe(
          '振替先口座の口座区分（単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesを利用してください。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
        ),
        from_walletable_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '振替元口座ID。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。',
          ),
        from_walletable_type: type("'bank_account' | 'credit_card' | 'wallet'").describe(
          '振替元口座の口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
        ),
        'amount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow(
            (data, ctx) =>
              data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
          )
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          )
          .describe(
            '振替金額（円・単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesの各行amountを利用してください。',
          ),
        'from_partner_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe(
              '振替元口座行の取引先ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは取引先を外す指定です。作成時にキーを省略するか、0またはnullを指定すると取引先なしになります。「口座振替（口座間移動）での取引先タグ付与ルール」が未設定の場合、既存値と同じIDの指定を除き、取引先の追加・変更・削除はできません。',
            ),
        ),
        'from_section_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe(
              '振替元口座行の部門ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは部門を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。部門の入力が必須（全ての科目）の事業所では、部門なしになる保存はエラーです。',
            ),
        ),
        'from_item_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe(
              '振替元口座行の品目ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは品目を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
            ),
        ),
        'from_tag_ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
              ).array(),
            ),
          )
            .or('null')
            .describe(
              '振替元口座行のメモタグID。更新時にキーを省略すると既存値を引き継ぎます。空配列またはnullはメモタグをすべて外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
            ),
        ),
        'from_segment_1_tag_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe(
              '振替元口座行のセグメント１タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
            ),
        ),
        'from_segment_2_tag_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe(
              '振替元口座行のセグメント２タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
            ),
        ),
        'from_segment_3_tag_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe(
              '振替元口座行のセグメント３タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
            ),
        ),
        date: type('string').describe('振替日 (yyyy-mm-dd)'),
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        'description?': type('string').describe(
          '備考（単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesの各行descriptionを利用してください。',
        ),
        'to_walletables?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type({
                  type: type("'bank_account' | 'credit_card' | 'wallet'").describe(
                    '振替先口座の口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
                  ),
                  id: type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                    .describe(
                      '振替先口座ID。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。',
                    ),
                  amount: type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow(
                      (data, ctx) =>
                        data >= -9223372036854775808n ||
                        ctx.mustBe('at least -9223372036854775808'),
                    )
                    .narrow(
                      (data, ctx) =>
                        data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                    )
                    .describe('振替先口座への振替金額（円）。0円より大きい金額を指定します。'),
                  'description?': type('string').describe('備考'),
                  'partner_id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                    )
                      .or('null')
                      .describe(
                        '振替先口座行の取引先ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは取引先を外す指定です。作成時にキーを省略するか、0またはnullを指定すると取引先なしになります。「口座振替（口座間移動）での取引先タグ付与ルール」が未設定の場合、既存値と同じIDの指定を除き、取引先の追加・変更・削除はできません。',
                      ),
                  ),
                  'section_id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                    )
                      .or('null')
                      .describe(
                        '振替先口座行の部門ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは部門を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。部門の入力が必須（全ての科目）の事業所では、部門なしになる保存はエラーです。',
                      ),
                  ),
                  'item_id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                    )
                      .or('null')
                      .describe(
                        '振替先口座行の品目ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは品目を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
                      ),
                  ),
                  'tag_ids?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                        ).array(),
                      ),
                    )
                      .or('null')
                      .describe(
                        '振替先口座行のメモタグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。空配列またはnullはメモタグをすべて外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
                      ),
                  ),
                  'segment_1_tag_id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                    )
                      .or('null')
                      .describe(
                        '振替先口座行のセグメント１タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                      ),
                  ),
                  'segment_2_tag_id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                    )
                      .or('null')
                      .describe(
                        '振替先口座行のセグメント２タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                      ),
                  ),
                  'segment_3_tag_id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                    )
                      .or('null')
                      .describe(
                        '振替先口座行のセグメント３タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                      ),
                  ),
                }),
              ).array(),
            ).and(type('1 <= unknown[] <= 50')),
          )
          .describe(
            '振替先口座行（振替先が複数の場合に指定・最大50行）。単一のto_walletable_id / to_walletable_type / amount / descriptionと同時に指定することはできません。振替元はfrom_walletable_id / from_walletable_typeで共通指定。',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/transfers/:id',
    describeRoute({
      tags: ['Transfers'],
      summary: '取引（振替）の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の取引（振替）を取得する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>振替先口座はレスポンスの to_walletables（複数行）で返します。amount / to_walletable_type / to_walletable_id / description は振替先の複数指定に対応していない旧形式のフィールド（廃止予定）で、振替先が複数ある場合、amount は全行の合計金額（支払手数料が設定されている場合は手数料分を加算した金額）、to_walletable_type / to_walletable_id は金額が最大の行の値、description は各行の備考を結合した文字列を返します。</li>\n  <li>指定したIDの取引（振替）が存在しない場合や、削除済み・権限がない場合は404を返します。</li>\n</ul>',
      operationId: 'get_transfer',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TransferResponseSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/transfers/:id',
    describeRoute({
      tags: ['Transfers'],
      summary: '取引（振替）の更新',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の取引（振替）を更新する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>部分更新ではありません。作成時と同様に、更新後の取引（振替）の内容全体をリクエストで指定します。</li>\n  <li>振替先が複数ある取引（振替）を更新する場合は to_walletables の指定が必要です。to_walletables を指定せず旧形式の単一フィールド（to_walletable_type / to_walletable_id / amount）のみで更新しようとするとエラーになります（複数の振替先を意図せず1件に置き換えることを防ぐためです）。</li>\n  <li>受取利息や振込手数料が設定された取引（振替）は本APIでは更新できません。</li>\n  <li>承認済みの取引（振替）は、事業所の設定や実行ユーザーの権限によっては更新できません。</li>\n</ul>',
      operationId: 'update_transfer',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TransferResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', TransferParamsSchema),
    validator(
      'form',
      type({
        'to_walletable_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '振替先口座ID（単一振替先の場合に指定）。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesを利用してください。',
          ),
        'to_walletable_type?': type("'bank_account' | 'credit_card' | 'wallet'").describe(
          '振替先口座の口座区分（単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesを利用してください。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
        ),
        from_walletable_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '振替元口座ID。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。',
          ),
        from_walletable_type: type("'bank_account' | 'credit_card' | 'wallet'").describe(
          '振替元口座の口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
        ),
        'amount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow(
            (data, ctx) =>
              data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
          )
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          )
          .describe(
            '振替金額（円・単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesの各行amountを利用してください。',
          ),
        'from_partner_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe(
              '振替元口座行の取引先ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは取引先を外す指定です。作成時にキーを省略するか、0またはnullを指定すると取引先なしになります。「口座振替（口座間移動）での取引先タグ付与ルール」が未設定の場合、既存値と同じIDの指定を除き、取引先の追加・変更・削除はできません。',
            ),
        ),
        'from_section_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe(
              '振替元口座行の部門ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは部門を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。部門の入力が必須（全ての科目）の事業所では、部門なしになる保存はエラーです。',
            ),
        ),
        'from_item_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe(
              '振替元口座行の品目ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは品目を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
            ),
        ),
        'from_tag_ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
              ).array(),
            ),
          )
            .or('null')
            .describe(
              '振替元口座行のメモタグID。更新時にキーを省略すると既存値を引き継ぎます。空配列またはnullはメモタグをすべて外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
            ),
        ),
        'from_segment_1_tag_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe(
              '振替元口座行のセグメント１タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
            ),
        ),
        'from_segment_2_tag_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe(
              '振替元口座行のセグメント２タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
            ),
        ),
        'from_segment_3_tag_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe(
              '振替元口座行のセグメント３タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
            ),
        ),
        date: type('string').describe('振替日 (yyyy-mm-dd)'),
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        'description?': type('string').describe(
          '備考（単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesの各行descriptionを利用してください。',
        ),
        'to_walletables?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type({
                  type: type("'bank_account' | 'credit_card' | 'wallet'").describe(
                    '振替先口座の口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
                  ),
                  id: type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                    .describe(
                      '振替先口座ID。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。',
                    ),
                  amount: type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow(
                      (data, ctx) =>
                        data >= -9223372036854775808n ||
                        ctx.mustBe('at least -9223372036854775808'),
                    )
                    .narrow(
                      (data, ctx) =>
                        data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
                    )
                    .describe('振替先口座への振替金額（円）。0円より大きい金額を指定します。'),
                  'description?': type('string').describe('備考'),
                  'partner_id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                    )
                      .or('null')
                      .describe(
                        '振替先口座行の取引先ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは取引先を外す指定です。作成時にキーを省略するか、0またはnullを指定すると取引先なしになります。「口座振替（口座間移動）での取引先タグ付与ルール」が未設定の場合、既存値と同じIDの指定を除き、取引先の追加・変更・削除はできません。',
                      ),
                  ),
                  'section_id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                    )
                      .or('null')
                      .describe(
                        '振替先口座行の部門ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは部門を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。部門の入力が必須（全ての科目）の事業所では、部門なしになる保存はエラーです。',
                      ),
                  ),
                  'item_id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                    )
                      .or('null')
                      .describe(
                        '振替先口座行の品目ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは品目を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
                      ),
                  ),
                  'tag_ids?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                        ).array(),
                      ),
                    )
                      .or('null')
                      .describe(
                        '振替先口座行のメモタグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。空配列またはnullはメモタグをすべて外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
                      ),
                  ),
                  'segment_1_tag_id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                    )
                      .or('null')
                      .describe(
                        '振替先口座行のセグメント１タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                      ),
                  ),
                  'segment_2_tag_id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                    )
                      .or('null')
                      .describe(
                        '振替先口座行のセグメント２タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                      ),
                  ),
                  'segment_3_tag_id?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                    )
                      .or('null')
                      .describe(
                        '振替先口座行のセグメント３タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                      ),
                  ),
                }),
              ).array(),
            ).and(type('1 <= unknown[] <= 50')),
          )
          .describe(
            '振替先口座行（振替先が複数の場合に指定・最大50行）。単一のto_walletable_id / to_walletable_type / amount / descriptionと同時に指定することはできません。振替元はfrom_walletable_id / from_walletable_typeで共通指定。',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/transfers/:id',
    describeRoute({
      tags: ['Transfers'],
      summary: '取引（振替）の削除',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の取引（振替）を削除する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>指定したIDの取引（振替）が存在しない場合や、削除済み・権限がない場合は404を返します。</li>\n  <li>取引（振替）の状態により削除できない場合は400を返します。エラーメッセージに削除できない理由を含みます。</li>\n</ul>',
      operationId: 'destroy_transfer',
      responses: {
        '204': { description: '', content: {} },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/wallet_txns',
    describeRoute({
      tags: ['Wallet txns'],
      summary: '口座明細一覧の取得',
      description:
        '\n<h2 id="">概要</h2>\n\n<p>指定した事業所の口座明細（銀行口座・クレジットカード・その他の決済口座の入出金明細）一覧を取得する</p>\n\n<h2 id="_2">注意点</h2>\n\n<ul>\n<li>デフォルトでは取引日（date）の降順で返されます。sort_type に created_at_desc を指定すると、明細の作成日時の降順で返されます。</li>\n<li>取得件数は limit と offset で制御します（デフォルト: 20件、最大: 100件）。</li>\n</ul>\n\n<h2 id="_3">定義</h2>\n\n<ul>\n<li>\n<p>amount : 取引金額（単位: 円）</p>\n</li>\n\n<li>\n<p>due_amount : 取引登録待ち金額（明細に対してまだ取引が登録されていない金額）</p>\n</li>\n\n<li>\n<p>balance : 残高（銀行口座等）</p>\n</li>\n\n<li>\n<p>entry_side</p>\n\n<ul>\n<li>income : 入金</li>\n\n<li>expense : 出金</li>\n</ul>\n</li>\n\n<li>\n<p>walletable_type</p>\n\n<ul>\n<li>bank_account : 銀行口座</li>\n\n<li>credit_card : クレジットカード</li>\n\n<li>wallet : 現金・その他の決済口座</li>\n</ul>\n</li>\n</ul>',
      operationId: 'get_wallet_txns',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(type({ wallet_txns: type(WalletTxnSchema).array() })),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'walletable_type?': "'bank_account' | 'credit_card' | 'wallet'",
        'walletable_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'start_date?': 'string',
        'end_date?': 'string',
        'entry_side?': "'income' | 'expense'",
        'sort_type?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/wallet_txns',
    describeRoute({
      tags: ['Wallet txns'],
      summary: '口座明細の作成',
      description:
        '\n<h2 id="">概要</h2>\n\n<p>指定した事業所の口座明細を作成する</p>\n\n<h2 id="_2">注意点</h2>\n\n<ul>\n<li>登録時に<a target="_blank" href="https://support.freee.co.jp/hc/ja/articles/202848350-明細の自動登録ルールを設定する">自動登録ルールの設定</a>の条件に一致した場合はルールが適用され、取引の登録などが自動で行われることがあります。ルールが適用され登録処理が実行された場合、レスポンスの rule_matched が true になります。</li>\n</ul>\n\n<h2 id="_3">定義</h2>\n\n<ul>\n<li>\n<p>amount : 取引金額（単位: 円）</p>\n</li>\n\n<li>\n<p>due_amount : 取引登録待ち金額（明細に対してまだ取引が登録されていない金額）</p>\n</li>\n\n<li>\n<p>balance : 残高（銀行口座等）</p>\n</li>\n\n<li>\n<p>entry_side</p>\n\n<ul>\n<li>income : 入金</li>\n\n<li>expense : 出金</li>\n</ul>\n</li>\n\n<li>\n<p>walletable_type</p>\n\n<ul>\n<li>bank_account : 銀行口座</li>\n\n<li>credit_card : クレジットカード</li>\n\n<li>wallet : 現金・その他の決済口座</li>\n</ul>\n</li>\n</ul>',
      operationId: 'create_wallet_txn',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(WalletTxnResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', WalletTxnParamsSchema),
    validator(
      'form',
      type({
        entry_side: type("'income' | 'expense'").describe(
          '入金・出金の区分\n* `income` - 入金\n* `expense` - 出金',
        ),
        'description?': type('string').describe(
          '取引内容（摘要）。未指定の場合は空文字列で登録されます。',
        ),
        amount: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow(
            (data, ctx) =>
              data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
          )
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          )
          .describe('取引金額（単位: 円）。入金・出金の区別は entry_side で指定します。'),
        walletable_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '口座ID（walletable_type で指定した口座区分の口座のID）。口座一覧の取得API（GET /api/1/walletables）で確認できます。',
          ),
        walletable_type: type("'bank_account' | 'credit_card' | 'wallet'").describe(
          '口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - 現金・その他の決済口座',
        ),
        date: type('string').describe('取引日 (yyyy-mm-dd)'),
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        'balance?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow(
            (data, ctx) =>
              data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
          )
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          )
          .describe(
            '残高（単位: 円）。指定しない場合、作成された明細の balance は null になります。',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/wallet_txns/:id',
    describeRoute({
      tags: ['Wallet txns'],
      summary: '口座明細の取得',
      description:
        '\n<h2 id="">概要</h2>\n\n<p>指定した事業所の口座明細を取得する</p>\n\n<h2 id="_2">定義</h2>\n\n<ul>\n<li>\n<p>amount : 取引金額（単位: 円）</p>\n</li>\n\n<li>\n<p>due_amount : 取引登録待ち金額（明細に対してまだ取引が登録されていない金額）</p>\n</li>\n\n<li>\n<p>balance : 残高（銀行口座等）</p>\n</li>\n\n<li>\n<p>entry_side</p>\n\n<ul>\n<li>income : 入金</li>\n\n<li>expense : 出金</li>\n</ul>\n</li>\n\n<li>\n<p>walletable_type</p>\n\n<ul>\n<li>bank_account : 銀行口座</li>\n\n<li>credit_card : クレジットカード</li>\n\n<li>wallet : 現金・その他の決済口座</li>\n</ul>\n</li>\n</ul>',
      operationId: 'get_wallet_txn',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(WalletTxnResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/wallet_txns/:id',
    describeRoute({
      tags: ['Wallet txns'],
      summary: '口座明細の削除',
      description:
        '\n<h2 id="">概要</h2>\n<p>指定した事業所の口座明細を削除する</p>\n\n<h2 id="">注意点</h2>\n<ul>\n  <li>同期をして取得したデータが「明細」の場合は、削除および再取得はできません。</li>\n  <li>詳細は<a target="_blank" href="https://support.freee.co.jp/hc/ja/articles/360015892332">freeeヘルプセンター</a>をご確認ください。</li>\n</ul>',
      operationId: 'destroy_wallet_txn',
      responses: {
        '204': { description: '', content: {} },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/wallet_txns/:id/reconcile',
    describeRoute({
      tags: ['Wallet txns'],
      summary: '口座明細で未決済取引の消込',
      description:
        '指定した口座明細と既存の未決済取引を紐づけて消込する\n\n### 注意点\n- deals に指定した取引の決済金額の合計と adjustment_deal の金額の合計を合わせた額は、明細金額と一致させてください。決済金額の合計が明細金額に満たない・超える場合は、差額を新規取引として登録するために adjustment_deal を指定してください。\n- adjustment_deal を指定した場合、作成された取引のIDがレスポンスの new_deal_id に入ります。指定しない場合は null になります。\n- 同一のパラメータで再リクエストした場合も冪等に同じレスポンスを返します。\n- 明細が既に別の取引で消込済みの場合、または取引が既に別の明細で決済済みの場合は409エラーが返ります。',
      operationId: 'reconcile_wallet_txn',
      responses: {
        '200': {
          description: '口座明細の消込レスポンス',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  wallet_txn_id: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                    .describe('明細ID'),
                  deal_ids: type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .array()
                    .describe('リクエストで指定した既存取引のIDのリスト'),
                  new_deal_id: type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .or('null')
                    .describe(
                      'adjustment_deal から新規作成された取引のID。adjustment_deal を指定しなかった場合は null になります。',
                    ),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
        '400': {
          description: 'クライアントエラー',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '未認証',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '未認可',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: 'リソースが存在しない',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '409': {
          description: 'リソース競合',
          content: { 'application/json': { schema: resolver(ConflictErrorSchema) } },
        },
        '500': {
          description: 'サーバーエラー',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'json',
      type({
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        deals: type(type(WalletTxnReconcileDealSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('紐づけ対象の取引のリスト'),
        'adjustment_deal?': WalletTxnReconcileAdjustmentDealSchema,
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/wallet_txns/:id/create_deal',
    describeRoute({
      tags: ['Wallet txns'],
      summary: '口座明細からの取引登録',
      description:
        '指定した口座明細から取引を作成し、作成した取引で明細を消込する\n\n### 注意点\n- deal_lines の amount は符号付きの整数で指定します。明細の入出金区分（entry_side）と amount の符号から、借方・貸方が自動で決まります。\n- deal_lines の金額の合計は明細金額と一致させてください。',
      operationId: 'create_wallet_txn_deal',
      responses: {
        '200': {
          description: '口座明細からの取引登録レスポンス',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  deal_ids: type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .array()
                    .describe('作成された取引のIDのリスト'),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
        '400': {
          description: 'クライアントエラー',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '未認証',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '未認可',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: 'リソースが存在しない',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: 'サーバーエラー',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'json',
      type({
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        'issue_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          '取引発生日 (yyyy-mm-dd)。明細の取引日以前の日付を指定します。省略時は明細の取引日と同日になります。',
        ),
        'ref?': type('string')
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe('管理番号'),
        'partner_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('取引先ID'),
        deal_lines: type(type(WalletTxnDealLineSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('取引の内訳行'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/wallet_txns/:id/create_transfer',
    describeRoute({
      tags: ['Wallet txns'],
      summary: '口座明細からの口座振替登録',
      description:
        '指定した口座明細を口座振替として登録する\n\n### 注意点\n- 振替元は transfer_from_line で1口座、振替先は transfer_to_lines で複数口座を指定できます。\n- 入金明細の場合は transfer_to_lines、出金明細の場合は transfer_from_line に、必ず対象の明細の口座を含めてください。\n- transfer_from_line の振替元口座から出金される金額は、transfer_to_lines の金額の合計と charge_lines の金額の合計（line_type が paid は加算、received は減算）を合わせた額と必ず一致させてください。\n- 明細の口座に対応する金額（出金明細の場合は上記の振替元の金額、入金明細の場合は transfer_to_lines のうち明細の口座の行の金額）は、明細金額と一致させてください。\n- transfer_to_lines に同一口座（walletable_type と walletable_id の組み合わせ）を重複して指定できません。\n- 税込経理の事業所では charge_lines の vat を指定できません。',
      operationId: 'create_wallet_txn_transfer',
      responses: {
        '200': {
          description: '口座明細からの口座振替登録レスポンス',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  wallet_txn_id: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                    .describe('口座振替として登録した明細のID'),
                  transfer_ids: type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .array()
                    .describe('作成された口座振替のIDのリスト'),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
        '400': {
          description: 'クライアントエラー',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '未認証',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '未認可',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: 'リソースが存在しない',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '409': {
          description: 'リソース競合',
          content: { 'application/json': { schema: resolver(ConflictErrorSchema) } },
        },
        '500': {
          description: 'サーバーエラー',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'json',
      type({
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        transfer_from_line: WalletTxnTransferFromLineSchema,
        transfer_to_lines: type(type(WalletTxnTransferToLineSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('振替先。同一口座の重複は指定できません。'),
        'charge_lines?': type(WalletTxnTransferChargeLineSchema)
          .array()
          .describe('手数料等の行。省略時は手数料等なしとして扱われます。'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/wallet_txns/:id/create_private_deal',
    describeRoute({
      tags: ['Wallet txns'],
      summary: '口座明細のプライベート取引としての登録',
      description:
        '指定した口座明細に対応するプライベート取引を作成し、明細を消込する\n\n### 注意点\n- プライベート取引は、個人事業所では事業主貸・事業主借、法人事業所では役員貸付金・役員借入金として登録されます。勘定科目や金額の指定は不要です。',
      operationId: 'create_wallet_txn_private_deal',
      responses: {
        '200': {
          description: '口座明細のプライベート取引としての登録レスポンス',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  deal_id: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('作成された取引のID'),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
        '400': {
          description: 'クライアントエラー',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '未認証',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '未認可',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: 'リソースが存在しない',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: 'サーバーエラー',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'json',
      type({
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/wallet_txns/:id/ignore',
    describeRoute({
      tags: ['Wallet txns'],
      summary: '口座明細の無視',
      description:
        '指定した口座明細を「無視」の状態に変更する\n\n### 注意点\n- 既に「無視」の明細を指定した場合も、冪等に成功として200を返します。\n- 「消込済み」の明細は無視できません。先に口座明細の未消込への変更API（POST /api/1/wallet_txns/{id}/reset）で「未消込」に戻してください。',
      operationId: 'ignore_wallet_txn',
      responses: {
        '200': { description: '口座明細の無視レスポンス' },
        '400': {
          description: 'クライアントエラー',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '未認証',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '未認可',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: 'リソースが存在しない',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: 'サーバーエラー',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'json',
      type({
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/wallet_txns/:id/reset',
    describeRoute({
      tags: ['Wallet txns'],
      summary: '口座明細の未消込への変更',
      description:
        '「無視」または「消込済み」の口座明細を「未消込」の状態に戻す\n\n### 注意点\n- 「無視」の明細は無視を解除し、「消込済み」の明細は消込を解除します。\n- 既に「未消込」の明細を指定した場合も、冪等に成功として200を返します。\n- 明細に紐づく仕訳が承認済みの場合、または非同期処理中の場合は400エラーが返ります。',
      operationId: 'reset_wallet_txn',
      responses: {
        '200': { description: '口座明細の未消込への変更レスポンス' },
        '400': {
          description: 'クライアントエラー',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '未認証',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '未認可',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: 'リソースが存在しない',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: 'サーバーエラー',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'json',
      type({
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/journals',
    describeRoute({
      tags: ['Journals'],
      summary: '仕訳帳のダウンロード要求',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の仕訳帳ファイルの作成を依頼する（非同期処理）</p>\n\n<p>本APIはファイル作成のリクエストを受け付けるのみで、ファイルは非同期で作成されます。レスポンスの id（受け付けID）を使って、仕訳帳のステータスの取得（GET /api/1/journals/reports/{id}/status）でステータスを確認し、uploaded になったら仕訳帳のダウンロード（GET /api/1/journals/reports/{id}/download）でファイルを取得してください。</p>\n\n<p>生成されるファイルのファイル形式と出力項目に関しては、<a href="https://support.freee.co.jp/hc/ja/articles/204615564#other">ヘルプページ</a>をご参照ください。download_type ごとの詳細は以下をご参照ください。</p>\n\n<ul>\n  <li>generic <a href="https://support.freee.co.jp/hc/ja/articles/204615564#2">(旧CSV)</a></li>\n  <li>generic_v2 <a href="https://support.freee.co.jp/hc/ja/articles/204615564#h_01GEDXEY3SQP8Y7S58CM2H4CKH">(新CSV（freee汎用形式）)</a></li>\n  <li>csv <a href="https://support.freee.co.jp/hc/ja/articles/204599604#2">(弥生会計)</a></li>\n  <li>pdf <a href="https://support.freee.co.jp/hc/ja/articles/204615564#3">(PDF)</a></li>\n</ul>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>start_date・end_date を指定しない場合は、当期の会計年度の開始日・終了日が自動で設定されます。</li>\n  <li>encoding は download_type が generic・generic_v2 の場合のみ指定できます。未指定の場合は sjis になります。download_type が csv・pdf の場合に指定すると 400 エラーになります（csv は常に sjis で出力されるため、レスポンスの encoding には sjis が返ります。pdf の場合は null が返ります）。</li>\n  <li>visible_tags は download_type が generic・csv・pdf の場合のみ指定できます（generic_v2 に指定すると 400 エラーになります）。指定しない場合は従来の仕様の仕訳帳が出力されます。</li>\n  <li>segment_1_tag・segment_2_tag・segment_3_tag は download_type が generic の場合のみ指定でき、対応するセグメントが利用可能なプランの契約と設定を完了している必要があります。詳細は<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>をご参照ください。</li>\n  <li>visible_ids は download_type が generic の場合のみ指定できます（それ以外に指定すると 400 エラーになります）。</li>\n</ul>',
      operationId: 'get_journals',
      responses: {
        '202': {
          description: '',
          content: { 'application/json': { schema: resolver(JournalsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        download_type: "'generic' | 'generic_v2' | 'csv' | 'pdf'",
        'encoding?': "'sjis' | 'utf-8'",
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'visible_tags[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'partner' | 'item' | 'tag' | 'section' | 'description' | 'wallet_txn_description' | 'segment_1_tag' | 'segment_2_tag' | 'segment_3_tag' | 'all'",
          ).array(),
        ),
        'visible_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'deal_id' | 'transfer_id' | 'manual_journal_id'").array(),
        ),
        'start_date?': 'string',
        'end_date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/journals/reports/:id/status',
    describeRoute({
      tags: ['Journals'],
      summary: '仕訳帳のステータスの取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>仕訳帳のダウンロードリクエストのステータスを取得する</p>\n\n<p>仕訳帳のダウンロード要求（GET /api/1/journals）のレスポンスで返る id（受け付けID）を指定します。status が uploaded になると、レスポンスに download_url（仕訳帳のダウンロード（GET /api/1/journals/reports/{id}/download）のURL）が含まれます。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>status が failed の場合はファイルの作成に失敗しています。仕訳帳のダウンロード要求（GET /api/1/journals）から再度やり直してください。</li>\n  <li>指定した id が存在しない場合は 404 エラーになります。</li>\n</ul>',
      operationId: 'get_journal_status',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(JournalStatusResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/journals/reports/:id/download',
    describeRoute({
      tags: ['Journals'],
      summary: '仕訳帳のダウンロード',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>作成が完了した仕訳帳ファイルをダウンロードする</p>\n\n<p>仕訳帳のステータスの取得（GET /api/1/journals/reports/{id}/status）で status が uploaded になった後に呼び出してください。ファイルは仕訳帳のダウンロード要求（GET /api/1/journals）で指定した download_type に応じて CSV（text/csv）または PDF（application/pdf）で返ります。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>ファイルの作成が完了していない場合や、指定した id が存在しない場合は 404 エラーになります。</li>\n</ul>',
      operationId: 'download_journal',
      responses: {
        '200': {
          description: '',
          content: {
            'text/csv': { schema: resolver(type('string')) },
            'application/pdf': { schema: resolver(type('File')) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/journals/search',
    describeRoute({
      tags: ['Journals'],
      summary: '仕訳帳の仕訳一覧の取得',
      description:
        '## 概要\n\n指定した事業所の仕訳を、仕訳帳と同じ検索条件で絞り込んで取得します。検索条件はリクエストボディで指定します。\n\n## 定義\n\n- `debit` / `credit`: 仕訳の借方行・貸方行。配列の順が表示順です。\n- 消費税行 (`line_type: tax`): 税抜経理の期間に、仮払消費税等・仮受消費税等を取引先・税区分・貸借ごと (部門必須設定が「全科目」の事業所ではさらに部門ごと) にまとめた行です。`debit` / `credit` の末尾に付きます。明細としては存在しないため、`id` など一部の項目は `null` になります。\n\n## 検索条件の判定\n\n複数の条件を指定したときは、次の単位で判定します。\n\n- 仕訳単位: `start_issue_date` / `end_issue_date` / `deal_ids` / `start_created_date` / `end_created_date` / `adjustment` / `approval_status` / `current_approver_user_id` / `last_approver_user_id` / `create_user_id` / `receipts` / `receipt_partner_name` / `ref_number` / `txn_number` / `cost_allocation` / `reverse_journal` / `description` / `wallet_txn_description`。仕訳がそれぞれの条件を満たせばヒットします。\n- 明細行単位: `account_item_id` / `tax_code` / `partner_id` / `item_id` / `section_id` / `memo_tag_id` / `segment_tag_1_id` / `segment_tag_2_id` / `segment_tag_3_id` / `detail_amount_min` / `detail_amount_max`。同じ 1 つの明細行がすべての条件を満たす必要があります。\n- コメント単位: `comment_status` / `comment_important` / `comment_details` / `comment_poster_user_id` / `comment_recipient_user_id`。同じ 1 つのコメントがすべての条件を満たす必要があります。\n\n`account_item_id` に次の勘定科目を指定した場合は例外です。\n\n- 口座に紐づく勘定科目 (現金・普通預金など)、事業主借・事業主貸・役員借入金・役員貸付金: 勘定科目とそれ以外の明細行条件を別々に判定します。それぞれを満たす行が同じ仕訳の中にあればヒットします。\n- 仮払消費税等・仮受消費税等: 税抜経理の期間は、消費税行の元になる明細行 (税額があるもの) も検索対象に含めます。\n\n## 注意点\n\n- `start_issue_date` / `end_issue_date` と `deal_ids` のどちらも指定しない場合は 400 を返します。\n- 経理方式 (税込 / 税抜) は、仕訳の発生日が属する会計年度の設定で決まります。検索期間が複数の会計年度にまたがる場合は、仕訳ごとに経理方式が異なることがあります。\n- レスポンスにマスタの名称 (勘定科目名・部門名・取引先名など) は含まれません。名称は各マスタ API (`/api/1/account_items`、`/api/1/sections`、`/api/1/partners` など) で取得してください。\n- 存在しないマスタ ID (他の事業所のものを含む) を指定した場合は 400 を返します。ユーザー ID は事業所への所属を検証しないため、所属していないユーザーの ID を指定しても 0 件を返します。\n- `next_page_token` が `null` のレスポンスが最終ページです。トークンの中身には依存しないでください。ページを取得する間に仕訳が登録・更新・削除されると、重複や欠落が起きることがあります。\n- 検索結果への反映は非同期のため、登録・更新した直後の仕訳は含まれないことがあります。',
      operationId: 'search_report_journals',
      responses: {
        '200': {
          description: '仕訳帳の仕訳一覧取得レスポンス',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  data: type(ReportJournalsJournalSchema).array().describe('仕訳のリスト。'),
                  next_page_token: type('string | null').describe(
                    '次ページ取得のためのトークン。null の場合が最終ページ。',
                  ),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
        '400': {
          description: 'クライアントエラー',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '未認証',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '未認可',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: 'リソースが存在しない',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: 'サーバーエラー',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'json',
      type({
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        'start_issue_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('発生日 開始 (YYYY-MM-DD、両端含む)。deal_ids が指定されていない場合は必須。'),
        'end_issue_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('発生日 終了 (YYYY-MM-DD、両端含む)。deal_ids が指定されていない場合は必須。'),
        'deal_ids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            '取引ID配列。最大 500 件で、超えた場合は 400。複数指定は OR。指定時は発生日範囲を省略可能。両方指定した場合は取引の仕訳のうち発生日範囲内のものだけが返る。',
          ),
        'start_created_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          '作成日 開始 (YYYY-MM-DD、両端含む)。仕訳の作成日時 (created_at) を日付単位で絞り込む。',
        ),
        'end_created_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          '作成日 終了 (YYYY-MM-DD、両端含む)。仕訳の作成日時 (created_at) を日付単位で絞り込む。',
        ),
        'account_item_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            '勘定科目ID (単数)。仕訳帳画面と同様に単数指定のみ。指定した勘定科目が仮払消費税等 / 仮受消費税等の場合、税抜経理の期間は消費税行の元になる明細行 (税額があるもの) も検索対象に含まれます。',
          ),
        'partner_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('取引先ID (単数)。'),
        'item_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('品目ID (単数)。'),
        'section_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            '部門ID (単数)。指定した部門が事業所に存在しない場合は 400。閲覧不可な部門を指定した場合は 0 件を返す。',
          ),
        'memo_tag_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('メモタグID (単数)。'),
        'segment_tag_1_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'セグメント1タグID (単数)。事業所で当該セグメントが未契約の場合に指定すると 400。',
          ),
        'segment_tag_2_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'セグメント2タグID (単数)。事業所で当該セグメントが未契約の場合に指定すると 400。',
          ),
        'segment_tag_3_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'セグメント3タグID (単数)。事業所で当該セグメントが未契約の場合に指定すると 400。',
          ),
        'tax_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          '税区分コード。仕訳内のいずれかの明細行がこの税区分に一致する仕訳を返す。',
        ),
        'detail_amount_min?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('明細金額の下限。基準は detail_amount_basis で指定。'),
        'detail_amount_max?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('明細金額の上限。基準は detail_amount_basis で指定。'),
        'detail_amount_basis?': ReportJournalsDetailAmountBasisSchema.describe(
          '明細金額絞り込みの基準。既定 auto。',
        ),
        'adjustment?': ReportJournalsAdjustmentOptionSchema.describe(
          '決算整理仕訳による絞り込み。',
        ),
        'approval_status?': ReportJournalsApprovalStatusSchema.describe(
          '承認ステータスによる絞り込み。',
        ),
        'receipts?': ReportJournalsReceiptsOptionSchema.describe(
          '証憑 (レシート) 添付有無による絞り込み。',
        ),
        'cost_allocation?': ReportJournalsCostAllocationOptionSchema.describe(
          '配賦仕訳による絞り込み。',
        ),
        'reverse_journal?': ReportJournalsReverseJournalOptionSchema.describe(
          '逆仕訳・元仕訳による絞り込み。',
        ),
        'create_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('作成者ユーザーID。'),
        'current_approver_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('現在の承認待ちユーザーID (承認申請中のものが対象)。'),
        'last_approver_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('最終承認者ユーザーID (承認済みのものが対象)。'),
        'comment_status?': ReportJournalsCommentStatusOptionSchema.describe(
          'コメントステータスによる絞り込み。',
        ),
        'comment_important?': type('boolean').describe(
          '重要コメントで絞り込む。true のときのみ意味を持つ。false は指定なしと同義。',
        ),
        'comment_details?': type('string').describe('コメント本文の部分一致検索。'),
        'comment_poster_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('コメント投稿者ユーザーID。'),
        'comment_recipient_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('コメント宛先ユーザーID。'),
        'receipt_partner_name?': type('string').describe('証憑の発行元名で検索 (部分一致)。'),
        'ref_number?': type('string').describe('管理番号 (ref_number) による前方一致検索。'),
        'txn_number?': type('string').describe('仕訳番号 (txn_number) による完全一致検索。'),
        'description?': type('string').describe(
          '明細行の備考による部分一致検索。行単位ではなく仕訳単位で返る。',
        ),
        'wallet_txn_description?': type('string').describe(
          '口座明細の取引内容による部分一致検索。口座明細から作られた仕訳のみが対象。',
        ),
        'order_by?': ReportJournalsOrderByOptionSchema.describe('並び順のキー。既定は txn_date。'),
        'direction?': ReportJournalsDirectionOptionSchema.describe('並び順の方向。既定は asc。'),
        'page_size?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ).describe('最大取得件数。既定 100、範囲 1〜1000。'),
        'page_token?': type('string').describe(
          'ページネーションのトークン。前レスポンスの next_page_token をそのまま渡す。不透明文字列。',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_bs',
    describeRoute({
      tags: ['Trial balance'],
      summary: '貸借対照表の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の貸借対照表（Balance Sheet, BS）を取得します。決算作業や月次の残高確認、取引先・品目・部門・セグメント単位のBS内訳集計に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>opening_balance : 期首残高（円）</p></li>\n  <li><p>debit_amount : 期間中の借方金額（円）</p></li>\n  <li><p>credit_amount : 期間中の貸方金額（円）</p></li>\n  <li><p>closing_balance : 期末残高（円）</p></li>\n  <li><p>composition_ratio : 構成比（百分率、%。BSの区分合計（資産の部合計、または負債及び純資産の部合計）に対する当該行の残高割合を 100 換算した値。相殺科目などで基準額を超える場合は 100 を超え得る）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_bs?company_id=1&amp;fiscal_year=2019&amp;breakdown_display_type=partner</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_bs&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;breakdown_display_type&quot;: &quot;partner&quot;,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1000,\n        &quot;account_item_name&quot;: &quot;現金&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;流動資産&quot;,\n        &quot;opening_balance&quot;: 100000,\n        &quot;debit_amount&quot;: 50000,\n        &quot;credit_amount&quot;: 20000,\n        &quot;closing_balance&quot;: 130000,\n        &quot;composition_ratio&quot;: 25.0,\n        &quot;partners&quot;: [\n          {\n            &quot;id&quot;: 123,\n            &quot;name&quot;: &quot;freee&quot;,\n            &quot;opening_balance&quot;: 100000,\n            &quot;debit_amount&quot;: 50000,\n            &quot;credit_amount&quot;: 20000,\n            &quot;closing_balance&quot;: 130000,\n            &quot;composition_ratio&quot;: 25.0\n          }\n        ]\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_bs',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialBsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?':
          "'partner' | 'item' | 'section' | 'account_item' | 'segment_1_tag' | 'segment_2_tag' | 'segment_3_tag'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_bs_two_years',
    describeRoute({
      tags: ['Trial balance'],
      summary: '貸借対照表(前年比較)の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の貸借対照表(前年比較)を取得します。当年度と前年度の期末残高を並べて比較し、前年比を確認する用途に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>last_year_closing_balance : 前年度期末残高（円）</p></li>\n  <li><p>closing_balance : 当年度期末残高（円）</p></li>\n  <li><p>year_on_year : 前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_bs_two_years?company_id=1&amp;fiscal_year=2019</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_bs_two_years&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1000,\n        &quot;account_item_name&quot;: &quot;現金&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;流動資産&quot;,\n        &quot;last_year_closing_balance&quot;: 25000,\n        &quot;closing_balance&quot;: 100000,\n        &quot;year_on_year&quot;: 400.0\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_bs_two_years',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialBsTwoYearsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?':
          "'partner' | 'item' | 'section' | 'account_item' | 'segment_1_tag' | 'segment_2_tag' | 'segment_3_tag'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_bs_three_years',
    describeRoute({
      tags: ['Trial balance'],
      summary: '貸借対照表(３期間比較)の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の貸借対照表(３期間比較)を取得します。当年度・前年度・前々年度の期末残高を並べて比較し、中期の推移や前年比を確認する用途に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>two_years_before_closing_balance : 前々年度期末残高（円）</p></li>\n  <li><p>last_year_closing_balance : 前年度期末残高（円）</p></li>\n  <li><p>closing_balance : 当年度期末残高（円）</p></li>\n  <li><p>year_on_year : 前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_bs_three_years?company_id=1&amp;fiscal_year=2019</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_bs_three_years&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1000,\n        &quot;account_item_name&quot;: &quot;現金&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;流動資産&quot;,\n        &quot;two_years_before_closing_balance&quot;: 50000,\n        &quot;last_year_closing_balance&quot;: 25000,\n        &quot;closing_balance&quot;: 100000,\n        &quot;year_on_year&quot;: 400.0\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_bs_three_years',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialBsThreeYearsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?':
          "'partner' | 'item' | 'section' | 'account_item' | 'segment_1_tag' | 'segment_2_tag' | 'segment_3_tag'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_pl',
    describeRoute({
      tags: ['Trial balance'],
      summary: '損益計算書の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の損益計算書（Profit and Loss statement, PL）を取得します。月次・期間指定での損益確認や、取引先・品目・部門・セグメント単位のPL内訳集計に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>opening_balance : 期首残高（円）</p></li>\n  <li><p>debit_amount : 期間中の借方金額（円）</p></li>\n  <li><p>credit_amount : 期間中の貸方金額（円）</p></li>\n  <li><p>closing_balance : 期末残高（円）</p></li>\n  <li><p>composition_ratio : 構成比（百分率、%。PLの基準額（法人の場合は売上高の合計、個人の場合は収入金額の合計）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>配賦仕訳の絞り込み（cost_allocation）は法人スタンダードプラン（および旧法人ベーシックプラン）以上で利用可能です。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_pl?company_id=1&amp;fiscal_year=2019&amp;breakdown_display_type=partner</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_pl&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;breakdown_display_type&quot;: &quot;partner&quot;,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1500,\n        &quot;account_item_name&quot;: &quot;売上高&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;営業収益&quot;,\n        &quot;opening_balance&quot;: 0,\n        &quot;debit_amount&quot;: 50000,\n        &quot;credit_amount&quot;: 150000,\n        &quot;closing_balance&quot;: 100000,\n        &quot;composition_ratio&quot;: 100.0,\n        &quot;partners&quot;: [\n          {\n            &quot;id&quot;: 123,\n            &quot;name&quot;: &quot;freee&quot;,\n            &quot;opening_balance&quot;: 0,\n            &quot;debit_amount&quot;: 50000,\n            &quot;credit_amount&quot;: 150000,\n            &quot;closing_balance&quot;: 100000,\n            &quot;composition_ratio&quot;: 100.0\n          }\n        ]\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_pl',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialPlResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?':
          "'partner' | 'item' | 'section' | 'account_item' | 'segment_1_tag' | 'segment_2_tag' | 'segment_3_tag'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'cost_allocation?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_pl_two_years',
    describeRoute({
      tags: ['Trial balance'],
      summary: '損益計算書(前年比較)の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の損益計算書(前年比較)を取得します。当年度と前年度の期末残高を並べて比較し、前年比を確認する用途に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>last_year_closing_balance : 前年度期末残高（円）</p></li>\n  <li><p>closing_balance : 当年度期末残高（円）</p></li>\n  <li><p>year_on_year : 前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>配賦仕訳の絞り込み（cost_allocation）は法人スタンダードプラン（および旧法人ベーシックプラン）以上で利用可能です。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_pl_two_years?company_id=1&amp;fiscal_year=2019</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_pl_two_years&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1500,\n        &quot;account_item_name&quot;: &quot;売上高&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;営業収益&quot;,\n        &quot;last_year_closing_balance&quot;: 25000,\n        &quot;closing_balance&quot;: 100000,\n        &quot;year_on_year&quot;: 400.0\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_pl_two_years',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialPlTwoYearsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?':
          "'partner' | 'item' | 'section' | 'account_item' | 'segment_1_tag' | 'segment_2_tag' | 'segment_3_tag'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'cost_allocation?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_pl_three_years',
    describeRoute({
      tags: ['Trial balance'],
      summary: '損益計算書(３期間比較)の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の損益計算書(３期間比較)を取得します。当年度・前年度・前々年度の期末残高を並べて比較し、前年比を確認する用途に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>two_years_before_closing_balance : 前々年度期末残高（円）</p></li>\n  <li><p>last_year_closing_balance : 前年度期末残高（円）</p></li>\n  <li><p>closing_balance : 当年度期末残高（円）</p></li>\n  <li><p>year_on_year : 前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>配賦仕訳の絞り込み（cost_allocation）は法人スタンダードプラン（および旧法人ベーシックプラン）以上で利用可能です。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_pl_three_years?company_id=1&amp;fiscal_year=2019</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_pl_three_years&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1500,\n        &quot;account_item_name&quot;: &quot;売上高&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;営業収益&quot;,\n        &quot;two_years_before_closing_balance&quot;: 50000,\n        &quot;last_year_closing_balance&quot;: 25000,\n        &quot;closing_balance&quot;: 100000,\n        &quot;year_on_year&quot;: 400.0\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_pl_three_years',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialPlThreeYearsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?':
          "'partner' | 'item' | 'section' | 'account_item' | 'segment_1_tag' | 'segment_2_tag' | 'segment_3_tag'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'cost_allocation?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_pl_sections',
    describeRoute({
      tags: ['Trial balance'],
      summary: '損益計算書(部門比較)の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の損益計算書(部門比較)を取得します。指定した部門（最大5つ）ごとの期末残高を並べて比較する用途に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>closing_balance : 期末残高（円。行直下の値は比較対象に指定した部門の合計、sections 配下の値は各部門の金額）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>配賦仕訳の絞り込み（cost_allocation）は法人スタンダードプラン（および旧法人ベーシックプラン）以上で利用可能です。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_pl_sections?company_id=1&amp;section_ids=1,2,3&amp;fiscal_year=2019</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_pl_sections&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;section_ids&quot;: &quot;1,2,3&quot;,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1500,\n        &quot;account_item_name&quot;: &quot;売上高&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;営業収益&quot;,\n        &quot;closing_balance&quot;: 600000,\n        &quot;sections&quot;: [\n          {\n            &quot;id&quot;: 1,\n            &quot;name&quot;: &quot;営業部&quot;,\n            &quot;closing_balance&quot;: 100000\n          },\n          {\n            &quot;id&quot;: 2,\n            &quot;name&quot;: &quot;広報部&quot;,\n            &quot;closing_balance&quot;: 200000\n          },\n          {\n            &quot;id&quot;: 3,\n            &quot;name&quot;: &quot;人事部&quot;,\n            &quot;closing_balance&quot;: 300000\n          }\n        ]\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_pl_sections',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialPlSectionsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        section_ids: 'string',
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?':
          "'partner' | 'item' | 'account_item' | 'segment_1_tag' | 'segment_2_tag' | 'segment_3_tag'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'cost_allocation?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_pl_segment_1_tags',
    describeRoute({
      tags: ['Trial balance'],
      summary: '損益計算書(セグメント１比較)の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の損益計算書(セグメント1比較)を取得します。指定したセグメント1タグ（最大5つ）ごとの期末残高を並べて比較する用途に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>closing_balance : 期末残高（円。行直下の値は比較対象に指定したセグメント1タグの合計、segment_1_tags 配下の値は各タグの金額）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>配賦仕訳の絞り込み（cost_allocation）は法人スタンダードプラン（および旧法人ベーシックプラン）以上で利用可能です。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_pl_segment_1_tags?company_id=1&amp;segment_1_tag_ids=1,2,3&amp;fiscal_year=2019</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_pl_segment_1_tags&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;segment_1_tag_ids&quot;: &quot;1,2,3&quot;,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1500,\n        &quot;account_item_name&quot;: &quot;売上高&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;営業収益&quot;,\n        &quot;closing_balance&quot;: 600000,\n        &quot;segment_1_tags&quot;: [\n          {\n            &quot;id&quot;: 1,\n            &quot;name&quot;: &quot;プロジェクトA&quot;,\n            &quot;closing_balance&quot;: 100000\n          },\n          {\n            &quot;id&quot;: 2,\n            &quot;name&quot;: &quot;プロジェクトB&quot;,\n            &quot;closing_balance&quot;: 200000\n          },\n          {\n            &quot;id&quot;: 3,\n            &quot;name&quot;: &quot;プロジェクトC&quot;,\n            &quot;closing_balance&quot;: 300000\n          }\n        ]\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_pl_segment_1_tags',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialPlSegment1TagsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        segment_1_tag_ids: 'string',
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?': "'partner' | 'item' | 'section' | 'account_item'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'cost_allocation?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_pl_segment_2_tags',
    describeRoute({
      tags: ['Trial balance'],
      summary: '損益計算書(セグメント２比較)の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の損益計算書(セグメント2比較)を取得します。指定したセグメント2タグ（最大5つ）ごとの期末残高を並べて比較する用途に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>closing_balance : 期末残高（円。行直下の値は比較対象に指定したセグメント2タグの合計、segment_2_tags 配下の値は各タグの金額）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>配賦仕訳の絞り込み（cost_allocation）は法人スタンダードプラン（および旧法人ベーシックプラン）以上で利用可能です。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_pl_segment_2_tags?company_id=1&amp;segment_2_tag_ids=1,2,3&amp;fiscal_year=2019</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_pl_segment_2_tags&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;segment_2_tag_ids&quot;: &quot;1,2,3&quot;,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1500,\n        &quot;account_item_name&quot;: &quot;売上高&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;営業収益&quot;,\n        &quot;closing_balance&quot;: 600000,\n        &quot;segment_2_tags&quot;: [\n          {\n            &quot;id&quot;: 1,\n            &quot;name&quot;: &quot;プロジェクトA&quot;,\n            &quot;closing_balance&quot;: 100000\n          },\n          {\n            &quot;id&quot;: 2,\n            &quot;name&quot;: &quot;プロジェクトB&quot;,\n            &quot;closing_balance&quot;: 200000\n          },\n          {\n            &quot;id&quot;: 3,\n            &quot;name&quot;: &quot;プロジェクトC&quot;,\n            &quot;closing_balance&quot;: 300000\n          }\n        ]\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_pl_segment_2_tags',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialPlSegment2TagsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        segment_2_tag_ids: 'string',
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?': "'partner' | 'item' | 'section' | 'account_item'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'cost_allocation?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_pl_segment_3_tags',
    describeRoute({
      tags: ['Trial balance'],
      summary: '損益計算書(セグメント３比較)の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の損益計算書(セグメント3比較)を取得します。指定したセグメント3タグ（最大5つ）ごとの期末残高を並べて比較する用途に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>closing_balance : 期末残高（円。行直下の値は比較対象に指定したセグメント3タグの合計、segment_3_tags 配下の値は各タグの金額）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>配賦仕訳の絞り込み（cost_allocation）は法人スタンダードプラン（および旧法人ベーシックプラン）以上で利用可能です。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_pl_segment_3_tags?company_id=1&amp;segment_3_tag_ids=1,2,3&amp;fiscal_year=2019</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_pl_segment_3_tags&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;segment_3_tag_ids&quot;: &quot;1,2,3&quot;,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1500,\n        &quot;account_item_name&quot;: &quot;売上高&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;営業収益&quot;,\n        &quot;closing_balance&quot;: 600000,\n        &quot;segment_3_tags&quot;: [\n          {\n            &quot;id&quot;: 1,\n            &quot;name&quot;: &quot;プロジェクトA&quot;,\n            &quot;closing_balance&quot;: 100000\n          },\n          {\n            &quot;id&quot;: 2,\n            &quot;name&quot;: &quot;プロジェクトB&quot;,\n            &quot;closing_balance&quot;: 200000\n          },\n          {\n            &quot;id&quot;: 3,\n            &quot;name&quot;: &quot;プロジェクトC&quot;,\n            &quot;closing_balance&quot;: 300000\n          }\n        ]\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_pl_segment_3_tags',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialPlSegment3TagsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        segment_3_tag_ids: 'string',
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?': "'partner' | 'item' | 'section' | 'account_item'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'cost_allocation?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_cr',
    describeRoute({
      tags: ['Trial balance'],
      summary: '製造原価報告書の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の製造原価報告書（Cost Report, CR）を取得します。材料費・労務費・製造経費など製造原価の期間集計や、取引先・品目・部門・セグメント単位の内訳集計に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>opening_balance : 期首残高（円）</p></li>\n  <li><p>debit_amount : 期間中の借方金額（円）</p></li>\n  <li><p>credit_amount : 期間中の貸方金額（円）</p></li>\n  <li><p>closing_balance : 期末残高（円）</p></li>\n  <li><p>composition_ratio : 構成比（百分率、%。製造原価報告書の基準額（勘定科目カテゴリー「製造原価」の金額。法人・個人共通）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>対象の会計年度で製造業向け機能を使用する設定になっている必要があります。無効の場合はエラー（400）になります。</li>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>配賦仕訳の絞り込み（cost_allocation）は法人スタンダードプラン（および旧法人ベーシックプラン）以上で利用可能です。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_cr?company_id=1&amp;fiscal_year=2019&amp;breakdown_display_type=partner</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_cr&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;breakdown_display_type&quot;: &quot;partner&quot;,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1500,\n        &quot;account_item_name&quot;: &quot;[製]期首材料棚卸高&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;期首原材料棚卸&quot;,\n        &quot;opening_balance&quot;: 0,\n        &quot;debit_amount&quot;: 150000,\n        &quot;credit_amount&quot;: 50000,\n        &quot;closing_balance&quot;: 100000,\n        &quot;composition_ratio&quot;: 10.0,\n        &quot;partners&quot;: [\n          {\n            &quot;id&quot;: 123,\n            &quot;name&quot;: &quot;freee&quot;,\n            &quot;opening_balance&quot;: 0,\n            &quot;debit_amount&quot;: 150000,\n            &quot;credit_amount&quot;: 50000,\n            &quot;closing_balance&quot;: 100000,\n            &quot;composition_ratio&quot;: 10.0\n          }\n        ]\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_cr',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialCrResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?':
          "'partner' | 'item' | 'section' | 'account_item' | 'segment_1_tag' | 'segment_2_tag' | 'segment_3_tag'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'cost_allocation?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_cr_two_years',
    describeRoute({
      tags: ['Trial balance'],
      summary: '製造原価報告書(前年比較)の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の製造原価報告書(前年比較)を取得します。当年度と前年度の期末残高を並べて比較し、前年比を確認する用途に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>last_year_closing_balance : 前年度期末残高（円）</p></li>\n  <li><p>closing_balance : 当年度期末残高（円）</p></li>\n  <li><p>year_on_year : 前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>対象の会計年度で製造業向け機能を使用する設定になっている必要があります。無効の場合はエラー（400）になります。</li>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>配賦仕訳の絞り込み（cost_allocation）は法人スタンダードプラン（および旧法人ベーシックプラン）以上で利用可能です。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_cr_two_years?company_id=1&amp;fiscal_year=2019</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_cr_two_years&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1500,\n        &quot;account_item_name&quot;: &quot;[製]期首材料棚卸高&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;期首原材料棚卸&quot;,\n        &quot;last_year_closing_balance&quot;: 25000,\n        &quot;closing_balance&quot;: 100000,\n        &quot;year_on_year&quot;: 400.0\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_cr_two_years',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialCrTwoYearsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?':
          "'partner' | 'item' | 'section' | 'account_item' | 'segment_1_tag' | 'segment_2_tag' | 'segment_3_tag'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'cost_allocation?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_cr_three_years',
    describeRoute({
      tags: ['Trial balance'],
      summary: '製造原価報告書(３期間比較)の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の製造原価報告書(３期間比較)を取得します。当年度・前年度・前々年度の期末残高を並べて比較し、前年比を確認する用途に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>two_years_before_closing_balance : 前々年度期末残高（円）</p></li>\n  <li><p>last_year_closing_balance : 前年度期末残高（円）</p></li>\n  <li><p>closing_balance : 当年度期末残高（円）</p></li>\n  <li><p>year_on_year : 前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>対象の会計年度で製造業向け機能を使用する設定になっている必要があります。無効の場合はエラー（400）になります。</li>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>配賦仕訳の絞り込み（cost_allocation）は法人スタンダードプラン（および旧法人ベーシックプラン）以上で利用可能です。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_cr_three_years?company_id=1&amp;fiscal_year=2019</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_cr_three_years&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1500,\n        &quot;account_item_name&quot;: &quot;[製]期首材料棚卸高&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;期首原材料棚卸&quot;,\n        &quot;two_years_before_closing_balance&quot;: 50000,\n        &quot;last_year_closing_balance&quot;: 25000,\n        &quot;closing_balance&quot;: 100000,\n        &quot;year_on_year&quot;: 400.0\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_cr_three_years',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialCrThreeYearsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?':
          "'partner' | 'item' | 'section' | 'account_item' | 'segment_1_tag' | 'segment_2_tag' | 'segment_3_tag'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'cost_allocation?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_cr_sections',
    describeRoute({
      tags: ['Trial balance'],
      summary: '製造原価報告書(部門比較)の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の製造原価報告書(部門比較)を取得します。指定した部門（最大5つ）ごとの期末残高を並べて比較する用途に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>closing_balance : 期末残高（円。行直下の値は比較対象に指定した部門の合計、sections 配下の値は各部門の金額）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>対象の会計年度で製造業向け機能を使用する設定になっている必要があります。無効の場合はエラー（400）になります。</li>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>配賦仕訳の絞り込み（cost_allocation）は法人スタンダードプラン（および旧法人ベーシックプラン）以上で利用可能です。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_cr_sections?company_id=1&amp;section_ids=1,2,3&amp;fiscal_year=2019</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_cr_sections&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;section_ids&quot;: &quot;1,2,3&quot;,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1500,\n        &quot;account_item_name&quot;: &quot;[製]期首材料棚卸高&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;期首原材料棚卸&quot;,\n        &quot;closing_balance&quot;: 600000,\n        &quot;sections&quot;: [\n          {\n            &quot;id&quot;: 1,\n            &quot;name&quot;: &quot;営業部&quot;,\n            &quot;closing_balance&quot;: 100000\n          },\n          {\n            &quot;id&quot;: 2,\n            &quot;name&quot;: &quot;広報部&quot;,\n            &quot;closing_balance&quot;: 200000\n          },\n          {\n            &quot;id&quot;: 3,\n            &quot;name&quot;: &quot;人事部&quot;,\n            &quot;closing_balance&quot;: 300000\n          }\n        ]\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_cr_sections',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialCrSectionsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        section_ids: 'string',
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?':
          "'partner' | 'item' | 'account_item' | 'segment_1_tag' | 'segment_2_tag' | 'segment_3_tag'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'cost_allocation?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_cr_segment_1_tags',
    describeRoute({
      tags: ['Trial balance'],
      summary: '製造原価報告書(セグメント１比較)の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の製造原価報告書(セグメント1比較)を取得します。指定したセグメント1タグ（最大5つ）ごとの期末残高を並べて比較する用途に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>closing_balance : 期末残高（円。行直下の値は比較対象に指定したセグメント1タグの合計、segment_1_tags 配下の値は各タグの金額）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>対象の会計年度で製造業向け機能を使用する設定になっている必要があります。無効の場合はエラー（400）になります。</li>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>配賦仕訳の絞り込み（cost_allocation）は法人スタンダードプラン（および旧法人ベーシックプラン）以上で利用可能です。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_cr_segment_1_tags?company_id=1&amp;segment_1_tag_ids=1,2,3&amp;fiscal_year=2019</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_cr_segment_1_tags&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;segment_1_tag_ids&quot;: &quot;1,2,3&quot;,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1500,\n        &quot;account_item_name&quot;: &quot;[製]期首材料棚卸高&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;期首原材料棚卸&quot;,\n        &quot;closing_balance&quot;: 600000,\n        &quot;segment_1_tags&quot;: [\n          {\n            &quot;id&quot;: 1,\n            &quot;name&quot;: &quot;プロジェクトA&quot;,\n            &quot;closing_balance&quot;: 100000\n          },\n          {\n            &quot;id&quot;: 2,\n            &quot;name&quot;: &quot;プロジェクトB&quot;,\n            &quot;closing_balance&quot;: 200000\n          },\n          {\n            &quot;id&quot;: 3,\n            &quot;name&quot;: &quot;プロジェクトC&quot;,\n            &quot;closing_balance&quot;: 300000\n          }\n        ]\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_cr_segment_1_tags',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialCrSegment1TagsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        segment_1_tag_ids: 'string',
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?': "'partner' | 'item' | 'section' | 'account_item'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'cost_allocation?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_cr_segment_2_tags',
    describeRoute({
      tags: ['Trial balance'],
      summary: '製造原価報告書(セグメント２比較)の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の製造原価報告書(セグメント2比較)を取得します。指定したセグメント2タグ（最大5つ）ごとの期末残高を並べて比較する用途に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>closing_balance : 期末残高（円。行直下の値は比較対象に指定したセグメント2タグの合計、segment_2_tags 配下の値は各タグの金額）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>対象の会計年度で製造業向け機能を使用する設定になっている必要があります。無効の場合はエラー（400）になります。</li>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>配賦仕訳の絞り込み（cost_allocation）は法人スタンダードプラン（および旧法人ベーシックプラン）以上で利用可能です。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_cr_segment_2_tags?company_id=1&amp;segment_2_tag_ids=1,2,3&amp;fiscal_year=2019</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_cr_segment_2_tags&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;segment_2_tag_ids&quot;: &quot;1,2,3&quot;,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1500,\n        &quot;account_item_name&quot;: &quot;[製]期首材料棚卸高&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;期首原材料棚卸&quot;,\n        &quot;closing_balance&quot;: 600000,\n        &quot;segment_2_tags&quot;: [\n          {\n            &quot;id&quot;: 1,\n            &quot;name&quot;: &quot;プロジェクトA&quot;,\n            &quot;closing_balance&quot;: 100000\n          },\n          {\n            &quot;id&quot;: 2,\n            &quot;name&quot;: &quot;プロジェクトB&quot;,\n            &quot;closing_balance&quot;: 200000\n          },\n          {\n            &quot;id&quot;: 3,\n            &quot;name&quot;: &quot;プロジェクトC&quot;,\n            &quot;closing_balance&quot;: 300000\n          }\n        ]\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_cr_segment_2_tags',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialCrSegment2TagsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        segment_2_tag_ids: 'string',
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?': "'partner' | 'item' | 'section' | 'account_item'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'cost_allocation?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/trial_cr_segment_3_tags',
    describeRoute({
      tags: ['Trial balance'],
      summary: '製造原価報告書(セグメント３比較)の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の製造原価報告書(セグメント3比較)を取得します。指定したセグメント3タグ（最大5つ）ごとの期末残高を並べて比較する用途に利用できます。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li><p>created_at : 作成日時（ISO 8601, JST）</p></li>\n  <li><p>account_item_name : 勘定科目名</p></li>\n  <li><p>hierarchy_level : 階層レベル（1が最上位、値が大きいほど深い階層）</p></li>\n  <li><p>parent_account_category_name : 上位勘定科目カテゴリー名</p></li>\n  <li><p>closing_balance : 期末残高（円。行直下の値は比較対象に指定したセグメント3タグの合計、segment_3_tags 配下の値は各タグの金額）</p></li>\n</ul>\n\n<h2 id="_3">注意点</h2>\n<ul>\n  <li>対象の会計年度で製造業向け機能を使用する設定になっている必要があります。無効の場合はエラー（400）になります。</li>\n  <li>会計年度が指定されない場合、現在の会計年度がデフォルトとなります。</li>\n  <li>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</li>\n  <li>配賦仕訳の絞り込み（cost_allocation）は法人スタンダードプラン（および旧法人ベーシックプラン）以上で利用可能です。</li>\n  <li>partner_codeとpartner_idは同時に指定することはできません。</li>\n  <li>start_date / end_date を指定した場合、以下を同時に指定することはできません。\n  <ul>\n    <li>fiscal_year</li>\n    <li>start_month</li>\n    <li>end_month</li>\n  </ul>\n  </li>\n  <li>0を指定すると未選択で絞り込めます\n  <ul>\n    <li>partner_idに0を指定して絞り込んだ場合\n    <ul>\n      <li>取引先が設定されていない取引、振替伝票の金額がレスポンスに返却されます</li>\n    </ul>\n    </li>\n  </ul>\n  </li>\n</ul>\n\n<h2 id="_4">レスポンスの例</h2>\n<blockquote>\n<p>GET https://api.freee.co.jp/api/1/reports/trial_cr_segment_3_tags?company_id=1&amp;segment_3_tag_ids=1,2,3&amp;fiscal_year=2019</p>\n</blockquote>\n\n<pre><code>{\n  &quot;trial_cr_segment_3_tags&quot;: {\n    &quot;company_id&quot;: 1,\n    &quot;segment_3_tag_ids&quot;: &quot;1,2,3&quot;,\n    &quot;fiscal_year&quot;: 2019,\n    &quot;created_at&quot;: &quot;2019-12-17T12:00:50+09:00&quot;,\n    &quot;balances&quot;: [\n      {\n        &quot;account_item_id&quot;: 1500,\n        &quot;account_item_name&quot;: &quot;[製]期首材料棚卸高&quot;,\n        &quot;hierarchy_level&quot;: 2,\n        &quot;account_category_name&quot;: &quot;期首原材料棚卸&quot;,\n        &quot;closing_balance&quot;: 600000,\n        &quot;segment_3_tags&quot;: [\n          {\n            &quot;id&quot;: 1,\n            &quot;name&quot;: &quot;プロジェクトA&quot;,\n            &quot;closing_balance&quot;: 100000\n          },\n          {\n            &quot;id&quot;: 2,\n            &quot;name&quot;: &quot;プロジェクトB&quot;,\n            &quot;closing_balance&quot;: 200000\n          },\n          {\n            &quot;id&quot;: 3,\n            &quot;name&quot;: &quot;プロジェクトC&quot;,\n            &quot;closing_balance&quot;: 300000\n          }\n        ]\n      }\n    ]\n  },\n  &quot;up_to_date&quot;: true\n}</code></pre>\n',
      operationId: 'get_trial_cr_segment_3_tags',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TrialCrSegment3TagsResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '429': {
          description: '',
          content: { 'application/json': { schema: resolver(TooManyRequestsErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        segment_3_tag_ids: 'string',
        'fiscal_year?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'start_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'end_month?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 12n || ctx.mustBe('at most 12')),
        'start_date?': 'string',
        'end_date?': 'string',
        'account_item_display_type?': "'account_item' | 'group'",
        'breakdown_display_type?': "'partner' | 'item' | 'section' | 'account_item'",
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_code?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'adjustment?': "'only' | 'without'",
        'cost_allocation?': "'only' | 'without'",
        'approval_flow_status?': "'without_in_progress' | 'all'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/reports/general_ledgers',
    describeRoute({
      tags: ['General ledgers'],
      summary: '総勘定元帳一覧の取得（β版）',
      description:
        '<h2 id="">概要</h2>\n<p>指定した事業所の総勘定元帳一覧を取得する</p>\n<br>\n※このAPIはβ版として提供しています。\n<ul>\n  <li>このAPIは法人アドバンスプラン（および旧法人プロフェッショナルプラン）・法人エンタープライズプランに加入している事業所のみが利用できます。</li>\n  <li>利用状況によって事前の告知なく提供プラン・コール数の上限を変更する可能性があります。</li>\n  <li>他エンドポイントと比べてレスポンスタイムが遅い場合があります。</li>\n</ul>',
      operationId: 'get_general_ledgers',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(GeneralLedgersResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '503': {
          description: '',
          content: { 'application/json': { schema: resolver(ServiceUnavailableErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'account_item_name?': 'string',
        'tax_name?': type.enumerated(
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
        ),
        'tax_rate?': type.enumerated(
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
        ),
        'adjustment?': "'only' | 'without'",
        'cost_allocation?': "'only' | 'without'",
        'partner_name?': 'string',
        'item_name?': 'string',
        'section_name?': 'string',
        'tag_name?': 'string',
        'segment_tag_1_name?': 'string',
        'segment_tag_2_name?': 'string',
        'segment_tag_3_name?': 'string',
        'approval_flow_status?': "'all' | 'without_in_progress'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/receipts',
    describeRoute({
      tags: ['Receipts'],
      summary: 'ファイルボックス（証憑ファイル）一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所のファイルボックス（証憑ファイル）一覧を取得する</p>\n<p>アップロード日（start_date〜end_date）の期間を指定して取得します。ファイルの実体（バイナリ）は本APIでは取得できないため、ファイルボックス（証憑ファイル）のダウンロードAPI（GET /api/1/receipts/{id}/download）を利用してください。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>一度に取得できる件数は最大3000件です（デフォルト: 50件）。それを超えるファイルを取得する場合は、offsetとlimitを利用してページングしてください。</li>\n</ul>',
      operationId: 'get_receipts',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(type({ receipts: type(ReceiptSchema).array() })),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        start_date: 'string',
        end_date: 'string',
        'user_name?': 'string',
        'number?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'comment_type?': "'posted' | 'raised' | 'resolved'",
        'comment_important?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'category?':
          "'all' | 'without_deal' | 'with_expense_application_line' | 'with_deal' | 'ignored'",
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 3000n || ctx.mustBe('at most 3000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/receipts',
    describeRoute({
      tags: ['Receipts'],
      summary: 'ファイルボックス（証憑ファイル）のアップロード',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>ファイルボックス（証憑ファイル）をアップロードする</p>\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>リクエストヘッダーの Content-Type は、multipart/form-dataにのみ対応しています。</li>\n  <li>インボイス制度適格請求書発行事業者登録番号はOCR解析結果が採用されます。OCR解析結果を確認する場合は、Web画面にてご確認ください。上書きする場合は、ファイルボックス（証憑ファイル）の更新APIをご利用ください。</li>\n  <li>以下の制限を満たさない場合アップロードに失敗します。</li>\n  <ul>\n      <li>ファイルサイズの制限： 64MBまで</li>\n      <li>月間アップロード容量の制限： 月間合計10GBまで</li>\n      <li>1分間あたりのアップロード数制限： 300ファイルまで</li>\n      <li>プランによる月間アップロード数の制限： 以下のリンクからご確認ください</li>\n      <ul>\n          <li>\n              <a href="https://support.freee.co.jp/hc/ja/articles/213726523--%E5%80%8B%E4%BA%BA-freee%E4%BC%9A%E8%A8%88%E3%81%AE%E3%83%97%E3%83%A9%E3%83%B3%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6" target="_blank">【個人】freee会計のプランについて</a>\n          </li>\n          <li>\n              <a href="https://support.freee.co.jp/hc/ja/articles/27975180546713--%E6%B3%95%E4%BA%BA-freee%E4%BC%9A%E8%A8%88%E3%81%AE%E3%83%97%E3%83%A9%E3%83%B3%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-2024%E5%B9%B47%E6%9C%88%E4%BB%A5%E9%99%8D" target="_blank">【法人】freee会計のプランについて（2024年7月以降）</a>\n          </li>\n      </ul>\n  </ul>\n</ul>',
      operationId: 'create_receipt',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(ReceiptResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('メモ (255文字以内)'),
        receipt: type('File').describe(
          '証憑ファイル（multipart/form-dataのファイルパートとして送信します）',
        ),
        'receipt_metadatum_partner_name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            '発行元。本APIではmultipart/form-dataで送信するため、更新APIと異なりreceipt_metadatum_のプレフィックスが付いたフラットなキー名で指定します。',
          ),
        'receipt_metadatum_issue_date?': type('string | null').describe('発行日 (yyyy-mm-dd)'),
        'receipt_metadatum_amount?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= -999999999999n || ctx.mustBe('at least -999999999999'))
              .narrow((data, ctx) => data <= 999999999999n || ctx.mustBe('at most 999999999999')),
          )
            .or('null')
            .describe('金額（円）'),
        ),
        'qualified_invoice?': type("'qualified' | 'not_qualified' | 'unselected'").describe(
          '適格請求書等（qualified: 該当する、not_qualified: 該当しない、unselected: 未選択）。未指定の場合はOCR解析結果が採用されます。',
        ),
        'document_type?': type("'receipt' | 'invoice' | 'other'").describe(
          '書類の種類（receipt: 領収書、invoice: 請求書、other: その他）。未指定の場合はOCR解析結果が採用されます。',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/receipts/:id',
    describeRoute({
      tags: ['Receipts'],
      summary: 'ファイルボックス（証憑ファイル）の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所のファイルボックス（証憑ファイル）を取得する</p>\n<p>ファイルの実体（バイナリ）は本APIでは取得できないため、ファイルボックス（証憑ファイル）のダウンロードAPI（GET /api/1/receipts/{id}/download）を利用してください。</p>',
      operationId: 'get_receipt',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ReceiptResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/receipts/:id',
    describeRoute({
      tags: ['Receipts'],
      summary: 'ファイルボックス（証憑ファイル）の更新',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>ファイルボックス（証憑ファイル）を更新する</p>\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIでは、証憑ファイルの再アップロードはできません。</li>\n  <li>リクエストボディに含めたフィールドのみが更新されます。含めなかったフィールドの値は変更されません。</li>\n</ul>',
      operationId: 'update_receipt',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ReceiptResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', ReceiptUpdateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('メモ (255文字以内)'),
        'receipt_metadatum?': type({
          'partner_name?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          )
            .or('null')
            .describe('発行元'),
          'issue_date?': type('string | null').describe('発行日 (yyyy-mm-dd)'),
          'amount?': type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow(
                  (data, ctx) => data >= -999999999999n || ctx.mustBe('at least -999999999999'),
                )
                .narrow((data, ctx) => data <= 999999999999n || ctx.mustBe('at most 999999999999')),
            )
              .or('null')
              .describe('金額（円）'),
          ),
        }).describe('電子帳簿保存法の検索要件に対応するメタデータ（発行元・発行日・金額）'),
        'qualified_invoice?': type("'qualified' | 'not_qualified' | 'unselected'").describe(
          '適格請求書等（qualified: 該当する、not_qualified: 該当しない、unselected: 未選択）',
        ),
        'invoice_registration_number?': type('string')
          .and(/^T?[1-9][0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 13 || ctx.mustBe('at least 13 characters'))
          .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
          .describe(
            'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の14桁の文字列。先頭のTは省略可能です（省略した場合もT付きの登録番号として登録され、レスポンスではT付きの14桁で返ります）\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
          ),
        'document_type?': type("'receipt' | 'invoice' | 'other'").describe(
          '書類の種類（receipt: 領収書、invoice: 請求書、other: その他）',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/receipts/:id',
    describeRoute({
      tags: ['Receipts'],
      summary: 'ファイルボックス（証憑ファイル）の削除',
      description: '\n<h2 id="_1">概要</h2>\n\n<p>ファイルボックス（証憑ファイル）を削除する</p>',
      operationId: 'destroy_receipt',
      responses: {
        '204': { description: '', content: {} },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/receipts/:id/download',
    describeRoute({
      tags: ['Receipts'],
      summary: 'ファイルボックス（証憑ファイル）のダウンロード',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所のファイルボックス（証憑ファイル）をダウンロードする</p>\n<p>レスポンスのContent-Typeは、アップロードされたファイルの形式（ファイルボックス（証憑ファイル）の取得APIで返るmime_type）に応じて返ります。</p>',
      operationId: 'download_receipt',
      responses: {
        '200': { description: '', content: { '*/*': { schema: resolver(type('File')) } } },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/expense_applications',
    describeRoute({
      tags: ['Expense applications'],
      summary: '経費申請一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の経費申請一覧を取得する</p>\n\n<p>経費精算APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-expense-applications" target="_blank">freee会計経費精算APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIでは、経費申請の一覧を取得することができます。</li>\n</ul>',
      operationId: 'get_expense_applications',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(ExpenseApplicationsIndexResponseSchema) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'status?':
          "'draft' | 'in_progress' | 'approved' | 'rejected' | 'feedback' | 'unsettled' | 'settled'",
        'payroll_attached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start_transaction_date?': 'string',
        'end_transaction_date?': 'string',
        'application_number?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'title?': type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'start_issue_date?': 'string',
        'end_issue_date?': 'string',
        'applicant_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'approver_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'min_amount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647')),
        'max_amount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/expense_applications',
    describeRoute({
      tags: ['Expense applications'],
      summary: '経費申請の作成',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の経費申請を作成する</p>\n\n<p>経費精算APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-expense-applications" target="_blank">freee会計経費精算APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>\n    申請ステータス(下書き、申請中)の指定と変更、及び承認操作（承認する、却下する、申請者へ差し戻す、特権承認する、承認済み・却下済みを取り消す）は以下を参考にして行ってください。\n    <ul>\n      <li>\n        承認操作は申請ステータスが申請中、承認済み、却下のものだけが対象です。\n        <ul>\n          <li>\n            初回申請の場合\n            <ul><li>申請の作成（POST）</li></ul>\n          </li>\n          <li>\n            作成済みの申請の申請ステータス変更・更新する場合\n            <ul><li>申請の更新（PUT）</li></ul>\n          </li>\n          <li>\n            申請中、承認済み、却下の申請の承認操作を行う場合\n            <ul><li>承認操作の実行（POST）</li></ul>\n          </li>\n        </ul>\n      </li>\n      <li>申請の削除（DELETE）が可能なのは申請ステータスが下書き、差戻しの場合のみです</li>\n    </ul>\n  </li>\n  <li>\n    承認者の指定に部門役職データ連携を活用した、以下のいずれかの承認ステップを含む申請経路にも対応しています。\n    <ul>\n      <li>役職指定（申請者の所属部門）</li>\n      <li>役職指定（申請時に部門指定）</li>\n      <li>部門および役職指定</li>\n    </ul>\n    申請者がどの所属部門として申請するかは applicant_group_id で指定します。申請者が複数の部門に所属している場合は必須です。1段階目の承認ステップが部門選択型の場合は approval_flow_group_id を指定してください。\n  </li>\n  <li>申請時には、申請タイトル(title)に加え、項目行については金額(amount)、日付(transaction_date)、内容(description)が必須項目となります。申請時の業務効率化のため、API入力をお勧めします。</li>\n  <li>本APIは駅すぱあと連携 (出発駅と到着駅から金額を自動入力する機能)には非対応です。駅すぱあと連携を使用した経費申請は作成できません。</li>\n  <li>\n    明細行ごとに部門・メモタグ・セグメントを設定するには、明細行のtag_assignmentにline（明細に個別付与）を指定し、明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定してください。\n    tag_assignmentを指定しない明細行には、申請全体のsection_id・tag_ids・segment_1〜3_tag_idが適用されます（application: 申請全体に付与）。\n  </li>\n  <li>本APIは条件分岐を含む申請経路にも対応しています。</li>\n</ul>',
      operationId: 'create_expense_application',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(ExpenseApplicationResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', ExpenseApplicationCreateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        title: type('string')
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('申請タイトル (250文字以内)'),
        'issue_date?': type('string').describe(
          '申請日 (yyyy-mm-dd)<br>\n指定しない場合は当日の日付が登録されます。\n',
        ),
        'description?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('備考 (10000文字以内)'),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('部門ID'),
        'tag_ids?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
            ).array(),
          )
          .describe('メモタグID'),
        'purchase_lines?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'receipt_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('ファイルボックス（証憑ファイル）ID'),
                transaction_date: type('string').describe('発生日(yyyy-mm-dd)'),
                'sub_receipt_ids?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                    ).array(),
                  )
                  .describe(
                    '補足資料（配列）\n  receipt_id（証憑ファイル）を指定してください。\n  receipt_id（証憑ファイル）は5個まで指定できます',
                  ),
                'use_currency?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    '外貨を利用するか<br>\ntrueを指定する場合は、expense_application_purchase_line_currencyも指定してください。事業所の外貨利用設定が無効な場合は400エラーになります。<br>',
                  ),
                'expense_application_purchase_line_currency?': type({
                  'currency_id?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                    .describe(
                      '通貨ID。事業所で利用可能な通貨を指定します。存在しない通貨IDを指定すると400エラーになります。',
                    ),
                  'currency_code?': type('string').describe(
                    '通貨コード（ISO 4217）。currency_idの通貨コードと一致しない場合は400エラーになります。',
                  ),
                  'exchange_rate?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .describe(
                      '為替レート（小数点以下4桁まで）。5桁以上を指定すると400エラーになります。',
                    ),
                }).describe('申請行の通貨情報<br>\nuse_currencyにtrueを指定した場合に有効です。'),
                'expense_application_lines?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'description?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
                          )
                          .describe('内容 (250文字以内)'),
                        'amount?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .narrow(
                            (data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'),
                          )
                          .describe(
                            '金額（円）<br>\nuse_currency・exchange_rate・currency_amountをすべて指定した場合は省略できます。省略した場合は、外貨額と為替レートからサーバーが円換算した金額を設定します。指定した場合は、換算額と異なっていても指定した金額がそのまま保存されます（カード手数料などで換算額と実際の申請金額が異なる場合は、実際の金額を指定してください）。<br>\n上記を指定しない場合は、金額を指定してください。',
                          ),
                        'expense_application_line_template_id?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                          .describe(
                            '経費科目ID<br>\n申請時（draftにfalseを指定した時）は、経費科目の利用可能範囲（部門・申請者）により、section_idの部門と申請者で利用できない経費科目を指定すると400エラーになります。下書きでは利用可否を検証しません。<br>\n利用可能な経費科目は、経費科目一覧APIのsection_ids[]に部門IDを指定して取得してください。',
                          ),
                        'expense_application_line_currency_amount?': type({
                          'currency_amount?': type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            })
                            .describe(
                              '外貨額（小数点以下4桁まで）。5桁以上を指定すると400エラーになります。',
                            ),
                        }).describe(
                          '明細行の外貨額<br>\n申請行でuse_currencyにtrueを指定した場合に有効です。<br>\n外貨額と為替レートから円換算した金額は、amountを省略した場合にamountへ設定されます。amountを指定した場合も、円換算した金額はレスポンスのsystem_calc_amountとして返ります。円換算時の端数は、事業所の経費精算設定の端数処理に従います。',
                        ),
                        'custom_values?': type('unknown')
                          .pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                key: type('string')
                                  .and(/^[a-z][a-z0-9_]*$/)
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                                  )
                                  .describe(
                                    'カスタム申請項目のキー。経費科目APIのカスタム申請項目が返すkeyを指定します。<br>\n明細行の経費科目に存在しないキーを指定した場合は400エラーになります。',
                                  ),
                                type: type(
                                  "'single_line_string' | 'multi_line_string' | 'date' | 'date_range' | 'datetime' | 'pulldown' | 'radio_button' | 'checkbox' | 'number'",
                                ).describe(
                                  'カスタム申請項目の入力形式<br>\n経費科目に登録されているカスタム申請項目の入力形式と一致しない場合は400エラーになります。',
                                ),
                                'value?': type('unknown | null').describe(
                                  'カスタム申請項目の値。typeによって指定できる形式が変わります。<br>\n<ul>\n  <li>single_line_string: 文字列 (255文字以内)</li>\n  <li>multi_line_string: 文字列 (10000文字以内)</li>\n  <li>date: 文字列 (yyyy-mm-dd)</li>\n  <li>date_range: start_date（開始日 yyyy-mm-dd）とend_date（終了日 yyyy-mm-dd）を持つオブジェクト</li>\n  <li>datetime: 文字列 (yyyy-mm-dd hh:mm)</li>\n  <li>pulldown: 文字列。カスタム申請項目の選択肢のいずれか</li>\n  <li>radio_button: 文字列。カスタム申請項目の選択肢のいずれか</li>\n  <li>checkbox: 文字列の配列。カスタム申請項目の選択肢のうち選択されたもの</li>\n  <li>number: 数値 (10桁以内、小数3桁まで)</li>\n</ul>\nnullまたは未指定の場合は未入力として扱います。入力設定が必須のカスタム申請項目を未入力で申請すると400エラーになります。',
                                ),
                              }),
                            ).array(),
                          )
                          .describe(
                            'カスタム申請項目の値一覧（配列）<br>\n経費科目に設定されたカスタム申請項目に対する入力値を指定します。カスタム申請項目の一覧は経費科目APIから取得してください。<br>\n金額の自動計算が設定された経費科目では、custom_valuesから計算した金額とamountが一致しない場合は400エラーになります（サーバー側の計算結果でamountを上書きすることはありません）。',
                          ),
                        'tag_assignment?': type('string | null').describe(
                          '明細行の部門・メモタグ・セグメントの付与先<br>\n<ul>\n  <li>application: 申請全体に付与（画面の「申請全体に合わせる」）。申請全体のsection_id・tag_ids・segment_1〜3_tag_idを明細行に適用します。明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定しても無視します。</li>\n  <li>line: 明細に個別付与（画面の「個別付与」）。明細行のsection_id・tag_ids・segment_1〜3_tag_idを明細行に設定します。</li>\n</ul>\n未指定またはnullの場合は申請全体に付与（application）として作成します。<br>\n明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定する場合は、lineを指定してください。tag_assignmentを指定せずにこれらを指定すると400エラーになります。<br>\n上記以外の値を指定すると400エラーになります。',
                        ),
                        'section_id?': type('unknown').pipe(
                          (data) => (data === 'null' ? null : data),
                          type(
                            type('string')
                              .pipe((data, ctx) =>
                                /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                  ctx.mustBe('an int64'),
                              )
                              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                          )
                            .or('null')
                            .describe(
                              '明細行の部門ID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合は部門なしになります。<br>\n存在しない部門や、申請者が利用できない部門を指定すると400エラーになります。',
                            ),
                        ),
                        'tag_ids?': type('unknown')
                          .pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type('string')
                                .pipe((data, ctx) =>
                                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    (data >= -9223372036854775808n &&
                                      data <= 9223372036854775807n) ||
                                    ctx.mustBe('an int64'),
                                )
                                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                            ).array(),
                          )
                          .describe(
                            '明細行のメモタグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定の場合はメモタグなしになります。<br>\n存在しないメモタグを指定すると400エラーになります。',
                          ),
                        'segment_1_tag_id?': type('unknown').pipe(
                          (data) => (data === 'null' ? null : data),
                          type(
                            type('string')
                              .pipe((data, ctx) =>
                                /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                  ctx.mustBe('an int64'),
                              )
                              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                          )
                            .or('null')
                            .describe(
                              '明細行のセグメント１タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント１タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント１が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                            ),
                        ),
                        'segment_2_tag_id?': type('unknown').pipe(
                          (data) => (data === 'null' ? null : data),
                          type(
                            type('string')
                              .pipe((data, ctx) =>
                                /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                  ctx.mustBe('an int64'),
                              )
                              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                          )
                            .or('null')
                            .describe(
                              '明細行のセグメント２タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント２タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント２が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                            ),
                        ),
                        'segment_3_tag_id?': type('unknown').pipe(
                          (data) => (data === 'null' ? null : data),
                          type(
                            type('string')
                              .pipe((data, ctx) =>
                                /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                  ctx.mustBe('an int64'),
                              )
                              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                          )
                            .or('null')
                            .describe(
                              '明細行のセグメント３タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント３タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント３が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                            ),
                        ),
                      }),
                    ).array(),
                  )
                  .describe('明細行一覧（配列）'),
              }),
            ).array(),
          )
          .describe('経費申請の申請行一覧（配列）'),
        'approval_flow_route_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '申請経路ID<br>\n<ul>\n    <li>経費申請のステータスを申請中として作成する場合は、必ず指定してください。</li>\n    <li>指定する申請経路IDは、申請経路APIを利用して取得してください。</li>\n    <li>\n        未指定の場合は、基本経路を設定している事業所では基本経路が、基本経路を設定していない事業所では利用可能な申請経路の中から最初の申請経路が自動的に使用されます。\n        <ul>\n           <li>意図しない申請経路を持った経費申請の作成を防ぐために、使用する申請経路IDを指定することを推奨します。</li>\n        </ul>\n    </li>\n    <li>\n        法人スタータープラン、法人スタンダードプラン（および旧法人ベーシックプラン）の事業所では以下のデフォルトで用意された申請経路のみ指定できます\n        <ul>\n        <li>指定なし</li>\n        <li>承認者を指定</li>\n        </ul>\n    </li>\n</ul>\n',
          ),
        'approver_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '承認者のユーザーID<br>\n「承認者を指定」の経路を申請経路として使用する場合に指定してください。<br>\n指定する承認者のユーザーIDは、申請経路APIを利用して取得してください。\n',
          ),
        'applicant_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
            ),
        ),
        'approval_flow_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
            ),
        ),
        'draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '経費申請のステータス<br>\nfalseを指定した時は申請中（in_progress）で経費申請を作成します。<br>\ntrueを指定した時は下書き（draft）で経費申請を作成します。<br>\n未指定の時は下書きとみなして経費申請を作成します。\n',
          ),
        'parent_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '親申請ID(法人アドバンスプラン（および旧法人プロフェッショナルプラン）, 法人エンタープライズプラン)<br>\n<ul>\n  <li>承認済みの既存各種申請IDのみ指定可能です。</li>\n  <li>各種申請一覧APIを利用して取得してください。</li>\n  <li>親申請の種別を購買申請にする場合は parent_type に PurchaseRequest を指定してください。</li>\n</ul>\n',
          ),
        'parent_type?': type('string').describe(
          '親申請の種別 (parent_id を指定した場合のみ有効)<br>\n<ul>\n  <li>ApprovalRequest: 各種申請 (parent_type 未指定時のデフォルト)</li>\n  <li>PurchaseRequest: 購買申請</li>\n</ul>\n上記以外の値を指定するとバリデーションエラーになります。\n',
        ),
        'segment_1_tag_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'セグメント１タグID<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
          ),
        'segment_2_tag_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'セグメント２タグID<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
          ),
        'segment_3_tag_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'セグメント３タグID<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/expense_applications/:id',
    describeRoute({
      tags: ['Expense applications'],
      summary: '経費申請詳細の取得',
      description:
        '\n<h2 id="">概要</h2>\n\n<p>指定した事業所の経費申請を取得する</p>\n\n<p>経費精算APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-expense-applications" target="_blank">freee会計経費精算APIの使い方</a>をご参照ください</p>',
      operationId: 'get_expense_application',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ExpenseApplicationResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/expense_applications/:id',
    describeRoute({
      tags: ['Expense applications'],
      summary: '経費申請の更新',
      description:
        '\n<h2 id="">概要</h2>\n\n<p>指定した事業所の経費申請を更新する</p>\n\n<p>経費精算APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-expense-applications" target="_blank">freee会計経費精算APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIでは、経費申請を更新することができます。</li>\n  <li>本APIでは、status(申請ステータス): draft:下書き, feedback:差戻しのみ更新可能です。</li>\n  <li>\n    申請ステータス(下書き、申請中)の指定と変更、及び承認操作（承認する、却下する、申請者へ差し戻す、特権承認する、承認済み・却下済みを取り消す）は以下を参考にして行ってください。\n    <ul>\n      <li>\n        承認操作は申請ステータスが申請中、承認済み、却下のものだけが対象です。\n        <ul>\n          <li>\n            初回申請の場合\n            <ul><li>申請の作成（POST）</li></ul>\n          </li>\n          <li>\n            作成済みの申請の申請ステータス変更・更新する場合\n            <ul><li>申請の更新（PUT）</li></ul>\n          </li>\n          <li>\n            申請中、承認済み、却下の申請の承認操作を行う場合\n            <ul><li>承認操作の実行（POST）</li></ul>\n          </li>\n        </ul>\n      </li>\n      <li>申請の削除（DELETE）が可能なのは申請ステータスが下書き、差戻しの場合のみです</li>\n    </ul>\n  </li>\n  <li>\n    承認者の指定に部門役職データ連携を活用した、以下のいずれかの承認ステップを含む申請経路にも対応しています。\n    <ul>\n      <li>役職指定（申請者の所属部門）</li>\n      <li>役職指定（申請時に部門指定）</li>\n      <li>部門および役職指定</li>\n    </ul>\n    申請者がどの所属部門として申請するかは applicant_group_id で指定します。申請者が複数の部門に所属している場合は必須です。1段階目の承認ステップが部門選択型の場合は approval_flow_group_id を指定してください。\n  </li>\n  <li>申請時には、申請タイトル(title)に加え、項目行については金額(amount)、日付(transaction_date)、内容(description)が必須項目となります。申請時の業務効率化のため、API入力をお勧めします。</li>\n  <li>本APIは駅すぱあと連携 (出発駅と到着駅から金額を自動入力する機能)には非対応です。駅すぱあと連携を使用した経費申請は更新できません。</li>\n  <li>\n    部門・メモタグ・セグメントの更新について\n    <ul>\n      <li>申請全体のsection_id・tag_ids・segment_1〜3_tag_idは、指定した内容で置き換えられます。未指定の項目は削除され、tag_assignmentがapplication（申請全体に付与）の明細行の値も空になります。</li>\n      <li>明細行の部門・メモタグ・セグメントは、明細行のtag_assignmentを指定した場合のみ更新されます。tag_assignmentを指定しない既存の明細行は、部門・メモタグ・セグメントと付与先が変更されません。</li>\n      <li>tag_assignmentにline（明細に個別付与）を指定すると、明細行のsection_id・tag_ids・segment_1〜3_tag_idの内容で置き換えられます。指定しなかった項目は空になります。</li>\n      <li>tag_assignmentにapplication（申請全体に付与）を指定すると、明細に個別付与した値を削除して申請全体の値を適用します。明細行のsection_id・tag_ids・segment_1〜3_tag_idは無視されるため、明細行ごとに値を変えたい場合はlineを指定してください。</li>\n    </ul>\n  </li>\n  <li>本APIは条件分岐を含む申請経路にも対応しています。</li>\n</ul>',
      operationId: 'update_expense_application',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ExpenseApplicationResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', ExpenseApplicationUpdateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        title: type('string')
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('申請タイトル (250文字以内)'),
        'issue_date?': type('string').describe(
          '申請日 (yyyy-mm-dd)<br>\n指定しない場合は当日の日付が登録されます。\n',
        ),
        'description?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('備考 (10000文字以内)'),
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '部門ID<br>\n未指定の場合は部門なしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。',
          ),
        'tag_ids?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
            ).array(),
          )
          .describe(
            'メモタグID<br>\n未指定の場合はメモタグなしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。',
          ),
        'purchase_lines?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    '経費申請の申請行ID: 既存申請行を更新する場合に指定します。IDを指定しない申請行は、新規行として扱われ追加されます。また、purchase_linesに含まれない既存の申請行は削除されます。更新後も残したい行は、必ず経費申請の申請行IDを指定してpurchase_linesに含めてください。',
                  ),
                transaction_date: type('string').describe('発生日(yyyy-mm-dd)'),
                'receipt_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('ファイルボックス（証憑ファイル）ID'),
                'sub_receipt_ids?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                    ).array(),
                  )
                  .describe(
                    '補足資料（配列）\n  receipt_id（証憑ファイル）を指定してください。\n  receipt_id（証憑ファイル）は5個まで指定できます',
                  ),
                'use_currency?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    '外貨を利用するか<br>\ntrueを指定する場合は、expense_application_purchase_line_currencyも指定してください。事業所の外貨利用設定が無効な場合は400エラーになります。<br>\n更新時、use_currencyを省略した場合は既存の外貨情報が保持されます。falseを指定した場合のみ外貨情報が削除されます。<br>',
                  ),
                'expense_application_purchase_line_currency?': type({
                  'currency_id?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                    .describe(
                      '通貨ID。事業所で利用可能な通貨を指定します。存在しない通貨IDを指定すると400エラーになります。',
                    ),
                  'currency_code?': type('string').describe(
                    '通貨コード（ISO 4217）。currency_idの通貨コードと一致しない場合は400エラーになります。',
                  ),
                  'exchange_rate?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .describe(
                      '為替レート（小数点以下4桁まで）。5桁以上を指定すると400エラーになります。',
                    ),
                }).describe('申請行の通貨情報<br>\nuse_currencyにtrueを指定した場合に有効です。'),
                'expense_application_lines?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'id?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                          .describe(
                            '経費申請の明細行ID: 既存明細行を更新する場合に指定します。IDを指定しない明細行は、新規行として扱われ追加されます。また、expense_application_linesに含まれない既存の明細行は削除されます。更新後も残したい行は、必ず経費申請の明細行IDを指定してexpense_application_linesに含めてください。',
                          ),
                        'description?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
                          )
                          .describe('内容 (250文字以内)'),
                        'amount?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .narrow(
                            (data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'),
                          )
                          .describe(
                            '金額（円）<br>\nuse_currency・exchange_rate・currency_amountをすべて指定した場合は省略できます。省略した場合は、外貨額と為替レートからサーバーが円換算した金額を設定します。指定した場合は、換算額と異なっていても指定した金額がそのまま保存されます（カード手数料などで換算額と実際の申請金額が異なる場合は、実際の金額を指定してください）。<br>\n上記を指定しない場合は、金額を指定してください。',
                          ),
                        'expense_application_line_template_id?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                          .describe(
                            '経費科目ID<br>\n申請時（draftにfalseを指定した時）は、経費科目の利用可能範囲（部門・申請者）により、section_idの部門と申請者で利用できない経費科目を指定すると400エラーになります。下書きでは利用可否を検証しません。<br>\n利用可能な経費科目は、経費科目一覧APIのsection_ids[]に部門IDを指定して取得してください。',
                          ),
                        'expense_application_line_currency_amount?': type({
                          'currency_amount?': type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            })
                            .describe(
                              '外貨額（小数点以下4桁まで）。5桁以上を指定すると400エラーになります。',
                            ),
                        }).describe(
                          '明細行の外貨額<br>\n申請行でuse_currencyにtrueを指定した場合に有効です。<br>\n外貨額と為替レートから円換算した金額は、amountを省略した場合にamountへ設定されます。amountを指定した場合も、円換算した金額はレスポンスのsystem_calc_amountとして返ります。円換算時の端数は、事業所の経費精算設定の端数処理に従います。',
                        ),
                        'custom_values?': type('unknown')
                          .pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                key: type('string')
                                  .and(/^[a-z][a-z0-9_]*$/)
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                                  )
                                  .describe(
                                    'カスタム申請項目のキー。経費科目APIのカスタム申請項目が返すkeyを指定します。<br>\n明細行の経費科目に存在しないキーを指定した場合は400エラーになります。',
                                  ),
                                type: type(
                                  "'single_line_string' | 'multi_line_string' | 'date' | 'date_range' | 'datetime' | 'pulldown' | 'radio_button' | 'checkbox' | 'number'",
                                ).describe(
                                  'カスタム申請項目の入力形式<br>\n経費科目に登録されているカスタム申請項目の入力形式と一致しない場合は400エラーになります。',
                                ),
                                'value?': type('unknown | null').describe(
                                  'カスタム申請項目の値。typeによって指定できる形式が変わります。<br>\n<ul>\n  <li>single_line_string: 文字列 (255文字以内)</li>\n  <li>multi_line_string: 文字列 (10000文字以内)</li>\n  <li>date: 文字列 (yyyy-mm-dd)</li>\n  <li>date_range: start_date（開始日 yyyy-mm-dd）とend_date（終了日 yyyy-mm-dd）を持つオブジェクト</li>\n  <li>datetime: 文字列 (yyyy-mm-dd hh:mm)</li>\n  <li>pulldown: 文字列。カスタム申請項目の選択肢のいずれか</li>\n  <li>radio_button: 文字列。カスタム申請項目の選択肢のいずれか</li>\n  <li>checkbox: 文字列の配列。カスタム申請項目の選択肢のうち選択されたもの</li>\n  <li>number: 数値 (10桁以内、小数3桁まで)</li>\n</ul>\nnullまたは未指定の場合は未入力として扱います。入力設定が必須のカスタム申請項目を未入力で申請すると400エラーになります。',
                                ),
                              }),
                            ).array(),
                          )
                          .describe(
                            'カスタム申請項目の値一覧（配列）<br>\n経費科目に設定されたカスタム申請項目に対する入力値を指定します。カスタム申請項目の一覧は経費科目APIから取得してください。<br>\n明細行のカスタム申請項目の値は、指定したcustom_valuesの内容で置き換えられます。custom_valuesに含まれない既存の値は削除されるため、更新後も残したい値は必ずcustom_valuesに含めてください。<br>\n金額の自動計算が設定された経費科目では、custom_valuesから計算した金額とamountが一致しない場合は400エラーになります（サーバー側の計算結果でamountを上書きすることはありません）。',
                          ),
                        'tag_assignment?': type('string | null').describe(
                          '明細行の部門・メモタグ・セグメントの付与先<br>\n<ul>\n  <li>application: 申請全体に付与（画面の「申請全体に合わせる」）。申請全体のsection_id・tag_ids・segment_1〜3_tag_idを明細行に適用します。明細に個別付与した部門・メモタグ・セグメントは削除されます。明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定しても無視します。</li>\n  <li>line: 明細に個別付与（画面の「個別付与」）。明細行の部門・メモタグ・セグメントを、明細行のsection_id・tag_ids・segment_1〜3_tag_idの内容で置き換えます。指定しなかった項目は空になるため、更新後も残したい値は必ず指定してください。</li>\n</ul>\n未指定またはnullの場合、既存の明細行の部門・メモタグ・セグメントと付与先は変更しません（申請全体のsection_id・tag_ids・segment_1〜3_tag_idと異なり、省略しても削除されません）。新規に追加する明細行は申請全体に付与（application）として作成します。<br>\nただし未指定またはnullの場合、経費科目の利用可否は明細行の部門ではなく申請全体のsection_idで判定します。個別付与した明細行で部門の利用制限がある経費科目を使っている場合に申請中（draft: false）にするときは、lineを指定し、明細行のsection_id・tag_ids・segment_1〜3_tag_idも指定してください。<br>\n個別付与した明細行を申請全体に合わせるには、applicationを指定してください。<br>\n明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定する場合は、lineを指定してください。tag_assignmentを指定せずにこれらを指定すると400エラーになります。<br>\n上記以外の値を指定すると400エラーになります。',
                        ),
                        'section_id?': type('unknown').pipe(
                          (data) => (data === 'null' ? null : data),
                          type(
                            type('string')
                              .pipe((data, ctx) =>
                                /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                  ctx.mustBe('an int64'),
                              )
                              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                          )
                            .or('null')
                            .describe(
                              '明細行の部門ID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合は部門なしになります。<br>\n存在しない部門や、申請者が利用できない部門を指定すると400エラーになります。',
                            ),
                        ),
                        'tag_ids?': type('unknown')
                          .pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type('string')
                                .pipe((data, ctx) =>
                                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    (data >= -9223372036854775808n &&
                                      data <= 9223372036854775807n) ||
                                    ctx.mustBe('an int64'),
                                )
                                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                            ).array(),
                          )
                          .describe(
                            '明細行のメモタグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定の場合はメモタグなしになります。<br>\n存在しないメモタグを指定すると400エラーになります。',
                          ),
                        'segment_1_tag_id?': type('unknown').pipe(
                          (data) => (data === 'null' ? null : data),
                          type(
                            type('string')
                              .pipe((data, ctx) =>
                                /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                  ctx.mustBe('an int64'),
                              )
                              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                          )
                            .or('null')
                            .describe(
                              '明細行のセグメント１タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント１タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント１が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                            ),
                        ),
                        'segment_2_tag_id?': type('unknown').pipe(
                          (data) => (data === 'null' ? null : data),
                          type(
                            type('string')
                              .pipe((data, ctx) =>
                                /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                  ctx.mustBe('an int64'),
                              )
                              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                          )
                            .or('null')
                            .describe(
                              '明細行のセグメント２タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント２タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント２が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                            ),
                        ),
                        'segment_3_tag_id?': type('unknown').pipe(
                          (data) => (data === 'null' ? null : data),
                          type(
                            type('string')
                              .pipe((data, ctx) =>
                                /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                  ctx.mustBe('an int64'),
                              )
                              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                          )
                            .or('null')
                            .describe(
                              '明細行のセグメント３タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント３タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント３が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                            ),
                        ),
                      }),
                    ).array(),
                  )
                  .describe('明細行一覧（配列）'),
              }),
            ).array(),
          )
          .describe('経費申請の申請行一覧（配列）'),
        'approval_flow_route_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '申請経路ID<br>\n<ul>\n    <li>経費申請のステータスを申請中として作成する場合は、必ず指定してください。</li>\n    <li>指定する申請経路IDは、申請経路APIを利用して取得してください。</li>\n    <li>\n        未指定の場合は、基本経路を設定している事業所では基本経路が、基本経路を設定していない事業所では利用可能な申請経路の中から最初の申請経路が自動的に使用されます。\n        <ul>\n          <li>意図しない申請経路を持った経費申請の作成を防ぐために、使用する申請経路IDを指定することを推奨します。</li>\n        </ul>\n    </li>\n    <li>\n        法人スタータープラン、法人スタンダードプラン（および旧法人ベーシックプラン）の事業所では以下のデフォルトで用意された申請経路のみ指定できます\n        <ul>\n        <li>指定なし</li>\n        <li>承認者を指定</li>\n        </ul>\n    </li>\n</ul>\n',
          ),
        'approver_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '承認者のユーザーID<br>\n指定する承認者のユーザーIDは、申請経路APIを利用して取得してください。\n',
          ),
        'applicant_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
            ),
        ),
        'approval_flow_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
            ),
        ),
        'draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '経費申請のステータス<br>\nfalseを指定した時は申請中（in_progress）で経費申請を更新します。<br>\ntrueを指定した時は下書き（draft）で経費申請を更新します。<br>\n未指定の時は下書きとみなして経費申請を更新します。\n',
          ),
        'parent_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '親申請ID(法人アドバンスプラン（および旧法人プロフェッショナルプラン）, 法人エンタープライズプラン)<br>\n<ul>\n  <li>承認済みの既存各種申請IDのみ指定可能です。</li>\n  <li>各種申請一覧APIを利用して取得してください。</li>\n  <li>親申請の種別を購買申請にする場合は parent_type に PurchaseRequest を指定してください。</li>\n  <li>null を指定すると、現在設定されている親申請との関連付けを解除します。</li>\n  <li>キーを指定しない場合、親申請は更新されません（他のフィールドと同じキー未指定=更新なしの挙動）。</li>\n</ul>\n',
            ),
        ),
        'parent_type?': type('string').describe(
          '親申請の種別 (parent_id を指定した場合のみ有効)<br>\n<ul>\n  <li>ApprovalRequest: 各種申請 (parent_type 未指定時のデフォルト)</li>\n  <li>PurchaseRequest: 購買申請</li>\n</ul>\n上記以外の値を指定するとバリデーションエラーになります。\n',
        ),
        'segment_1_tag_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'セグメント１タグID<br>\n未指定の場合はセグメント１タグなしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
          ),
        'segment_2_tag_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'セグメント２タグID<br>\n未指定の場合はセグメント２タグなしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
          ),
        'segment_3_tag_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'セグメント３タグID<br>\n未指定の場合はセグメント３タグなしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/expense_applications/:id',
    describeRoute({
      tags: ['Expense applications'],
      summary: '経費申請の削除',
      description:
        '\n<h2 id="">概要</h2>\n\n<p>指定した事業所の経費申請を削除する</p>\n\n<p>経費精算APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-expense-applications" target="_blank">freee会計経費精算APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>\n    申請ステータス(下書き、申請中)の指定と変更、及び承認操作（承認する、却下する、申請者へ差し戻す、特権承認する、承認済み・却下済みを取り消す）は以下を参考にして行ってください。\n    <ul>\n      <li>\n        承認操作は申請ステータスが申請中、承認済み、却下のものだけが対象です。\n        <ul>\n          <li>\n            初回申請の場合\n            <ul><li>申請の作成（POST）</li></ul>\n          </li>\n          <li>\n            作成済みの申請の申請ステータス変更・更新する場合\n            <ul><li>申請の更新（PUT）</li></ul>\n          </li>\n          <li>\n            申請中、承認済み、却下の申請の承認操作を行う場合\n            <ul><li>承認操作の実行（POST）</li></ul>\n          </li>\n        </ul>\n      </li>\n      <li>申請の削除（DELETE）が可能なのは申請ステータスが下書き、差戻しの場合のみです</li>\n      <li>自分が申請者でない申請の削除が可能なのはユーザーの権限が管理者権限、且つ申請ステータスが差し戻しの場合のみです</li>\n    </ul>\n  </li>\n  <li>本APIは駅すぱあと連携 (出発駅と到着駅から金額を自動入力する機能)には非対応です。駅すぱあと連携を使用した経費申請は削除できません。</li>\n</ul>',
      operationId: 'destroy_expense_application',
      responses: {
        '204': { description: '', content: {} },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/expense_applications/:id/actions',
    describeRoute({
      tags: ['Expense applications'],
      summary: '経費申請の承認操作',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の経費申請の承認操作を行う</p>\n\n<p>経費精算APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-expense-applications" target="_blank">freee会計経費精算APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIでは、経費申請の承認操作（承認する、却下する、申請者へ差し戻す、特権承認する、承認済み・却下済みを取り消す）を行うことができます。</li>\n  <li>承認経路が「指定なし」の申請は、申請者本人は承認（approve）できません。</li>\n  <li>\n    申請ステータス(下書き、申請中)の指定と変更、及び承認操作（承認する、却下する、申請者へ差し戻す、特権承認する、承認済み・却下済みを取り消す）は以下を参考にして行ってください。\n    <ul>\n      <li>\n        承認操作は申請ステータスが申請中、承認済み、却下のものだけが対象です。\n        <ul>\n          <li>\n            初回申請の場合\n            <ul><li>申請の作成（POST）</li></ul>\n          </li>\n          <li>\n            作成済みの申請の申請ステータス変更・更新する場合\n            <ul><li>申請の更新（PUT）</li></ul>\n          </li>\n          <li>\n            申請中、承認済み、却下の申請の承認操作を行う場合\n            <ul><li>承認操作の実行（POST）</li></ul>\n          </li>\n        </ul>\n      </li>\n      <li>申請の削除（DELETE）が可能なのは申請ステータスが下書き、差戻しの場合のみです</li>\n    </ul>\n  </li>\n  <li>\n    承認者の指定に部門役職データ連携を活用した、以下のいずれかの承認ステップを含む申請経路にも対応しています。\n    <ul>\n      <li>役職指定（申請者の所属部門）</li>\n      <li>役職指定（申請時に部門指定）</li>\n      <li>部門および役職指定</li>\n    </ul>\n    次の承認ステップが部門選択型の場合は next_group_id を指定してください。\n  </li>\n  <li>本APIは駅すぱあと連携 (出発駅と到着駅から金額を自動入力する機能)には非対応です。駅すぱあと連携を使用した経費申請は承認操作できません。</li>\n  <li>本APIは条件分岐を含む申請経路にも対応しています。</li>\n</ul>',
      operationId: 'update_expense_application_action',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(ExpenseApplicationResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', ExpenseApplicationActionCreateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        approval_action: type(
          "'approve' | 'force_approve' | 'cancel' | 'reject' | 'feedback' | 'force_feedback'",
        ).describe(
          '操作(approve: 承認する、force_approve: 特権承認する、cancel: 申請を取り消す、reject: 却下する、feedback: 申請者へ差し戻す、force_feedback: 承認済み・却下済みを取り消す)',
        ),
        target_step_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '対象承認ステップID 経費申請の取得APIレスポンス.current_step_idを送信してください。',
          ),
        target_round: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
          .describe(
            '対象round。差し戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。経費申請の取得APIレスポンス.current_roundを送信してください。',
          ),
        'next_approver_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe('次ステップの承認者のユーザーID'),
        ),
        'next_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '次ステップの承認部門ID<br>\n次の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
            ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/expense_applications/:id/parent_approvable_requests',
    describeRoute({
      tags: ['Expense applications'],
      summary: '経費申請に関連付ける各種申請の更新',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の経費申請に関連付ける各種申請の更新を行う</p>\n\n<p>経費精算APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-expense-applications" target="_blank">freee会計経費精算APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIでは、経費申請に関連付ける各種申請を更新することができます。</li>\n  <li>本APIでは、status(申請ステータス): in_progress:申請中, approved:承認済みのみ更新可能です。</li>\n  <li>parent_idにnullを指定すると、現在設定されている各種申請との関連付けを解除できます。</li>\n  <li>\n    申請ステータスが申請中の経費申請に対して関連付ける各種申請を更新するためには、以下の全てに当てはまる必要があります。\n    <ul>\n      <li>現在の承認ステップで承認者として指定されている、または特権承認ができる</li>\n      <li>申請フォームの設定で、承認者による経費申請に関連付ける各種申請の更新が許可されている</li>\n    </ul>\n  </li>\n  <li>\n    申請ステータスが承認済みの経費申請に対して関連付ける各種申請を更新するためには、以下の全てに当てはまる必要があります。\n    <ul>\n      <li>経費精算に対する閲覧および編集の権限を持ち、自分の経費申請のみに限定する制限がかかっていない</li>\n      <li>申請フォームの設定で、管理者による経費申請に関連付ける各種申請の更新が許可されている</li>\n    </ul>\n  </li>\n  <li>本APIは駅すぱあと連携 (出発駅と到着駅から金額を自動入力する機能)には非対応です。駅すぱあと連携を使用した経費申請は関連付ける各種申請を更新できません。</li>\n  <li>申請フォームの設定はWeb画面よりご利用ください。</li>\n</ul>',
      operationId: 'update_expense_application_parent_approvable_requests',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ExpenseApplicationResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', ExpenseApplicationParentApprovableRequestUpdateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        parent_id: type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '各種申請ID\n- 経費申請に関連付ける各種申請IDを指定します\n- 閲覧権限のある承認済みの既存各種申請IDのみ指定ができます\n- 既に経費申請に紐付いている各種申請との関連は解除されます\n- 経費申請に紐付く各種申請を解除する場合はnullを指定してください\n',
            ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/expense_applications/currencies',
    describeRoute({
      tags: ['Expense application currencies'],
      summary: '経費精算の外貨一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の経費精算で利用する外貨の一覧を取得します。</p>',
      operationId: 'list_expense_application_currencies',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(ExpenseApplicationCurrenciesIndexResponseSchema),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'search_status?': "'usable' | 'unusable'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/expense_applications/currencies',
    describeRoute({
      tags: ['Expense application currencies'],
      summary: '経費精算の外貨の作成',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の経費精算で利用する外貨を作成します。</p>',
      operationId: 'create_expense_application_currency',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(ExpenseApplicationCurrencySchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', ExpenseApplicationCurrencyParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/expense_applications/currencies/:id',
    describeRoute({
      tags: ['Expense application currencies'],
      summary: '経費精算の外貨の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の経費精算で利用する外貨を取得します。</p>',
      operationId: 'get_expense_application_currency',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ExpenseApplicationCurrencySchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/expense_applications/currencies/:id',
    describeRoute({
      tags: ['Expense application currencies'],
      summary: '経費精算の外貨の更新',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の経費精算で利用する外貨を更新します。</p>',
      operationId: 'update_expense_application_currency',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ExpenseApplicationCurrencySchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', ExpenseApplicationCurrencyParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/expense_applications/currencies/:id',
    describeRoute({
      tags: ['Expense application currencies'],
      summary: '経費精算の外貨の削除',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の経費精算で利用する外貨を削除します。</p>',
      operationId: 'delete_expense_application_currency',
      responses: {
        '204': { description: '', content: {} },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/expense_applications/form',
    describeRoute({
      tags: ['Expense application forms'],
      summary: '経費申請フォームの取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の経費申請フォームの設定を取得します。設定が未作成の場合は初期値を返します。</p>',
      operationId: 'get_expense_application_form',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ExpenseApplicationFormSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/expense_applications/form',
    describeRoute({
      tags: ['Expense application forms'],
      summary: '経費申請フォームの更新',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の経費申請フォームの設定を更新します。設定が未作成の場合は作成します。</p>',
      operationId: 'update_expense_application_form',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ExpenseApplicationFormSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '409': {
          description: '',
          content: { 'application/json': { schema: resolver(ConflictErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', ExpenseApplicationFormParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/expense_applications/amount_calculations',
    describeRoute({
      tags: ['Expense application amount calculations'],
      summary: '経費申請の金額の自動計算',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した経費科目の金額計算設定にカスタム申請項目の入力値を適用し、経費申請の明細行の金額を計算します。計算するだけで、経費申請も計算結果も保存されません。</p>',
      operationId: 'create_expense_application_amount_calculation',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(ExpenseApplicationAmountCalculationResponseSchema),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', ExpenseApplicationAmountCalculationCreateParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/expense_application_line_templates',
    describeRoute({
      tags: ['Expense application line templates'],
      summary: '経費科目一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の経費科目一覧を取得する</p>\n\n<p>経費科目は、経費申請の作成時に申請者が選択する項目で、勘定科目・税区分・品目などの組み合わせをあらかじめ設定したものです。</p>',
      operationId: 'get_expense_application_line_templates',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  expense_application_line_templates: type(
                    ExpenseApplicationLineTemplateSchema,
                  ).array(),
                }),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'section_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/expense_application_line_templates',
    describeRoute({
      tags: ['Expense application line templates'],
      summary: '経費科目の作成',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の経費科目を作成する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>作成された経費科目のsource_line_template_idには、作成された経費科目自身のIDが設定されます。</li>\n  <li>required_receiptを未指定で作成した場合、添付ファイルは任意（false）になります。</li>\n  <li>item_idで品目を紐付けた場合でも、レスポンスに品目IDは含まれません。</li>\n</ul>',
      operationId: 'create_expense_application_line_template',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(ExpenseApplicationLineTemplateResponseSchema) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', ExpenseApplicationLineTemplateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('経費科目名 (1000文字以内)'),
        account_item_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '経費科目に紐付ける勘定科目のID。指定した事業所に存在する勘定科目のIDのみ指定可能です（存在しない場合は400エラー）。勘定科目IDは /account_items のAPIから取得可能です。',
          ),
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '経費科目に紐付ける品目のID。指定した事業所に存在する品目のIDのみ指定可能です（存在しない場合は400エラー）。勘定科目と品目の紐付けが設定されている事業所では、指定した勘定科目に紐付く品目のみ指定可能です。品目IDは /items のAPIから取得可能です。なお、レスポンスに品目IDは含まれません。',
          ),
        tax_code: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
          .describe(
            '経費科目に紐付ける税区分コード（税区分のdisplay_categoryがtax_5: 5%表示の税区分, tax_r8: 軽減税率8%表示の税区分に該当するtax_codeのみ利用可能です。それ以外のtax_codeを指定した場合は400エラーになります。税区分のdisplay_categoryは /taxes/companies/{company_id}のAPIから取得可能です。）',
          ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('経費科目の説明 (1000文字以内)'),
        'line_description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            '内容の補足 (1000文字以内)。経費申請の作成時に内容欄へ何を入力すべきかを申請者に案内する文言',
          ),
        'required_receipt?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '添付ファイルの必須/任意<br>\nfalseを指定した時は申請時の領収書の添付を任意とします。<br>\ntrueを指定した時は申請時の領収書の添付を必須とします。<br>\n未指定の時は申請時の領収書の添付を任意とします。',
          ),
        'line_content_setting?': type("'optional' | 'required' | 'disable'").describe(
          '内容の入力設定（optional: 経費申請の作成時に内容欄の入力が任意, required: 内容欄の入力が必須, disable: 内容欄を表示しない）<br>\n作成時に未指定の場合はrequiredになります。<br>\n更新時に省略した場合は変更しません（他の基本項目と異なり全置換の対象外です）。',
        ),
        'available_section_ids?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
              ).array(),
            ).and(type('unknown[] <= 500')),
          )
          .describe(
            '利用可能な部門IDの配列。経費申請の部門が指定した部門のいずれかの場合に、この経費科目を選択できます（申請者の所属部門ではなく、経費申請で指定した部門で判定します）。<br>\navailable_user_idsと両方を設定した場合は、どちらかの設定に該当すれば選択できます。両方が空の場合は制限なしとなり、全従業員が選択できます。<br>\n空配列を指定すると部門による制限を解除します。更新時に省略した場合は変更しません。',
          ),
        'available_user_ids?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
              ).array(),
            ).and(type('unknown[] <= 500')),
          )
          .describe(
            '利用可能な事業所メンバー (ユーザー) IDの配列。経費申請の申請者が指定したメンバーのいずれかの場合に、経費申請の部門に関わらずこの経費科目を選択できます。<br>\navailable_section_idsと両方を設定した場合は、どちらかの設定に該当すれば選択できます。両方が空の場合は制限なしとなり、全従業員が選択できます。<br>\n空配列を指定するとメンバーによる制限を解除します。更新時に省略した場合は変更しません。',
          ),
        'custom_form_parts?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type({
                  'id?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                    .describe(
                      'カスタム申請項目ID。サーバーが採番し、レスポンスでは常に返します。\n更新時に既存の項目を指す場合だけ指定し、新規に追加する項目では省略します。\n作成時は指定しても無視され、新しいIDが採番されます。取得した経費科目の内容をそのまま送ると、その内容をコピーした経費科目を作成できます。\n経費科目の更新で経費科目が作り直されると振り直されるため、項目を安定して識別する用途にはkeyを使ってください。',
                    ),
                  key: type('string')
                    .and(/^[a-z][a-z0-9_]*$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                    )
                    .describe(
                      'カスタム申請項目を識別する永続キー。英小文字で始まる1〜64文字の半角英小文字・数字・アンダースコアで、経費科目内で一意です。\n金額計算式からはこのキーを {key} の形式で参照します。\nWeb版freee会計で作成した項目など、キーが未設定の項目にはシステムが custom_field_ の後ろにカスタム申請項目IDを付けたキー (例: custom_field_12) を補って返します。\ncustom_field_ で始まるキーはシステム採番に予約されているため、新しい項目には指定できません。既存の項目には取得した値をそのまま送り返せます。',
                    ),
                  name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('カスタム申請項目名 (255文字以内)'),
                  type: type(
                    "'single_line_string' | 'multi_line_string' | 'date' | 'date_range' | 'datetime' | 'number' | 'pulldown' | 'checkbox' | 'radio_button'",
                  ).describe(
                    'カスタム申請項目の入力形式 (single_line_string: 一行文字列, multi_line_string: 複数行文字列, date: 日付, date_range: 期間, datetime: 日時, number: 数値, pulldown: プルダウン, checkbox: チェックボックス, radio_button: ラジオボタン)。\n金額計算式から参照できるのは number (入力された数値)、pulldown (選択された選択肢の calculation_value)、date_range (開始日から終了日までの日数) の項目です。',
                  ),
                  required: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe(
                      '経費申請の作成時にこの項目の入力を必須にするかどうか (true: 必須, false: 任意)',
                    ),
                  annotation: type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
                    ),
                  )
                    .or('null')
                    .describe('カスタム申請項目の補足説明。未設定の場合はnull'),
                  default_value: type(
                    type('unknown').pipe((data, ctx) => {
                      for (const branch of [
                        type(
                          type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                          ),
                        ).or('null'),
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ]) {
                        const out = branch(data)
                        if (!(out instanceof type.errors)) return out
                      }
                      return ctx.error('one of the members')
                    }),
                  )
                    .or('null')
                    .describe(
                      'カスタム申請項目の初期値。typeに応じた値で指定します (single_line_string: 255文字以内の文字列, multi_line_string: 10000文字以内の文字列, number: 整数部10桁・小数部3桁以内の数値)。\nそれ以外のtypeでは初期値を持てないためnullを指定します。未設定の場合はnull',
                    ),
                  unit: type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    ),
                  )
                    .or('null')
                    .describe(
                      '数値の単位 (255文字以内)。typeがnumberの場合だけ指定できます。未設定の場合はnull',
                    ),
                  options: type('unknown')
                    .pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          value: type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .describe('選択肢の表示値'),
                          calculation_value: type('unknown').pipe(
                            (data) => (data === 'null' ? null : data),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              }),
                            )
                              .or('null')
                              .describe(
                                '金額計算式から参照されたときの評価値。計算に使わない選択肢はnull',
                              ),
                          ),
                          '+': 'reject',
                        }),
                      ).array(),
                    )
                    .describe(
                      '選択肢。typeがpulldown、checkbox、radio_buttonの場合に1件以上指定し、それ以外のtypeでは空配列を指定します。\ncalculation_valueはpulldownの選択肢を金額計算式から参照するときの評価値で、計算に使わない場合はすべての選択肢でnullにします。calculation_valueを指定する場合はすべての選択肢に指定します。',
                    ),
                  '+': 'reject',
                }),
              ).array(),
            ).and(type('unknown[] <= 20')),
          )
          .describe(
            'カスタム申請項目 (20件以内)。配列の並び順が経費申請の作成時の表示順になります。定義はレスポンスと共通で、取得した内容をそのまま送り返せます。\n作成時はidを指定しても無視され、すべて新しい項目として作成されます。\n更新時は指定した内容でカスタム申請項目を全置換します。既存の項目を残す場合はidとkeyを、新しく追加する項目はidを省略してkeyを指定します。\n更新時に省略した場合は変更しません。空配列を指定した場合はカスタム申請項目をすべて削除します。',
          ),
        'amount_calculation_setting?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type({
                method: type("'none'").describe('金額設定 (none: 金額設定なし)'),
                '+': 'reject',
              }).describe('金額設定なし。申請者が経費申請の作成時に金額を入力します'),
              type({
                method: type("'fixed'").describe('金額設定 (fixed: 固定金額)'),
                fixed_amount: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('固定金額 (1以上の整数)'),
                '+': 'reject',
              }).describe('固定金額。経費申請の作成時にfixed_amountの金額が自動で入ります'),
              type({
                method: type("'formula'").describe('金額設定 (formula: 計算式から算出)'),
                rounding: type("'omit' | 'round_up' | 'round'").describe(
                  '計算結果の端数処理 (omit: 切り捨て, round_up: 切り上げ, round: 四捨五入)。申請フォーム設定のauto_calculation_amount_fractionと同じ語彙です',
                ),
                rules: type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type(
                        type({
                          condition: type('unknown')
                            .pipe((data, ctx) => {
                              for (const branch of [
                                type({
                                  type: type("'applicant_position'").describe(
                                    '条件の種類 (applicant_position: 申請者の役職による条件)',
                                  ),
                                  match: type("'any_of' | 'none_of'").describe(
                                    '役職の比較方法 (any_of: いずれかに一致, none_of: いずれにも一致しない)',
                                  ),
                                  position_ids: type('unknown')
                                    .pipe(
                                      (data) =>
                                        data === undefined || Array.isArray(data) ? data : [data],
                                      type(
                                        type(
                                          type('string')
                                            .pipe((data, ctx) =>
                                              /^-?\d+$/.test(data)
                                                ? BigInt(data)
                                                : ctx.error('an integer'),
                                            )
                                            .narrow(
                                              (data, ctx) =>
                                                (data >= -9223372036854775808n &&
                                                  data <= 9223372036854775807n) ||
                                                ctx.mustBe('an int64'),
                                            )
                                            .narrow(
                                              (data, ctx) => data >= 1n || ctx.mustBe('at least 1'),
                                            ),
                                        ).array(),
                                      ).and(type('unknown[] >= 1')),
                                    )
                                    .describe(
                                      '条件に使用する役職IDの配列 (1件以上)。役職IDは人事労務の役職から取得します',
                                    ),
                                  '+': 'reject',
                                }).describe('申請者の役職による条件'),
                                type({
                                  type: type("'unsupported'").describe(
                                    '条件の種類 (unsupported: 本APIで表現できない条件)',
                                  ),
                                  '+': 'reject',
                                }).describe(
                                  '本APIで表現できない条件。レスポンス専用で、リクエストには指定できません',
                                ),
                              ]) {
                                const out = branch(data)
                                if (!(out instanceof type.errors)) return out
                              }
                              return ctx.error('one of the members')
                            })
                            .describe(
                              'ルールの適用条件。typeで条件の種類を表します。\n- applicant_position: 申請者の役職による条件。match と position_ids を持ちます\n- unsupported: 本APIで表現できない条件 (Web版freee会計の旧設定で作成された条件式)。レスポンス専用で、リクエストには指定できません。条件を変更する場合は applicant_position の条件で送り直してください',
                            ),
                          formula: type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
                            )
                            .describe(
                              '条件に一致した場合の金額計算式。次の文法 (EBNF) で表記します。\n<pre>\nformula  = expr ;\nexpr     = term { ( "+" | "-" ) term } ;\nterm     = factor { ( "*" | "/" ) factor } ;\nfactor   = number | variable | "(" expr ")" ;\nvariable = "{" key "}" ;             key はカスタム申請項目の key\nnumber   = digit+ [ "." digit{1,3} ] ;  整数部10桁まで、負数は不可\n</pre>\n四則演算・括弧・符号なし数値・{key} 以外は指定できません。トークンの間の空白は無視し、レスポンスでは空白を除いた式を返します。\n参照できるカスタム申請項目と評価値は次のとおりです。\n- number: 入力された数値\n- pulldown: 選択された選択肢のcalculation_value (calculation_valueがnullの選択肢を持つ項目は参照できません)\n- date_range: 開始日から終了日までの日数\n- それ以外のtypeの項目は参照できません\n評価結果はroundingの指定で整数円に丸めます。\n式が文法に合わない場合は400エラーになり、エラーメッセージにエラーコード・原因のトークン・位置 (先頭を0とした文字位置) を含めます。\n除数が{key}を含まず定数として0になる式 ({amount}/0、{amount}/(1-1) など) も、同じ形式の400エラー (エラーコード division_by_zero、位置は該当する「/」) になります。除数に{key}を含む式は保存でき、申請時に0で割ることになった場合は経費申請の作成・更新が400エラーになります。',
                            ),
                          '+': 'reject',
                        }).describe('条件付きの金額計算ルール'),
                      ).array(),
                    ).and(type('unknown[] <= 50')),
                  )
                  .describe(
                    '条件付きの金額計算ルール (50件以内)。配列の並び順に評価し、最初に条件へ一致したルールの計算式を適用します',
                  ),
                default_formula: type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
                    ),
                )
                  .or('null')
                  .describe(
                    'どのルールにも一致しない場合に適用する金額計算式。ルールを持たない場合はこの式で金額を算出します。\n式の文法は rules[].formula と同じです。既定の式を持たない場合はnull',
                  ),
                '+': 'reject',
              }).describe(
                '計算式から算出。rulesを先頭から評価し、条件に一致した最初のルールの計算式で金額を算出します。どのルールにも一致しない場合はdefault_formulaを適用します',
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            '金額計算設定。methodの値によって指定できるフィールドが変わります。\n- none: 金額設定なし (申請者が金額を入力します)。他のフィールドは持ちません\n- fixed: 固定金額。fixed_amountを持ちます\n- formula: 計算式から算出。rounding、rules、default_formulaを持ちます',
          )
          .describe(
            '金額計算設定。定義はレスポンスと共通で、取得した内容をそのまま送り返せます。\n計算式はカスタム申請項目のkeyを {key} の形式で参照します。同じリクエストのcustom_form_partsで指定したkeyを参照できます。\n更新時は指定した内容で金額計算設定を全置換します。更新時に省略した場合は変更しません。',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/expense_application_line_templates/:id',
    describeRoute({
      tags: ['Expense application line templates'],
      summary: '経費科目の取得',
      description: '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の経費科目を取得する</p>',
      operationId: 'get_expense_application_line_template',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(ExpenseApplicationLineTemplateResponseSchema) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/expense_application_line_templates/:id',
    describeRoute({
      tags: ['Expense application line templates'],
      summary: '経費科目の更新',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の経費科目を更新する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIはリクエストボディで指定した内容への全置換で更新します。任意パラメータ（item_id, description, line_description, required_receipt）を未指定にした場合、その項目は未設定（required_receiptは任意 = false）にリセットされます。更新前の値を維持したい場合は、経費科目の取得APIで現在の値を確認し、すべてのパラメータを指定してください。</li>\n  <li>custom_form_parts と amount_calculation_setting は、パラメータ自体を省略した場合のみ現在の設定を維持します。指定した場合はその内容で全置換し、空配列（custom_form_parts: []）を指定した場合はカスタム申請項目をすべて削除します。既存のカスタム申請項目を残す場合は取得した id と key をそのまま指定してください。</li>\n  <li>\n    更新内容によっては経費科目が作り直され、レスポンスのidが更新前と変わります。カスタム申請項目や金額計算設定を変更した場合に発生し、custom_form_parts[].idも同時に振り直されます。custom_form_parts[].key は作り直されても変わらないため、カスタム申請項目を識別する用途には key を使ってください。\n    <ul>\n      <li>設定を変更してもsource_line_template_idは変わりません。経費科目を長期的に識別する用途にはこちらを保存してください。</li>\n      <li>本APIのidパラメータは変更前の経費科目IDでも受け付けますが、取得・更新・削除の前に一覧取得または経費科目の取得APIで最新のidを引き直すことを推奨します。</li>\n    </ul>\n  </li>\n</ul>',
      operationId: 'update_expense_application_line_template',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(ExpenseApplicationLineTemplateResponseSchema) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', ExpenseApplicationLineTemplateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('経費科目名 (1000文字以内)'),
        account_item_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '経費科目に紐付ける勘定科目のID。指定した事業所に存在する勘定科目のIDのみ指定可能です（存在しない場合は400エラー）。勘定科目IDは /account_items のAPIから取得可能です。',
          ),
        'item_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '経費科目に紐付ける品目のID。指定した事業所に存在する品目のIDのみ指定可能です（存在しない場合は400エラー）。勘定科目と品目の紐付けが設定されている事業所では、指定した勘定科目に紐付く品目のみ指定可能です。品目IDは /items のAPIから取得可能です。なお、レスポンスに品目IDは含まれません。',
          ),
        tax_code: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
          .describe(
            '経費科目に紐付ける税区分コード（税区分のdisplay_categoryがtax_5: 5%表示の税区分, tax_r8: 軽減税率8%表示の税区分に該当するtax_codeのみ利用可能です。それ以外のtax_codeを指定した場合は400エラーになります。税区分のdisplay_categoryは /taxes/companies/{company_id}のAPIから取得可能です。）',
          ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('経費科目の説明 (1000文字以内)'),
        'line_description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            '内容の補足 (1000文字以内)。経費申請の作成時に内容欄へ何を入力すべきかを申請者に案内する文言',
          ),
        'required_receipt?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '添付ファイルの必須/任意<br>\nfalseを指定した時は申請時の領収書の添付を任意とします。<br>\ntrueを指定した時は申請時の領収書の添付を必須とします。<br>\n未指定の時は申請時の領収書の添付を任意とします。',
          ),
        'line_content_setting?': type("'optional' | 'required' | 'disable'").describe(
          '内容の入力設定（optional: 経費申請の作成時に内容欄の入力が任意, required: 内容欄の入力が必須, disable: 内容欄を表示しない）<br>\n作成時に未指定の場合はrequiredになります。<br>\n更新時に省略した場合は変更しません（他の基本項目と異なり全置換の対象外です）。',
        ),
        'available_section_ids?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
              ).array(),
            ).and(type('unknown[] <= 500')),
          )
          .describe(
            '利用可能な部門IDの配列。経費申請の部門が指定した部門のいずれかの場合に、この経費科目を選択できます（申請者の所属部門ではなく、経費申請で指定した部門で判定します）。<br>\navailable_user_idsと両方を設定した場合は、どちらかの設定に該当すれば選択できます。両方が空の場合は制限なしとなり、全従業員が選択できます。<br>\n空配列を指定すると部門による制限を解除します。更新時に省略した場合は変更しません。',
          ),
        'available_user_ids?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
              ).array(),
            ).and(type('unknown[] <= 500')),
          )
          .describe(
            '利用可能な事業所メンバー (ユーザー) IDの配列。経費申請の申請者が指定したメンバーのいずれかの場合に、経費申請の部門に関わらずこの経費科目を選択できます。<br>\navailable_section_idsと両方を設定した場合は、どちらかの設定に該当すれば選択できます。両方が空の場合は制限なしとなり、全従業員が選択できます。<br>\n空配列を指定するとメンバーによる制限を解除します。更新時に省略した場合は変更しません。',
          ),
        'custom_form_parts?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type({
                  'id?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                    .describe(
                      'カスタム申請項目ID。サーバーが採番し、レスポンスでは常に返します。\n更新時に既存の項目を指す場合だけ指定し、新規に追加する項目では省略します。\n作成時は指定しても無視され、新しいIDが採番されます。取得した経費科目の内容をそのまま送ると、その内容をコピーした経費科目を作成できます。\n経費科目の更新で経費科目が作り直されると振り直されるため、項目を安定して識別する用途にはkeyを使ってください。',
                    ),
                  key: type('string')
                    .and(/^[a-z][a-z0-9_]*$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                    )
                    .describe(
                      'カスタム申請項目を識別する永続キー。英小文字で始まる1〜64文字の半角英小文字・数字・アンダースコアで、経費科目内で一意です。\n金額計算式からはこのキーを {key} の形式で参照します。\nWeb版freee会計で作成した項目など、キーが未設定の項目にはシステムが custom_field_ の後ろにカスタム申請項目IDを付けたキー (例: custom_field_12) を補って返します。\ncustom_field_ で始まるキーはシステム採番に予約されているため、新しい項目には指定できません。既存の項目には取得した値をそのまま送り返せます。',
                    ),
                  name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('カスタム申請項目名 (255文字以内)'),
                  type: type(
                    "'single_line_string' | 'multi_line_string' | 'date' | 'date_range' | 'datetime' | 'number' | 'pulldown' | 'checkbox' | 'radio_button'",
                  ).describe(
                    'カスタム申請項目の入力形式 (single_line_string: 一行文字列, multi_line_string: 複数行文字列, date: 日付, date_range: 期間, datetime: 日時, number: 数値, pulldown: プルダウン, checkbox: チェックボックス, radio_button: ラジオボタン)。\n金額計算式から参照できるのは number (入力された数値)、pulldown (選択された選択肢の calculation_value)、date_range (開始日から終了日までの日数) の項目です。',
                  ),
                  required: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe(
                      '経費申請の作成時にこの項目の入力を必須にするかどうか (true: 必須, false: 任意)',
                    ),
                  annotation: type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
                    ),
                  )
                    .or('null')
                    .describe('カスタム申請項目の補足説明。未設定の場合はnull'),
                  default_value: type(
                    type('unknown').pipe((data, ctx) => {
                      for (const branch of [
                        type(
                          type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                          ),
                        ).or('null'),
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ]) {
                        const out = branch(data)
                        if (!(out instanceof type.errors)) return out
                      }
                      return ctx.error('one of the members')
                    }),
                  )
                    .or('null')
                    .describe(
                      'カスタム申請項目の初期値。typeに応じた値で指定します (single_line_string: 255文字以内の文字列, multi_line_string: 10000文字以内の文字列, number: 整数部10桁・小数部3桁以内の数値)。\nそれ以外のtypeでは初期値を持てないためnullを指定します。未設定の場合はnull',
                    ),
                  unit: type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    ),
                  )
                    .or('null')
                    .describe(
                      '数値の単位 (255文字以内)。typeがnumberの場合だけ指定できます。未設定の場合はnull',
                    ),
                  options: type('unknown')
                    .pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          value: type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .describe('選択肢の表示値'),
                          calculation_value: type('unknown').pipe(
                            (data) => (data === 'null' ? null : data),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              }),
                            )
                              .or('null')
                              .describe(
                                '金額計算式から参照されたときの評価値。計算に使わない選択肢はnull',
                              ),
                          ),
                          '+': 'reject',
                        }),
                      ).array(),
                    )
                    .describe(
                      '選択肢。typeがpulldown、checkbox、radio_buttonの場合に1件以上指定し、それ以外のtypeでは空配列を指定します。\ncalculation_valueはpulldownの選択肢を金額計算式から参照するときの評価値で、計算に使わない場合はすべての選択肢でnullにします。calculation_valueを指定する場合はすべての選択肢に指定します。',
                    ),
                  '+': 'reject',
                }),
              ).array(),
            ).and(type('unknown[] <= 20')),
          )
          .describe(
            'カスタム申請項目 (20件以内)。配列の並び順が経費申請の作成時の表示順になります。定義はレスポンスと共通で、取得した内容をそのまま送り返せます。\n作成時はidを指定しても無視され、すべて新しい項目として作成されます。\n更新時は指定した内容でカスタム申請項目を全置換します。既存の項目を残す場合はidとkeyを、新しく追加する項目はidを省略してkeyを指定します。\n更新時に省略した場合は変更しません。空配列を指定した場合はカスタム申請項目をすべて削除します。',
          ),
        'amount_calculation_setting?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type({
                method: type("'none'").describe('金額設定 (none: 金額設定なし)'),
                '+': 'reject',
              }).describe('金額設定なし。申請者が経費申請の作成時に金額を入力します'),
              type({
                method: type("'fixed'").describe('金額設定 (fixed: 固定金額)'),
                fixed_amount: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('固定金額 (1以上の整数)'),
                '+': 'reject',
              }).describe('固定金額。経費申請の作成時にfixed_amountの金額が自動で入ります'),
              type({
                method: type("'formula'").describe('金額設定 (formula: 計算式から算出)'),
                rounding: type("'omit' | 'round_up' | 'round'").describe(
                  '計算結果の端数処理 (omit: 切り捨て, round_up: 切り上げ, round: 四捨五入)。申請フォーム設定のauto_calculation_amount_fractionと同じ語彙です',
                ),
                rules: type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type(
                        type({
                          condition: type('unknown')
                            .pipe((data, ctx) => {
                              for (const branch of [
                                type({
                                  type: type("'applicant_position'").describe(
                                    '条件の種類 (applicant_position: 申請者の役職による条件)',
                                  ),
                                  match: type("'any_of' | 'none_of'").describe(
                                    '役職の比較方法 (any_of: いずれかに一致, none_of: いずれにも一致しない)',
                                  ),
                                  position_ids: type('unknown')
                                    .pipe(
                                      (data) =>
                                        data === undefined || Array.isArray(data) ? data : [data],
                                      type(
                                        type(
                                          type('string')
                                            .pipe((data, ctx) =>
                                              /^-?\d+$/.test(data)
                                                ? BigInt(data)
                                                : ctx.error('an integer'),
                                            )
                                            .narrow(
                                              (data, ctx) =>
                                                (data >= -9223372036854775808n &&
                                                  data <= 9223372036854775807n) ||
                                                ctx.mustBe('an int64'),
                                            )
                                            .narrow(
                                              (data, ctx) => data >= 1n || ctx.mustBe('at least 1'),
                                            ),
                                        ).array(),
                                      ).and(type('unknown[] >= 1')),
                                    )
                                    .describe(
                                      '条件に使用する役職IDの配列 (1件以上)。役職IDは人事労務の役職から取得します',
                                    ),
                                  '+': 'reject',
                                }).describe('申請者の役職による条件'),
                                type({
                                  type: type("'unsupported'").describe(
                                    '条件の種類 (unsupported: 本APIで表現できない条件)',
                                  ),
                                  '+': 'reject',
                                }).describe(
                                  '本APIで表現できない条件。レスポンス専用で、リクエストには指定できません',
                                ),
                              ]) {
                                const out = branch(data)
                                if (!(out instanceof type.errors)) return out
                              }
                              return ctx.error('one of the members')
                            })
                            .describe(
                              'ルールの適用条件。typeで条件の種類を表します。\n- applicant_position: 申請者の役職による条件。match と position_ids を持ちます\n- unsupported: 本APIで表現できない条件 (Web版freee会計の旧設定で作成された条件式)。レスポンス専用で、リクエストには指定できません。条件を変更する場合は applicant_position の条件で送り直してください',
                            ),
                          formula: type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
                            )
                            .describe(
                              '条件に一致した場合の金額計算式。次の文法 (EBNF) で表記します。\n<pre>\nformula  = expr ;\nexpr     = term { ( "+" | "-" ) term } ;\nterm     = factor { ( "*" | "/" ) factor } ;\nfactor   = number | variable | "(" expr ")" ;\nvariable = "{" key "}" ;             key はカスタム申請項目の key\nnumber   = digit+ [ "." digit{1,3} ] ;  整数部10桁まで、負数は不可\n</pre>\n四則演算・括弧・符号なし数値・{key} 以外は指定できません。トークンの間の空白は無視し、レスポンスでは空白を除いた式を返します。\n参照できるカスタム申請項目と評価値は次のとおりです。\n- number: 入力された数値\n- pulldown: 選択された選択肢のcalculation_value (calculation_valueがnullの選択肢を持つ項目は参照できません)\n- date_range: 開始日から終了日までの日数\n- それ以外のtypeの項目は参照できません\n評価結果はroundingの指定で整数円に丸めます。\n式が文法に合わない場合は400エラーになり、エラーメッセージにエラーコード・原因のトークン・位置 (先頭を0とした文字位置) を含めます。\n除数が{key}を含まず定数として0になる式 ({amount}/0、{amount}/(1-1) など) も、同じ形式の400エラー (エラーコード division_by_zero、位置は該当する「/」) になります。除数に{key}を含む式は保存でき、申請時に0で割ることになった場合は経費申請の作成・更新が400エラーになります。',
                            ),
                          '+': 'reject',
                        }).describe('条件付きの金額計算ルール'),
                      ).array(),
                    ).and(type('unknown[] <= 50')),
                  )
                  .describe(
                    '条件付きの金額計算ルール (50件以内)。配列の並び順に評価し、最初に条件へ一致したルールの計算式を適用します',
                  ),
                default_formula: type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
                    ),
                )
                  .or('null')
                  .describe(
                    'どのルールにも一致しない場合に適用する金額計算式。ルールを持たない場合はこの式で金額を算出します。\n式の文法は rules[].formula と同じです。既定の式を持たない場合はnull',
                  ),
                '+': 'reject',
              }).describe(
                '計算式から算出。rulesを先頭から評価し、条件に一致した最初のルールの計算式で金額を算出します。どのルールにも一致しない場合はdefault_formulaを適用します',
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            '金額計算設定。methodの値によって指定できるフィールドが変わります。\n- none: 金額設定なし (申請者が金額を入力します)。他のフィールドは持ちません\n- fixed: 固定金額。fixed_amountを持ちます\n- formula: 計算式から算出。rounding、rules、default_formulaを持ちます',
          )
          .describe(
            '金額計算設定。定義はレスポンスと共通で、取得した内容をそのまま送り返せます。\n計算式はカスタム申請項目のkeyを {key} の形式で参照します。同じリクエストのcustom_form_partsで指定したkeyを参照できます。\n更新時は指定した内容で金額計算設定を全置換します。更新時に省略した場合は変更しません。',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/expense_application_line_templates/:id',
    describeRoute({
      tags: ['Expense application line templates'],
      summary: '経費科目の削除',
      description: '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の経費科目を削除する</p>',
      operationId: 'destroy_expense_application_line_template',
      responses: {
        '204': { description: '', content: {} },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/payment_requests',
    describeRoute({
      tags: ['Payment requests'],
      summary: '支払依頼一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の支払依頼一覧を取得する</p>\n\n<p>支払依頼APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-payment-requests" target="_blank">freee会計支払依頼APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIでは、支払依頼の一覧を取得することができます。</li>\n  <li>パラメータ status を指定しない場合、ステータスでは絞り込まず、すべてのステータスの支払依頼を返します。</li>\n  <li>\n    パラメータ status には申請ステータスと取引ステータスのどちらかを指定します。レスポンスでは申請ステータスを status、取引ステータスを deal_status として返します。\n    <ul>\n      <li>パラメータ status に <code>approved</code> を指定した場合は、取引が登録されていない承認済の支払依頼のみを返します。取引が登録された承認済の支払依頼は、<code>unsettled</code> または <code>settled</code> を指定すると取得できます。レスポンスの status は取引の有無に関わらず <code>approved</code> です。</li>\n      <li>例: パラメータ status に <code>settled</code> を指定した場合、レスポンスの status が <code>approved</code>、deal_status が <code>settled</code> の支払依頼を返します。</li>\n    </ul>\n  </li>\n  <li>後続の支払依頼が存在する場合でも、取得件数が limit より少なくなることがあります。</li>\n</ul>',
      operationId: 'get_payment_requests',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(PaymentRequestsIndexResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'status?':
          "'draft' | 'in_progress' | 'approved' | 'rejected' | 'feedback' | 'unsettled' | 'settled'",
        'start_application_date?': 'string',
        'end_application_date?': 'string',
        'start_last_approval_date?': 'string',
        'end_last_approval_date?': 'string',
        'start_issue_date?': 'string',
        'end_issue_date?': 'string',
        'application_number?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'title?': type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'applicant_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'approver_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'min_amount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647')),
        'max_amount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647')),
        'partner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'partner_code?': 'string',
        'payment_method?':
          "'none' | 'domestic_bank_transfer' | 'abroad_bank_transfer' | 'account_transfer' | 'credit_card'",
        'start_payment_date?': 'string',
        'end_payment_date?': 'string',
        'document_code?': 'string',
        'section_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'partner_name?': 'string',
        'approval_flow_route_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'observing?': "'ignore_observing' | 'only_observing'",
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/payment_requests',
    describeRoute({
      tags: ['Payment requests'],
      summary: '支払依頼の作成',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の支払依頼を作成する</p>\n\n<p>支払依頼APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-payment-requests" target="_blank">freee会計支払依頼APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>\n    申請ステータス(下書き、申請中)の指定と変更、及び承認操作（承認する、却下する、申請者へ差し戻す、特権承認する、承認済み・却下済みを取り消す）は以下を参考にして行ってください。\n    <ul>\n      <li>\n        承認操作は申請ステータスが申請中、承認済み、却下のものだけが対象です。\n        <ul>\n          <li>\n            初回申請の場合\n            <ul><li>申請の作成（POST）</li></ul>\n          </li>\n          <li>\n            作成済みの申請の申請ステータス変更・更新する場合\n            <ul><li>申請の更新（PUT）</li></ul>\n          </li>\n          <li>\n            申請中、承認済み、却下の申請の承認操作を行う場合\n            <ul><li>承認操作の実行（POST）</li></ul>\n          </li>\n        </ul>\n      </li>\n      <li>申請の削除（DELETE）が可能なのは申請ステータスが下書き、差戻しの場合のみです</li>\n    </ul>\n  </li>\n  <li>\n    承認者の指定に部門役職データ連携を活用した、以下のいずれかの承認ステップを含む申請経路にも対応しています。\n    <ul>\n      <li>役職指定（申請者の所属部門）</li>\n      <li>役職指定（申請時に部門指定）</li>\n      <li>部門および役職指定</li>\n    </ul>\n    申請者がどの所属部門として申請するかは applicant_group_id で指定します。申請者が複数の部門に所属している場合は必須です。1段階目の承認ステップが部門選択型の場合は approval_flow_group_id を指定してください。\n  </li>\n  <li>本APIは条件分岐を含む申請経路にも対応しています。</li>\n  <li>本APIでは支払依頼の項目行一覧(payment_request_lines)は、最大100行までになります。</li>\n  <li>parent_id と parent_type で、各種申請または購買申請を親申請として関連付けられます。</li>\n</ul>',
      operationId: 'create_payment_request',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(PaymentRequestResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', PaymentRequestCreateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        title: type('string').describe('申請タイトル（250文字以内）'),
        'application_date?': type('string').describe(
          '申請日 (yyyy-mm-dd)\n指定しない場合は当日の日付が登録されます。',
        ),
        'description?': type('string').describe('備考。未指定の場合は空文字列になります。'),
        payment_request_lines: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'line_type?': type("'deal_line' | 'negative_line' | 'withholding_tax'").describe(
                  '行の種類（デフォルトは `deal_line`）\n* `deal_line` - 支払依頼の通常取引行\n* `negative_line` - 支払依頼の控除・マイナス行\n* `withholding_tax` - 源泉所得税行（1件のみ指定可能）',
                ),
                'description?': type('string').describe('内容'),
                amount: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .narrow((data, ctx) => data <= 99999999999n || ctx.mustBe('at most 99999999999'))
                  .describe(
                    '金額（円、税込）。申請中 (draft=false) で作成する場合は0より大きい値を指定してください。',
                  ),
                'account_item_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                  )
                    .or('null')
                    .describe(
                      '勘定科目ID（`/api/1/account_items` のレスポンス id で取得できます）',
                    ),
                ),
                'tax_code?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
                  .describe(
                    '税区分コード\n勘定科目IDを指定する場合は必須です。税区分コードは `/api/1/taxes/codes` で取得できます。',
                  ),
                'item_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('品目ID（`/api/1/items` のレスポンス id で取得できます）'),
                'section_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('部門ID（`/api/1/sections` のレスポンス id で取得できます）'),
                'tag_ids?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                    ).array(),
                  )
                  .describe('メモタグID の配列（`/api/1/tags` のレスポンス id で取得できます）'),
                'segment_1_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    'セグメント１タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント１が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                  ),
                'segment_2_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    'セグメント２タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント２が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                  ),
                'segment_3_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    'セグメント３タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント３が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                  ),
              }),
            ).array(),
          )
          .describe(
            '支払依頼の項目行一覧（配列）。最大100行までです。\n通常行 (line_type=`deal_line`) を最低1行含める必要があり、控除・マイナス行 (`negative_line`) や源泉所得税行 (`withholding_tax`) だけで構成することはできません。\n申請中 (draft=false) で作成する場合は、通常行の合計金額が控除・マイナス行と源泉所得税行の合計金額より大きい必要があります。',
          ),
        'approver_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '承認者のユーザーID\n「承認者を指定」の申請経路 (resource_type: `selected_user`) を利用する場合に指定してください。\n指定する承認者のユーザーIDは、申請経路取得API (`/api/1/approval_flow_routes`) のレスポンス steps[].users_ids から取得できます。',
          ),
        approval_flow_route_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '申請経路ID\n指定する申請経路IDは、申請経路一覧API (`/api/1/approval_flow_routes`) のレスポンス id から取得してください。\nusages に `PaymentRequest` を含む申請経路のみ利用可能です。',
          ),
        'applicant_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
            ),
        ),
        'approval_flow_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
            ),
        ),
        'parent_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '親申請ID\n法人エンタープライズプラン、法人アドバンスプラン（および旧法人プロフェッショナルプラン）で利用できます。\n承認済みの既存各種申請IDまたは購買申請IDのみ指定可能です（各種申請一覧API `/api/1/approval_requests`、購買申請一覧API `/api/1/purchase_requests` で取得できます）。\n親申請の種別を購買申請にする場合は parent_type に `PurchaseRequest` を指定してください。',
            ),
        ),
        'parent_type?': type("'ApprovalRequest' | 'PurchaseRequest' | null").describe(
          '親申請の種別（parent_id を指定した場合のみ有効）\n* `ApprovalRequest` - 各種申請（parent_type 未指定時のデフォルト）\n* `PurchaseRequest` - 購買申請\n\n上記以外の値を指定するとバリデーションエラーになります。',
        ),
        draft: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '支払依頼のステータス\n* `true` - 下書き (draft) で支払依頼を作成します\n* `false` - 申請中 (in_progress) で支払依頼を作成します',
          ),
        'document_code?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('請求書番号（255文字以内）'),
        'receipt_ids?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
            ).array(),
          )
          .describe(
            'ファイルボックス（証憑ファイル）ID の配列（`/api/1/receipts` で取得できます）',
          ),
        issue_date: type('string').describe('発生日 (yyyy-mm-dd)'),
        'payment_date?': type('string | null').describe(
          '支払期限 (yyyy-mm-dd)。指定しない場合は null で登録されます。',
        ),
        'payment_method?': type(
          "'none' | 'domestic_bank_transfer' | 'abroad_bank_transfer' | 'account_transfer' | 'credit_card'",
        ).describe(
          '支払方法（デフォルトは `none`）\n* `none` - 指定なし\n* `domestic_bank_transfer` - 国内振込\n* `abroad_bank_transfer` - 国外振込\n* `account_transfer` - 口座振替\n* `credit_card` - クレジットカード',
        ),
        'partner_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe('支払先の取引先ID（`/api/1/partners` のレスポンス id で取得できます）'),
        ),
        'partner_code?': type('string | null').describe(
          '支払先の取引先コード\npartner_id と同時指定した場合は partner_id が優先され、partner_code は無視されます。\n取引先コードを利用するには事業所側で「取引先コードを利用する」設定が有効になっている必要があります。',
        ),
        'bank_code?': type('string')
          .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
          .describe(
            '銀行コード（半角数字1桁〜4桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          ),
        'bank_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            '銀行名（255文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          ),
        'bank_name_kana?': type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe(
            '銀行名（カナ）（15文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          ),
        'branch_code?': type('string')
          .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
          .describe(
            '支店番号（半角数字1桁〜3桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          ),
        'branch_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            '支店名（255文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          ),
        'branch_kana?': type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe(
            '支店名（カナ）（15文字以内）\n指定可能な文字は、英数・カナ・丸括弧・ハイフン・スペースのみです。\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          ),
        'account_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 48 || ctx.mustBe('at most 48 characters'))
          .describe(
            '受取人名（カナ）（48文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          ),
        'account_number?': type('string')
          .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))
          .describe(
            '口座番号（半角数字1桁〜7桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          ),
        'account_type?': type(
          "'ordinary' | 'checking' | 'earmarked' | 'savings' | 'other'",
        ).describe(
          '口座種別（デフォルトは `ordinary`）\n* `ordinary` - 普通\n* `checking` - 当座\n* `earmarked` - 納税準備預金\n* `savings` - 貯蓄\n* `other` - その他\n\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        ),
        'qualified_invoice_status?': type("'qualified' | 'not_qualified' | 'unspecified'").describe(
          '適格請求書発行事業者の区分（キーを省略した場合は `unspecified` が適用されます）\n* `qualified` - 該当する\n* `not_qualified` - 該当しない\n* `unspecified` - 未選択\n\n支払依頼をインボイス要件をみたす申請として扱うかどうかを表します。\n以下の場合は `unspecified` 以外を指定できません:\n- issue_date が 2023年9月30日以前の場合\n- 事業所側のインボイス経過措置の税区分の設定が「使用する」になっていない場合',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/payment_requests/:id',
    describeRoute({
      tags: ['Payment requests'],
      summary: '支払依頼の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の支払依頼を取得する</p>\n\n<p>支払依頼APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-payment-requests" target="_blank">freee会計支払依頼APIの使い方</a>をご参照ください</p>',
      operationId: 'get_payment_request',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(PaymentRequestResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/payment_requests/:id',
    describeRoute({
      tags: ['Payment requests'],
      summary: '支払依頼の更新',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の支払依頼を更新する</p>\n\n<p>支払依頼APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-payment-requests" target="_blank">freee会計支払依頼APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIでは、支払依頼を更新することができます。</li>\n  <li>本APIでは、status(申請ステータス): draft:下書き, in_progress:申請中, feedback:差戻しのみ更新可能です。</li>\n  <li>\n    申請ステータス(下書き、申請中)の指定と変更、及び承認操作（承認する、却下する、申請者へ差し戻す、特権承認する、承認済み・却下済みを取り消す）は以下を参考にして行ってください。\n    <ul>\n      <li>\n        承認操作は申請ステータスが申請中、承認済み、却下のものだけが対象です。\n        <ul>\n          <li>\n            初回申請の場合\n            <ul><li>申請の作成（POST）</li></ul>\n          </li>\n          <li>\n            作成済みの申請の申請ステータス変更・更新する場合\n            <ul><li>申請の更新（PUT）</li></ul>\n          </li>\n          <li>\n            申請中、承認済み、却下の申請の承認操作を行う場合\n            <ul><li>承認操作の実行（POST）</li></ul>\n          </li>\n        </ul>\n      </li>\n      <li>申請の削除（DELETE）が可能なのは申請ステータスが下書き、差戻しの場合のみです</li>\n    </ul>\n  </li>\n  <li>\n    承認者の指定に部門役職データ連携を活用した、以下のいずれかの承認ステップを含む申請経路にも対応しています。\n    <ul>\n      <li>役職指定（申請者の所属部門）</li>\n      <li>役職指定（申請時に部門指定）</li>\n      <li>部門および役職指定</li>\n    </ul>\n    申請者がどの所属部門として申請するかは applicant_group_id で指定します。申請者が複数の部門に所属している場合は必須です。1段階目の承認ステップが部門選択型の場合は approval_flow_group_id を指定してください。\n  </li>\n  <li>本APIは条件分岐を含む申請経路にも対応しています。</li>\n  <li>申請ステータスが申請中の場合には、申請タイトル(title)、申請日(application_date)、申請経路ID(approval_flow_route_id)、承認者のユーザーID(approver_id)は更新ができません。</li>\n  <li>本APIでは支払依頼の項目行一覧(payment_request_lines)は、最大100行までになります。</li>\n  <li>parent_id と parent_type で、各種申請または購買申請を親申請として関連付けられます。parent_id に null を指定すると関連付けを解除し、キーを指定しない場合は親申請を更新しません。</li>\n</ul>',
      operationId: 'update_payment_request',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(PaymentRequestResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', PaymentRequestUpdateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('事業所ID'),
        title: type('string').describe(
          '申請タイトル（250文字以内）\n申請中 (in_progress) の支払依頼に対しては更新できません。下書き状態もしくは差戻し状態の場合のみ有効です。',
        ),
        'application_date?': type('string').describe(
          '申請日 (yyyy-mm-dd)\n指定しない場合は当日の日付が登録されます。\n申請中 (in_progress) の支払依頼に対しては更新できません。下書き状態もしくは差戻し状態の場合のみ有効です。',
        ),
        'description?': type('string').describe('備考。未指定の場合は空文字列で登録されます。'),
        payment_request_lines: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    '支払依頼の項目行ID\n既存項目行を更新する場合に指定します。ID を指定しない項目行は新規行として追加されます。\npayment_request_lines に含まれない既存の項目行は削除されます。更新後も残したい行は、必ず支払依頼の項目行 ID を指定して payment_request_lines に含めてください。',
                  ),
                'line_type?': type("'deal_line' | 'negative_line' | 'withholding_tax'").describe(
                  '行の種類（デフォルトは `deal_line`）\n* `deal_line` - 支払依頼の通常取引行\n* `negative_line` - 支払依頼の控除・マイナス行\n* `withholding_tax` - 源泉所得税行（1件のみ指定可能）',
                ),
                'description?': type('string').describe('内容'),
                amount: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .narrow((data, ctx) => data <= 99999999999n || ctx.mustBe('at most 99999999999'))
                  .describe(
                    '金額（円、税込）。申請中 (draft=false) で更新する場合は0より大きい値を指定してください。',
                  ),
                'account_item_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                  )
                    .or('null')
                    .describe(
                      '勘定科目ID（`/api/1/account_items` のレスポンス id で取得できます）',
                    ),
                ),
                'tax_code?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
                  .describe(
                    '税区分コード\n勘定科目IDを指定する場合は必須です。税区分コードは `/api/1/taxes/codes` で取得できます。',
                  ),
                'item_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('品目ID（`/api/1/items` のレスポンス id で取得できます）'),
                'section_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('部門ID（`/api/1/sections` のレスポンス id で取得できます）'),
                'tag_ids?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                    ).array(),
                  )
                  .describe('メモタグID の配列（`/api/1/tags` のレスポンス id で取得できます）'),
                'segment_1_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    'セグメント１タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント１が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                  ),
                'segment_2_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    'セグメント２タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント２が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                  ),
                'segment_3_tag_id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    'セグメント３タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント３が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                  ),
              }),
            ).array(),
          )
          .describe(
            '支払依頼の項目行一覧（配列）。最大100行までです。\n通常行 (line_type=`deal_line`) を最低1行含める必要があり、控除・マイナス行 (`negative_line`) や源泉所得税行 (`withholding_tax`) だけで構成することはできません。\n申請中 (draft=false) で更新する場合は、通常行の合計金額が控除・マイナス行と源泉所得税行の合計金額より大きい必要があります。',
          ),
        'approver_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '承認者のユーザーID\n「承認者を指定」の申請経路 (resource_type: `selected_user`) を利用する場合に指定してください。\n指定する承認者のユーザーIDは、申請経路取得API (`/api/1/approval_flow_routes`) のレスポンス steps[].users_ids から取得できます。\n申請中 (in_progress) の支払依頼に対しては更新できません。下書き状態もしくは差戻し状態の場合のみ有効です。',
          ),
        approval_flow_route_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '申請経路ID\n指定する申請経路IDは、申請経路一覧API (`/api/1/approval_flow_routes`) のレスポンス id から取得してください。\nusages に `PaymentRequest` を含む申請経路のみ利用可能です。\n申請中 (in_progress) の支払依頼に対しては更新できません。下書き状態もしくは差戻し状態の場合のみ有効です。',
          ),
        'applicant_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
            ),
        ),
        'approval_flow_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
            ),
        ),
        'parent_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '親申請ID\n法人エンタープライズプラン、法人アドバンスプラン（および旧法人プロフェッショナルプラン）で利用できます。\n承認済みの既存各種申請IDまたは購買申請IDのみ指定可能です（各種申請一覧API `/api/1/approval_requests`、購買申請一覧API `/api/1/purchase_requests` で取得できます）。\n* 親申請の種別を購買申請にする場合は parent_type に `PurchaseRequest` を指定してください。\n* `null` を指定すると、現在設定されている親申請との関連付けを解除します。\n* キーを指定しない場合、親申請は更新されません。\n* 親申請の更新には、申請フォームの設定で申請者（申請中の場合は承認者）による親申請の変更が許可されている必要があります。',
            ),
        ),
        'parent_type?': type("'ApprovalRequest' | 'PurchaseRequest' | null").describe(
          '親申請の種別（parent_id を指定した場合のみ有効）\n* `ApprovalRequest` - 各種申請（parent_type 未指定時のデフォルト）\n* `PurchaseRequest` - 購買申請\n\n上記以外の値を指定するとバリデーションエラーになります。',
        ),
        draft: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '支払依頼のステータス\n* `true` - 下書き (draft) で支払依頼を更新します\n* `false` - 申請中 (in_progress) で支払依頼を更新します',
          ),
        'document_code?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('請求書番号（255文字以内）'),
        'receipt_ids?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
            ).array(),
          )
          .describe(
            'ファイルボックス（証憑ファイル）ID の配列（`/api/1/receipts` で取得できます）',
          ),
        issue_date: type('string').describe('発生日 (yyyy-mm-dd)'),
        'payment_date?': type('string | null').describe(
          '支払期限 (yyyy-mm-dd)。指定しない場合は null で登録されます。',
        ),
        'payment_method?': type(
          "'none' | 'domestic_bank_transfer' | 'abroad_bank_transfer' | 'account_transfer' | 'credit_card'",
        ).describe(
          '支払方法（デフォルトは `none`）\n* `none` - 指定なし\n* `domestic_bank_transfer` - 国内振込\n* `abroad_bank_transfer` - 国外振込\n* `account_transfer` - 口座振替\n* `credit_card` - クレジットカード',
        ),
        'partner_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe('支払先の取引先ID（`/api/1/partners` のレスポンス id で取得できます）'),
        ),
        'partner_code?': type('string | null').describe(
          '支払先の取引先コード\npartner_id と同時指定した場合は partner_id が優先され、partner_code は無視されます。\n取引先コードを利用するには事業所側で「取引先コードを利用する」設定が有効になっている必要があります。',
        ),
        'bank_code?': type('string')
          .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
          .describe(
            '銀行コード（半角数字1桁〜4桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          ),
        'bank_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            '銀行名（255文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          ),
        'bank_name_kana?': type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe(
            '銀行名（カナ）（15文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          ),
        'branch_code?': type('string')
          .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
          .describe(
            '支店番号（半角数字1桁〜3桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          ),
        'branch_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            '支店名（255文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          ),
        'branch_kana?': type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe(
            '支店名（カナ）（15文字以内）\n指定可能な文字は、英数・カナ・丸括弧・ハイフン・スペースのみです。\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          ),
        'account_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 48 || ctx.mustBe('at most 48 characters'))
          .describe(
            '受取人名（カナ）（48文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          ),
        'account_number?': type('string')
          .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))
          .describe(
            '口座番号（半角数字1桁〜7桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          ),
        'account_type?': type(
          "'ordinary' | 'checking' | 'earmarked' | 'savings' | 'other'",
        ).describe(
          '口座種別（デフォルトは `ordinary`）\n* `ordinary` - 普通\n* `checking` - 当座\n* `earmarked` - 納税準備預金\n* `savings` - 貯蓄\n* `other` - その他\n\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        ),
        'qualified_invoice_status?': type("'qualified' | 'not_qualified' | 'unspecified'").describe(
          '適格請求書発行事業者の区分（キーを省略した場合は `unspecified` が適用されます）\n* `qualified` - 該当する\n* `not_qualified` - 該当しない\n* `unspecified` - 未選択\n\n支払依頼をインボイス要件をみたす申請として扱うかどうかを表します。\n以下の場合は `unspecified` 以外を指定できません:\n- issue_date が 2023年9月30日以前の場合\n- 事業所側のインボイス経過措置の税区分の設定が「使用する」になっていない場合',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/payment_requests/:id',
    describeRoute({
      tags: ['Payment requests'],
      summary: '支払依頼の削除',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の支払依頼を削除する</p>\n\n<p>支払依頼APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-payment-requests" target="_blank">freee会計支払依頼APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIでは、支払依頼の承認操作（承認する、却下する、申請者へ差し戻す、特権承認する、承認済み・却下済みを取り消す）を行うことができます。</li>\n  <li>\n    申請ステータス(下書き、申請中)の指定と変更、及び承認操作（承認する、却下する、申請者へ差し戻す、特権承認する、承認済み・却下済みを取り消す）は以下を参考にして行ってください。\n    <ul>\n      <li>\n        承認操作は申請ステータスが申請中、承認済み、却下のものだけが対象です。\n        <ul>\n          <li>\n            初回申請の場合\n            <ul><li>申請の作成（POST）</li></ul>\n          </li>\n          <li>\n            作成済みの申請の申請ステータス変更・更新する場合\n            <ul><li>申請の更新（PUT）</li></ul>\n          </li>\n          <li>\n            申請中、承認済み、却下の申請の承認操作を行う場合\n            <ul><li>承認操作の実行（POST）</li></ul>\n          </li>\n        </ul>\n      </li>\n      <li>申請の削除（DELETE）が可能なのは申請ステータスが下書き、差戻しの場合のみです</li>\n    </ul>\n  </li>\n</ul>',
      operationId: 'destroy_payment_request',
      responses: {
        '204': { description: '', content: {} },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/payment_requests/:id/actions',
    describeRoute({
      tags: ['Payment requests'],
      summary: '支払依頼の承認操作',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の支払依頼の承認操作を行う</p>\n\n<p>支払依頼APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-payment-requests" target="_blank">freee会計支払依頼APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIでは、支払依頼の承認操作（承認する、却下する、申請者へ差し戻す、特権承認する、承認済み・却下済みを取り消す）を行うことができます。</li>\n  <li>承認経路が「指定なし」の申請は、申請者本人は承認（approve）できません。</li>\n  <li>\n    申請ステータス(下書き、申請中)の指定と変更、及び承認操作（承認する、却下する、申請者へ差し戻す、特権承認する、承認済み・却下済みを取り消す）は以下を参考にして行ってください。\n    <ul>\n      <li>\n        承認操作は申請ステータスが申請中、承認済み、却下のものだけが対象です。\n        <ul>\n          <li>\n            初回申請の場合\n            <ul><li>申請の作成（POST）</li></ul>\n          </li>\n          <li>\n            作成済みの申請の申請ステータス変更・更新する場合\n            <ul><li>申請の更新（PUT）</li></ul>\n          </li>\n          <li>\n            申請中、承認済み、却下の申請の承認操作を行う場合\n            <ul><li>承認操作の実行（POST）</li></ul>\n          </li>\n        </ul>\n      </li>\n      <li>申請の削除（DELETE）が可能なのは申請ステータスが下書き、差戻しの場合のみです</li>\n    </ul>\n  </li>\n  <li>\n    承認者の指定に部門役職データ連携を活用した、以下のいずれかの承認ステップを含む申請経路にも対応しています。\n    <ul>\n      <li>役職指定（申請者の所属部門）</li>\n      <li>役職指定（申請時に部門指定）</li>\n      <li>部門および役職指定</li>\n    </ul>\n    次の承認ステップが部門選択型の場合は next_group_id を指定してください。\n  </li>\n  <li>本APIは条件分岐を含む申請経路にも対応しています。</li>\n</ul>',
      operationId: 'update_payment_request_action',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(PaymentRequestResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', PaymentRequestActionCreateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        approval_action: type(
          "'approve' | 'force_approve' | 'cancel' | 'reject' | 'feedback' | 'force_feedback'",
        ).describe(
          '承認操作\n* `approve` - 承認する\n* `force_approve` - 特権承認する\n* `cancel` - 申請を取り消す\n* `reject` - 却下する\n* `feedback` - 申請者へ差し戻す\n* `force_feedback` - 承認済み・却下済みを取り消す\n\n承認操作は申請ステータスが `in_progress` (申請中) / `approved` (承認済) / `rejected` (却下) のもののみが対象です。',
        ),
        target_step_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '対象承認ステップID。支払依頼の取得API (`GET /api/1/payment_requests/{id}`) のレスポンス current_step_id を送信してください。',
          ),
        target_round: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
          .describe(
            '対象 round。支払依頼の取得API (`GET /api/1/payment_requests/{id}`) のレスポンス current_round を送信してください。\n差し戻し等により申請が step の最初からやり直しになると round の値が増えます。',
          ),
        'next_approver_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '次ステップの承認者のユーザーID\n次の承認ステップが「申請時にメンバー指定」(resource_type: `selected_user`) の場合に、承認させるユーザーを指定してください。\n該当しない場合は null を指定するか省略できます。',
            ),
        ),
        'next_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '次ステップの承認部門ID<br>\n次の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
            ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/approval_requests',
    describeRoute({
      tags: ['Approval requests'],
      summary: '各種申請一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の各種申請一覧を取得する</p>\n\n<p>各種申請APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-approval-requests" target="_blank">freee会計の各種申請APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIでは、各種申請一覧を取得することができます。</li>\n  <li>\n    申請フォームの項目に契約書（freeeサイン連携）が利用されている各種申請については、API経由で参照は可能ですが、作成と更新ができません。\n  </li>\n</ul>',
      operationId: 'get_approval_requests',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(ApprovalRequestsIndexResponseSchema) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'status?': "'draft' | 'in_progress' | 'approved' | 'rejected' | 'feedback'",
        'application_number?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'title?': 'string',
        'form_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'start_application_date?': 'string',
        'end_application_date?': 'string',
        'applicant_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'min_amount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow(
            (data, ctx) =>
              data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
          )
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'max_amount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow(
            (data, ctx) =>
              data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
          )
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'approver_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/approval_requests',
    describeRoute({
      tags: ['Approval requests'],
      summary: '各種申請の作成',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の各種申請を作成する</p>\n\n<p>各種申請APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-approval-requests" target="_blank">freee会計の各種申請APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIでは、各種申請を作成することができます。</li>\n  <li>\n    申請項目(request_items)については、申請フォームで設定された項目のIDとそれに対応する値を入力してください。\n    <ul>\n      <li>タイトル(title)：文字列(必須項目, 255文字まで, 改行なし) 例)予算申請</li>\n      <li>1行コメント(single_line)：文字列(255文字まで, 改行なし) 例)予算に関する申請</li>\n      <li>複数行コメント(multi_line)：文字列(1000文字まで, 改行あり)\n      <br>\n      &nbsp;&nbsp;例)<br>\n      &nbsp;&nbsp;予算に関する申請<br>\n      &nbsp;&nbsp;申請日 2019-12-17<br>\n      </li>\n      <li>プルダウン(select)： プルダウンの選択肢の名前(改行なし) 例)開発部</li>\n      <li>複数選択(checkbox)： 選択肢名の JSON 配列文字列 例)["関東","九州"]</li>\n      <li>日付(date)： 日付形式 例)2019-12-17</li>\n      <li>金額(amount)： 数値(申請フォームで設定した上限・下限金額内の値, 改行なし) 例)10000</li>\n      <li>添付ファイル(receipt)： ファイルボックス（証憑ファイル）APIのID 例)1\n        <ul>\n          <li>ファイルボックスを参照できる権限が必要</li>\n          <li>自分のアップロードしたファイルのみ参照可能な権限のユーザーの場合、他ユーザーがアップロードしたファイルを指定できません</li>\n        </ul>\n      </li>\n      <li>部門ID(section)： 部門APIのID 例)1</li>\n        <ul>\n          <li>親部門は入力できません</li>\n          <li>ユーザーの所属するグループで利用不可な部門は入力できません</li>\n        </ul>\n      <li>取引先ID(partner)： 取引先APIのID 例)1</li>\n    </ul>\n  </li>\n  <li>申請項目に項目ID, 項目タイプの組み合わせが重複したものを入力できません</li>\n  <li>\n    申請ステータス(下書き、申請中)の指定と変更、及び承認操作（承認する、却下する、申請者へ差し戻す、特権承認する、承認済み・却下済みを取り消す）は以下を参考にして行ってください。\n    <ul>\n      <li>\n        承認操作は申請ステータスが申請中、承認済み、却下のものだけが対象です。\n        <ul>\n          <li>\n            初回申請の場合\n            <ul><li>申請の作成（POST）</li></ul>\n          </li>\n          <li>\n            作成済みの申請の申請ステータス変更・更新する場合\n            <ul><li>申請の更新（PUT）</li></ul>\n          </li>\n          <li>\n            申請中、承認済み、却下の申請の承認操作を行う場合\n            <ul><li>承認操作の実行（POST）</li></ul>\n          </li>\n        </ul>\n      </li>\n      <li>申請の削除（DELETE）が可能なのは申請ステータスが下書き、差戻しの場合のみです</li>\n    </ul>\n  </li>\n  <li>\n    承認者の指定に部門役職データ連携を活用した、以下のいずれかの承認ステップを含む申請経路にも対応しています。\n    <ul>\n      <li>役職指定（申請者の所属部門）</li>\n      <li>役職指定（申請時に部門指定）</li>\n      <li>部門および役職指定</li>\n    </ul>\n    申請者がどの所属部門として申請するかは applicant_group_id で指定します。申請者が複数の部門に所属している場合は必須です。1段階目の承認ステップが部門選択型の場合は approval_flow_group_id を指定してください。\n  </li>\n  <li>本APIは条件分岐を含む申請経路にも対応しています。</li>\n  <li>\n    申請フォームの項目に契約書（freeeサイン連携）が利用されている各種申請については、API経由で参照は可能ですが、作成と更新ができません。\n  </li>\n  <li>Web画面やAPIを通じて申請フォームが変更されると、本APIで使用する項目ID（request_itemsで指定するid）も変更されます。本API利用前に各種申請の取得APIを利用し、最新の申請フォームを取得することを推奨します。</li>\n  <li>申請中の申請を作成に成功した場合、申請者へメール、モバイルプッシュ、slack による通知をします\n    <ul>\n      <li>Webhook を有効にした事業所の場合は Webhook にも通知をします</li>\n    </ul>\n  </li>\n</ul>',
      operationId: 'create_approval_request',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(ApprovalRequestResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', ApprovalRequestCreateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        'application_date?': type('string').describe(
          '申請日 (yyyy-mm-dd)<br>\n指定しない場合は当日の日付が登録されます。\n',
        ),
        approval_flow_route_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('申請経路ID'),
        form_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('申請フォームID'),
        'approver_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('承認者のユーザーID'),
        'applicant_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
            ),
        ),
        'approval_flow_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
            ),
        ),
        draft: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '各種申請のステータス<br>\nfalseを指定した時は申請中（in_progress）で各種申請を作成します。<br>\ntrueを指定した時は下書き（draft）で各種申請を作成します。\n',
          ),
        'parent_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('親申請ID(既存各種申請IDのみ指定可能です。)'),
        request_items: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .describe('項目ID'),
              'type?': type(
                "'title' | 'single_line' | 'multi_line' | 'select' | 'checkbox' | 'date' | 'amount' | 'receipt' | 'section' | 'partner'",
              ).describe(
                '項目タイプ(title: 申請タイトル, single_line: 自由記述形式 1行, multi_line: 自由記述形式 複数行, select: プルダウン, checkbox: 複数選択, date: 日付, amount: 金額, receipt: 添付ファイル, section: 部門ID, partner: 取引先ID)',
              ),
              'value?': type('string').describe('項目の値'),
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/approval_requests/:id',
    describeRoute({
      tags: ['Approval requests'],
      summary: '各種申請の取得',
      description:
        '\n<h2 id="">概要</h2>\n\n<p>指定した事業所の各種申請を取得する</p>\n\n<p>各種申請APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-approval-requests" target="_blank">freee会計の各種申請APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>\n    申請フォームの項目に契約書（freeeサイン連携）が利用されている各種申請については、API経由で参照は可能ですが、作成と更新ができません。\n  </li>\n</ul>',
      operationId: 'get_approval_request',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ApprovalRequestResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/approval_requests/:id',
    describeRoute({
      tags: ['Approval requests'],
      summary: '各種申請の更新',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の各種申請を更新する</p>\n\n<p>各種申請APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-approval-requests" target="_blank">freee会計の各種申請APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIでは、各種申請を更新することができます。</li>\n  <li>\n    申請項目(request_items)については、各種申請の取得APIで取得したrequest_items.idとそれに対応する値を入力してください。\n    <ul>\n      <li>タイトル(title)：文字列(必須項目, 255文字まで, 改行なし) 例)予算申請</li>\n      <li>1行コメント(single_line)：文字列(255文字まで, 改行なし) 例)予算に関する申請</li>\n      <li>複数行コメント(multi_line)：文字列(1000文字まで, 改行あり)\n      <br>\n      &nbsp;&nbsp;例)<br>\n      &nbsp;&nbsp;予算に関する申請<br>\n      &nbsp;&nbsp;申請日 2019-12-17<br>\n      </li>\n      <li>プルダウン(select)： プルダウンの選択肢の名前(改行なし) 例)開発部</li>\n      <li>複数選択(checkbox)： 選択肢名の JSON 配列文字列 例)["関東","九州"]</li>\n      <li>日付(date)： 日付形式 例)2019-12-17</li>\n      <li>金額(amount)： 数値(申請フォームで設定した上限・下限金額内の値, 改行なし) 例)10000</li>\n      <li>添付ファイル(receipt)： ファイルボックス（証憑ファイル）APIのID 例)1\n        <ul>\n          <li>ファイルボックスを参照できる権限が必要</li>\n          <li>自分のアップロードしたファイルのみ参照可能な権限のユーザーの場合、他ユーザーがアップロードしたファイルを指定できません</li>\n        </ul>\n      </li>\n      <li>部門ID(section)： 部門APIのID 例)1</li>\n        <ul>\n          <li>親部門は入力できません</li>\n          <li>ユーザーの所属するグループで利用不可な部門は入力できません</li>\n        </ul>\n      <li>取引先ID(partner)： 取引先APIのID 例)1</li>\n    </ul>\n  </li>\n  <li>申請項目に項目ID, 項目タイプの組み合わせが重複したものを入力できません</li>\n  <li>本APIでは、status(申請ステータス): draft:下書き, feedback:差戻しのみ更新可能です。</li>\n  <li>\n    申請ステータス(下書き、申請中)の指定と変更、及び承認操作（承認する、却下する、申請者へ差し戻す、特権承認する、承認済み・却下済みを取り消す）は以下を参考にして行ってください。\n    <ul>\n      <li>\n        承認操作は申請ステータスが申請中、承認済み、却下のものだけが対象です。\n        <ul>\n          <li>\n            初回申請の場合\n            <ul><li>申請の作成（POST）</li></ul>\n          </li>\n          <li>\n            作成済みの申請の申請ステータス変更・更新する場合\n            <ul><li>申請の更新（PUT）</li></ul>\n          </li>\n          <li>\n            申請中、承認済み、却下の申請の承認操作を行う場合\n            <ul><li>承認操作の実行（POST）</li></ul>\n          </li>\n        </ul>\n      </li>\n      <li>申請の削除（DELETE）が可能なのは申請ステータスが下書き、差戻しの場合のみです</li>\n    </ul>\n  </li>\n  <li>\n    承認者の指定に部門役職データ連携を活用した、以下のいずれかの承認ステップを含む申請経路にも対応しています。\n    <ul>\n      <li>役職指定（申請者の所属部門）</li>\n      <li>役職指定（申請時に部門指定）</li>\n      <li>部門および役職指定</li>\n    </ul>\n    申請者がどの所属部門として申請するかは applicant_group_id で指定します。申請者が複数の部門に所属している場合は必須です。1段階目の承認ステップが部門選択型の場合は approval_flow_group_id を指定してください。\n  </li>\n  <li>本APIは条件分岐を含む申請経路にも対応しています。</li>\n  <li>\n    申請フォームの項目に契約書（freeeサイン連携）が利用されている各種申請については、API経由で参照は可能ですが、作成と更新ができません。\n  </li>\n  <li>Web画面やAPIを通じて申請フォームが変更されると、本APIで使用する項目ID（request_itemsで指定するid）も変更されます。本APIで使用する項目IDは申請作成時点の項目IDです。本API利用前に各種申請の取得APIを利用し、申請作成時点の項目IDを取得することを推奨します。</li>\n  <li>申請中の申請を作成に成功した場合、申請者へメール、モバイルプッシュ、slack による通知をします\n    <ul>\n      <li>申請を共有している場合、共有者へメール、slack による通知をします</li>\n      <li>Webhook を有効にした事業所の場合は Webhook にも通知をします</li>\n    </ul>\n  </li>\n</ul>',
      operationId: 'update_approval_request',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ApprovalRequestResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', ApprovalRequestUpdateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        'application_date?': type('string').describe(
          '申請日 (yyyy-mm-dd)<br>\n指定しない場合は当日の日付が登録されます。\n',
        ),
        approval_flow_route_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('申請経路ID'),
        'approver_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('承認者のユーザーID'),
        'applicant_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
            ),
        ),
        'approval_flow_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
            ),
        ),
        draft: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '各種申請のステータス<br>\nfalseを指定した時は申請中（in_progress）で各種申請を更新します。<br>\ntrueを指定した時は下書き（draft）で各種申請を更新します。\n',
          ),
        request_items: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                .describe('項目ID'),
              'type?': type(
                "'title' | 'single_line' | 'multi_line' | 'select' | 'checkbox' | 'date' | 'amount' | 'receipt' | 'section' | 'partner'",
              ).describe(
                '項目タイプ(title: 申請タイトル, single_line: 自由記述形式 1行, multi_line: 自由記述形式 複数行, select: プルダウン, checkbox: 複数選択, date: 日付, amount: 金額, receipt: 添付ファイル, section: 部門ID, partner: 取引先ID)',
              ),
              'value?': type('string').describe('項目の値'),
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/approval_requests/:id',
    describeRoute({
      tags: ['Approval requests'],
      summary: '各種申請の削除',
      description:
        '\n<h2 id="">概要</h2>\n\n<p>指定した事業所の各種申請を削除する</p>\n\n<p>各種申請APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-approval-requests" target="_blank">freee会計の各種申請APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>\n    申請ステータス(下書き、申請中)の指定と変更、及び承認操作（承認する、却下する、申請者へ差し戻す、特権承認する、承認済み・却下済みを取り消す）は以下を参考にして行ってください。\n    <ul>\n      <li>\n        承認操作は申請ステータスが申請中、承認済み、却下のものだけが対象です。\n        <ul>\n          <li>\n            初回申請の場合\n            <ul><li>申請の作成（POST）</li></ul>\n          </li>\n          <li>\n            作成済みの申請の申請ステータス変更・更新する場合\n            <ul><li>申請の更新（PUT）</li></ul>\n          </li>\n          <li>\n            申請中、承認済み、却下の申請の承認操作を行う場合\n            <ul><li>承認操作の実行（POST）</li></ul>\n          </li>\n        </ul>\n      </li>\n      <li>申請の削除（DELETE）が可能なのは申請ステータスが下書き、差戻しの場合のみです</li>\n    </ul>\n  </li>\n</ul>',
      operationId: 'destroy_approval_request',
      responses: {
        '204': { description: '', content: {} },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/approval_requests/:id/actions',
    describeRoute({
      tags: ['Approval requests'],
      summary: '各種申請の承認操作',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の各種申請の承認操作を行う</p>\n\n<p>各種申請APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-approval-requests" target="_blank">freee会計の各種申請APIの使い方</a>をご参照ください</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIでは、各種申請の承認操作（承認する、却下する、申請者へ差し戻す、特権承認する、承認済み・却下済みを取り消す）を行うことができます。</li>\n  <li>承認経路が「指定なし」の申請は、申請者本人は承認（approve）できません。</li>\n  <li>\n    申請ステータス(下書き、申請中)の指定と変更、及び承認操作（承認する、却下する、申請者へ差し戻す、特権承認する、承認済み・却下済みを取り消す）は以下を参考にして行ってください。\n    <ul>\n      <li>\n        承認操作は申請ステータスが申請中、承認済み、却下のものだけが対象です。\n        <ul>\n          <li>\n            初回申請の場合\n            <ul><li>申請の作成（POST）</li></ul>\n          </li>\n          <li>\n            作成済みの申請の申請ステータス変更・更新する場合\n            <ul><li>申請の更新（PUT）</li></ul>\n          </li>\n          <li>\n            申請中、承認済み、却下の申請の承認操作を行う場合\n            <ul><li>承認操作の実行（POST）</li></ul>\n          </li>\n        </ul>\n      </li>\n      <li>申請の削除（DELETE）が可能なのは申請ステータスが下書き、差戻しの場合のみです</li>\n    </ul>\n  </li>\n  <li>\n    承認者の指定に部門役職データ連携を活用した、以下のいずれかの承認ステップを含む申請経路にも対応しています。\n    <ul>\n      <li>役職指定（申請者の所属部門）</li>\n      <li>役職指定（申請時に部門指定）</li>\n      <li>部門および役職指定</li>\n    </ul>\n    次の承認ステップが部門選択型の場合は next_group_id を指定してください。\n  </li>\n  <li>本APIは条件分岐を含む申請経路にも対応しています。</li>\n  <li>\n    申請フォームの項目に契約書（freeeサイン連携）が利用されている各種申請については、API経由で参照は可能ですが、作成と更新ができません。\n  </li>\n</ul>',
      operationId: 'update_approval_request_action',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(ApprovalRequestResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', ApprovalRequestActionCreateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        approval_action: type(
          "'approve' | 'force_approve' | 'cancel' | 'reject' | 'feedback' | 'force_feedback'",
        ).describe(
          '操作(approve: 承認する、force_approve: 特権承認する、cancel: 申請を取り消す、reject: 却下する、feedback: 申請者へ差し戻す、force_feedback: 承認済み・却下済みを取り消す)',
        ),
        target_step_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            '対象承認ステップID 各種申請の取得APIレスポンス.current_step_idを送信してください。',
          ),
        target_round: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 2147483647')
          .describe(
            '対象round。差し戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。各種申請の取得APIレスポンス.current_roundを送信してください。',
          ),
        'next_approver_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe('次ステップの承認者のユーザーID'),
        ),
        'next_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '次ステップの承認部門ID<br>\n次の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
            ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/approval_requests/forms',
    describeRoute({
      tags: ['Approval requests'],
      summary: '各種申請の申請フォーム一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の各種申請の申請フォーム一覧を取得する</p>\n\n<p>各種申請APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-approval-requests" target="_blank">freee会計の各種申請APIの使い方</a>をご参照ください</p>',
      operationId: 'get_approval_request_forms',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(ApprovalRequestFormIndexResponseSchema) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/approval_requests/forms/:id',
    describeRoute({
      tags: ['Approval requests'],
      summary: '各種申請の申請フォームの取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の各種申請の申請フォームを取得する</p>\n\n<p>各種申請APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-approval-requests" target="_blank">freee会計の各種申請APIの使い方</a>をご参照ください</p>',
      operationId: 'get_approval_request_form',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ApprovalRequestFormResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/purchase_requests',
    describeRoute({
      tags: ['Purchase requests'],
      summary: '購買申請一覧の取得',
      description:
        '<h2 id="_1">概要</h2>\n\n<p>指定した事業所の購買申請一覧を取得する</p>\n\n<h2 id="_2">注意点</h2>\n\n<ul>\n  <li>レスポンスの amount は非推奨です。同じ値を返す budget_amount を使用してください。</li>\n</ul>',
      operationId: 'get_purchase_requests',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(PurchaseRequestsIndexResponseSchema) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/purchase_requests',
    describeRoute({
      tags: ['Purchase requests'],
      summary: '購買申請の作成',
      description: '<h2 id="_1">概要</h2>\n\n<p>指定した事業所の購買申請を作成する</p>',
      operationId: 'create_purchase_request',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(PurchaseRequestDetailResponseSchema) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', PurchaseRequestCreateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        purchase_request_form_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('購買申請の申請フォームID'),
        status: type("'draft' | 'in_progress'").describe(
          '申請ステータス<br>\ndraft を指定した時は下書きで購買申請を作成します。<br>\nin_progress を指定した時は申請中で購買申請を作成します。\n',
        ),
        'applicant_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe('申請者グループID'),
        ),
        'title?': type('string | null').describe('申請タイトル'),
        'description?': type('string | null').describe('申請の説明'),
        'occurrence_start_date?': type('string | null').describe('発生開始日 (yyyy-mm-dd)'),
        'occurrence_end_date?': type('string | null').describe('発生終了日 (yyyy-mm-dd)'),
        'approval_flow_route_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '申請経路ID（申請フォーム詳細の取得APIのレスポンスの flow_routes の id を指定してください。申請経路一覧の取得API /api/1/approval_flow_routes のレスポンスの id とは異なる値です）',
            ),
        ),
        'approval_flow_approver_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe('申請経路の承認者ユーザーID'),
        ),
        'approval_flow_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe('申請経路の承認グループID'),
        ),
        'observer_user_ids?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
            ).array(),
          )
          .describe('閲覧者のユーザーID'),
        'parent_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe('親申請ID'),
        ),
        'parent_type?': type('string | null').describe('親申請の種別'),
        'resubmission_from_purchase_request_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe('再決裁元の購買申請ID'),
        ),
        'purchase_request_lines?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'line_order?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('行番号'),
                amount: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('金額'),
                'content?': type('string').describe('内容'),
                'selected_payment_methods?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe('選択された支払方法'),
                'receipt_ids?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                    ).array(),
                  )
                  .describe('ファイルボックス（証憑ファイル）ID（配列）'),
                'receipt_field_values?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        field_id: type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                          .describe('ファイル添付項目ID'),
                        'receipt_ids?': type('unknown')
                          .pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type('string')
                                .pipe((data, ctx) =>
                                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    (data >= -9223372036854775808n &&
                                      data <= 9223372036854775807n) ||
                                    ctx.mustBe('an int64'),
                                )
                                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                            ).array(),
                          )
                          .describe('ファイルボックス（証憑ファイル）ID（配列）'),
                      }),
                    ).array(),
                  )
                  .describe('ファイル添付項目の値一覧（配列）'),
                'section_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                  )
                    .or('null')
                    .describe('部門ID'),
                ),
                'partner_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                  )
                    .or('null')
                    .describe('取引先ID'),
                ),
                'item_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                  )
                    .or('null')
                    .describe('品目ID'),
                ),
                'tag_ids?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                    ).array(),
                  )
                  .describe('メモタグID（配列）'),
                'segment_1_tag_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                  )
                    .or('null')
                    .describe('セグメント1タグID'),
                ),
                'segment_2_tag_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                  )
                    .or('null')
                    .describe('セグメント2タグID'),
                ),
                'segment_3_tag_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                  )
                    .or('null')
                    .describe('セグメント3タグID'),
                ),
                'scheduled_purchase_date?':
                  type('string | null').describe('購入予定日 (yyyy-mm-dd)'),
                'scheduled_purchase_end_date?': type('string | null').describe(
                  '購入予定終了日 (yyyy-mm-dd)',
                ),
              }),
            ).array(),
          )
          .describe('購買申請の項目行一覧（配列）'),
        'purchase_request_custom_values?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('カスタム項目値ID'),
                custom_form_part_id: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('カスタムフォーム項目ID'),
                'json_value?': type({
                  'single_line_string?': type('string | null').describe('1行テキスト'),
                  'multi_line_string?': type('string | null').describe('複数行テキスト'),
                  'single_date?': type('string | null').describe('日付 (yyyy-mm-dd)'),
                  'date_range?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type({
                        'start_date?': type('string | null').describe('開始日 (yyyy-mm-dd)'),
                        'end_date?': type('string | null').describe('終了日 (yyyy-mm-dd)'),
                      }),
                    )
                      .or('null')
                      .describe('日付期間'),
                  ),
                  'number?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    )
                      .or('null')
                      .describe('数値'),
                  ),
                  'pulldown?': type('string | null').describe('プルダウン値'),
                  'checkbox?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]')
                    .describe('チェックボックス値（配列）'),
                  'radio_button?': type('string | null').describe('ラジオボタン値'),
                }).describe('カスタム項目の値(項目種別により形式が異なる)'),
              }),
            ).array(),
          )
          .describe('カスタム項目の値一覧（配列）'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/purchase_requests/:id',
    describeRoute({
      tags: ['Purchase requests'],
      summary: '購買申請の取得',
      description: '<h2 id="_1">概要</h2>\n\n<p>指定した事業所の購買申請を取得する</p>',
      operationId: 'get_purchase_request',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(PurchaseRequestDetailResponseSchema) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/purchase_requests/:id',
    describeRoute({
      tags: ['Purchase requests'],
      summary: '購買申請の更新',
      description: '<h2 id="_1">概要</h2>\n\n<p>指定した事業所の購買申請を更新する</p>',
      operationId: 'update_purchase_request',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(PurchaseRequestDetailResponseSchema) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', PurchaseRequestUpdateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        purchase_request_form_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('購買申請の申請フォームID'),
        status: type("'draft' | 'in_progress'").describe(
          '申請ステータス<br>\ndraft を指定した時は下書きで購買申請を更新します。<br>\nin_progress を指定した時は申請中で購買申請を更新します。\n',
        ),
        'applicant_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe('申請者グループID'),
        ),
        'title?': type('string').describe('申請タイトル'),
        'description?': type('string | null').describe('申請の説明'),
        'occurrence_start_date?': type('string | null').describe('発生開始日 (yyyy-mm-dd)'),
        'occurrence_end_date?': type('string | null').describe('発生終了日 (yyyy-mm-dd)'),
        'approval_flow_route_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe(
              '申請経路ID（申請フォーム詳細の取得APIのレスポンスの flow_routes の id を指定してください。申請経路一覧の取得API /api/1/approval_flow_routes のレスポンスの id とは異なる値です）',
            ),
        ),
        'approval_flow_approver_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe('申請経路の承認者ユーザーID'),
        ),
        'approval_flow_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe('申請経路の承認グループID'),
        ),
        'purchase_request_lines?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('購買申請の項目行ID（新規行の場合は指定しない）'),
                'line_order?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                  .describe('行番号'),
                amount: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('金額'),
                'content?': type('string').describe('内容'),
                'selected_payment_methods?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe('選択された支払方法'),
                'receipt_ids?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                    ).array(),
                  )
                  .describe('ファイルボックス（証憑ファイル）ID（配列）'),
                'receipt_field_values?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        field_id: type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                          .describe('ファイル添付項目ID'),
                        'receipt_ids?': type('unknown')
                          .pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type('string')
                                .pipe((data, ctx) =>
                                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    (data >= -9223372036854775808n &&
                                      data <= 9223372036854775807n) ||
                                    ctx.mustBe('an int64'),
                                )
                                .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                            ).array(),
                          )
                          .describe('ファイルボックス（証憑ファイル）ID（配列）'),
                      }),
                    ).array(),
                  )
                  .describe('ファイル添付項目の値一覧（配列）'),
                'section_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                  )
                    .or('null')
                    .describe('部門ID'),
                ),
                'partner_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                  )
                    .or('null')
                    .describe('取引先ID'),
                ),
                'item_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                  )
                    .or('null')
                    .describe('品目ID'),
                ),
                'tag_ids?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                    ).array(),
                  )
                  .describe('メモタグID（配列）'),
                'segment_1_tag_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                  )
                    .or('null')
                    .describe('セグメント1タグID'),
                ),
                'segment_2_tag_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                  )
                    .or('null')
                    .describe('セグメント2タグID'),
                ),
                'segment_3_tag_id?': type('unknown').pipe(
                  (data) => (data === 'null' ? null : data),
                  type(
                    type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
                  )
                    .or('null')
                    .describe('セグメント3タグID'),
                ),
                'scheduled_purchase_date?':
                  type('string | null').describe('購入予定日 (yyyy-mm-dd)'),
                'scheduled_purchase_end_date?': type('string | null').describe(
                  '購入予定終了日 (yyyy-mm-dd)',
                ),
              }),
            ).array(),
          )
          .describe('購買申請の項目行一覧（配列）'),
        'purchase_request_custom_values?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('カスタム項目値ID'),
                custom_form_part_id: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe('カスタムフォーム項目ID'),
                'json_value?': type({
                  'single_line_string?': type('string | null').describe('1行テキスト'),
                  'multi_line_string?': type('string | null').describe('複数行テキスト'),
                  'single_date?': type('string | null').describe('日付 (yyyy-mm-dd)'),
                  'date_range?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type({
                        'start_date?': type('string | null').describe('開始日 (yyyy-mm-dd)'),
                        'end_date?': type('string | null').describe('終了日 (yyyy-mm-dd)'),
                      }),
                    )
                      .or('null')
                      .describe('日付期間'),
                  ),
                  'number?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    )
                      .or('null')
                      .describe('数値'),
                  ),
                  'pulldown?': type('string | null').describe('プルダウン値'),
                  'checkbox?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]')
                    .describe('チェックボックス値（配列）'),
                  'radio_button?': type('string | null').describe('ラジオボタン値'),
                }).describe('カスタム項目の値(項目種別により形式が異なる)'),
              }),
            ).array(),
          )
          .describe('カスタム項目の値一覧（配列）'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/purchase_requests/:id',
    describeRoute({
      tags: ['Purchase requests'],
      summary: '購買申請の削除',
      description: '<h2 id="_1">概要</h2>\n\n<p>指定した事業所の購買申請を削除する</p>',
      operationId: 'destroy_purchase_request',
      responses: {
        '204': { description: '', content: {} },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/purchase_requests/forms',
    describeRoute({
      tags: ['Purchase requests'],
      summary: '購買申請の申請フォーム一覧の取得',
      description:
        '<h2 id="_1">概要</h2>\n\n<p>指定した事業所の購買申請の申請フォーム一覧を取得する</p>\n\n<h2 id="_2">注意点</h2>\n\n<ul>\n  <li>status を指定しない場合、削除済み（deleted）の申請フォームも含めて返します。申請で使用できる申請フォームのみを取得する場合は、status に active を指定してください。</li>\n</ul>',
      operationId: 'get_purchase_requests_forms',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(PurchaseRequestFormIndexResponseSchema) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'status?': "'draft' | 'active' | 'deleted'",
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/purchase_requests/forms/:id',
    describeRoute({
      tags: ['Purchase requests'],
      summary: '購買申請の申請フォーム詳細の取得',
      description:
        '<h2 id="_1">概要</h2>\n\n<p>指定した事業所の購買申請の申請フォーム詳細を取得する</p>\n\n<h2 id="_2">注意点</h2>\n\n<ul>\n  <li>購買申請の作成・更新時に指定する approval_flow_route_id には、本APIのレスポンスの flow_routes の id を指定してください。申請経路一覧の取得API（/api/1/approval_flow_routes）のレスポンスの id は本APIの flow_routes の src_id に対応しており、flow_routes の id とは異なる値です。</li>\n</ul>',
      operationId: 'get_purchase_requests_form',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(PurchaseRequestFormDetailResponseSchema) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/purchase_requests/:id/actions',
    describeRoute({
      tags: ['Purchase requests'],
      summary: '購買申請の承認操作',
      description:
        '<h2 id="_1">概要</h2>\n\n<p>指定した事業所の購買申請の承認操作を行う</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>承認経路が「指定なし」の申請は、申請者本人は承認（approve）できません。</li>\n</ul>',
      operationId: 'create_purchase_request_action',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(PurchaseRequestDetailResponseSchema) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', PurchaseRequestActionCreateParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        do_action: type("'apply' | 'approve' | 'reject' | 'feedback'").describe(
          '操作(apply: 申請する、approve: 承認する、reject: 却下する、feedback: 申請者へ差し戻す)',
        ),
        'next_approver_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe('次の承認ステップの承認者のユーザーID'),
        ),
        'next_group_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
          )
            .or('null')
            .describe('次の承認ステップの承認グループID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/purchase_requests/:purchase_request_id/purchase_budget',
    describeRoute({
      tags: ['Purchase requests'],
      summary: '購買申請の購買予算と予算消化の取得',
      description:
        '<h2 id="_1">概要</h2>\n\n<p>指定した購買申請に対する購買予算額と予算消化を取得します。</p>\n\n<h2 id="_2">金額</h2>\n\n<ul>\n  <li>金額の単位は円です。</li>\n  <li>consumed_amount は購買予算全体の税込消化額です。</li>\n  <li>budget_consumptions は予算を消化した全明細です。</li>\n</ul>\n\n<h2 id="_3">予算追跡状態</h2>\n\n<ul>\n  <li>in_progress と approved は購買予算の状態です。</li>\n  <li>下書き・差戻し・却下などの予算追跡対象外の場合は not_tracked です。</li>\n</ul>\n\n<h2 id="_4">権限</h2>\n\n<ul>\n  <li>対象購買申請の閲覧権限が必要です。</li>\n  <li>閲覧できない購買申請は存在しないものとして 404 を返します。</li>\n</ul>',
      operationId: 'get_purchase_request_purchase_budget',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(PurchaseRequestPurchaseBudgetResponseSchema) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '503': {
          description: '',
          content: { 'application/json': { schema: resolver(ServiceUnavailableErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        purchase_request_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/approval_flow_routes',
    describeRoute({
      tags: ['Approval flow routes'],
      summary: '申請経路一覧の取得',
      description:
        '\n<h2 id="">概要</h2>\n\n<p>指定した事業所の申請経路一覧を取得する</p>\n\n<p>各種申請APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-approval-requests" target="_blank">freee会計の各種申請APIの使い方</a>をご参照ください</p>\n<p>経費精算APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-expense-applications" target="_blank">freee会計の経費精算APIの使い方</a>をご参照ください</p>\n\n<h2 id="">注意点</h2>\n\n<ul>\n  <li>\n    <p>承認ステップの詳細（steps）は本APIのレスポンスには含まれません。承認方法や分岐条件を確認する場合は、申請経路の取得（GET /api/1/approval_flow_routes/{id}）をご利用ください。</p>\n  </li>\n</ul>',
      operationId: 'get_approval_flow_routes',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(ApprovalFlowRoutesIndexResponseSchema) },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'included_user_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'usage?':
          "'TxnApproval' | 'ExpenseApplication' | 'PaymentRequest' | 'ApprovalRequest' | 'DocApproval'",
        'request_form_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/approval_flow_routes/:id',
    describeRoute({
      tags: ['Approval flow routes'],
      summary: '申請経路の取得',
      description:
        '\n<h2 id="">概要</h2>\n\n<p>指定した事業所の申請経路を取得する</p>\n\n<p>各種申請APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-approval-requests" target="_blank">freee会計の各種申請APIの使い方</a>をご参照ください</p>\n<p>経費精算APIの使い方については、<a href="https://developer.freee.co.jp/tips/accounting-expense-applications" target="_blank">freee会計の経費精算APIの使い方</a>をご参照ください</p>\n\n<h2 id="">注意点</h2>\n\n<ul>\n  <li>\n    <p>承認ステップごとの承認方法は steps[].resource_type で判別できます。役職で承認者を指定する承認ステップ（and_position / or_position）では steps[].approver_determination_type、steps[].group、steps[].position_types を、条件分岐の承認ステップ（switchable）では steps[].switching_rules をご参照ください。</p>\n  </li>\n</ul>',
      operationId: 'get_approval_flow_route',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ApprovalFlowRouteResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/segments/:segment_id/tags',
    describeRoute({
      tags: ['Segment tags'],
      summary: 'セグメントタグ一覧の取得',
      description:
        '<h2 id="_1">概要</h2>\n<p>指定した事業所に登録されているセグメントタグの一覧を取得します。取引や振替伝票の明細に付与するセグメントタグを参照する用途を想定しています。</p>\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>segment_id にはセグメント区分（1、2、3）を指定します。利用できるセグメント区分は事業所の契約プランによって異なり、利用できない区分を指定した場合はエラーになります。</li>\n  <li>start_update_date / end_update_date でセグメントタグの更新日を範囲指定して絞り込めます。JST の日付を yyyy-mm-dd で指定してください（どちらも指定日を含みます）。</li>\n  <li>セグメントタグコード（code）は、事業所の設定でセグメントタグコードを使用する設定にしている場合のみレスポンスに含まれます。設定が無効の場合は code キー自体が返りません。</li>\n</ul>',
      operationId: 'get_segment_tags',
      responses: {
        '200': {
          description: 'セグメントタグの一覧',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  segment_tags: type(SegmentTagSchema).array().describe('セグメントタグの一覧'),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'リクエストパラメータが不正です',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: 'アクセストークンが無効です',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所またはセグメント区分を利用する権限がありません',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '内部エラーが発生しました',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        segment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 3n || ctx.mustBe('at most 3')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'start_update_date?': 'string',
        'end_update_date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/segments/:segment_id/tags',
    describeRoute({
      tags: ['Segment tags'],
      summary: 'セグメントタグの作成',
      description:
        '<h2 id="_1">概要</h2>\n<p>指定した事業所のセグメント区分に、新しいセグメントタグを作成します。作成したタグは取引や振替伝票の明細に付与できます。</p>\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>segment_id にはセグメント区分（1、2、3）を指定します。利用できない区分を指定した場合はエラーになります。</li>\n  <li>セグメントタグ名（name）は、事業所内の同じセグメント区分で重複できません。</li>\n  <li>セグメントタグコード（code）は、事業所の設定でセグメントタグコードを使用する設定にしている場合のみ保存されます。設定が無効の場合は指定しても保存されません。</li>\n</ul>',
      operationId: 'create_segment_tag',
      responses: {
        '201': {
          description: 'セグメントタグを作成しました',
          content: { 'application/json': { schema: resolver(SegmentTagResponseSchema) } },
        },
        '400': {
          description: 'リクエストパラメータが不正です',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: 'アクセストークンが無効です',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所またはセグメント区分を利用する権限がありません',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '内部エラーが発生しました',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        segment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 3n || ctx.mustBe('at most 3')),
      }),
    ),
    validator('json', SegmentTagParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('セグメントタグを作成・更新する対象の事業所ID'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'セグメントタグ名 (100文字以内)。事業所内の同じセグメント区分で重複できません。',
          ),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
          ),
        )
          .or('null')
          .describe('備考 (30文字以内)。省略した場合は未設定（null）になります。'),
        'shortcut1?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
        )
          .or('null')
          .describe(
            'ショートカット1 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。省略した場合は未設定（null）になります。',
          ),
        'shortcut2?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
        )
          .or('null')
          .describe(
            'ショートカット2 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。省略した場合は未設定（null）になります。',
          ),
        'code?': type(
          type('string')
            .and(/^[0-9a-zA-Z_-]+$/)
            .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        )
          .or('null')
          .describe(
            'セグメントタグコード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内の同じセグメント区分で重複できません。事業所の設定でセグメントタグコードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても保存されません。省略した場合は未設定（null）になります。',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/segments/:segment_id/tags/:id',
    describeRoute({
      tags: ['Segment tags'],
      summary: 'セグメントタグの更新',
      description:
        '<h2 id="_1">概要</h2>\n<p>セグメントタグIDを指定して、セグメントタグの情報を更新します。このAPIはセグメントタグの作成は行いません。</p>\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>セグメントタグ名（name）は、事業所内の同じセグメント区分で重複できません。</li>\n  <li>description / shortcut1 / shortcut2 / code は、省略した場合に未設定（null）へ更新されます。値を維持したい場合は現在の値を指定してください。</li>\n  <li>セグメントタグコード（code）は、事業所の設定でセグメントタグコードを使用する設定にしている場合のみ更新されます。設定が無効の場合は指定しても保存されません。</li>\n  <li>存在しないか既に削除されたセグメントタグIDを指定した場合は 404 エラーになります。</li>\n</ul>',
      operationId: 'update_segment_tag',
      responses: {
        '200': {
          description: 'セグメントタグを更新しました',
          content: { 'application/json': { schema: resolver(SegmentTagResponseSchema) } },
        },
        '400': {
          description: 'リクエストパラメータが不正です',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: 'アクセストークンが無効です',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所またはセグメント区分を利用する権限がありません',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '指定したセグメントタグIDに該当するタグが存在しないか、既に削除されています',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '内部エラーが発生しました',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        segment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 3n || ctx.mustBe('at most 3')),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator('json', SegmentTagParamsSchema),
    validator(
      'form',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('セグメントタグを作成・更新する対象の事業所ID'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'セグメントタグ名 (100文字以内)。事業所内の同じセグメント区分で重複できません。',
          ),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
          ),
        )
          .or('null')
          .describe('備考 (30文字以内)。省略した場合は未設定（null）になります。'),
        'shortcut1?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
        )
          .or('null')
          .describe(
            'ショートカット1 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。省略した場合は未設定（null）になります。',
          ),
        'shortcut2?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
          ),
        )
          .or('null')
          .describe(
            'ショートカット2 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。省略した場合は未設定（null）になります。',
          ),
        'code?': type(
          type('string')
            .and(/^[0-9a-zA-Z_-]+$/)
            .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        )
          .or('null')
          .describe(
            'セグメントタグコード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内の同じセグメント区分で重複できません。事業所の設定でセグメントタグコードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても保存されません。省略した場合は未設定（null）になります。',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/segments/:segment_id/tags/:id',
    describeRoute({
      tags: ['Segment tags'],
      summary: 'セグメントタグの削除',
      description:
        '<h2 id="_1">概要</h2>\n<p>セグメントタグIDを指定して、セグメントタグを削除します。</p>\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>取引明細や振替伝票などで使用されているセグメントタグは削除できず、400 エラーになります。</li>\n  <li>存在しないか既に削除されたセグメントタグIDを指定した場合は 404 エラーになります。</li>\n</ul>',
      operationId: 'destroy_segments_tag',
      responses: {
        '204': { description: 'セグメントタグを削除しました', content: {} },
        '400': {
          description: '使用中のセグメントタグなど、削除できない対象が指定されました',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: 'アクセストークンが無効です',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所またはセグメント区分を利用する権限がありません',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '指定したセグメントタグIDに該当するタグが存在しないか、既に削除されています',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '内部エラーが発生しました',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        segment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 3n || ctx.mustBe('at most 3')),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/segments/:segment_id/tags/code/upsert',
    describeRoute({
      tags: ['Segment tags'],
      summary: 'セグメントタグの更新（作成）',
      description:
        '<h2 id="_1">概要</h2>\n<p>セグメントタグコード（code）をキーにセグメントタグを更新し、該当するタグが存在しない場合は新規作成します。外部システムとの連携でセグメントタグマスタを登録・更新する用途を想定しています。</p>\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIを利用するには、事業所の設定でセグメントタグコードを使用する設定にする必要があります。設定が無効な事業所への呼び出しは 400 エラーになります。</li>\n  <li>segment_tag オブジェクト内で code を指定することはできません。セグメントタグコードは変更できないため、リクエストボディ直下の code のみを指定してください。</li>\n  <li>更新した場合は 200 OK、新規作成した場合は 201 Created を返します。処理結果は HTTP ステータスコードで判別してください。</li>\n  <li>description / shortcut1 / shortcut2 は、省略した場合に未設定（null）へ更新されます。値を維持したい場合は現在の値を指定してください。</li>\n  <li>セグメントタグ名（name）は、事業所内の同じセグメント区分で重複できません。</li>\n</ul>',
      operationId: 'upsert_segment_tag',
      responses: {
        '200': {
          description: '既存のセグメントタグを更新しました',
          content: { 'application/json': { schema: resolver(SegmentTagResponseSchema) } },
        },
        '201': {
          description: 'セグメントタグを作成しました',
          content: { 'application/json': { schema: resolver(SegmentTagResponseSchema) } },
        },
        '400': {
          description: 'リクエストパラメータが不正です',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: 'アクセストークンが無効です',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '指定した事業所またはセグメント区分を利用する権限がありません',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '内部エラーが発生しました',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        segment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 3n || ctx.mustBe('at most 3')),
      }),
    ),
    validator(
      'json',
      type({
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('セグメントタグを更新・作成する対象の事業所ID'),
        code: type('string')
          .and(/^[0-9a-zA-Z_-]+$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe(
            'セグメントタグコード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。更新・作成対象を特定するキーであり、このコード自体は変更できません。',
          ),
        segment_tag: type({
          name: type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe(
              'セグメントタグ名 (100文字以内)。事業所内の同じセグメント区分で重複できません。',
            ),
          'description?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
            ),
          )
            .or('null')
            .describe('備考 (30文字以内)。省略した場合は未設定（null）になります。'),
          'shortcut1?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
            ),
          )
            .or('null')
            .describe(
              'ショートカット1 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。省略した場合は未設定（null）になります。',
            ),
          'shortcut2?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
            ),
          )
            .or('null')
            .describe(
              'ショートカット2 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。省略した場合は未設定（null）になります。',
            ),
        }).describe(
          'セグメントタグに設定する内容。code（セグメントタグコード）はこのオブジェクト内には指定できません。',
        ),
      }),
    ),
    validator(
      'form',
      Paths1api111segments1SegmentId1tags1code1upsertPutRequestBodyContentApplication1jsonSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/fixed_assets',
    describeRoute({
      tags: ['Fixed assets'],
      summary: '固定資産一覧の取得',
      description:
        '<h2 id="_1">概要</h2>\n<p>指定した事業所の固定資産一覧を取得する</p>\n<p>target_dateで指定した会計期間に償却データが存在する固定資産を、固定資産IDの昇順で返します。</p>\n\n<h2 id="_2">定義</h2>\n<ul>\n  <li>このAPIは法人エンタープライズに加入している事業所のみが利用できます。</li>\n  <li><p>target_date : 表示したい会計期間の開始年月日。開始年月日以外を指定した場合は、その日付が含まれる会計期間が対象となります。</p></li>\n  <li><p>depreciation_amount : 本年分の償却費合計</p></li>\n  <li><p>depreciation_method : 償却方法</p></li>\n  <li><p>depreciation_account_item_id : 減価償却に使う勘定科目</p></li>\n  <li><p>acquisition_cost : 取得価額</p></li>\n  <li><p>opening_balance : 期首残高</p></li>\n  <li><p>undepreciated_balance : 未償却残高。土地などの償却しない固定資産はnullが返ります。</p></li>\n  <li><p>opening_accumulated_depreciation : 期首減価償却累計額</p></li>\n  <li><p>closing_accumulated_depreciation : 期末減価償却累計額</p></li>\n</ul>\n<h2 id="_3">注意点</h2>\n<ul>\n  <li><p>up_to_dateがfalseの場合、残高の集計が完了していません。最新の集計結果を確認したい場合は、時間を空けて再度取得する必要があります。</p></li>\n  <li><p>このAPIはfreee会計の固定資産台帳を取得します。freee固定資産で登録した固定資産は取得できませんのでご注意ください。<a href="https://docs.google.com/presentation/d/1LDrOH1d8FJeCA_qTJuIXwcou1kh00dCLR_X8nacPb98/edit?usp=sharing">freee固定資産の詳細はこちらをご覧ください。</a></p></li>\n</ul>',
      operationId: 'get_fixed_assets',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(FixedAssetResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        target_date: type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 200n || ctx.mustBe('at most 200')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/account_groups',
    describeRoute({
      tags: ['Account groups'],
      summary: '決算書表示名の作成',
      description:
        '\n<h2 id="_1">概要</h2>\n<p>指定した事業所の決算書表示名（小カテゴリー）を作成する</p>\n<p>決算書表示名は、貸借対照表・損益計算書などの決算書上で勘定科目をまとめて表示するための表示名です。勘定科目カテゴリー（中分類）の配下に作成され、勘定科目の作成・更新時に決算書表示名として指定できるようになります。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>nameは同一年度内で一意である必要があります。すでに存在する決算書表示名と同じnameを指定した場合は400エラーになります。</li>\n  <li>account_category_idには、決算書表示名を配下に作成できる勘定科目カテゴリーのみ指定できます。指定可能な値はSelectablesフォーム用選択項目情報エンドポイント(account_groups.account_category_id)で取得してください。</li>\n  <li>indexを指定しない場合、決算書表示名は同一勘定科目カテゴリー内の末尾に追加されます。</li>\n</ul>',
      operationId: 'create_account_group',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(AccountGroupCreateResponseSchema) } },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator('json', AccountGroupCreateParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/user_matchers',
    describeRoute({
      tags: ['User matchers'],
      summary: '自動登録ルール一覧の取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の自動登録ルール一覧を取得する</p>\n\n<p>自動登録ルールとは、口座から同期された明細（入出金データ）の内容をもとに、取引や振替の登録・推測を自動で行うためのルールです。</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>activeパラメータを指定しない場合は、有効な自動登録ルールのみが返ります。無効なルールも含めて取得する場合はactive=allを指定してください。</li>\n  <li>一覧は自動登録ルールID（id）の降順で返ります。</li>\n  <li>walletableパラメータは口座名の完全一致で絞り込みます。指定した名前の口座が事業所に存在しない場合は空の一覧が返ります。</li>\n  <li>offsetはlimitの倍数である必要があります。</li>\n</ul>',
      operationId: 'get_user_matchers',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  data: type(
                    type({
                      id: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                        .describe('自動登録ルールID'),
                      entry_side_str: type("'income' | 'expense'").describe(
                        '入金/出金\n* income: 入金\n* expense: 出金\n',
                      ),
                      description: type('string | null').describe(
                        '説明文。明細の取引内容とのマッチングに使用される文字列です。condition=4(指定なし)の場合は空文字列が返ります。',
                      ),
                      condition: type('0 | 1 | 2 | 3 | 4').describe(
                        'マッチ条件\n* 0: 部分一致(partial)\n* 1: 前方一致(forward)\n* 2: 後方一致(backward)\n* 3: 完全一致(exact)\n* 4: 指定なし(wildcard)\n',
                      ),
                      priority: type('number.integer').describe('優先度'),
                      act: type
                        .enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12)
                        .describe(
                          '登録タイプ\n* 0: 取引を推測する(manual_standard)\n* 1: 取引を登録する(auto_standard)\n* 2: 振替を推測する(manual_transfer)\n* 3: 振替を登録する(auto_transfer)\n* 4: 無視する取引を登録する(auto_ignore)\n* 5: 取引テンプレートを推測する(manual_template)\n* 6: 未決済取引の消込を推測する(manual_scrub)\n* 7: 未決済取引の消込を登録する(auto_scrub)\n* 8: 一括振込ファイル消込を推測する(manual_output_zengin_scrub)\n* 9: 一括振込ファイル消込を登録する(auto_output_zengin_scrub)\n* 10: 無視する取引を推測する(manual_ignore)\n* 11: プライベート取引を推測する(manual_private)\n* 12: プライベート取引を登録する(auto_private)\n\nactの種類により、返されるフィールド（tax_name、account_item_name、deal_description等）が異なります。\n',
                        ),
                      'tax_name?': type('string | null').describe(
                        '税区分名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                      ),
                      'min_amount?': type(
                        type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      )
                        .or('null')
                        .describe('最小金額 (単位: 円)。ルールが未設定の場合はnullが返ります。'),
                      'max_amount?': type(
                        type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      )
                        .or('null')
                        .describe('最大金額 (単位: 円)。ルールが未設定の場合はnullが返ります。'),
                      'deal_description?': type('string | null').describe(
                        '取引の備考\nact=0,1,2,3の場合のみ値が返ります。act=4,10,11,12では常にnullです。\n',
                      ),
                      'walletable?': type('string | null').describe('口座名'),
                      'transfer_walletable?': type('string | null').describe(
                        '振替先口座名\nact=2,3(振替を推測/登録)の場合のみ値が返ります。\n',
                      ),
                      'account_item_name?': type('string | null').describe(
                        '勘定科目名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                      ),
                      'partner_name?': type('string | null').describe(
                        '取引先名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                      ),
                      'item_name?': type('string | null').describe(
                        '品目名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                      ),
                      'section_name?': type('string | null').describe(
                        '部門名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                      ),
                      'division_tag_1_name?': type('string | null').describe(
                        'セグメント1タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                      ),
                      'division_tag_2_name?': type('string | null').describe(
                        'セグメント2タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                      ),
                      'division_tag_3_name?': type('string | null').describe(
                        'セグメント3タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                      ),
                      'default_tag_names?': type('string[] | null').describe(
                        'メモタグ名の配列\nact=0,1(取引を推測/登録)の場合のみ値が返ります。メモタグが1つも設定されていない場合はnullが返ります。\n',
                      ),
                      'last_updated_user_id?': type('number.integer | null').describe(
                        '最終更新ユーザーID\n* 0: freeeシステムによる更新\n',
                      ),
                      'user_name?': type('string | null').describe(
                        '最終更新ユーザー名。表示名が未設定の場合はメールアドレスが返ります。freeeシステムによる更新の場合は「freee」、ユーザー情報を取得できない場合は「-」が返ります。',
                      ),
                      'updated_at?': type('string | null').describe('更新日 (yyyy-mm-dd)'),
                      'corrected_wallet_txn_count?': type('number.integer | null').describe(
                        '適用明細数(正答件数)。統計情報が存在しない場合はnullが返ります。',
                      ),
                      'corrected_wallet_txn_count_percentage?': type(
                        'number.integer | null',
                      ).describe(
                        '適用率(正答率、パーセント)。統計情報が存在しない場合はnullが返ります。',
                      ),
                      'qualified_invoice_setting?': type(
                        "'non_qualified' | 'qualified' | 'depends_on_partner' | null",
                      ).describe(
                        '適格請求書等\n* non_qualified: 該当しない\n* qualified: 該当する\n* depends_on_partner: 取引先情報に準拠\n',
                      ),
                      'suggest_tax_from_walletable_invoice?': type('boolean | null').describe(
                        '購入データ原本に準拠\n* true: 準拠する\n* false: 準拠しない\n',
                      ),
                      'card_label?': type('string | null').describe('カードラベル'),
                      'card_label_id?': type(
                        type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      )
                        .or('null')
                        .describe('カードラベルID'),
                      active: type('boolean').describe('有効/無効\n* true: 有効\n* false: 無効\n'),
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '503': {
          description: '',
          content: { 'application/json': { schema: resolver(ServiceUnavailableErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'walletable?': 'string',
        'description?': 'string',
        'active?': "'active' | 'inactive' | 'all'",
        'act?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .pipe(type.enumerated(0n, 1n, 2n, 3n, 4n, 5n, 6n, 7n, 8n, 9n, 10n, 11n, 12n)),
        'created_by?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .to('0n | 1n'),
        'min_amount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'max_amount?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'min_priority?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'max_priority?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'min_corrected_wallet_txn_count?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'max_corrected_wallet_txn_count?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'min_corrected_wallet_txn_count_percentage?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'max_corrected_wallet_txn_count_percentage?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'card_label_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'entry_side_str?': "'income' | 'expense'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/user_matchers',
    describeRoute({
      tags: ['User matchers'],
      summary: '自動登録ルールの作成',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の自動登録ルールを作成する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>company_idはリクエストボディではなくクエリパラメータで指定します。</li>\n  <li>act=0,1（取引を推測/登録）の場合は、tax_name（税区分名）とaccount_item_name（勘定科目名）の指定が必須です。</li>\n  <li>登録タイプ（act）が5(manual_template), 6(manual_scrub), 7(auto_scrub), 8(manual_output_zengin_scrub), 9(auto_output_zengin_scrub)の自動登録ルールは、このAPIでは作成できません。</li>\n  <li>同じ内容の自動登録ルールが既に存在する場合は、400エラーが返ります。</li>\n</ul>',
      operationId: 'create_user_matcher',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                    .describe('自動登録ルールID'),
                  entry_side_str: type("'income' | 'expense'").describe(
                    '入金/出金\n* income: 入金\n* expense: 出金\n',
                  ),
                  description: type('string | null').describe(
                    '説明文。明細の取引内容とのマッチングに使用される文字列です。condition=4(指定なし)の場合は空文字列が返ります。',
                  ),
                  condition: type('0 | 1 | 2 | 3 | 4').describe(
                    'マッチ条件\n* 0: 部分一致(partial)\n* 1: 前方一致(forward)\n* 2: 後方一致(backward)\n* 3: 完全一致(exact)\n* 4: 指定なし(wildcard)\n',
                  ),
                  priority: type('number.integer').describe('優先度'),
                  act: type('0 | 1 | 2 | 3 | 4 | 10 | 11 | 12').describe(
                    '登録タイプ\n* 0: 取引を推測する(manual_standard)\n* 1: 取引を登録する(auto_standard)\n* 2: 振替を推測する(manual_transfer)\n* 3: 振替を登録する(auto_transfer)\n* 4: 無視する取引を登録する(auto_ignore)\n* 10: 無視する取引を推測する(manual_ignore)\n* 11: プライベート取引を推測する(manual_private)\n* 12: プライベート取引を登録する(auto_private)\n\nこのAPIでは以下のactは非対応です(show時は400エラー、create/update時は指定不可):\n5(manual_template), 6(manual_scrub), 7(auto_scrub), 8(manual_output_zengin_scrub), 9(auto_output_zengin_scrub)\n\nactの種類により、返されるフィールド（tax_name、account_item_name、deal_description等）が異なります。\n',
                  ),
                  'tax_name?': type('string | null').describe(
                    '税区分名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'tax_code?': type('number.integer | null').describe(
                    '税区分コード。税区分名(tax_name)に対応するコードです。',
                  ),
                  'suggested_tax_name?': type('string | null').describe(
                    '勘定科目の設定に基づいてシステムが推測した税区分名。画面には表示されません。',
                  ),
                  'min_amount?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .or('null')
                    .describe('最小金額 (単位: 円)。ルールが未設定の場合はnullが返ります。'),
                  'max_amount?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .or('null')
                    .describe('最大金額 (単位: 円)。ルールが未設定の場合はnullが返ります。'),
                  'deal_description?': type('string | null').describe(
                    '取引の備考\nact=0,1,2,3の場合のみ値が返ります。act=4,10,11,12では常にnullです。\n',
                  ),
                  'walletable?': type('string | null').describe('口座名'),
                  'transfer_walletable?': type('string | null').describe(
                    '振替先口座名\nact=2,3(振替を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'origin_deal_id?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .or('null')
                    .describe(
                      '元取引ID。このルールの作成元となった取引のIDです。freeeが自動作成したルールの場合のみ値が返ります。',
                    ),
                  'origin_deal_code?': type('number.integer | null').describe('元取引コード'),
                  last_updated_user_id: type('number.integer | null').describe(
                    '最終更新ユーザーID\n* 0: freeeシステムによる更新\n',
                  ),
                  user_name: type('string').describe(
                    '最終更新ユーザー名。表示名が未設定の場合はメールアドレスが返ります。freeeシステムによる更新の場合は「freee」、ユーザー情報を取得できない場合は「-」が返ります。',
                  ),
                  'updated_at?': type('string | null').describe('更新日 (yyyy-mm-dd)'),
                  'corrected_wallet_txn_count?': type('number.integer | null').describe(
                    '適用明細数(正答件数)。統計情報が存在しない場合はnullが返ります。',
                  ),
                  'corrected_wallet_txn_count_percentage?': type('number.integer | null').describe(
                    '適用率(正答率、パーセント)。統計情報が存在しない場合はnullが返ります。',
                  ),
                  qualified_invoice_setting: type(
                    "'non_qualified' | 'qualified' | 'depends_on_partner' | null",
                  ).describe(
                    '適格請求書等\n* non_qualified: 該当しない\n* qualified: 該当する\n* depends_on_partner: 取引先情報に準拠\n',
                  ),
                  suggest_tax_from_walletable_invoice: type('boolean | null').describe(
                    '購入データ原本に準拠\n* true: 準拠する\n* false: 準拠しない\n',
                  ),
                  'walletable_bank_name?': type('string | null').describe('口座の銀行名'),
                  'card_label?': type('string | null').describe('カードラベル'),
                  'card_label_id?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .or('null')
                    .describe('カードラベルID'),
                  'account_item_name?': type('string | null').describe(
                    '勘定科目名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'partner_name?': type('string | null').describe(
                    '取引先名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'item_name?': type('string | null').describe(
                    '品目名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'section_name?': type('string | null').describe(
                    '部門名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'division_tag_1_name?': type('string | null').describe(
                    'セグメント1タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'division_tag_2_name?': type('string | null').describe(
                    'セグメント2タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'division_tag_3_name?': type('string | null').describe(
                    'セグメント3タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'default_tag_names?': type('string[] | null').describe(
                    'メモタグ名の配列\nact=0,1(取引を推測/登録)の場合のみ値が返ります。メモタグが1つも設定されていない場合はnullが返ります。\n',
                  ),
                  active: type('boolean').describe('有効/無効\n* true: 有効\n* false: 無効\n'),
                }),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '503': {
          description: '',
          content: { 'application/json': { schema: resolver(ServiceUnavailableErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'json',
      type({
        act: type('0 | 1 | 2 | 3 | 4 | 10 | 11 | 12').describe(
          '登録タイプ\n* 0: 取引を推測する(manual_standard)\n* 1: 取引を登録する(auto_standard)\n* 2: 振替を推測する(manual_transfer)\n* 3: 振替を登録する(auto_transfer)\n* 4: 無視する取引を登録する(auto_ignore)\n* 10: 無視する取引を推測する(manual_ignore)\n* 11: プライベート取引を推測する(manual_private)\n* 12: プライベート取引を登録する(auto_private)\n\nこのAPIでは以下のactは非対応です:\n5(manual_template), 6(manual_scrub), 7(auto_scrub), 8(manual_output_zengin_scrub), 9(auto_output_zengin_scrub)\n',
        ),
        active: type('boolean').describe('有効/無効\n* true: 有効\n* false: 無効\n'),
        condition: type('0 | 1 | 2 | 3 | 4').describe(
          'マッチ条件\n* 0: 部分一致(partial)\n* 1: 前方一致(forward)\n* 2: 後方一致(backward)\n* 3: 完全一致(exact)\n* 4: 指定なし(wildcard)\n',
        ),
        description: type('string').describe(
          '説明文。明細の取引内容とマッチングする文字列を指定します。condition=4(指定なし)の場合は無視されます。',
        ),
        entry_side_str: type("'income' | 'expense'").describe(
          '入金/出金\n* income: 入金\n* expense: 出金\n',
        ),
        priority: type('number.integer').describe('優先度'),
        'tax_name?': type('string | null').describe(
          '税区分名\nact=0,1(取引を推測/登録)の場合は必須。他のactでは指定しても無視されます。\n',
        ),
        'walletable?': type('string | null').describe(
          '口座名。事業所に登録されている口座の名前を指定します。',
        ),
        'card_label?': type('string | null').describe('カードラベル'),
        'card_label_id?': type('number.integer | null').describe('カードラベルID'),
        'transfer_walletable?': type('string | null').describe(
          '振替先口座名\nact=2,3(振替を推測/登録)の場合に使用。他のactでは指定しても無視されます。\n',
        ),
        'min_amount?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('最小金額 (単位: 円)'),
        'max_amount?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('最大金額 (単位: 円)'),
        'deal_description?': type('string | null').describe(
          '取引の備考\nact=4,10,11,12(無視/プライベート)では指定しても無視されます。\n',
        ),
        'qualified_invoice_setting?': type(
          "'non_qualified' | 'qualified' | 'depends_on_partner' | null",
        ).describe(
          '適格請求書等\n* non_qualified: 該当しない\n* qualified: 該当する\n* depends_on_partner: 取引先情報に準拠\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\ndepends_on_partnerを指定する場合は、partner_nameの指定が必要です。\n',
        ),
        'suggest_tax_from_walletable_invoice?': type('boolean | null').describe(
          '購入データ原本に準拠\n* true: 準拠する\n* false: 準拠しない\nact=0,1(取引を推測/登録)かつ購入データ原本に対応した口座を指定した場合のみ使用可能。それ以外では指定しても無視されます。\n',
        ),
        'account_item_name?': type('string | null').describe(
          '勘定科目名\nact=0,1(取引を推測/登録)の場合は必須。他のactでは指定しても無視されます。\n',
        ),
        'partner_name?': type('string | null').describe(
          '取引先名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        ),
        'item_name?': type('string | null').describe(
          '品目名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        ),
        'section_name?': type('string | null').describe(
          '部門名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        ),
        'division_tag_1_name?': type('string | null').describe(
          'セグメント1タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        ),
        'division_tag_2_name?': type('string | null').describe(
          'セグメント2タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        ),
        'division_tag_3_name?': type('string | null').describe(
          'セグメント3タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        ),
        'default_tag_names?': type('string[] | null').describe(
          'メモタグ名の配列\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1/user_matchers/:id',
    describeRoute({
      tags: ['User matchers'],
      summary: '自動登録ルールの取得',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の自動登録ルールを取得する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>登録タイプ（act）が5(manual_template), 6(manual_scrub), 7(auto_scrub), 8(manual_output_zengin_scrub), 9(auto_output_zengin_scrub)の自動登録ルールは取得できません。該当するルールのIDを指定した場合は400エラーが返ります。</li>\n</ul>',
      operationId: 'get_user_matcher',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                    .describe('自動登録ルールID'),
                  entry_side_str: type("'income' | 'expense'").describe(
                    '入金/出金\n* income: 入金\n* expense: 出金\n',
                  ),
                  description: type('string | null').describe(
                    '説明文。明細の取引内容とのマッチングに使用される文字列です。condition=4(指定なし)の場合は空文字列が返ります。',
                  ),
                  condition: type('0 | 1 | 2 | 3 | 4').describe(
                    'マッチ条件\n* 0: 部分一致(partial)\n* 1: 前方一致(forward)\n* 2: 後方一致(backward)\n* 3: 完全一致(exact)\n* 4: 指定なし(wildcard)\n',
                  ),
                  priority: type('number.integer').describe('優先度'),
                  act: type('0 | 1 | 2 | 3 | 4 | 10 | 11 | 12').describe(
                    '登録タイプ\n* 0: 取引を推測する(manual_standard)\n* 1: 取引を登録する(auto_standard)\n* 2: 振替を推測する(manual_transfer)\n* 3: 振替を登録する(auto_transfer)\n* 4: 無視する取引を登録する(auto_ignore)\n* 10: 無視する取引を推測する(manual_ignore)\n* 11: プライベート取引を推測する(manual_private)\n* 12: プライベート取引を登録する(auto_private)\n\nこのAPIでは以下のactは非対応です(show時は400エラー、create/update時は指定不可):\n5(manual_template), 6(manual_scrub), 7(auto_scrub), 8(manual_output_zengin_scrub), 9(auto_output_zengin_scrub)\n\nactの種類により、返されるフィールド（tax_name、account_item_name、deal_description等）が異なります。\n',
                  ),
                  'tax_name?': type('string | null').describe(
                    '税区分名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'tax_code?': type('number.integer | null').describe(
                    '税区分コード。税区分名(tax_name)に対応するコードです。',
                  ),
                  'suggested_tax_name?': type('string | null').describe(
                    '勘定科目の設定に基づいてシステムが推測した税区分名。画面には表示されません。',
                  ),
                  'min_amount?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .or('null')
                    .describe('最小金額 (単位: 円)。ルールが未設定の場合はnullが返ります。'),
                  'max_amount?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .or('null')
                    .describe('最大金額 (単位: 円)。ルールが未設定の場合はnullが返ります。'),
                  'deal_description?': type('string | null').describe(
                    '取引の備考\nact=0,1,2,3の場合のみ値が返ります。act=4,10,11,12では常にnullです。\n',
                  ),
                  'walletable?': type('string | null').describe('口座名'),
                  'transfer_walletable?': type('string | null').describe(
                    '振替先口座名\nact=2,3(振替を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'origin_deal_id?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .or('null')
                    .describe(
                      '元取引ID。このルールの作成元となった取引のIDです。freeeが自動作成したルールの場合のみ値が返ります。',
                    ),
                  'origin_deal_code?': type('number.integer | null').describe('元取引コード'),
                  last_updated_user_id: type('number.integer | null').describe(
                    '最終更新ユーザーID\n* 0: freeeシステムによる更新\n',
                  ),
                  user_name: type('string').describe(
                    '最終更新ユーザー名。表示名が未設定の場合はメールアドレスが返ります。freeeシステムによる更新の場合は「freee」、ユーザー情報を取得できない場合は「-」が返ります。',
                  ),
                  'updated_at?': type('string | null').describe('更新日 (yyyy-mm-dd)'),
                  'corrected_wallet_txn_count?': type('number.integer | null').describe(
                    '適用明細数(正答件数)。統計情報が存在しない場合はnullが返ります。',
                  ),
                  'corrected_wallet_txn_count_percentage?': type('number.integer | null').describe(
                    '適用率(正答率、パーセント)。統計情報が存在しない場合はnullが返ります。',
                  ),
                  qualified_invoice_setting: type(
                    "'non_qualified' | 'qualified' | 'depends_on_partner' | null",
                  ).describe(
                    '適格請求書等\n* non_qualified: 該当しない\n* qualified: 該当する\n* depends_on_partner: 取引先情報に準拠\n',
                  ),
                  suggest_tax_from_walletable_invoice: type('boolean | null').describe(
                    '購入データ原本に準拠\n* true: 準拠する\n* false: 準拠しない\n',
                  ),
                  'walletable_bank_name?': type('string | null').describe('口座の銀行名'),
                  'card_label?': type('string | null').describe('カードラベル'),
                  'card_label_id?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .or('null')
                    .describe('カードラベルID'),
                  'account_item_name?': type('string | null').describe(
                    '勘定科目名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'partner_name?': type('string | null').describe(
                    '取引先名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'item_name?': type('string | null').describe(
                    '品目名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'section_name?': type('string | null').describe(
                    '部門名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'division_tag_1_name?': type('string | null').describe(
                    'セグメント1タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'division_tag_2_name?': type('string | null').describe(
                    'セグメント2タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'division_tag_3_name?': type('string | null').describe(
                    'セグメント3タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'default_tag_names?': type('string[] | null').describe(
                    'メモタグ名の配列\nact=0,1(取引を推測/登録)の場合のみ値が返ります。メモタグが1つも設定されていない場合はnullが返ります。\n',
                  ),
                  active: type('boolean').describe('有効/無効\n* true: 有効\n* false: 無効\n'),
                }),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '503': {
          description: '',
          content: { 'application/json': { schema: resolver(ServiceUnavailableErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/1/user_matchers/:id',
    describeRoute({
      tags: ['User matchers'],
      summary: '自動登録ルールの更新',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の自動登録ルールを更新する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>本APIは更新後の状態をすべて指定するPUT APIです。リクエストで指定しなかった任意項目は未設定（null）で上書きされるため、変更しない項目も含めてすべての項目を指定してください。</li>\n  <li>act=0,1（取引を推測/登録）の場合は、tax_name（税区分名）とaccount_item_name（勘定科目名）の指定が必須です。</li>\n  <li>登録タイプ（act）に5(manual_template), 6(manual_scrub), 7(auto_scrub), 8(manual_output_zengin_scrub), 9(auto_output_zengin_scrub)を指定することはできません。</li>\n  <li>更新の結果、同じ内容の自動登録ルールが既に存在する場合は、400エラーが返ります。</li>\n</ul>',
      operationId: 'update_user_matcher',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                    .describe('自動登録ルールID'),
                  entry_side_str: type("'income' | 'expense'").describe(
                    '入金/出金\n* income: 入金\n* expense: 出金\n',
                  ),
                  description: type('string | null').describe(
                    '説明文。明細の取引内容とのマッチングに使用される文字列です。condition=4(指定なし)の場合は空文字列が返ります。',
                  ),
                  condition: type('0 | 1 | 2 | 3 | 4').describe(
                    'マッチ条件\n* 0: 部分一致(partial)\n* 1: 前方一致(forward)\n* 2: 後方一致(backward)\n* 3: 完全一致(exact)\n* 4: 指定なし(wildcard)\n',
                  ),
                  priority: type('number.integer').describe('優先度'),
                  act: type('0 | 1 | 2 | 3 | 4 | 10 | 11 | 12').describe(
                    '登録タイプ\n* 0: 取引を推測する(manual_standard)\n* 1: 取引を登録する(auto_standard)\n* 2: 振替を推測する(manual_transfer)\n* 3: 振替を登録する(auto_transfer)\n* 4: 無視する取引を登録する(auto_ignore)\n* 10: 無視する取引を推測する(manual_ignore)\n* 11: プライベート取引を推測する(manual_private)\n* 12: プライベート取引を登録する(auto_private)\n\nこのAPIでは以下のactは非対応です(show時は400エラー、create/update時は指定不可):\n5(manual_template), 6(manual_scrub), 7(auto_scrub), 8(manual_output_zengin_scrub), 9(auto_output_zengin_scrub)\n\nactの種類により、返されるフィールド（tax_name、account_item_name、deal_description等）が異なります。\n',
                  ),
                  'tax_name?': type('string | null').describe(
                    '税区分名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'tax_code?': type('number.integer | null').describe(
                    '税区分コード。税区分名(tax_name)に対応するコードです。',
                  ),
                  'suggested_tax_name?': type('string | null').describe(
                    '勘定科目の設定に基づいてシステムが推測した税区分名。画面には表示されません。',
                  ),
                  'min_amount?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .or('null')
                    .describe('最小金額 (単位: 円)。ルールが未設定の場合はnullが返ります。'),
                  'max_amount?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .or('null')
                    .describe('最大金額 (単位: 円)。ルールが未設定の場合はnullが返ります。'),
                  'deal_description?': type('string | null').describe(
                    '取引の備考\nact=0,1,2,3の場合のみ値が返ります。act=4,10,11,12では常にnullです。\n',
                  ),
                  'walletable?': type('string | null').describe('口座名'),
                  'transfer_walletable?': type('string | null').describe(
                    '振替先口座名\nact=2,3(振替を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'origin_deal_id?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .or('null')
                    .describe(
                      '元取引ID。このルールの作成元となった取引のIDです。freeeが自動作成したルールの場合のみ値が返ります。',
                    ),
                  'origin_deal_code?': type('number.integer | null').describe('元取引コード'),
                  last_updated_user_id: type('number.integer | null').describe(
                    '最終更新ユーザーID\n* 0: freeeシステムによる更新\n',
                  ),
                  user_name: type('string').describe(
                    '最終更新ユーザー名。表示名が未設定の場合はメールアドレスが返ります。freeeシステムによる更新の場合は「freee」、ユーザー情報を取得できない場合は「-」が返ります。',
                  ),
                  'updated_at?': type('string | null').describe('更新日 (yyyy-mm-dd)'),
                  'corrected_wallet_txn_count?': type('number.integer | null').describe(
                    '適用明細数(正答件数)。統計情報が存在しない場合はnullが返ります。',
                  ),
                  'corrected_wallet_txn_count_percentage?': type('number.integer | null').describe(
                    '適用率(正答率、パーセント)。統計情報が存在しない場合はnullが返ります。',
                  ),
                  qualified_invoice_setting: type(
                    "'non_qualified' | 'qualified' | 'depends_on_partner' | null",
                  ).describe(
                    '適格請求書等\n* non_qualified: 該当しない\n* qualified: 該当する\n* depends_on_partner: 取引先情報に準拠\n',
                  ),
                  suggest_tax_from_walletable_invoice: type('boolean | null').describe(
                    '購入データ原本に準拠\n* true: 準拠する\n* false: 準拠しない\n',
                  ),
                  'walletable_bank_name?': type('string | null').describe('口座の銀行名'),
                  'card_label?': type('string | null').describe('カードラベル'),
                  'card_label_id?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  )
                    .or('null')
                    .describe('カードラベルID'),
                  'account_item_name?': type('string | null').describe(
                    '勘定科目名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'partner_name?': type('string | null').describe(
                    '取引先名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'item_name?': type('string | null').describe(
                    '品目名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'section_name?': type('string | null').describe(
                    '部門名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'division_tag_1_name?': type('string | null').describe(
                    'セグメント1タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'division_tag_2_name?': type('string | null').describe(
                    'セグメント2タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'division_tag_3_name?': type('string | null').describe(
                    'セグメント3タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
                  ),
                  'default_tag_names?': type('string[] | null').describe(
                    'メモタグ名の配列\nact=0,1(取引を推測/登録)の場合のみ値が返ります。メモタグが1つも設定されていない場合はnullが返ります。\n',
                  ),
                  active: type('boolean').describe('有効/無効\n* true: 有効\n* false: 無効\n'),
                }),
              ),
            },
          },
        },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '503': {
          description: '',
          content: { 'application/json': { schema: resolver(ServiceUnavailableErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'json',
      type({
        act: type('0 | 1 | 2 | 3 | 4 | 10 | 11 | 12').describe(
          '登録タイプ\n* 0: 取引を推測する(manual_standard)\n* 1: 取引を登録する(auto_standard)\n* 2: 振替を推測する(manual_transfer)\n* 3: 振替を登録する(auto_transfer)\n* 4: 無視する取引を登録する(auto_ignore)\n* 10: 無視する取引を推測する(manual_ignore)\n* 11: プライベート取引を推測する(manual_private)\n* 12: プライベート取引を登録する(auto_private)\n\nこのAPIでは以下のactは非対応です:\n5(manual_template), 6(manual_scrub), 7(auto_scrub), 8(manual_output_zengin_scrub), 9(auto_output_zengin_scrub)\n',
        ),
        active: type('boolean').describe('有効/無効\n* true: 有効\n* false: 無効\n'),
        condition: type('0 | 1 | 2 | 3 | 4').describe(
          'マッチ条件\n* 0: 部分一致(partial)\n* 1: 前方一致(forward)\n* 2: 後方一致(backward)\n* 3: 完全一致(exact)\n* 4: 指定なし(wildcard)\n',
        ),
        description: type('string').describe(
          '説明文。明細の取引内容とマッチングする文字列を指定します。condition=4(指定なし)の場合は無視されます。',
        ),
        entry_side_str: type("'income' | 'expense'").describe(
          '入金/出金\n* income: 入金\n* expense: 出金\n',
        ),
        priority: type('number.integer').describe('優先度'),
        'tax_name?': type('string | null').describe(
          '税区分名\nact=0,1(取引を推測/登録)の場合は必須。他のactでは指定しても無視されます。\n',
        ),
        'walletable?': type('string | null').describe(
          '口座名。事業所に登録されている口座の名前を指定します。',
        ),
        'card_label?': type('string | null').describe('カードラベル'),
        'card_label_id?': type('number.integer | null').describe('カードラベルID'),
        'transfer_walletable?': type('string | null').describe(
          '振替先口座名\nact=2,3(振替を推測/登録)の場合に使用。他のactでは指定しても無視されます。\n',
        ),
        'min_amount?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('最小金額 (単位: 円)'),
        'max_amount?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('最大金額 (単位: 円)'),
        'deal_description?': type('string | null').describe(
          '取引の備考\nact=4,10,11,12(無視/プライベート)では指定しても無視されます。\n',
        ),
        'qualified_invoice_setting?': type(
          "'non_qualified' | 'qualified' | 'depends_on_partner' | null",
        ).describe(
          '適格請求書等\n* non_qualified: 該当しない\n* qualified: 該当する\n* depends_on_partner: 取引先情報に準拠\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\ndepends_on_partnerを指定する場合は、partner_nameの指定が必要です。\n',
        ),
        'suggest_tax_from_walletable_invoice?': type('boolean | null').describe(
          '購入データ原本に準拠\n* true: 準拠する\n* false: 準拠しない\nact=0,1(取引を推測/登録)かつ購入データ原本に対応した口座を指定した場合のみ使用可能。それ以外では指定しても無視されます。\n',
        ),
        'account_item_name?': type('string | null').describe(
          '勘定科目名\nact=0,1(取引を推測/登録)の場合は必須。他のactでは指定しても無視されます。\n',
        ),
        'partner_name?': type('string | null').describe(
          '取引先名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        ),
        'item_name?': type('string | null').describe(
          '品目名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        ),
        'section_name?': type('string | null').describe(
          '部門名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        ),
        'division_tag_1_name?': type('string | null').describe(
          'セグメント1タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        ),
        'division_tag_2_name?': type('string | null').describe(
          'セグメント2タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        ),
        'division_tag_3_name?': type('string | null').describe(
          'セグメント3タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        ),
        'default_tag_names?': type('string[] | null').describe(
          'メモタグ名の配列\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/1/user_matchers/:id',
    describeRoute({
      tags: ['User matchers'],
      summary: '自動登録ルールの削除',
      description:
        '\n<h2 id="_1">概要</h2>\n\n<p>指定した事業所の自動登録ルールを削除する</p>\n\n<h2 id="_2">注意点</h2>\n<ul>\n  <li>登録タイプ（act）が5(manual_template), 6(manual_scrub), 7(auto_scrub), 8(manual_output_zengin_scrub), 9(auto_output_zengin_scrub)の自動登録ルールは削除できません。</li>\n</ul>',
      operationId: 'destroy_user_matcher',
      responses: {
        '204': { description: '' },
        '400': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '404': {
          description: '',
          content: { 'application/json': { schema: resolver(BadRequestNotFoundErrorSchema) } },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '503': {
          description: '',
          content: { 'application/json': { schema: resolver(ServiceUnavailableErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/1/user_matchers/apply',
    describeRoute({
      tags: ['User matchers'],
      summary: '自動登録ルールの一括適用',
      description:
        '概要\n\n指定した未消込明細に、未適用の自動登録ルールを一括で適用する\n\n注意点\n- 適用処理は非同期で実行されます。レスポンスを受け取った時点では適用は完了していません。\n- wallet_txn_ids に、事業所内に存在しない明細IDが含まれる場合は400エラーが返ります。\n- 指定された明細のうち、適用対象外の明細（未消込以外の明細など）は処理対象外としてスキップされます。',
      operationId: 'apply_user_matchers',
      responses: {
        '200': { description: '自動登録ルール一括適用レスポンス' },
        '400': {
          description: 'クライアントエラー',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '401': {
          description: '未認証',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: '未認可',
          content: { 'application/json': { schema: resolver(ForbiddenErrorSchema) } },
        },
        '500': {
          description: 'サーバーエラー',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
    }),
    validator(
      'json',
      type({
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('事業所ID'),
        wallet_txn_ids: type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 1000'))
          .describe('自動登録ルールを適用する明細IDのリスト'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
