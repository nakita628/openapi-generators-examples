import { t } from 'elysia'

export const DeliverySlipCancelStatusResponseSchema = t.Object({
  delivery_slip: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '納品書ID',
    }),
    cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
      description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
      default: undefined,
    }),
  }),
})

export const DeliverySlipIndexResponseDeliverySlipsSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '納品書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  delivery_slip_number: t.String({ maxLength: 255, description: '納品書番号' }),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  delivery_slip_date: t.Date({ description: '納品日' }),
  issue_date: t.Optional(t.Union([t.Date({ description: '発生日' }), t.Null()])),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  payment_status: t.UnionEnum(['settled', 'unsettled'], {
    description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  deal_status: t.UnionEnum(['registered', 'unregistered'], {
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    default: undefined,
  }),
  deal_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
      }),
      t.Null(),
    ]),
  ),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: t.Optional(
    t.String({ maxLength: 255, description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
  ),
  email_url_file_downloaded_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: 'URL共有で送付された送付先のメールのダウンロード時刻',
      }),
      t.Null(),
    ]),
  ),
  email_url_file_downloaded_status: t.Optional(
    t.Union([
      t.UnionEnum(['downloaded', 'undownloaded'], {
        description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  sales_management_origin: t.Optional(
    t.Boolean({ description: 'freee販売から作成された帳票かどうか' }),
  ),
})

export const DeliverySlipIndexResponseSchema = t.Object({
  delivery_slips: t.Array(DeliverySlipIndexResponseDeliverySlipsSchema),
})

export const DeliverySlipRequestLinesSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(['item', 'text'], {
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
      default: 'item',
    }),
  ),
  description: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '摘要（品名）' })),
  unit: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Number({
      minimum: -99999999.999,
      maximum: 99999999.999,
      description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
    }),
  ),
  unit_price: t.Optional(
    t.String({
      pattern: '^-?[0-9]{0,13}(\\.[0-9]{1,3})?$',
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: t.Optional(
    t.UnionEnum([0, 8, 10], {
      description: '税率（%）（帳票の税額計算に用います。）',
      default: undefined,
    }),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    }),
  ),
  withholding: t.Optional(t.Boolean({ description: '源泉徴収対象' })),
  account_item_id: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '勘定科目ID（取引登録の下書き保存で利用されます。）',
    }),
  ),
  tax_code: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: '税区分コード（取引登録の下書き保存で利用されます。）',
    }),
  ),
  item_id: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '品目ID（取引登録の下書き保存で利用されます。）',
    }),
  ),
  section_id: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 2147483647,
      description:
        '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
    }),
  ),
  tag_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  segment_1_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    }),
  ),
  segment_2_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    }),
  ),
  segment_3_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    }),
  ),
})

export const DeliverySlipRequestSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
    }),
  ),
  delivery_slip_number: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '納品書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    }),
  ),
  branch_no: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' })),
  delivery_slip_date: t.Date({ description: '納品日' }),
  issue_date: t.Optional(
    t.Date({
      description:
        '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、納品日が補完されます。',
    }),
  ),
  subject: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '件名' })),
  tax_entry_method: t.UnionEnum(['in', 'out'], {
    description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    default: undefined,
  }),
  tax_fraction: t.UnionEnum(['omit', 'round_up', 'round'], {
    description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    default: undefined,
  }),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  withholding_tax_entry_method: t.UnionEnum(['in', 'out'], {
    description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    default: undefined,
  }),
  delivery_slip_note: t.Optional(t.String({ minLength: 0, maxLength: 4000, description: '備考' })),
  memo: t.Optional(t.String({ minLength: 1, maxLength: 2000, description: '社内メモ' })),
  partner_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_code: t.Optional(
    t.String({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_title: t.UnionEnum(['御中', '様', '(空白)', '（空白）'], {
    description:
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    default: undefined,
  }),
  partner_address_zipcode: t.Optional(
    t.String({
      pattern: '^[0-9]{3}-?[0-9]{4}$',
      minLength: 1,
      maxLength: 10,
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    }),
  ),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    }),
  ),
  partner_contact_department: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    }),
  ),
  partner_contact_email_cc: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    }),
  ),
  partner_contact_email_to: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    }),
  ),
  partner_contact_name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    }),
  ),
  partner_display_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    }),
  ),
  partner_sending_method: t.Optional(
    t.Union([
      t.UnionEnum(['email', 'posting', 'email_and_posting'], {
        description: '取引先への送付方法',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  company_contact_name: t.Optional(
    t.String({
      maxLength: 255,
      description: '自社担当者(デフォルトは表示ユーザー名が補完されます)',
    }),
  ),
  company_name: t.Optional(
    t.String({ maxLength: 255, description: '自社名を上書きする場合に指定します。' }),
  ),
  company_description: t.Optional(
    t.String({ maxLength: 255, description: '自社説明を上書きする場合に指定します。' }),
  ),
  lines: t.Array(DeliverySlipRequestLinesSchema, { description: '納品書の明細行' }),
})

export const DeliverySlipResponseDeliverySlipTemplateSchema = t.Object(
  {
    title: t.Optional(t.String({ description: '納品書タイトル' })),
    invoice_registration_number: t.Optional(
      t.String({
        description:
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
      }),
    ),
    company_name: t.Optional(t.String({ description: '自社名' })),
    company_description: t.Optional(t.String({ description: '自社情報' })),
    message: t.Optional(t.String({ description: 'メッセージ' })),
  },
  { description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）' },
)

export const DeliverySlipResponseDeliverySlipLinesSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '明細行ID',
  }),
  type: t.UnionEnum(['item', 'text'], {
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
    default: undefined,
  }),
  description: t.String({ maxLength: 255, description: '摘要（品名）' }),
  unit: t.Optional(t.String({ maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Union([
      t.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
      t.Null(),
    ]),
  ),
  unit_price: t.Optional(
    t.Union([
      t.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
      t.Null(),
    ]),
  ),
  tax_rate: t.Optional(
    t.Union([t.UnionEnum([0, 8, 10], { description: '税率（%）', default: undefined }), t.Null()]),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: t.Boolean({ description: '源泉徴収対象' }),
  amount_excluding_tax: t.Optional(
    t.Union([t.Number({ format: 'double', description: '税別金額' }), t.Null()]),
  ),
  account_item_id: t.Optional(
    t.Union([t.Integer({ minimum: 1, maximum: 2147483647, description: '勘定科目ID' }), t.Null()]),
  ),
  tax_code: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 2147483647, description: '税区分コード' }),
      t.Null(),
    ]),
  ),
  item_id: t.Optional(
    t.Union([t.Integer({ minimum: 1, maximum: 2147483647, description: '品目ID' }), t.Null()]),
  ),
  section_id: t.Optional(
    t.Union([t.Integer({ minimum: 1, maximum: 2147483647, description: '部門ID' }), t.Null()]),
  ),
  tag_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  segment_1_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: 'セグメント１ID',
      }),
      t.Null(),
    ]),
  ),
  segment_2_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: 'セグメント２ID',
      }),
      t.Null(),
    ]),
  ),
  segment_3_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: 'セグメント３ID',
      }),
      t.Null(),
    ]),
  ),
})

export const DeliverySlipResponseDeliverySlipSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '納品書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  delivery_slip_number: t.String({ maxLength: 255, description: '納品書番号' }),
  branch_no: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }), t.Null()]),
  ),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  template_name: t.Optional(t.String({ maxLength: 255, description: '帳票テンプレート名' })),
  delivery_slip_date: t.Date({ description: '納品日' }),
  issue_date: t.Optional(t.Union([t.Date({ description: '発生日' }), t.Null()])),
  payment_date: t.Optional(
    t.Union([
      t.Date({
        description:
          '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。',
      }),
      t.Null(),
    ]),
  ),
  payment_type: t.Optional(
    t.UnionEnum(['transfer', 'direct_debit'], {
      description: '入金方法 (振込: transfer, 振替: direct_debit)',
      default: undefined,
    }),
  ),
  delivery_slip_note: t.String({ maxLength: 4000, description: '備考' }),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  payment_status: t.UnionEnum(['settled', 'unsettled'], {
    description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  deal_status: t.UnionEnum(['registered', 'unregistered'], {
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    default: undefined,
  }),
  deal_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
      }),
      t.Null(),
    ]),
  ),
  tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  tax_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  withholding_tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  created_at: t.String({
    pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
    description: '作成日時',
  }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  amount_including_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税抜' }), t.Null()]),
  ),
  amount_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税抜' }), t.Null()]),
  ),
  amount_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 消費税' }), t.Null()]),
  ),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: t.Optional(
    t.UnionEnum(['御中', '様', '(空白)'], {
      description: '敬称（御中、様、(空白)の3つから選択）',
      default: undefined,
    }),
  ),
  partner_address_zipcode: t.Optional(t.String({ maxLength: 10, description: '郵便番号' })),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: t.Optional(t.String({ maxLength: 255, description: '取引先部署' })),
  partner_contact_email_cc: t.Optional(
    t.String({ maxLength: 255, description: '取引先担当者メールアドレス（CC）' }),
  ),
  partner_contact_email_to: t.Optional(
    t.String({ maxLength: 255, description: '取引先担当者メールアドレス（TO）' }),
  ),
  partner_contact_name: t.Optional(t.String({ maxLength: 255, description: '取引先担当者名' })),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  partner_bank_account: t.Optional(t.String({ maxLength: 255, description: '取引先口座' })),
  partner_sending_method: t.Optional(
    t.Union([
      t.UnionEnum(['email', 'posting', 'email_and_posting'], {
        description: '取引先への送付方法',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  company_contact_name: t.Optional(t.String({ maxLength: 255, description: '自社担当者名' })),
  company_name: t.Optional(t.String({ maxLength: 255, description: '自社名' })),
  company_description: t.Optional(t.String({ description: '自社情報' })),
  template: t.Optional(DeliverySlipResponseDeliverySlipTemplateSchema),
  lines: t.Array(DeliverySlipResponseDeliverySlipLinesSchema, { description: '納品書の明細行' }),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
})

export const DeliverySlipResponseSchema = t.Object({
  delivery_slip: DeliverySlipResponseDeliverySlipSchema,
})

export const DeliverySlipShowResponseDeliverySlipLinesSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '明細行ID',
  }),
  type: t.UnionEnum(['item', 'text'], {
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    default: undefined,
  }),
  description: t.String({ maxLength: 255, description: '摘要（品名）' }),
  unit: t.Optional(t.String({ maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Union([
      t.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
      t.Null(),
    ]),
  ),
  unit_price: t.Optional(
    t.Union([
      t.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
      t.Null(),
    ]),
  ),
  tax_rate: t.Optional(
    t.Union([t.UnionEnum([0, 8, 10], { description: '税率（%）', default: undefined }), t.Null()]),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: t.Boolean({ description: '源泉徴収対象' }),
  amount_excluding_tax: t.Optional(
    t.Union([t.Number({ format: 'double', description: '税別金額' }), t.Null()]),
  ),
})

export const DeliverySlipShowResponseDeliverySlipSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '納品書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  delivery_slip_number: t.String({ maxLength: 255, description: '納品書番号' }),
  branch_no: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }), t.Null()]),
  ),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  template_name: t.Optional(t.String({ maxLength: 255, description: '帳票テンプレート名' })),
  delivery_slip_date: t.Date({ description: '納品日' }),
  issue_date: t.Optional(t.Union([t.Date({ description: '発生日' }), t.Null()])),
  delivery_slip_note: t.String({ maxLength: 4000, description: '備考' }),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  payment_status: t.UnionEnum(['settled', 'unsettled'], {
    description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  deal_status: t.UnionEnum(['registered', 'unregistered'], {
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    default: undefined,
  }),
  deal_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
      }),
      t.Null(),
    ]),
  ),
  tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  tax_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  withholding_tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  created_at: t.String({
    pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
    description: '作成日時',
  }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  amount_including_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税抜' }), t.Null()]),
  ),
  amount_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税抜' }), t.Null()]),
  ),
  amount_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 消費税' }), t.Null()]),
  ),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: t.Optional(
    t.UnionEnum(['御中', '様', '(空白)'], {
      description: '敬称（御中、様、(空白)の3つから選択）',
      default: undefined,
    }),
  ),
  partner_address_zipcode: t.Optional(t.String({ maxLength: 10, description: '郵便番号' })),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: t.Optional(t.String({ maxLength: 255, description: '取引先部署' })),
  partner_contact_name: t.Optional(t.String({ maxLength: 255, description: '取引先担当者名' })),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: t.Optional(t.String({ maxLength: 255, description: '自社担当者名' })),
  company_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    }),
  ),
  company_description: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    }),
  ),
  template: t.Optional(DeliverySlipResponseDeliverySlipTemplateSchema),
  lines: t.Array(DeliverySlipShowResponseDeliverySlipLinesSchema, {
    description: '納品書の明細行',
  }),
  email_url_file_downloaded_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: 'URL共有で送付された送付先のメールのダウンロード時刻',
      }),
      t.Null(),
    ]),
  ),
  email_url_file_downloaded_status: t.Optional(
    t.Union([
      t.UnionEnum(['downloaded', 'undownloaded'], {
        description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  sales_management_origin: t.Optional(
    t.Boolean({ description: 'freee販売から作成された帳票かどうか' }),
  ),
})

export const DeliverySlipShowResponseSchema = t.Object({
  delivery_slip: DeliverySlipShowResponseDeliverySlipSchema,
})

export const InvoiceCancelStatusResponseSchema = t.Object({
  invoice: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '請求書ID',
    }),
    cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
      description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
      default: undefined,
    }),
  }),
})

export const InvoiceIndexResponseInvoicesSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '請求書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  invoice_number: t.String({ maxLength: 255, description: '請求書番号' }),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  billing_date: t.Date({ description: '請求日' }),
  issue_date: t.Optional(t.Union([t.Date({ description: '発生日' }), t.Null()])),
  payment_date: t.Optional(
    t.Union([
      t.Date({
        description:
          '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
      }),
      t.Null(),
    ]),
  ),
  payment_type: t.Optional(
    t.UnionEnum(['transfer', 'direct_debit', 'card', 'cash', 'bill_payable'], {
      description:
        "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
      default: undefined,
    }),
  ),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  payment_status: t.UnionEnum(['settled', 'unsettled', 'canceled', 'unprocessed', 'failed'], {
    description:
      '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  deal_status: t.UnionEnum(['registered', 'unregistered'], {
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    default: undefined,
  }),
  deal_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
      }),
      t.Null(),
    ]),
  ),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  amount_brought_forward: t.Union([
    t.Number({
      format: 'double',
      minimum: -999999999999,
      maximum: 999999999999,
      description: '繰越金額',
    }),
    t.Null(),
  ]),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: t.Optional(
    t.String({ maxLength: 255, description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
  ),
  email_url_file_downloaded_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: 'URL共有で送付された送付先のメールのダウンロード時刻',
      }),
      t.Null(),
    ]),
  ),
  email_url_file_downloaded_status: t.Optional(
    t.Union([
      t.UnionEnum(['downloaded', 'undownloaded'], {
        description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  sales_management_origin: t.Optional(
    t.Boolean({ description: 'freee販売から作成された帳票かどうか' }),
  ),
})

export const InvoiceIndexResponseSchema = t.Object({
  invoices: t.Array(InvoiceIndexResponseInvoicesSchema),
})

export const InvoiceRequestLinesSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(['item', 'text'], {
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
      default: 'item',
    }),
  ),
  description: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '摘要（品名）' })),
  sales_date: t.Optional(t.Date({ description: '取引日' })),
  unit: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Number({
      minimum: -99999999.999,
      maximum: 99999999.999,
      description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
    }),
  ),
  unit_price: t.Optional(
    t.String({
      pattern: '^-?[0-9]{0,13}(\\.[0-9]{1,3})?$',
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: t.Optional(
    t.UnionEnum([0, 8, 10], {
      description: '税率（%）（帳票の税額計算に用います。）',
      default: undefined,
    }),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    }),
  ),
  withholding: t.Optional(t.Boolean({ description: '源泉徴収対象' })),
  account_item_id: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '勘定科目ID（取引登録の下書き保存で利用されます。）',
    }),
  ),
  tax_code: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: '税区分コード（取引登録の下書き保存で利用されます。）',
    }),
  ),
  item_id: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '品目ID（取引登録の下書き保存で利用されます。）',
    }),
  ),
  section_id: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 2147483647,
      description:
        '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
    }),
  ),
  tag_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  segment_1_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    }),
  ),
  segment_2_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    }),
  ),
  segment_3_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    }),
  ),
})

export const InvoiceRequestSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
    }),
  ),
  invoice_number: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '請求書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    }),
  ),
  branch_no: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' })),
  billing_date: t.Date({ description: '請求日' }),
  issue_date: t.Optional(
    t.Date({
      description:
        '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、請求日が補完されます。',
    }),
  ),
  payment_date: t.Optional(
    t.Date({
      description:
        '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
    }),
  ),
  payment_type: t.Optional(
    t.UnionEnum(['transfer', 'direct_debit', 'card'], {
      description:
        "入金方法 (振込: transfer, 振替: direct_debit, カード: card)\n- payment_typeがcardの場合、決済連携（M's PayBridge連携）の設定が必要です。\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。",
      default: 'transfer',
    }),
  ),
  subject: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '件名' })),
  tax_entry_method: t.UnionEnum(['in', 'out'], {
    description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    default: undefined,
  }),
  tax_fraction: t.UnionEnum(['omit', 'round_up', 'round'], {
    description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    default: undefined,
  }),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  withholding_tax_entry_method: t.UnionEnum(['in', 'out'], {
    description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    default: undefined,
  }),
  include_amount_brought_forward: t.Optional(
    t.Boolean({
      description:
        '繰越金額を含めるかどうか（true: 含める、false: 含めない）<br>\n- 含める場合は、amount_brought_forwardに繰越金額を指定することができます。\n- 含める場合でamount_brought_forwardの指定がない場合は、 帳票に指定されたpartner_id, partner_codeに紐づく未決済残高が繰越金額として利用されます。',
    }),
  ),
  amount_brought_forward: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: -999999999999,
      maximum: 999999999999,
      description:
        '繰越金額<br>\ninclude_amount_brought_forward に true を指定する場合のみ、指定できます。',
    }),
  ),
  invoice_note: t.Optional(t.String({ minLength: 0, maxLength: 4000, description: '備考' })),
  memo: t.Optional(t.String({ minLength: 1, maxLength: 2000, description: '社内メモ' })),
  partner_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_code: t.Optional(
    t.String({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_title: t.UnionEnum(['御中', '様', '(空白)', '（空白）'], {
    description:
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    default: undefined,
  }),
  partner_address_zipcode: t.Optional(
    t.String({
      pattern: '^[0-9]{3}-?[0-9]{4}$',
      minLength: 1,
      maxLength: 10,
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    }),
  ),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    }),
  ),
  partner_contact_department: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    }),
  ),
  partner_contact_email_cc: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    }),
  ),
  partner_contact_email_to: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    }),
  ),
  partner_contact_name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    }),
  ),
  partner_display_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    }),
  ),
  partner_sending_method: t.Optional(
    t.Union([
      t.UnionEnum(['email', 'posting', 'email_and_posting'], {
        description:
          '取引先への送付方法\n- 一括送付時に取引先マスタに登録された送付方法以外を利用したい場合に指定します。\n- 入力がない場合、取引先マスタに登録された送付方法で一括送付を行います。',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  partner_bank_account: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先口座\n- payment_typeがdirect_debitの場合に指定可能です。\n- 入力がない場合またはpayment_typeがtransferの場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先口座が利用されます。',
    }),
  ),
  company_contact_name: t.Optional(
    t.String({
      maxLength: 255,
      description: '自社担当者(デフォルトは表示ユーザー名が補完されます)',
    }),
  ),
  company_name: t.Optional(
    t.String({ maxLength: 255, description: '自社名を上書きする場合に指定します。' }),
  ),
  company_description: t.Optional(
    t.String({ maxLength: 255, description: '自社説明を上書きする場合に指定します。' }),
  ),
  bank_account_to_transfer: t.Optional(
    t.String({ maxLength: 255, description: '振込先を上書きする場合に指定します。' }),
  ),
  lines: t.Array(InvoiceRequestLinesSchema, { description: '請求書の明細行' }),
})

export const InvoiceResponseInvoiceTemplateSchema = t.Object(
  {
    title: t.Optional(t.String({ description: '請求書タイトル' })),
    invoice_registration_number: t.Optional(
      t.String({
        description:
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
      }),
    ),
    company_name: t.Optional(t.String({ description: '自社名' })),
    company_description: t.Optional(t.String({ description: '自社情報' })),
    bank_account_to_transfer: t.Optional(t.String({ description: '振込先' })),
    message: t.Optional(t.String({ description: 'メッセージ' })),
  },
  { description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）' },
)

export const InvoiceResponseInvoiceLinesSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '明細行ID',
  }),
  type: t.UnionEnum(['item', 'text'], {
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
    default: undefined,
  }),
  description: t.String({ maxLength: 255, description: '摘要（品名）' }),
  sales_date: t.Optional(t.Union([t.Date({ description: '取引日' }), t.Null()])),
  unit: t.Optional(t.String({ maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Union([
      t.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
      t.Null(),
    ]),
  ),
  unit_price: t.Optional(
    t.Union([
      t.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
      t.Null(),
    ]),
  ),
  tax_rate: t.Optional(
    t.Union([t.UnionEnum([0, 8, 10], { description: '税率（%）', default: undefined }), t.Null()]),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: t.Boolean({ description: '源泉徴収対象' }),
  amount_excluding_tax: t.Optional(
    t.Union([t.Number({ format: 'double', description: '税別金額' }), t.Null()]),
  ),
  account_item_id: t.Optional(
    t.Union([t.Integer({ minimum: 1, maximum: 2147483647, description: '勘定科目ID' }), t.Null()]),
  ),
  tax_code: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 2147483647, description: '税区分コード' }),
      t.Null(),
    ]),
  ),
  item_id: t.Optional(
    t.Union([t.Integer({ minimum: 1, maximum: 2147483647, description: '品目ID' }), t.Null()]),
  ),
  section_id: t.Optional(
    t.Union([t.Integer({ minimum: 1, maximum: 2147483647, description: '部門ID' }), t.Null()]),
  ),
  tag_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  segment_1_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: 'セグメント１ID',
      }),
      t.Null(),
    ]),
  ),
  segment_2_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: 'セグメント２ID',
      }),
      t.Null(),
    ]),
  ),
  segment_3_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: 'セグメント３ID',
      }),
      t.Null(),
    ]),
  ),
})

export const InvoiceResponseInvoiceSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '請求書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  invoice_number: t.String({ maxLength: 255, description: '請求書番号' }),
  branch_no: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }), t.Null()]),
  ),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  template_name: t.Optional(t.String({ maxLength: 255, description: '帳票テンプレート名' })),
  billing_date: t.Date({ description: '請求日' }),
  issue_date: t.Optional(t.Union([t.Date({ description: '発生日' }), t.Null()])),
  payment_date: t.Optional(
    t.Union([
      t.Date({
        description:
          '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
      }),
      t.Null(),
    ]),
  ),
  payment_type: t.Optional(
    t.UnionEnum(['transfer', 'direct_debit', 'card', 'cash', 'bill_payable'], {
      description:
        "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがcardの場合、決済連携（M's PayBridge連携）の設定が必要です。\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
      default: undefined,
    }),
  ),
  invoice_note: t.String({ maxLength: 4000, description: '備考' }),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  payment_status: t.UnionEnum(['settled', 'unsettled', 'canceled', 'unprocessed', 'failed'], {
    description:
      '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  deal_status: t.UnionEnum(['registered', 'unregistered'], {
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    default: undefined,
  }),
  deal_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
      }),
      t.Null(),
    ]),
  ),
  tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  tax_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  withholding_tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  created_at: t.String({
    pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
    description: '作成日時',
  }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  amount_including_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税抜' }), t.Null()]),
  ),
  amount_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税抜' }), t.Null()]),
  ),
  amount_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 消費税' }), t.Null()]),
  ),
  amount_brought_forward: t.Union([
    t.Number({
      format: 'double',
      minimum: -999999999999,
      maximum: 999999999999,
      description: '繰越金額',
    }),
    t.Null(),
  ]),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: t.Optional(
    t.UnionEnum(['御中', '様', '(空白)'], {
      description: '敬称（御中、様、(空白)の3つから選択）',
      default: undefined,
    }),
  ),
  partner_address_zipcode: t.Optional(t.String({ maxLength: 10, description: '郵便番号' })),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: t.Optional(t.String({ maxLength: 255, description: '取引先部署' })),
  partner_contact_email_cc: t.Optional(
    t.String({ maxLength: 255, description: '取引先担当者メールアドレス（CC）' }),
  ),
  partner_contact_email_to: t.Optional(
    t.String({ maxLength: 255, description: '取引先担当者メールアドレス（TO）' }),
  ),
  partner_contact_name: t.Optional(t.String({ maxLength: 255, description: '取引先担当者名' })),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  partner_bank_account: t.Optional(t.String({ maxLength: 255, description: '取引先口座' })),
  partner_sending_method: t.Optional(
    t.Union([
      t.UnionEnum(['email', 'posting', 'email_and_posting'], {
        description: '取引先への送付方法',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  company_contact_name: t.Optional(t.String({ maxLength: 255, description: '自社担当者名' })),
  company_name: t.Optional(t.String({ maxLength: 255, description: '自社名' })),
  company_description: t.Optional(t.String({ description: '自社情報' })),
  bank_account_to_transfer: t.Optional(t.String({ description: '振込先' })),
  template: t.Optional(InvoiceResponseInvoiceTemplateSchema),
  lines: t.Array(InvoiceResponseInvoiceLinesSchema, { description: '請求書の明細行' }),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
})

export const InvoiceResponseSchema = t.Object({ invoice: InvoiceResponseInvoiceSchema })

export const InvoiceShowResponseInvoiceLinesSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '明細行ID',
  }),
  type: t.UnionEnum(['item', 'text'], {
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    default: undefined,
  }),
  description: t.String({ maxLength: 255, description: '摘要（品名）' }),
  sales_date: t.Optional(t.Union([t.Date({ description: '取引日' }), t.Null()])),
  unit: t.Optional(t.String({ maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Union([
      t.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
      t.Null(),
    ]),
  ),
  unit_price: t.Optional(
    t.Union([
      t.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
      t.Null(),
    ]),
  ),
  tax_rate: t.Optional(
    t.Union([t.UnionEnum([0, 8, 10], { description: '税率（%）', default: undefined }), t.Null()]),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: t.Boolean({ description: '源泉徴収対象' }),
  amount_excluding_tax: t.Optional(
    t.Union([t.Number({ format: 'double', description: '税別金額' }), t.Null()]),
  ),
})

export const InvoiceShowResponseInvoiceSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '請求書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  invoice_number: t.String({ maxLength: 255, description: '請求書番号' }),
  branch_no: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }), t.Null()]),
  ),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  template_name: t.Optional(t.String({ maxLength: 255, description: '帳票テンプレート名' })),
  billing_date: t.Date({ description: '請求日' }),
  issue_date: t.Optional(t.Union([t.Date({ description: '発生日' }), t.Null()])),
  payment_date: t.Optional(
    t.Union([
      t.Date({
        description:
          '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
      }),
      t.Null(),
    ]),
  ),
  payment_type: t.Optional(
    t.UnionEnum(['transfer', 'direct_debit', 'card', 'cash', 'bill_payable'], {
      description:
        "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
      default: undefined,
    }),
  ),
  invoice_note: t.String({ maxLength: 4000, description: '備考' }),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  payment_status: t.UnionEnum(['settled', 'unsettled', 'canceled', 'unprocessed', 'failed'], {
    description:
      '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  deal_status: t.UnionEnum(['registered', 'unregistered'], {
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    default: undefined,
  }),
  deal_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
      }),
      t.Null(),
    ]),
  ),
  tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  tax_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  withholding_tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  created_at: t.String({
    pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
    description: '作成日時',
  }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  amount_including_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税抜' }), t.Null()]),
  ),
  amount_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税抜' }), t.Null()]),
  ),
  amount_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 消費税' }), t.Null()]),
  ),
  amount_brought_forward: t.Union([
    t.Number({
      format: 'double',
      minimum: -999999999999,
      maximum: 999999999999,
      description: '繰越金額',
    }),
    t.Null(),
  ]),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: t.Optional(
    t.UnionEnum(['御中', '様', '(空白)'], {
      description: '敬称（御中、様、(空白)の3つから選択）',
      default: undefined,
    }),
  ),
  partner_address_zipcode: t.Optional(t.String({ maxLength: 10, description: '郵便番号' })),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: t.Optional(t.String({ maxLength: 255, description: '取引先部署' })),
  partner_contact_name: t.Optional(t.String({ maxLength: 255, description: '取引先担当者名' })),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  partner_bank_account: t.Optional(t.String({ maxLength: 255, description: '取引先口座' })),
  company_contact_name: t.Optional(t.String({ maxLength: 255, description: '自社担当者名' })),
  company_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    }),
  ),
  company_description: t.Optional(
    t.String({
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    }),
  ),
  bank_account_to_transfer: t.Optional(t.String({ description: '振込先' })),
  template: t.Optional(InvoiceResponseInvoiceTemplateSchema),
  lines: t.Array(InvoiceShowResponseInvoiceLinesSchema, { description: '請求書の明細行' }),
  email_url_file_downloaded_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: 'URL共有で送付された送付先のメールのダウンロード時刻',
      }),
      t.Null(),
    ]),
  ),
  email_url_file_downloaded_status: t.Optional(
    t.Union([
      t.UnionEnum(['downloaded', 'undownloaded'], {
        description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  sales_management_origin: t.Optional(
    t.Boolean({ description: 'freee販売から作成された帳票かどうか' }),
  ),
})

export const InvoiceShowResponseSchema = t.Object({ invoice: InvoiceShowResponseInvoiceSchema })

export const PaymentNoticeCancelStatusResponseSchema = t.Object({
  payment_notice: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '支払通知書ID',
    }),
    cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
      description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
      default: undefined,
    }),
  }),
})

export const PaymentNoticeIndexResponsePaymentNoticesSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '支払通知書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  payment_notice_number: t.String({ maxLength: 255, description: '支払通知書番号' }),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  payment_notice_date: t.Date({ description: '支払通知書日付' }),
  collects_on: t.Optional(t.Union([t.Date({ description: '支払予定日' }), t.Null()])),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: t.Optional(
    t.String({ maxLength: 255, description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
  ),
  email_url_file_downloaded_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: 'URL共有で送付された送付先のメールのダウンロード時刻',
      }),
      t.Null(),
    ]),
  ),
  email_url_file_downloaded_status: t.Optional(
    t.Union([
      t.UnionEnum(['downloaded', 'undownloaded'], {
        description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
})

export const PaymentNoticeIndexResponseSchema = t.Object({
  payment_notices: t.Array(PaymentNoticeIndexResponsePaymentNoticesSchema),
})

export const PaymentNoticeRequestLinesSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(['item', 'text'], {
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
      default: 'item',
    }),
  ),
  description: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '摘要（品名）' })),
  sales_date: t.Optional(t.Date({ description: '取引日' })),
  unit: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Number({
      minimum: -99999999.999,
      maximum: 99999999.999,
      description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
    }),
  ),
  unit_price: t.Optional(
    t.String({
      pattern: '^-?[0-9]{0,13}(\\.[0-9]{1,3})?$',
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: t.Optional(
    t.UnionEnum([0, 8, 10], {
      description: '税率（%）（帳票の税率計算に用います。）',
      default: undefined,
    }),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    }),
  ),
})

export const PaymentNoticeRequestSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
    }),
  ),
  payment_notice_number: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '支払通知書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    }),
  ),
  branch_no: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' })),
  payment_notice_date: t.Date({ description: '支払通知書日付' }),
  collects_on: t.Optional(t.Date({ description: '支払予定日' })),
  payment_condition: t.Optional(
    t.String({ minLength: 1, maxLength: 255, description: '支払方法' }),
  ),
  subject: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '件名' })),
  tax_entry_method: t.UnionEnum(['in', 'out'], {
    description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    default: undefined,
  }),
  tax_fraction: t.UnionEnum(['omit', 'round_up', 'round'], {
    description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    default: undefined,
  }),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  payment_notice_note: t.Optional(t.String({ minLength: 0, maxLength: 4000, description: '備考' })),
  memo: t.Optional(t.String({ minLength: 1, maxLength: 2000, description: '社内メモ' })),
  partner_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_code: t.Optional(
    t.String({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_title: t.UnionEnum(['御中', '様', '(空白)', '（空白）'], {
    description:
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    default: undefined,
  }),
  partner_address_zipcode: t.Optional(
    t.String({
      pattern: '^[0-9]{3}-?[0-9]{4}$',
      minLength: 1,
      maxLength: 10,
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    }),
  ),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    }),
  ),
  partner_contact_department: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    }),
  ),
  partner_contact_name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    }),
  ),
  partner_display_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    }),
  ),
  company_contact_name: t.Optional(
    t.String({
      maxLength: 255,
      description: '自社担当者(デフォルトは操作者の表示ユーザー名が補完されます)',
    }),
  ),
  company_name: t.Optional(
    t.String({ maxLength: 255, description: '自社名を上書きする場合に指定します。' }),
  ),
  company_description: t.Optional(
    t.String({ maxLength: 255, description: '自社説明を上書きする場合に指定します。' }),
  ),
  lines: t.Array(PaymentNoticeRequestLinesSchema, { description: '支払通知書の明細行' }),
})

export const PaymentNoticeResponsePaymentNoticeTemplateSchema = t.Object(
  {
    title: t.Optional(t.String({ description: '支払通知書タイトル' })),
    company_name: t.Optional(t.String({ description: '自社名' })),
    company_description: t.Optional(t.String({ description: '自社情報' })),
    message: t.Optional(t.String({ description: 'メッセージ' })),
  },
  { description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）' },
)

export const PaymentNoticeResponsePaymentNoticeLinesSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '明細行ID',
  }),
  type: t.UnionEnum(['item', 'text'], {
    description: '明細の種類\n- item: 品目行\n- text: テキスト行',
    default: undefined,
  }),
  description: t.String({ maxLength: 255, description: '摘要（品名）' }),
  sales_date: t.Optional(t.Union([t.Date({ description: '取引日' }), t.Null()])),
  unit: t.Optional(t.String({ maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Union([
      t.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
      t.Null(),
    ]),
  ),
  unit_price: t.Optional(
    t.Union([
      t.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
      t.Null(),
    ]),
  ),
  tax_rate: t.Optional(
    t.Union([t.UnionEnum([0, 8, 10], { description: '税率（%）', default: undefined }), t.Null()]),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  amount_excluding_tax: t.Optional(
    t.Union([t.Number({ format: 'double', description: '税別金額' }), t.Null()]),
  ),
})

export const PaymentNoticeResponsePaymentNoticeSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '支払通知書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  payment_notice_number: t.String({ maxLength: 255, description: '支払通知書番号' }),
  branch_no: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }), t.Null()]),
  ),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  template_name: t.Optional(t.String({ maxLength: 255, description: '帳票テンプレート名' })),
  payment_notice_date: t.Date({ description: '支払通知書日付' }),
  collects_on: t.Optional(t.Union([t.Date({ description: '支払予定日' }), t.Null()])),
  payment_condition: t.Optional(t.String({ maxLength: 255, description: '支払方法' })),
  payment_notice_note: t.String({ maxLength: 4000, description: '備考' }),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  tax_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  created_at: t.String({
    pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
    description: '作成日時',
  }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  amount_including_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税抜' }), t.Null()]),
  ),
  amount_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税抜' }), t.Null()]),
  ),
  amount_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 消費税' }), t.Null()]),
  ),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: t.Optional(
    t.UnionEnum(['御中', '様', '(空白)'], {
      description: '敬称（御中、様、(空白)の3つから選択）',
      default: undefined,
    }),
  ),
  partner_address_zipcode: t.Optional(t.String({ maxLength: 10, description: '郵便番号' })),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: t.Optional(t.String({ maxLength: 255, description: '取引先部署' })),
  partner_contact_name: t.Optional(t.String({ maxLength: 255, description: '取引先担当者名' })),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: t.Optional(t.String({ maxLength: 255, description: '自社担当者名' })),
  company_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    }),
  ),
  company_description: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    }),
  ),
  template: t.Optional(PaymentNoticeResponsePaymentNoticeTemplateSchema),
  lines: t.Array(PaymentNoticeResponsePaymentNoticeLinesSchema, {
    description: '支払通知書の明細行',
  }),
  email_url_file_downloaded_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: 'URL共有で送付された送付先のメールのダウンロード時刻',
      }),
      t.Null(),
    ]),
  ),
  email_url_file_downloaded_status: t.Optional(
    t.Union([
      t.UnionEnum(['downloaded', 'undownloaded'], {
        description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
})

export const PaymentNoticeResponseSchema = t.Object({
  payment_notice: PaymentNoticeResponsePaymentNoticeSchema,
})

export const PaymentNoticeShowResponsePaymentNoticeLinesSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '明細行ID',
  }),
  type: t.UnionEnum(['item', 'text'], {
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    default: undefined,
  }),
  description: t.String({ maxLength: 255, description: '摘要（品名）' }),
  sales_date: t.Optional(t.Union([t.Date({ description: '取引日' }), t.Null()])),
  unit: t.Optional(t.String({ maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Union([
      t.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
      t.Null(),
    ]),
  ),
  unit_price: t.Optional(
    t.Union([
      t.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
      t.Null(),
    ]),
  ),
  tax_rate: t.Optional(
    t.Union([t.UnionEnum([0, 8, 10], { description: '税率（%）', default: undefined }), t.Null()]),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  amount_excluding_tax: t.Optional(
    t.Union([t.Number({ format: 'double', description: '税別金額' }), t.Null()]),
  ),
})

export const PaymentNoticeShowResponsePaymentNoticeSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '支払通知書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  payment_notice_number: t.String({ maxLength: 255, description: '支払通知書番号' }),
  branch_no: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }), t.Null()]),
  ),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  template_name: t.Optional(t.String({ maxLength: 255, description: '帳票テンプレート名' })),
  payment_notice_date: t.Date({ description: '支払通知書日付' }),
  collects_on: t.Optional(t.Union([t.Date({ description: '支払予定日' }), t.Null()])),
  payment_condition: t.Optional(t.String({ maxLength: 255, description: '支払方法' })),
  payment_notice_note: t.String({ maxLength: 4000, description: '備考' }),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  tax_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  created_at: t.String({
    pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
    description: '作成日時',
  }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  amount_including_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税抜' }), t.Null()]),
  ),
  amount_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税抜' }), t.Null()]),
  ),
  amount_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 消費税' }), t.Null()]),
  ),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: t.Optional(
    t.UnionEnum(['御中', '様', '(空白)'], {
      description: '敬称（御中、様、(空白)の3つから選択）',
      default: undefined,
    }),
  ),
  partner_address_zipcode: t.Optional(t.String({ maxLength: 10, description: '郵便番号' })),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: t.Optional(t.String({ maxLength: 255, description: '取引先部署' })),
  partner_contact_name: t.Optional(t.String({ maxLength: 255, description: '取引先担当者名' })),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: t.Optional(t.String({ maxLength: 255, description: '自社担当者名' })),
  company_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    }),
  ),
  company_description: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    }),
  ),
  template: t.Optional(PaymentNoticeResponsePaymentNoticeTemplateSchema),
  lines: t.Array(PaymentNoticeShowResponsePaymentNoticeLinesSchema, {
    description: '支払通知書の明細行',
  }),
  email_url_file_downloaded_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: 'URL共有で送付された送付先のメールのダウンロード時刻',
      }),
      t.Null(),
    ]),
  ),
  email_url_file_downloaded_status: t.Optional(
    t.Union([
      t.UnionEnum(['downloaded', 'undownloaded'], {
        description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
})

export const PaymentNoticeShowResponseSchema = t.Object({
  payment_notice: PaymentNoticeShowResponsePaymentNoticeSchema,
})

export const PurchaseOrderCancelStatusResponseSchema = t.Object({
  purchase_order: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '発注書ID',
    }),
    cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
      description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
      default: undefined,
    }),
  }),
})

export const PurchaseOrderIndexResponsePurchaseOrdersSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '発注書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  purchase_order_number: t.String({ maxLength: 255, description: '発注書番号' }),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  purchase_order_date: t.Date({ description: '発注日' }),
  issue_date: t.Optional(t.Union([t.Date({ description: '発生日' }), t.Null()])),
  collects_on: t.Optional(t.Union([t.Date({ description: '支払予定日' }), t.Null()])),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  deal_status: t.UnionEnum(['registered', 'unregistered'], {
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    default: undefined,
  }),
  payment_status: t.UnionEnum(['settled', 'unsettled'], {
    description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
    default: undefined,
  }),
  deal_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
      }),
      t.Null(),
    ]),
  ),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: t.Optional(
    t.String({ maxLength: 255, description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
  ),
  email_url_file_downloaded_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: 'URL共有で送付された送付先のメールのダウンロード時刻',
      }),
      t.Null(),
    ]),
  ),
  email_url_file_downloaded_status: t.Optional(
    t.Union([
      t.UnionEnum(['downloaded', 'undownloaded'], {
        description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
})

export const PurchaseOrderIndexResponseSchema = t.Object({
  purchase_orders: t.Array(PurchaseOrderIndexResponsePurchaseOrdersSchema),
})

export const PurchaseOrderRequestLinesSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(['item', 'text'], {
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
      default: 'item',
    }),
  ),
  description: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '摘要（品名）' })),
  unit: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Number({
      minimum: -99999999.999,
      maximum: 99999999.999,
      description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
    }),
  ),
  unit_price: t.Optional(
    t.String({
      pattern: '^-?[0-9]{0,13}(\\.[0-9]{1,3})?$',
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: t.Optional(
    t.UnionEnum([0, 8, 10], {
      description: '税率（%）（帳票の税額計算に用います。）',
      default: undefined,
    }),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    }),
  ),
  withholding: t.Optional(t.Boolean({ description: '源泉徴収対象' })),
  account_item_id: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '勘定科目ID（取引登録の下書き保存で利用されます。）',
    }),
  ),
  tax_code: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: '税区分コード（取引登録の下書き保存で利用されます。）',
    }),
  ),
  item_id: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '品目ID（取引登録の下書き保存で利用されます。）',
    }),
  ),
  section_id: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 2147483647,
      description:
        '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
    }),
  ),
  tag_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  segment_1_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    }),
  ),
  segment_2_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    }),
  ),
  segment_3_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    }),
  ),
})

export const PurchaseOrderRequestSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
    }),
  ),
  purchase_order_number: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '発注書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    }),
  ),
  branch_no: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' })),
  purchase_order_date: t.Date({ description: '発注日' }),
  issue_date: t.Optional(
    t.Date({
      description:
        '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、発注日が補完されます。',
    }),
  ),
  subject: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '件名' })),
  tax_entry_method: t.UnionEnum(['in', 'out'], {
    description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    default: undefined,
  }),
  tax_fraction: t.UnionEnum(['omit', 'round_up', 'round'], {
    description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    default: undefined,
  }),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  withholding_tax_entry_method: t.UnionEnum(['in', 'out'], {
    description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    default: undefined,
  }),
  purchase_order_note: t.Optional(
    t.String({ minLength: 0, maxLength: 4000, description: '発注書備考' }),
  ),
  collects_on: t.Optional(
    t.Date({
      description: '支払予定日\n- 発注日（purchase_order_date）以降の日付を指定してください。',
    }),
  ),
  delivery_deadline: t.Optional(t.String({ maxLength: 255, description: '納品期限' })),
  delivery_location: t.Optional(t.String({ maxLength: 256, description: '納品場所' })),
  payment_condition: t.Optional(t.String({ maxLength: 256, description: '支払条件' })),
  memo: t.Optional(t.String({ minLength: 1, maxLength: 2000, description: '社内メモ' })),
  partner_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_code: t.Optional(
    t.String({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_title: t.UnionEnum(['御中', '様', '(空白)', '（空白）'], {
    description:
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    default: undefined,
  }),
  partner_address_zipcode: t.Optional(
    t.String({
      pattern: '^[0-9]{3}-?[0-9]{4}$',
      minLength: 1,
      maxLength: 10,
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    }),
  ),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    }),
  ),
  partner_contact_department: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    }),
  ),
  partner_contact_name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    }),
  ),
  partner_display_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    }),
  ),
  company_contact_name: t.Optional(
    t.String({
      maxLength: 255,
      description: '自社担当者(デフォルトは表示ユーザー名が補完されます)',
    }),
  ),
  company_name: t.Optional(
    t.String({ maxLength: 255, description: '自社名を上書きする場合に指定します。' }),
  ),
  company_description: t.Optional(
    t.String({ maxLength: 255, description: '自社説明を上書きする場合に指定します。' }),
  ),
  lines: t.Array(PurchaseOrderRequestLinesSchema, { description: '発注書の明細行' }),
})

export const PurchaseOrderResponsePurchaseOrderTemplateSchema = t.Object(
  {
    title: t.Optional(t.String({ description: '発注書タイトル' })),
    invoice_registration_number: t.Optional(
      t.String({
        description:
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
      }),
    ),
    company_name: t.Optional(t.String({ description: '自社名' })),
    company_description: t.Optional(t.String({ description: '自社情報' })),
    message: t.Optional(t.String({ description: 'メッセージ' })),
  },
  { description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）' },
)

export const PurchaseOrderResponsePurchaseOrderLinesSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '明細行ID',
  }),
  type: t.UnionEnum(['item', 'text'], {
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
    default: undefined,
  }),
  description: t.String({ maxLength: 255, description: '摘要（品名）' }),
  unit: t.Optional(t.String({ maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Union([
      t.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
      t.Null(),
    ]),
  ),
  unit_price: t.Optional(
    t.Union([
      t.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
      t.Null(),
    ]),
  ),
  tax_rate: t.Optional(
    t.Union([t.UnionEnum([0, 8, 10], { description: '税率（%）', default: undefined }), t.Null()]),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: t.Boolean({ description: '源泉徴収対象' }),
  amount_excluding_tax: t.Optional(
    t.Union([t.Number({ format: 'double', description: '税別金額' }), t.Null()]),
  ),
  account_item_id: t.Optional(
    t.Union([t.Integer({ minimum: 1, maximum: 2147483647, description: '勘定科目ID' }), t.Null()]),
  ),
  tax_code: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 2147483647, description: '税区分コード' }),
      t.Null(),
    ]),
  ),
  item_id: t.Optional(
    t.Union([t.Integer({ minimum: 1, maximum: 2147483647, description: '品目ID' }), t.Null()]),
  ),
  section_id: t.Optional(
    t.Union([t.Integer({ minimum: 1, maximum: 2147483647, description: '部門ID' }), t.Null()]),
  ),
  tag_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  segment_1_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: 'セグメント１ID',
      }),
      t.Null(),
    ]),
  ),
  segment_2_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: 'セグメント２ID',
      }),
      t.Null(),
    ]),
  ),
  segment_3_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: 'セグメント３ID',
      }),
      t.Null(),
    ]),
  ),
})

export const PurchaseOrderResponsePurchaseOrderSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '発注書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  purchase_order_number: t.String({ maxLength: 255, description: '発注書番号' }),
  branch_no: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }), t.Null()]),
  ),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  template_name: t.Optional(t.String({ maxLength: 255, description: '帳票テンプレート名' })),
  purchase_order_date: t.Date({ description: '発注日' }),
  issue_date: t.Optional(t.Union([t.Date({ description: '発生日' }), t.Null()])),
  purchase_order_note: t.String({ maxLength: 4000, description: '発注書備考' }),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  deal_status: t.UnionEnum(['registered', 'unregistered'], {
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    default: undefined,
  }),
  deal_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
      }),
      t.Null(),
    ]),
  ),
  tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  tax_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  withholding_tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  created_at: t.String({
    pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
    description: '作成日時',
  }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  amount_including_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税抜' }), t.Null()]),
  ),
  amount_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税抜' }), t.Null()]),
  ),
  amount_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 消費税' }), t.Null()]),
  ),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: t.Optional(
    t.UnionEnum(['御中', '様', '(空白)'], {
      description: '敬称（御中、様、(空白)の3つから選択）',
      default: undefined,
    }),
  ),
  partner_address_zipcode: t.Optional(t.String({ maxLength: 10, description: '郵便番号' })),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: t.Optional(t.String({ maxLength: 255, description: '取引先部署' })),
  partner_contact_name: t.Optional(t.String({ maxLength: 255, description: '取引先担当者名' })),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: t.Optional(t.String({ maxLength: 255, description: '自社担当者名' })),
  company_name: t.Optional(t.String({ maxLength: 255, description: '自社名' })),
  company_description: t.Optional(t.String({ description: '自社情報' })),
  template: t.Optional(PurchaseOrderResponsePurchaseOrderTemplateSchema),
  lines: t.Array(PurchaseOrderResponsePurchaseOrderLinesSchema, { description: '発注書の明細行' }),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
})

export const PurchaseOrderResponseSchema = t.Object({
  purchase_order: PurchaseOrderResponsePurchaseOrderSchema,
})

export const PurchaseOrderShowResponsePurchaseOrderLinesSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '明細行ID',
  }),
  type: t.UnionEnum(['item', 'text'], {
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    default: undefined,
  }),
  description: t.String({ maxLength: 255, description: '摘要（品名）' }),
  unit: t.Optional(t.String({ maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Union([
      t.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
      t.Null(),
    ]),
  ),
  unit_price: t.Optional(
    t.Union([
      t.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
      t.Null(),
    ]),
  ),
  tax_rate: t.Optional(
    t.Union([t.UnionEnum([0, 8, 10], { description: '税率（%）', default: undefined }), t.Null()]),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: t.Boolean({ description: '源泉徴収対象' }),
  amount_excluding_tax: t.Optional(
    t.Union([t.Number({ format: 'double', description: '税別金額' }), t.Null()]),
  ),
})

export const PurchaseOrderShowResponsePurchaseOrderSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '発注書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  purchase_order_number: t.String({ maxLength: 255, description: '発注書番号' }),
  branch_no: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }), t.Null()]),
  ),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  template_name: t.Optional(t.String({ maxLength: 255, description: '帳票テンプレート名' })),
  purchase_order_date: t.Date({ description: '発注日' }),
  issue_date: t.Optional(t.Union([t.Date({ description: '発生日' }), t.Null()])),
  purchase_order_note: t.String({ maxLength: 4000, description: '発注書備考' }),
  order_date: t.Optional(t.Union([t.Date({ description: '発注日' }), t.Null()])),
  delivery_deadline: t.Optional(
    t.Union([t.String({ maxLength: 255, description: '納品期限' }), t.Null()]),
  ),
  delivery_location: t.Optional(
    t.Union([t.String({ maxLength: 256, description: '納品場所' }), t.Null()]),
  ),
  payment_condition: t.Optional(
    t.Union([t.String({ maxLength: 256, description: '支払条件' }), t.Null()]),
  ),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  deal_status: t.UnionEnum(['registered', 'unregistered'], {
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    default: undefined,
  }),
  deal_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
      }),
      t.Null(),
    ]),
  ),
  tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  tax_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  withholding_tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  created_at: t.String({
    pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
    description: '作成日時',
  }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  amount_including_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税抜' }), t.Null()]),
  ),
  amount_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税抜' }), t.Null()]),
  ),
  amount_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 消費税' }), t.Null()]),
  ),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: t.Optional(
    t.UnionEnum(['御中', '様', '(空白)'], {
      description: '敬称（御中、様、(空白)の3つから選択）',
      default: undefined,
    }),
  ),
  partner_address_zipcode: t.Optional(t.String({ maxLength: 10, description: '郵便番号' })),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: t.Optional(t.String({ maxLength: 255, description: '取引先部署' })),
  partner_contact_name: t.Optional(t.String({ maxLength: 255, description: '取引先担当者名' })),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: t.Optional(t.String({ maxLength: 255, description: '自社担当者名' })),
  company_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    }),
  ),
  company_description: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    }),
  ),
  template: t.Optional(PurchaseOrderResponsePurchaseOrderTemplateSchema),
  lines: t.Array(PurchaseOrderShowResponsePurchaseOrderLinesSchema, {
    description: '発注書の明細行',
  }),
  email_url_file_downloaded_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: 'URL共有で送付された送付先のメールのダウンロード時刻',
      }),
      t.Null(),
    ]),
  ),
  email_url_file_downloaded_status: t.Optional(
    t.Union([
      t.UnionEnum(['downloaded', 'undownloaded'], {
        description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
})

export const PurchaseOrderShowResponseSchema = t.Object({
  purchase_order: PurchaseOrderShowResponsePurchaseOrderSchema,
})

export const QuotationCancelStatusResponseSchema = t.Object({
  quotation: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '見積書ID',
    }),
    cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
      description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
      default: undefined,
    }),
  }),
})

export const QuotationIndexResponseQuotationsSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '見積書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  quotation_number: t.String({ maxLength: 255, description: '見積書番号' }),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  quotation_date: t.Date({ description: '見積日' }),
  expiration_date: t.Optional(t.Union([t.Date({ description: '有効期限' }), t.Null()])),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: t.Optional(
    t.String({ maxLength: 255, description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
  ),
  email_url_file_downloaded_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: 'URL共有で送付された送付先のメールのダウンロード時刻',
      }),
      t.Null(),
    ]),
  ),
  email_url_file_downloaded_status: t.Optional(
    t.Union([
      t.UnionEnum(['downloaded', 'undownloaded'], {
        description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  sales_management_origin: t.Optional(
    t.Boolean({ description: 'freee販売から作成された帳票かどうか' }),
  ),
})

export const QuotationIndexResponseSchema = t.Object({
  quotations: t.Array(QuotationIndexResponseQuotationsSchema),
})

export const QuotationRequestLinesSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(['item', 'text'], {
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
      default: 'item',
    }),
  ),
  description: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '摘要（品名）' })),
  unit: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Number({
      minimum: -99999999.999,
      maximum: 99999999.999,
      description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
    }),
  ),
  unit_price: t.Optional(
    t.String({
      pattern: '^-?[0-9]{0,13}(\\.[0-9]{1,3})?$',
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: t.Optional(
    t.UnionEnum([0, 8, 10], {
      description: '税率（%）（帳票の税率計算に用います。）',
      default: undefined,
    }),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    }),
  ),
  withholding: t.Optional(t.Boolean({ description: '源泉徴収対象' })),
})

export const QuotationRequestSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
    }),
  ),
  quotation_number: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '見積書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    }),
  ),
  branch_no: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' })),
  quotation_date: t.Date({ description: '見積日' }),
  expiration_date: t.Optional(t.Date({ description: '有効期限' })),
  delivery_deadline: t.Optional(
    t.String({ minLength: 1, maxLength: 255, description: '納品期限' }),
  ),
  delivery_location: t.Optional(
    t.String({ minLength: 1, maxLength: 255, description: '納品場所' }),
  ),
  subject: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '件名' })),
  tax_entry_method: t.UnionEnum(['in', 'out'], {
    description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    default: undefined,
  }),
  tax_fraction: t.UnionEnum(['omit', 'round_up', 'round'], {
    description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    default: undefined,
  }),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  withholding_tax_entry_method: t.UnionEnum(['in', 'out'], {
    description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    default: undefined,
  }),
  quotation_note: t.Optional(t.String({ minLength: 0, maxLength: 4000, description: '備考' })),
  memo: t.Optional(t.String({ minLength: 1, maxLength: 2000, description: '社内メモ' })),
  partner_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_code: t.Optional(
    t.String({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_title: t.UnionEnum(['御中', '様', '(空白)', '（空白）'], {
    description:
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    default: undefined,
  }),
  partner_address_zipcode: t.Optional(
    t.String({
      pattern: '^[0-9]{3}-?[0-9]{4}$',
      minLength: 1,
      maxLength: 10,
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    }),
  ),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    }),
  ),
  partner_contact_department: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    }),
  ),
  partner_contact_email_cc: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    }),
  ),
  partner_contact_email_to: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    }),
  ),
  partner_contact_name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    }),
  ),
  partner_display_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    }),
  ),
  partner_sending_method: t.Optional(
    t.Union([
      t.UnionEnum(['email', 'posting', 'email_and_posting'], {
        description:
          '取引先への送付方法\n- 一括送付時に取引先マスタに登録された送付方法以外を利用したい場合に指定します。\n- 入力がない場合、取引先マスタに登録された送付方法で一括送付を行います。',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  company_contact_name: t.Optional(
    t.String({
      maxLength: 255,
      description: '自社担当者(デフォルトは操作者の表示ユーザー名が補完されます)',
    }),
  ),
  company_name: t.Optional(
    t.String({ maxLength: 255, description: '自社名を上書きする場合に指定します。' }),
  ),
  company_description: t.Optional(
    t.String({ maxLength: 255, description: '自社説明を上書きする場合に指定します。。' }),
  ),
  lines: t.Array(QuotationRequestLinesSchema, { description: '見積書の明細行' }),
})

export const QuotationResponseQuotationTemplateSchema = t.Object(
  {
    title: t.Optional(t.String({ description: '見積書タイトル' })),
    company_name: t.Optional(t.String({ description: '自社名' })),
    company_description: t.Optional(t.String({ description: '自社情報' })),
    message: t.Optional(t.String({ description: 'メッセージ' })),
  },
  { description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）' },
)

export const QuotationResponseQuotationLinesSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '明細行ID',
  }),
  type: t.UnionEnum(['item', 'text'], {
    description: '明細の種類\n- item: 品目行\n- text: テキスト行',
    default: undefined,
  }),
  description: t.String({ maxLength: 255, description: '摘要（品名）' }),
  unit: t.Optional(t.String({ maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Union([
      t.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
      t.Null(),
    ]),
  ),
  unit_price: t.Optional(
    t.Union([
      t.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
      t.Null(),
    ]),
  ),
  tax_rate: t.Optional(
    t.Union([t.UnionEnum([0, 8, 10], { description: '税率（%）', default: undefined }), t.Null()]),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: t.Boolean({ description: '源泉徴収対象' }),
  amount_excluding_tax: t.Optional(
    t.Union([t.Number({ format: 'double', description: '税別金額' }), t.Null()]),
  ),
})

export const QuotationResponseQuotationSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '見積書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  quotation_number: t.String({ maxLength: 255, description: '見積書番号' }),
  branch_no: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }), t.Null()]),
  ),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  template_name: t.Optional(t.String({ maxLength: 255, description: '帳票テンプレート名' })),
  quotation_date: t.Date({ description: '見積日' }),
  expiration_date: t.Optional(t.Union([t.Date({ description: '有効期限' }), t.Null()])),
  delivery_deadline: t.String({ maxLength: 255, description: '納品期限' }),
  delivery_location: t.String({ maxLength: 255, description: '納品場所' }),
  quotation_note: t.String({ maxLength: 4000, description: '備考' }),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  tax_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  withholding_tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  created_at: t.String({
    pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
    description: '作成日時',
  }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  amount_including_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税抜' }), t.Null()]),
  ),
  amount_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税抜' }), t.Null()]),
  ),
  amount_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 消費税' }), t.Null()]),
  ),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: t.Optional(
    t.UnionEnum(['御中', '様', '(空白)'], {
      description: '敬称（御中、様、(空白)の3つから選択）',
      default: undefined,
    }),
  ),
  partner_address_zipcode: t.Optional(t.String({ maxLength: 10, description: '郵便番号' })),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: t.Optional(t.String({ maxLength: 255, description: '取引先部署' })),
  partner_contact_email_cc: t.Optional(
    t.String({ maxLength: 255, description: '取引先担当者メールアドレス（CC）' }),
  ),
  partner_contact_email_to: t.Optional(
    t.String({ maxLength: 255, description: '取引先担当者メールアドレス（TO）' }),
  ),
  partner_contact_name: t.Optional(t.String({ maxLength: 255, description: '取引先担当者名' })),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  partner_sending_method: t.Optional(
    t.Union([
      t.UnionEnum(['email', 'posting', 'email_and_posting'], {
        description: '取引先への送付方法',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  company_contact_name: t.Optional(t.String({ maxLength: 255, description: '自社担当者名' })),
  company_name: t.Optional(t.String({ maxLength: 255, description: '自社名' })),
  company_description: t.Optional(t.String({ maxLength: 255, description: '自社情報' })),
  template: t.Optional(QuotationResponseQuotationTemplateSchema),
  lines: t.Array(QuotationResponseQuotationLinesSchema, { description: '見積書の明細行' }),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
})

export const QuotationResponseSchema = t.Object({ quotation: QuotationResponseQuotationSchema })

export const QuotationShowResponseQuotationLinesSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '明細行ID',
  }),
  type: t.UnionEnum(['item', 'text'], {
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    default: undefined,
  }),
  description: t.String({ maxLength: 255, description: '摘要（品名）' }),
  unit: t.Optional(t.String({ maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Union([
      t.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
      t.Null(),
    ]),
  ),
  unit_price: t.Optional(
    t.Union([
      t.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
      t.Null(),
    ]),
  ),
  tax_rate: t.Optional(
    t.Union([t.UnionEnum([0, 8, 10], { description: '税率（%）', default: undefined }), t.Null()]),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: t.Boolean({ description: '源泉徴収対象' }),
  amount_excluding_tax: t.Optional(
    t.Union([t.Number({ format: 'double', description: '税別金額' }), t.Null()]),
  ),
})

export const QuotationShowResponseQuotationSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '見積書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  quotation_number: t.String({ maxLength: 255, description: '見積書番号' }),
  branch_no: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }), t.Null()]),
  ),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  template_name: t.Optional(t.String({ maxLength: 255, description: '帳票テンプレート名' })),
  quotation_date: t.Date({ description: '見積日' }),
  expiration_date: t.Optional(t.Union([t.Date({ description: '有効期限' }), t.Null()])),
  delivery_deadline: t.String({ maxLength: 255, description: '納品期限' }),
  delivery_location: t.String({ maxLength: 255, description: '納品場所' }),
  quotation_note: t.String({ maxLength: 4000, description: '備考' }),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  tax_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  withholding_tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  created_at: t.String({
    pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
    description: '作成日時',
  }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  amount_including_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税抜' }), t.Null()]),
  ),
  amount_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税抜' }), t.Null()]),
  ),
  amount_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 消費税' }), t.Null()]),
  ),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: t.Optional(
    t.UnionEnum(['御中', '様', '(空白)'], {
      description: '敬称（御中、様、(空白)の3つから選択）',
      default: undefined,
    }),
  ),
  partner_address_zipcode: t.Optional(t.String({ maxLength: 10, description: '郵便番号' })),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: t.Optional(t.String({ maxLength: 255, description: '取引先部署' })),
  partner_contact_name: t.Optional(t.String({ maxLength: 255, description: '取引先担当者名' })),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: t.Optional(t.String({ maxLength: 255, description: '自社担当者名' })),
  company_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    }),
  ),
  company_description: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    }),
  ),
  template: t.Optional(QuotationResponseQuotationTemplateSchema),
  lines: t.Array(QuotationShowResponseQuotationLinesSchema, { description: '見積書の明細行' }),
  email_url_file_downloaded_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: 'URL共有で送付された送付先のメールのダウンロード時刻',
      }),
      t.Null(),
    ]),
  ),
  email_url_file_downloaded_status: t.Optional(
    t.Union([
      t.UnionEnum(['downloaded', 'undownloaded'], {
        description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  sales_management_origin: t.Optional(
    t.Boolean({ description: 'freee販売から作成された帳票かどうか' }),
  ),
})

export const QuotationShowResponseSchema = t.Object({
  quotation: QuotationShowResponseQuotationSchema,
})

export const ReceiptCancelStatusResponseSchema = t.Object({
  receipt: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '領収書ID',
    }),
    cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
      description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
      default: undefined,
    }),
  }),
})

export const ReceiptIndexResponseReceiptsSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '領収書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  receipt_number: t.String({ maxLength: 255, description: '領収書番号' }),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  receipt_date: t.Date({ description: '領収日' }),
  issue_date: t.Optional(t.Union([t.Date({ description: '発生日' }), t.Null()])),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  payment_status: t.UnionEnum(['settled', 'unsettled'], {
    description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  deal_status: t.UnionEnum(['registered', 'unregistered'], {
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    default: undefined,
  }),
  deal_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
      }),
      t.Null(),
    ]),
  ),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: t.Optional(
    t.String({ maxLength: 255, description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
  ),
  email_url_file_downloaded_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: 'URL共有で送付された送付先のメールのダウンロード時刻',
      }),
      t.Null(),
    ]),
  ),
  email_url_file_downloaded_status: t.Optional(
    t.Union([
      t.UnionEnum(['downloaded', 'undownloaded'], {
        description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
})

export const ReceiptIndexResponseSchema = t.Object({
  receipts: t.Array(ReceiptIndexResponseReceiptsSchema),
})

export const ReceiptRequestLinesSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(['item', 'text'], {
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
      default: 'item',
    }),
  ),
  description: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '摘要（品名）' })),
  unit: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Number({
      minimum: -99999999.999,
      maximum: 99999999.999,
      description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
    }),
  ),
  unit_price: t.Optional(
    t.String({
      pattern: '^-?[0-9]{0,13}(\\.[0-9]{1,3})?$',
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: t.Optional(
    t.UnionEnum([0, 8, 10], {
      description: '税率（%）（帳票の税額計算に用います。）',
      default: undefined,
    }),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    }),
  ),
  withholding: t.Optional(t.Boolean({ description: '源泉徴収対象' })),
  account_item_id: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '勘定科目ID（取引登録の下書き保存で利用されます。）',
    }),
  ),
  tax_code: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: '税区分コード（取引登録の下書き保存で利用されます。）',
    }),
  ),
  item_id: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: '品目ID（取引登録の下書き保存で利用されます。）',
    }),
  ),
  section_id: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 2147483647,
      description:
        '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
    }),
  ),
  tag_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  segment_1_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    }),
  ),
  segment_2_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    }),
  ),
  segment_3_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    }),
  ),
})

export const ReceiptRequestSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
    }),
  ),
  receipt_number: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '領収書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    }),
  ),
  branch_no: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' })),
  receipt_date: t.Date({ description: '領収日' }),
  issue_date: t.Optional(
    t.Date({
      description:
        '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、領収日が補完されます。',
    }),
  ),
  subject: t.Optional(t.String({ minLength: 1, maxLength: 255, description: '件名' })),
  tax_entry_method: t.UnionEnum(['in', 'out'], {
    description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    default: undefined,
  }),
  tax_fraction: t.UnionEnum(['omit', 'round_up', 'round'], {
    description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    default: undefined,
  }),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  withholding_tax_entry_method: t.UnionEnum(['in', 'out'], {
    description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    default: undefined,
  }),
  receipt_note: t.Optional(t.String({ minLength: 0, maxLength: 4000, description: '備考' })),
  memo: t.Optional(t.String({ minLength: 1, maxLength: 2000, description: '社内メモ' })),
  partner_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description:
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_code: t.Optional(
    t.String({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_title: t.UnionEnum(['御中', '様', '(空白)', '（空白）'], {
    description:
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    default: undefined,
  }),
  partner_address_zipcode: t.Optional(
    t.String({
      pattern: '^[0-9]{3}-?[0-9]{4}$',
      minLength: 1,
      maxLength: 10,
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    }),
  ),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    }),
  ),
  partner_contact_department: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    }),
  ),
  partner_contact_name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    }),
  ),
  partner_display_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    }),
  ),
  company_contact_name: t.Optional(
    t.String({
      maxLength: 255,
      description: '自社担当者(デフォルトは表示ユーザー名が補完されます)',
    }),
  ),
  company_name: t.Optional(
    t.String({ maxLength: 255, description: '自社名を上書きする場合に指定します。' }),
  ),
  company_description: t.Optional(
    t.String({ maxLength: 255, description: '自社説明を上書きする場合に指定します。' }),
  ),
  lines: t.Array(ReceiptRequestLinesSchema, { description: '領収書の明細行' }),
})

export const ReceiptResponseReceiptTemplateSchema = t.Object(
  {
    title: t.Optional(t.String({ description: '領収書タイトル' })),
    invoice_registration_number: t.Optional(
      t.String({
        description:
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
      }),
    ),
    company_name: t.Optional(t.String({ description: '自社名' })),
    company_description: t.Optional(t.String({ description: '自社情報' })),
    message: t.Optional(t.String({ description: 'メッセージ' })),
  },
  { description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）' },
)

export const ReceiptResponseReceiptLinesSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '明細行ID',
  }),
  type: t.UnionEnum(['item', 'text'], {
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
    default: undefined,
  }),
  description: t.String({ maxLength: 255, description: '摘要（品名）' }),
  unit: t.Optional(t.String({ maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Union([
      t.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
      t.Null(),
    ]),
  ),
  unit_price: t.Optional(
    t.Union([
      t.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
      t.Null(),
    ]),
  ),
  tax_rate: t.Optional(
    t.Union([t.UnionEnum([0, 8, 10], { description: '税率（%）', default: undefined }), t.Null()]),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: t.Boolean({ description: '源泉徴収対象' }),
  amount_excluding_tax: t.Optional(
    t.Union([t.Number({ format: 'double', description: '税別金額' }), t.Null()]),
  ),
  account_item_id: t.Optional(
    t.Union([t.Integer({ minimum: 1, maximum: 2147483647, description: '勘定科目ID' }), t.Null()]),
  ),
  tax_code: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 2147483647, description: '税区分コード' }),
      t.Null(),
    ]),
  ),
  item_id: t.Optional(
    t.Union([t.Integer({ minimum: 1, maximum: 2147483647, description: '品目ID' }), t.Null()]),
  ),
  section_id: t.Optional(
    t.Union([t.Integer({ minimum: 1, maximum: 2147483647, description: '部門ID' }), t.Null()]),
  ),
  tag_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  segment_1_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: 'セグメント１ID',
      }),
      t.Null(),
    ]),
  ),
  segment_2_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: 'セグメント２ID',
      }),
      t.Null(),
    ]),
  ),
  segment_3_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: 'セグメント３ID',
      }),
      t.Null(),
    ]),
  ),
})

export const ReceiptResponseReceiptSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '領収書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  receipt_number: t.String({ maxLength: 255, description: '領収書番号' }),
  branch_no: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }), t.Null()]),
  ),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  template_name: t.Optional(t.String({ maxLength: 255, description: '帳票テンプレート名' })),
  receipt_date: t.Date({ description: '領収日' }),
  issue_date: t.Optional(t.Union([t.Date({ description: '発生日' }), t.Null()])),
  receipt_note: t.String({ maxLength: 4000, description: '備考' }),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  payment_status: t.UnionEnum(['settled', 'unsettled'], {
    description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  deal_status: t.UnionEnum(['registered', 'unregistered'], {
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    default: undefined,
  }),
  deal_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
      }),
      t.Null(),
    ]),
  ),
  tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  tax_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  withholding_tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  created_at: t.String({
    pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
    description: '作成日時',
  }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  amount_including_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税抜' }), t.Null()]),
  ),
  amount_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税抜' }), t.Null()]),
  ),
  amount_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 消費税' }), t.Null()]),
  ),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: t.Optional(
    t.UnionEnum(['御中', '様', '(空白)'], {
      description: '敬称（御中、様、(空白)の3つから選択）',
      default: undefined,
    }),
  ),
  partner_address_zipcode: t.Optional(t.String({ maxLength: 10, description: '郵便番号' })),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: t.Optional(t.String({ maxLength: 255, description: '取引先部署' })),
  partner_contact_name: t.Optional(t.String({ maxLength: 255, description: '取引先担当者名' })),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: t.Optional(t.String({ maxLength: 255, description: '自社担当者名' })),
  company_name: t.Optional(t.String({ maxLength: 255, description: '自社名' })),
  company_description: t.Optional(t.String({ description: '自社情報' })),
  template: t.Optional(ReceiptResponseReceiptTemplateSchema),
  lines: t.Array(ReceiptResponseReceiptLinesSchema, { description: '領収書の明細行' }),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
})

export const ReceiptResponseSchema = t.Object({ receipt: ReceiptResponseReceiptSchema })

export const ReceiptShowResponseReceiptLinesSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '明細行ID',
  }),
  type: t.UnionEnum(['item', 'text'], {
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    default: undefined,
  }),
  description: t.String({ maxLength: 255, description: '摘要（品名）' }),
  unit: t.Optional(t.String({ maxLength: 255, description: '明細の単位名' })),
  quantity: t.Optional(
    t.Union([
      t.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
      t.Null(),
    ]),
  ),
  unit_price: t.Optional(
    t.Union([
      t.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
      t.Null(),
    ]),
  ),
  tax_rate: t.Optional(
    t.Union([t.UnionEnum([0, 8, 10], { description: '税率（%）', default: undefined }), t.Null()]),
  ),
  reduced_tax_rate: t.Optional(
    t.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: t.Boolean({ description: '源泉徴収対象' }),
  amount_excluding_tax: t.Optional(
    t.Union([t.Number({ format: 'double', description: '税別金額' }), t.Null()]),
  ),
})

export const ReceiptShowResponseReceiptSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '領収書ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '事業所ID',
  }),
  receipt_number: t.String({ maxLength: 255, description: '領収書番号' }),
  branch_no: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }), t.Null()]),
  ),
  subject: t.String({ maxLength: 255, description: '件名' }),
  template_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854775000,
      description: '帳票テンプレートID',
    }),
  ),
  template_name: t.Optional(t.String({ maxLength: 255, description: '帳票テンプレート名' })),
  receipt_date: t.Date({ description: '領収日' }),
  issue_date: t.Optional(t.Union([t.Date({ description: '発生日' }), t.Null()])),
  receipt_note: t.String({ maxLength: 4000, description: '備考' }),
  memo: t.String({ maxLength: 2000, description: '社内メモ' }),
  sending_status: t.UnionEnum(['sent', 'unsent'], {
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    default: undefined,
  }),
  payment_status: t.UnionEnum(['settled', 'unsettled'], {
    description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
    default: undefined,
  }),
  cancel_status: t.UnionEnum(['canceled', 'uncanceled'], {
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    default: undefined,
  }),
  deal_status: t.UnionEnum(['registered', 'unregistered'], {
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    default: undefined,
  }),
  deal_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854775000,
        description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
      }),
      t.Null(),
    ]),
  ),
  tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  tax_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  line_amount_fraction: t.Optional(
    t.Union([
      t.UnionEnum(['omit', 'round_up', 'round'], {
        description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  withholding_tax_entry_method: t.Optional(
    t.Union([
      t.UnionEnum(['in', 'out'], {
        description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  total_amount: t.Number({ format: 'double', description: '合計金額' }),
  created_at: t.String({
    pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
    description: '作成日時',
  }),
  amount_withholding_tax: t.Optional(t.Union([t.Number({ description: '源泉所得税' }), t.Null()])),
  amount_including_tax: t.Number({ format: 'double', description: '税込金額' }),
  amount_excluding_tax: t.Number({ description: '小計（税別）' }),
  amount_tax: t.Number({ description: '消費税額' }),
  amount_including_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 税抜' }), t.Null()]),
  ),
  amount_tax_10: t.Optional(
    t.Union([t.Number({ format: 'double', description: '10%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8: t.Optional(
    t.Union([t.Number({ format: 'double', description: '8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 税抜' }), t.Null()]),
  ),
  amount_tax_8_reduced: t.Optional(
    t.Union([t.Number({ format: 'double', description: '軽減税率8%対象 消費税' }), t.Null()]),
  ),
  amount_including_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税込' }), t.Null()]),
  ),
  amount_excluding_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 税抜' }), t.Null()]),
  ),
  amount_tax_0: t.Optional(
    t.Union([t.Number({ format: 'double', description: '0%対象 消費税' }), t.Null()]),
  ),
  partner_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854775000,
    description: '取引先ID',
  }),
  partner_code: t.Optional(t.Union([t.String({ description: '取引先コード' }), t.Null()])),
  partner_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: t.Optional(
    t.UnionEnum(['御中', '様', '(空白)'], {
      description: '敬称（御中、様、(空白)の3つから選択）',
      default: undefined,
    }),
  ),
  partner_address_zipcode: t.Optional(t.String({ maxLength: 10, description: '郵便番号' })),
  partner_address_prefecture_code: t.Optional(
    t.Integer({
      minimum: -1,
      maximum: 46,
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: t.Optional(
    t.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: t.Optional(
    t.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: t.Optional(t.String({ maxLength: 255, description: '取引先部署' })),
  partner_contact_name: t.Optional(t.String({ maxLength: 255, description: '取引先担当者名' })),
  partner_display_name: t.Optional(
    t.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: t.Optional(t.String({ maxLength: 255, description: '自社担当者名' })),
  company_name: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    }),
  ),
  company_description: t.Optional(
    t.String({
      maxLength: 255,
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    }),
  ),
  template: t.Optional(ReceiptResponseReceiptTemplateSchema),
  lines: t.Array(ReceiptShowResponseReceiptLinesSchema, { description: '領収書の明細行' }),
  email_url_file_downloaded_at: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
        description: 'URL共有で送付された送付先のメールのダウンロード時刻',
      }),
      t.Null(),
    ]),
  ),
  email_url_file_downloaded_status: t.Optional(
    t.Union([
      t.UnionEnum(['downloaded', 'undownloaded'], {
        description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  report_url: t.String({ format: 'uri', description: '帳票詳細ページのURL' }),
})

export const ReceiptShowResponseSchema = t.Object({ receipt: ReceiptShowResponseReceiptSchema })

export const TemplateIndexResponseTemplatesSchema = t.Object({
  id: t.Integer({ minimum: 1, maximum: 2147483647, description: '帳票テンプレートID' }),
  name: t.String({ minLength: 1, maxLength: 255, description: '帳票テンプレート名' }),
})

export const TemplateIndexResponseSchema = t.Object({
  templates: t.Array(TemplateIndexResponseTemplatesSchema),
})

export const AccessDeniedErrorSchema = t.Object({
  error: t.Optional(t.String()),
  message: t.Optional(t.String()),
  code: t.Optional(t.String()),
})

export const BadRequestErrorsSchema = t.Object({
  type: t.Optional(t.String()),
  messages: t.Optional(t.Array(t.String())),
})

export const BadRequestSchema = t.Object({
  status_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  errors: t.Optional(t.Array(BadRequestErrorsSchema)),
})

export const ForbiddenErrorErrorsSchema = t.Object({
  type: t.Optional(t.String()),
  messages: t.Optional(t.Array(t.String())),
})

export const ForbiddenErrorSchema = t.Object({
  status_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  errors: t.Optional(t.Array(ForbiddenErrorErrorsSchema)),
})

export const InternalServerErrorErrorsSchema = t.Object({
  type: t.Optional(t.String()),
  messages: t.Optional(t.Array(t.String())),
})

export const InternalServerErrorSchema = t.Object({
  status_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  errors: t.Optional(t.Array(InternalServerErrorErrorsSchema)),
})

export const NotfoundErrorErrorsSchema = t.Object({
  type: t.Optional(t.String()),
  messages: t.Optional(t.Array(t.String())),
})

export const NotfoundErrorSchema = t.Object({
  status_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  errors: t.Optional(t.Array(NotfoundErrorErrorsSchema)),
})

export const UnauthorizedErrorSchema = t.Object({
  message: t.Optional(t.String()),
  messages: t.Optional(t.String()),
})
