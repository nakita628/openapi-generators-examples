import { Type, type Static } from 'typebox'

export const DeliverySlipCancelStatusResponseSchema = Type.Object(
  {
    delivery_slip: Type.Object({
      id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '納品書ID' }),
      cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
        description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
      }),
    }),
  },
  { ref: 'DeliverySlipCancelStatusResponse' },
)

export type DeliverySlipCancelStatusResponse = Static<typeof DeliverySlipCancelStatusResponseSchema>

export const DeliverySlipIndexResponseDeliverySlipsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '納品書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    delivery_slip_number: Type.String({ maxLength: 255, description: '納品書番号' }),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    delivery_slip_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '納品日',
    }),
    issue_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '発生日',
        }),
        Type.Null(),
      ]),
    ),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    payment_status: Type.Union([Type.Literal('settled'), Type.Literal('unsettled')], {
      description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
    }),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    deal_status: Type.Union([Type.Literal('registered'), Type.Literal('unregistered')], {
      description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    }),
    deal_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854775000,
          description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: '合計金額' }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
    ),
    email_url_file_downloaded_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description: 'URL共有で送付された送付先のメールのダウンロード時刻',
        }),
        Type.Null(),
      ]),
    ),
    email_url_file_downloaded_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('downloaded'), Type.Literal('undownloaded')], {
          description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        }),
        Type.Null(),
      ]),
    ),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
    sales_management_origin: Type.Optional(
      Type.Boolean({ description: 'freee販売から作成された帳票かどうか' }),
    ),
  },
  { ref: 'DeliverySlipIndexResponse_delivery_slips' },
)

export type DeliverySlipIndexResponseDeliverySlips = Static<
  typeof DeliverySlipIndexResponseDeliverySlipsSchema
>

export const DeliverySlipIndexResponseSchema = Type.Object(
  { delivery_slips: Type.Array(DeliverySlipIndexResponseDeliverySlipsSchema) },
  { ref: 'DeliverySlipIndexResponse' },
)

export type DeliverySlipIndexResponse = Static<typeof DeliverySlipIndexResponseSchema>

export const DeliverySlipRequestLinesSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('item'), Type.Literal('text')], {
        description:
          '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
        default: 'item',
      }),
    ),
    description: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: '摘要（品名）' }),
    ),
    unit: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
    ),
    unit_price: Type.Optional(
      Type.String({
        pattern: '^-?[0-9]{0,13}(\\.[0-9]{1,3})?$',
        description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
      }),
    ),
    tax_rate: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
        description: '税率（%）（帳票の税額計算に用います。）',
      }),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({
        description:
          '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
      }),
    ),
    withholding: Type.Optional(Type.Boolean({ description: '源泉徴収対象' })),
    account_item_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '勘定科目ID（取引登録の下書き保存で利用されます。）',
      }),
    ),
    tax_code: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: '税区分コード（取引登録の下書き保存で利用されます。）',
      }),
    ),
    item_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '品目ID（取引登録の下書き保存で利用されます。）',
      }),
    ),
    section_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description:
          '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
      }),
    ),
    tag_ids: Type.Optional(Type.Array(Type.Integer())),
    segment_1_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
    ),
    segment_2_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
    ),
    segment_3_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
    ),
  },
  { ref: 'DeliverySlipRequest_lines' },
)

export type DeliverySlipRequestLines = Static<typeof DeliverySlipRequestLinesSchema>

export const DeliverySlipRequestSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    template_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      }),
    ),
    delivery_slip_number: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '納品書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
      }),
    ),
    branch_no: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
    ),
    delivery_slip_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '納品日',
    }),
    issue_date: Type.Optional(
      Type.String({
        format: 'date',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        description:
          '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、納品日が補完されます。',
      }),
    ),
    subject: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: '件名' })),
    tax_entry_method: Type.Union([Type.Literal('in'), Type.Literal('out')], {
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
    tax_fraction: Type.Union(
      [Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')],
      {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
      },
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    withholding_tax_entry_method: Type.Union([Type.Literal('in'), Type.Literal('out')], {
      description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    }),
    delivery_slip_note: Type.Optional(
      Type.String({ minLength: 0, maxLength: 4000, description: '備考' }),
    ),
    memo: Type.Optional(Type.String({ minLength: 1, maxLength: 2000, description: '社内メモ' })),
    partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
    ),
    partner_code: Type.Optional(
      Type.String({
        description:
          "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
    ),
    partner_title: Type.Union(
      [Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)'), Type.Literal('（空白）')],
      {
        description:
          '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
      },
    ),
    partner_address_zipcode: Type.Optional(
      Type.String({
        pattern: '^[0-9]{3}-?[0-9]{4}$',
        minLength: 1,
        maxLength: 10,
        description:
          '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
      }),
    ),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
      }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
      }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
      }),
    ),
    partner_contact_email_cc: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
      }),
    ),
    partner_contact_email_to: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
      }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
      }),
    ),
    partner_display_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
      }),
    ),
    partner_sending_method: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('email'), Type.Literal('posting'), Type.Literal('email_and_posting')],
          { description: '取引先への送付方法' },
        ),
        Type.Null(),
      ]),
    ),
    company_contact_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description: '自社担当者(デフォルトは表示ユーザー名が補完されます)',
      }),
    ),
    company_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社名を上書きする場合に指定します。' }),
    ),
    company_description: Type.Optional(
      Type.String({ maxLength: 255, description: '自社説明を上書きする場合に指定します。' }),
    ),
    lines: Type.Array(DeliverySlipRequestLinesSchema, { description: '納品書の明細行' }),
  },
  { ref: 'DeliverySlipRequest' },
)

export type DeliverySlipRequest = Static<typeof DeliverySlipRequestSchema>

export const DeliverySlipResponseDeliverySlipTemplateSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: '納品書タイトル' })),
    invoice_registration_number: Type.Optional(
      Type.String({
        description:
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
      }),
    ),
    company_name: Type.Optional(Type.String({ description: '自社名' })),
    company_description: Type.Optional(Type.String({ description: '自社情報' })),
    message: Type.Optional(Type.String({ description: 'メッセージ' })),
  },
  {
    ref: 'DeliverySlipResponse_delivery_slip_template',
    description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）',
  },
)

export type DeliverySlipResponseDeliverySlipTemplate = Static<
  typeof DeliverySlipResponseDeliverySlipTemplateSchema
>

export const DeliverySlipResponseDeliverySlipLinesSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '明細行ID' }),
    type: Type.Union([Type.Literal('item'), Type.Literal('text')], {
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
    }),
    description: Type.String({ maxLength: 255, description: '摘要（品名）' }),
    unit: Type.Optional(Type.String({ maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -99999999.999,
          maximum: 99999999.999,
          description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
        }),
        Type.Null(),
      ]),
    ),
    unit_price: Type.Optional(
      Type.Union([
        Type.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
        Type.Null(),
      ]),
    ),
    tax_rate: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
          description: '税率（%）',
        }),
        Type.Null(),
      ]),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
    ),
    withholding: Type.Boolean({ description: '源泉徴収対象' }),
    amount_excluding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '税別金額' }), Type.Null()]),
    ),
    account_item_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 2147483647, description: '勘定科目ID' }),
        Type.Null(),
      ]),
    ),
    tax_code: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 2147483647, description: '税区分コード' }),
        Type.Null(),
      ]),
    ),
    item_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 2147483647, description: '品目ID' }),
        Type.Null(),
      ]),
    ),
    section_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 2147483647, description: '部門ID' }),
        Type.Null(),
      ]),
    ),
    tag_ids: Type.Optional(Type.Array(Type.Integer())),
    segment_1_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: 'セグメント１ID' }),
        Type.Null(),
      ]),
    ),
    segment_2_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: 'セグメント２ID' }),
        Type.Null(),
      ]),
    ),
    segment_3_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: 'セグメント３ID' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DeliverySlipResponse_delivery_slip_lines' },
)

export type DeliverySlipResponseDeliverySlipLines = Static<
  typeof DeliverySlipResponseDeliverySlipLinesSchema
>

export const DeliverySlipResponseDeliverySlipSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '納品書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    delivery_slip_number: Type.String({ maxLength: 255, description: '納品書番号' }),
    branch_no: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
        Type.Null(),
      ]),
    ),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    template_name: Type.Optional(
      Type.String({ maxLength: 255, description: '帳票テンプレート名' }),
    ),
    delivery_slip_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '納品日',
    }),
    issue_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '発生日',
        }),
        Type.Null(),
      ]),
    ),
    payment_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description:
            '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。',
        }),
        Type.Null(),
      ]),
    ),
    payment_type: Type.Optional(
      Type.Union([Type.Literal('transfer'), Type.Literal('direct_debit')], {
        description: '入金方法 (振込: transfer, 振替: direct_debit)',
      }),
    ),
    delivery_slip_note: Type.String({ maxLength: 4000, description: '備考' }),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    payment_status: Type.Union([Type.Literal('settled'), Type.Literal('unsettled')], {
      description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
    }),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    deal_status: Type.Union([Type.Literal('registered'), Type.Literal('unregistered')], {
      description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    }),
    deal_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854775000,
          description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
        }),
        Type.Null(),
      ]),
    ),
    tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        }),
        Type.Null(),
      ]),
    ),
    tax_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description:
            '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    withholding_tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: '合計金額' }),
    created_at: Type.String({
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      description: '作成日時',
    }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    amount_including_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 消費税' }), Type.Null()]),
    ),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_title: Type.Optional(
      Type.Union([Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)')], {
        description: '敬称（御中、様、(空白)の3つから選択）',
      }),
    ),
    partner_address_zipcode: Type.Optional(Type.String({ maxLength: 10, description: '郵便番号' })),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先部署' }),
    ),
    partner_contact_email_cc: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者メールアドレス（CC）' }),
    ),
    partner_contact_email_to: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者メールアドレス（TO）' }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者名' }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    partner_bank_account: Type.Optional(Type.String({ maxLength: 255, description: '取引先口座' })),
    partner_sending_method: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('email'), Type.Literal('posting'), Type.Literal('email_and_posting')],
          { description: '取引先への送付方法' },
        ),
        Type.Null(),
      ]),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者名' }),
    ),
    company_name: Type.Optional(Type.String({ maxLength: 255, description: '自社名' })),
    company_description: Type.Optional(Type.String({ description: '自社情報' })),
    template: Type.Optional(DeliverySlipResponseDeliverySlipTemplateSchema),
    lines: Type.Array(DeliverySlipResponseDeliverySlipLinesSchema, {
      description: '納品書の明細行',
    }),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  },
  { ref: 'DeliverySlipResponse_delivery_slip' },
)

export type DeliverySlipResponseDeliverySlip = Static<typeof DeliverySlipResponseDeliverySlipSchema>

export const DeliverySlipResponseSchema = Type.Object(
  { delivery_slip: DeliverySlipResponseDeliverySlipSchema },
  { ref: 'DeliverySlipResponse' },
)

export type DeliverySlipResponse = Static<typeof DeliverySlipResponseSchema>

export const DeliverySlipShowResponseDeliverySlipLinesSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '明細行ID' }),
    type: Type.Union([Type.Literal('item'), Type.Literal('text')], {
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    }),
    description: Type.String({ maxLength: 255, description: '摘要（品名）' }),
    unit: Type.Optional(Type.String({ maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -99999999.999,
          maximum: 99999999.999,
          description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
        }),
        Type.Null(),
      ]),
    ),
    unit_price: Type.Optional(
      Type.Union([
        Type.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
        Type.Null(),
      ]),
    ),
    tax_rate: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
          description: '税率（%）',
        }),
        Type.Null(),
      ]),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
    ),
    withholding: Type.Boolean({ description: '源泉徴収対象' }),
    amount_excluding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '税別金額' }), Type.Null()]),
    ),
  },
  { ref: 'DeliverySlipShowResponse_delivery_slip_lines' },
)

export type DeliverySlipShowResponseDeliverySlipLines = Static<
  typeof DeliverySlipShowResponseDeliverySlipLinesSchema
>

export const DeliverySlipShowResponseDeliverySlipSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '納品書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    delivery_slip_number: Type.String({ maxLength: 255, description: '納品書番号' }),
    branch_no: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
        Type.Null(),
      ]),
    ),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    template_name: Type.Optional(
      Type.String({ maxLength: 255, description: '帳票テンプレート名' }),
    ),
    delivery_slip_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '納品日',
    }),
    issue_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '発生日',
        }),
        Type.Null(),
      ]),
    ),
    delivery_slip_note: Type.String({ maxLength: 4000, description: '備考' }),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    payment_status: Type.Union([Type.Literal('settled'), Type.Literal('unsettled')], {
      description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
    }),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    deal_status: Type.Union([Type.Literal('registered'), Type.Literal('unregistered')], {
      description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    }),
    deal_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854775000,
          description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
        }),
        Type.Null(),
      ]),
    ),
    tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        }),
        Type.Null(),
      ]),
    ),
    tax_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description:
            '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    withholding_tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: '合計金額' }),
    created_at: Type.String({
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      description: '作成日時',
    }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    amount_including_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 消費税' }), Type.Null()]),
    ),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_title: Type.Optional(
      Type.Union([Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)')], {
        description: '敬称（御中、様、(空白)の3つから選択）',
      }),
    ),
    partner_address_zipcode: Type.Optional(Type.String({ maxLength: 10, description: '郵便番号' })),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先部署' }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者名' }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者名' }),
    ),
    company_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
      }),
    ),
    company_description: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
      }),
    ),
    template: Type.Optional(DeliverySlipResponseDeliverySlipTemplateSchema),
    lines: Type.Array(DeliverySlipShowResponseDeliverySlipLinesSchema, {
      description: '納品書の明細行',
    }),
    email_url_file_downloaded_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description: 'URL共有で送付された送付先のメールのダウンロード時刻',
        }),
        Type.Null(),
      ]),
    ),
    email_url_file_downloaded_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('downloaded'), Type.Literal('undownloaded')], {
          description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        }),
        Type.Null(),
      ]),
    ),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
    sales_management_origin: Type.Optional(
      Type.Boolean({ description: 'freee販売から作成された帳票かどうか' }),
    ),
  },
  { ref: 'DeliverySlipShowResponse_delivery_slip' },
)

export type DeliverySlipShowResponseDeliverySlip = Static<
  typeof DeliverySlipShowResponseDeliverySlipSchema
>

export const DeliverySlipShowResponseSchema = Type.Object(
  { delivery_slip: DeliverySlipShowResponseDeliverySlipSchema },
  { ref: 'DeliverySlipShowResponse' },
)

export type DeliverySlipShowResponse = Static<typeof DeliverySlipShowResponseSchema>

export const InvoiceCancelStatusResponseSchema = Type.Object(
  {
    invoice: Type.Object({
      id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '請求書ID' }),
      cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
        description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
      }),
    }),
  },
  { ref: 'InvoiceCancelStatusResponse' },
)

export type InvoiceCancelStatusResponse = Static<typeof InvoiceCancelStatusResponseSchema>

export const InvoiceIndexResponseInvoicesSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '請求書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    invoice_number: Type.String({ maxLength: 255, description: '請求書番号' }),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    billing_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '請求日',
    }),
    issue_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '発生日',
        }),
        Type.Null(),
      ]),
    ),
    payment_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description:
            '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
        }),
        Type.Null(),
      ]),
    ),
    payment_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('transfer'),
          Type.Literal('direct_debit'),
          Type.Literal('card'),
          Type.Literal('cash'),
          Type.Literal('bill_payable'),
        ],
        {
          description:
            "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
        },
      ),
    ),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    payment_status: Type.Union(
      [
        Type.Literal('settled'),
        Type.Literal('unsettled'),
        Type.Literal('canceled'),
        Type.Literal('unprocessed'),
        Type.Literal('failed'),
      ],
      {
        description:
          '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
      },
    ),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    deal_status: Type.Union([Type.Literal('registered'), Type.Literal('unregistered')], {
      description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    }),
    deal_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854775000,
          description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: '合計金額' }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    amount_brought_forward: Type.Union([
      Type.Number({ minimum: -999999999999, maximum: 999999999999, description: '繰越金額' }),
      Type.Null(),
    ]),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
    ),
    email_url_file_downloaded_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description: 'URL共有で送付された送付先のメールのダウンロード時刻',
        }),
        Type.Null(),
      ]),
    ),
    email_url_file_downloaded_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('downloaded'), Type.Literal('undownloaded')], {
          description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        }),
        Type.Null(),
      ]),
    ),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
    sales_management_origin: Type.Optional(
      Type.Boolean({ description: 'freee販売から作成された帳票かどうか' }),
    ),
  },
  { ref: 'InvoiceIndexResponse_invoices' },
)

export type InvoiceIndexResponseInvoices = Static<typeof InvoiceIndexResponseInvoicesSchema>

export const InvoiceIndexResponseSchema = Type.Object(
  { invoices: Type.Array(InvoiceIndexResponseInvoicesSchema) },
  { ref: 'InvoiceIndexResponse' },
)

export type InvoiceIndexResponse = Static<typeof InvoiceIndexResponseSchema>

export const InvoiceRequestLinesSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('item'), Type.Literal('text')], {
        description:
          '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
        default: 'item',
      }),
    ),
    description: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: '摘要（品名）' }),
    ),
    sales_date: Type.Optional(
      Type.String({
        format: 'date',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        description: '取引日',
      }),
    ),
    unit: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
    ),
    unit_price: Type.Optional(
      Type.String({
        pattern: '^-?[0-9]{0,13}(\\.[0-9]{1,3})?$',
        description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
      }),
    ),
    tax_rate: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
        description: '税率（%）（帳票の税額計算に用います。）',
      }),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({
        description:
          '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
      }),
    ),
    withholding: Type.Optional(Type.Boolean({ description: '源泉徴収対象' })),
    account_item_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '勘定科目ID（取引登録の下書き保存で利用されます。）',
      }),
    ),
    tax_code: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: '税区分コード（取引登録の下書き保存で利用されます。）',
      }),
    ),
    item_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '品目ID（取引登録の下書き保存で利用されます。）',
      }),
    ),
    section_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description:
          '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
      }),
    ),
    tag_ids: Type.Optional(Type.Array(Type.Integer())),
    segment_1_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
    ),
    segment_2_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
    ),
    segment_3_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
    ),
  },
  { ref: 'InvoiceRequest_lines' },
)

export type InvoiceRequestLines = Static<typeof InvoiceRequestLinesSchema>

export const InvoiceRequestSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    template_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      }),
    ),
    invoice_number: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '請求書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
      }),
    ),
    branch_no: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
    ),
    billing_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '請求日',
    }),
    issue_date: Type.Optional(
      Type.String({
        format: 'date',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        description:
          '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、請求日が補完されます。',
      }),
    ),
    payment_date: Type.Optional(
      Type.String({
        format: 'date',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        description:
          '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
      }),
    ),
    payment_type: Type.Optional(
      Type.Union([Type.Literal('transfer'), Type.Literal('direct_debit'), Type.Literal('card')], {
        description:
          "入金方法 (振込: transfer, 振替: direct_debit, カード: card)\n- payment_typeがcardの場合、決済連携（M's PayBridge連携）の設定が必要です。\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。",
        default: 'transfer',
      }),
    ),
    subject: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: '件名' })),
    tax_entry_method: Type.Union([Type.Literal('in'), Type.Literal('out')], {
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
    tax_fraction: Type.Union(
      [Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')],
      {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
      },
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    withholding_tax_entry_method: Type.Union([Type.Literal('in'), Type.Literal('out')], {
      description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    }),
    include_amount_brought_forward: Type.Optional(
      Type.Boolean({
        description:
          '繰越金額を含めるかどうか（true: 含める、false: 含めない）<br>\n- 含める場合は、amount_brought_forwardに繰越金額を指定することができます。\n- 含める場合でamount_brought_forwardの指定がない場合は、 帳票に指定されたpartner_id, partner_codeに紐づく未決済残高が繰越金額として利用されます。',
      }),
    ),
    amount_brought_forward: Type.Optional(
      Type.Integer({
        minimum: -999999999999,
        maximum: 999999999999,
        description:
          '繰越金額<br>\ninclude_amount_brought_forward に true を指定する場合のみ、指定できます。',
      }),
    ),
    invoice_note: Type.Optional(
      Type.String({ minLength: 0, maxLength: 4000, description: '備考' }),
    ),
    memo: Type.Optional(Type.String({ minLength: 1, maxLength: 2000, description: '社内メモ' })),
    partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
    ),
    partner_code: Type.Optional(
      Type.String({
        description:
          "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
    ),
    partner_title: Type.Union(
      [Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)'), Type.Literal('（空白）')],
      {
        description:
          '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
      },
    ),
    partner_address_zipcode: Type.Optional(
      Type.String({
        pattern: '^[0-9]{3}-?[0-9]{4}$',
        minLength: 1,
        maxLength: 10,
        description:
          '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
      }),
    ),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
      }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
      }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
      }),
    ),
    partner_contact_email_cc: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
      }),
    ),
    partner_contact_email_to: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
      }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
      }),
    ),
    partner_display_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
      }),
    ),
    partner_sending_method: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('email'), Type.Literal('posting'), Type.Literal('email_and_posting')],
          {
            description:
              '取引先への送付方法\n- 一括送付時に取引先マスタに登録された送付方法以外を利用したい場合に指定します。\n- 入力がない場合、取引先マスタに登録された送付方法で一括送付を行います。',
          },
        ),
        Type.Null(),
      ]),
    ),
    partner_bank_account: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先口座\n- payment_typeがdirect_debitの場合に指定可能です。\n- 入力がない場合またはpayment_typeがtransferの場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先口座が利用されます。',
      }),
    ),
    company_contact_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description: '自社担当者(デフォルトは表示ユーザー名が補完されます)',
      }),
    ),
    company_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社名を上書きする場合に指定します。' }),
    ),
    company_description: Type.Optional(
      Type.String({ maxLength: 255, description: '自社説明を上書きする場合に指定します。' }),
    ),
    bank_account_to_transfer: Type.Optional(
      Type.String({ maxLength: 255, description: '振込先を上書きする場合に指定します。' }),
    ),
    lines: Type.Array(InvoiceRequestLinesSchema, { description: '請求書の明細行' }),
  },
  { ref: 'InvoiceRequest' },
)

export type InvoiceRequest = Static<typeof InvoiceRequestSchema>

export const InvoiceResponseInvoiceTemplateSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: '請求書タイトル' })),
    invoice_registration_number: Type.Optional(
      Type.String({
        description:
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
      }),
    ),
    company_name: Type.Optional(Type.String({ description: '自社名' })),
    company_description: Type.Optional(Type.String({ description: '自社情報' })),
    bank_account_to_transfer: Type.Optional(Type.String({ description: '振込先' })),
    message: Type.Optional(Type.String({ description: 'メッセージ' })),
  },
  {
    ref: 'InvoiceResponse_invoice_template',
    description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）',
  },
)

export type InvoiceResponseInvoiceTemplate = Static<typeof InvoiceResponseInvoiceTemplateSchema>

export const InvoiceResponseInvoiceLinesSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '明細行ID' }),
    type: Type.Union([Type.Literal('item'), Type.Literal('text')], {
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
    }),
    description: Type.String({ maxLength: 255, description: '摘要（品名）' }),
    sales_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '取引日',
        }),
        Type.Null(),
      ]),
    ),
    unit: Type.Optional(Type.String({ maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -99999999.999,
          maximum: 99999999.999,
          description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
        }),
        Type.Null(),
      ]),
    ),
    unit_price: Type.Optional(
      Type.Union([
        Type.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
        Type.Null(),
      ]),
    ),
    tax_rate: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
          description: '税率（%）',
        }),
        Type.Null(),
      ]),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
    ),
    withholding: Type.Boolean({ description: '源泉徴収対象' }),
    amount_excluding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '税別金額' }), Type.Null()]),
    ),
    account_item_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 2147483647, description: '勘定科目ID' }),
        Type.Null(),
      ]),
    ),
    tax_code: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 2147483647, description: '税区分コード' }),
        Type.Null(),
      ]),
    ),
    item_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 2147483647, description: '品目ID' }),
        Type.Null(),
      ]),
    ),
    section_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 2147483647, description: '部門ID' }),
        Type.Null(),
      ]),
    ),
    tag_ids: Type.Optional(Type.Array(Type.Integer())),
    segment_1_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: 'セグメント１ID' }),
        Type.Null(),
      ]),
    ),
    segment_2_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: 'セグメント２ID' }),
        Type.Null(),
      ]),
    ),
    segment_3_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: 'セグメント３ID' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'InvoiceResponse_invoice_lines' },
)

export type InvoiceResponseInvoiceLines = Static<typeof InvoiceResponseInvoiceLinesSchema>

export const InvoiceResponseInvoiceSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '請求書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    invoice_number: Type.String({ maxLength: 255, description: '請求書番号' }),
    branch_no: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
        Type.Null(),
      ]),
    ),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    template_name: Type.Optional(
      Type.String({ maxLength: 255, description: '帳票テンプレート名' }),
    ),
    billing_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '請求日',
    }),
    issue_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '発生日',
        }),
        Type.Null(),
      ]),
    ),
    payment_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description:
            '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
        }),
        Type.Null(),
      ]),
    ),
    payment_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('transfer'),
          Type.Literal('direct_debit'),
          Type.Literal('card'),
          Type.Literal('cash'),
          Type.Literal('bill_payable'),
        ],
        {
          description:
            "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがcardの場合、決済連携（M's PayBridge連携）の設定が必要です。\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
        },
      ),
    ),
    invoice_note: Type.String({ maxLength: 4000, description: '備考' }),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    payment_status: Type.Union(
      [
        Type.Literal('settled'),
        Type.Literal('unsettled'),
        Type.Literal('canceled'),
        Type.Literal('unprocessed'),
        Type.Literal('failed'),
      ],
      {
        description:
          '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
      },
    ),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    deal_status: Type.Union([Type.Literal('registered'), Type.Literal('unregistered')], {
      description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    }),
    deal_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854775000,
          description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
        }),
        Type.Null(),
      ]),
    ),
    tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        }),
        Type.Null(),
      ]),
    ),
    tax_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description:
            '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    withholding_tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: '合計金額' }),
    created_at: Type.String({
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      description: '作成日時',
    }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    amount_including_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 消費税' }), Type.Null()]),
    ),
    amount_brought_forward: Type.Union([
      Type.Number({ minimum: -999999999999, maximum: 999999999999, description: '繰越金額' }),
      Type.Null(),
    ]),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_title: Type.Optional(
      Type.Union([Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)')], {
        description: '敬称（御中、様、(空白)の3つから選択）',
      }),
    ),
    partner_address_zipcode: Type.Optional(Type.String({ maxLength: 10, description: '郵便番号' })),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先部署' }),
    ),
    partner_contact_email_cc: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者メールアドレス（CC）' }),
    ),
    partner_contact_email_to: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者メールアドレス（TO）' }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者名' }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    partner_bank_account: Type.Optional(Type.String({ maxLength: 255, description: '取引先口座' })),
    partner_sending_method: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('email'), Type.Literal('posting'), Type.Literal('email_and_posting')],
          { description: '取引先への送付方法' },
        ),
        Type.Null(),
      ]),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者名' }),
    ),
    company_name: Type.Optional(Type.String({ maxLength: 255, description: '自社名' })),
    company_description: Type.Optional(Type.String({ description: '自社情報' })),
    bank_account_to_transfer: Type.Optional(Type.String({ description: '振込先' })),
    template: Type.Optional(InvoiceResponseInvoiceTemplateSchema),
    lines: Type.Array(InvoiceResponseInvoiceLinesSchema, { description: '請求書の明細行' }),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  },
  { ref: 'InvoiceResponse_invoice' },
)

export type InvoiceResponseInvoice = Static<typeof InvoiceResponseInvoiceSchema>

export const InvoiceResponseSchema = Type.Object(
  { invoice: InvoiceResponseInvoiceSchema },
  { ref: 'InvoiceResponse' },
)

export type InvoiceResponse = Static<typeof InvoiceResponseSchema>

export const InvoiceShowResponseInvoiceLinesSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '明細行ID' }),
    type: Type.Union([Type.Literal('item'), Type.Literal('text')], {
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    }),
    description: Type.String({ maxLength: 255, description: '摘要（品名）' }),
    sales_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '取引日',
        }),
        Type.Null(),
      ]),
    ),
    unit: Type.Optional(Type.String({ maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -99999999.999,
          maximum: 99999999.999,
          description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
        }),
        Type.Null(),
      ]),
    ),
    unit_price: Type.Optional(
      Type.Union([
        Type.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
        Type.Null(),
      ]),
    ),
    tax_rate: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
          description: '税率（%）',
        }),
        Type.Null(),
      ]),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
    ),
    withholding: Type.Boolean({ description: '源泉徴収対象' }),
    amount_excluding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '税別金額' }), Type.Null()]),
    ),
  },
  { ref: 'InvoiceShowResponse_invoice_lines' },
)

export type InvoiceShowResponseInvoiceLines = Static<typeof InvoiceShowResponseInvoiceLinesSchema>

export const InvoiceShowResponseInvoiceSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '請求書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    invoice_number: Type.String({ maxLength: 255, description: '請求書番号' }),
    branch_no: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
        Type.Null(),
      ]),
    ),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    template_name: Type.Optional(
      Type.String({ maxLength: 255, description: '帳票テンプレート名' }),
    ),
    billing_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '請求日',
    }),
    issue_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '発生日',
        }),
        Type.Null(),
      ]),
    ),
    payment_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description:
            '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
        }),
        Type.Null(),
      ]),
    ),
    payment_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('transfer'),
          Type.Literal('direct_debit'),
          Type.Literal('card'),
          Type.Literal('cash'),
          Type.Literal('bill_payable'),
        ],
        {
          description:
            "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
        },
      ),
    ),
    invoice_note: Type.String({ maxLength: 4000, description: '備考' }),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    payment_status: Type.Union(
      [
        Type.Literal('settled'),
        Type.Literal('unsettled'),
        Type.Literal('canceled'),
        Type.Literal('unprocessed'),
        Type.Literal('failed'),
      ],
      {
        description:
          '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
      },
    ),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    deal_status: Type.Union([Type.Literal('registered'), Type.Literal('unregistered')], {
      description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    }),
    deal_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854775000,
          description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
        }),
        Type.Null(),
      ]),
    ),
    tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        }),
        Type.Null(),
      ]),
    ),
    tax_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description:
            '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    withholding_tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: '合計金額' }),
    created_at: Type.String({
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      description: '作成日時',
    }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    amount_including_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 消費税' }), Type.Null()]),
    ),
    amount_brought_forward: Type.Union([
      Type.Number({ minimum: -999999999999, maximum: 999999999999, description: '繰越金額' }),
      Type.Null(),
    ]),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_title: Type.Optional(
      Type.Union([Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)')], {
        description: '敬称（御中、様、(空白)の3つから選択）',
      }),
    ),
    partner_address_zipcode: Type.Optional(Type.String({ maxLength: 10, description: '郵便番号' })),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先部署' }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者名' }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    partner_bank_account: Type.Optional(Type.String({ maxLength: 255, description: '取引先口座' })),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者名' }),
    ),
    company_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
      }),
    ),
    company_description: Type.Optional(
      Type.String({
        description:
          '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
      }),
    ),
    bank_account_to_transfer: Type.Optional(Type.String({ description: '振込先' })),
    template: Type.Optional(InvoiceResponseInvoiceTemplateSchema),
    lines: Type.Array(InvoiceShowResponseInvoiceLinesSchema, { description: '請求書の明細行' }),
    email_url_file_downloaded_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description: 'URL共有で送付された送付先のメールのダウンロード時刻',
        }),
        Type.Null(),
      ]),
    ),
    email_url_file_downloaded_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('downloaded'), Type.Literal('undownloaded')], {
          description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        }),
        Type.Null(),
      ]),
    ),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
    sales_management_origin: Type.Optional(
      Type.Boolean({ description: 'freee販売から作成された帳票かどうか' }),
    ),
  },
  { ref: 'InvoiceShowResponse_invoice' },
)

export type InvoiceShowResponseInvoice = Static<typeof InvoiceShowResponseInvoiceSchema>

export const InvoiceShowResponseSchema = Type.Object(
  { invoice: InvoiceShowResponseInvoiceSchema },
  { ref: 'InvoiceShowResponse' },
)

export type InvoiceShowResponse = Static<typeof InvoiceShowResponseSchema>

export const PaymentNoticeCancelStatusResponseSchema = Type.Object(
  {
    payment_notice: Type.Object({
      id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '支払通知書ID' }),
      cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
        description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
      }),
    }),
  },
  { ref: 'PaymentNoticeCancelStatusResponse' },
)

export type PaymentNoticeCancelStatusResponse = Static<
  typeof PaymentNoticeCancelStatusResponseSchema
>

export const PaymentNoticeIndexResponsePaymentNoticesSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '支払通知書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    payment_notice_number: Type.String({ maxLength: 255, description: '支払通知書番号' }),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    payment_notice_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '支払通知書日付',
    }),
    collects_on: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '支払予定日',
        }),
        Type.Null(),
      ]),
    ),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    total_amount: Type.Number({ description: '合計金額' }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
    ),
    email_url_file_downloaded_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description: 'URL共有で送付された送付先のメールのダウンロード時刻',
        }),
        Type.Null(),
      ]),
    ),
    email_url_file_downloaded_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('downloaded'), Type.Literal('undownloaded')], {
          description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        }),
        Type.Null(),
      ]),
    ),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  },
  { ref: 'PaymentNoticeIndexResponse_payment_notices' },
)

export type PaymentNoticeIndexResponsePaymentNotices = Static<
  typeof PaymentNoticeIndexResponsePaymentNoticesSchema
>

export const PaymentNoticeIndexResponseSchema = Type.Object(
  { payment_notices: Type.Array(PaymentNoticeIndexResponsePaymentNoticesSchema) },
  { ref: 'PaymentNoticeIndexResponse' },
)

export type PaymentNoticeIndexResponse = Static<typeof PaymentNoticeIndexResponseSchema>

export const PaymentNoticeRequestLinesSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('item'), Type.Literal('text')], {
        description:
          '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
        default: 'item',
      }),
    ),
    description: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: '摘要（品名）' }),
    ),
    sales_date: Type.Optional(
      Type.String({
        format: 'date',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        description: '取引日',
      }),
    ),
    unit: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
    ),
    unit_price: Type.Optional(
      Type.String({
        pattern: '^-?[0-9]{0,13}(\\.[0-9]{1,3})?$',
        description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
      }),
    ),
    tax_rate: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
        description: '税率（%）（帳票の税率計算に用います。）',
      }),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({
        description:
          '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
      }),
    ),
  },
  { ref: 'PaymentNoticeRequest_lines' },
)

export type PaymentNoticeRequestLines = Static<typeof PaymentNoticeRequestLinesSchema>

export const PaymentNoticeRequestSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    template_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      }),
    ),
    payment_notice_number: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '支払通知書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
      }),
    ),
    branch_no: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
    ),
    payment_notice_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '支払通知書日付',
    }),
    collects_on: Type.Optional(
      Type.String({
        format: 'date',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        description: '支払予定日',
      }),
    ),
    payment_condition: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: '支払方法' }),
    ),
    subject: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: '件名' })),
    tax_entry_method: Type.Union([Type.Literal('in'), Type.Literal('out')], {
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
    tax_fraction: Type.Union(
      [Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')],
      {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
      },
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    payment_notice_note: Type.Optional(
      Type.String({ minLength: 0, maxLength: 4000, description: '備考' }),
    ),
    memo: Type.Optional(Type.String({ minLength: 1, maxLength: 2000, description: '社内メモ' })),
    partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
    ),
    partner_code: Type.Optional(
      Type.String({
        description:
          "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
    ),
    partner_title: Type.Union(
      [Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)'), Type.Literal('（空白）')],
      {
        description:
          '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
      },
    ),
    partner_address_zipcode: Type.Optional(
      Type.String({
        pattern: '^[0-9]{3}-?[0-9]{4}$',
        minLength: 1,
        maxLength: 10,
        description:
          '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
      }),
    ),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
      }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
      }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
      }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
      }),
    ),
    partner_display_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
      }),
    ),
    company_contact_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description: '自社担当者(デフォルトは操作者の表示ユーザー名が補完されます)',
      }),
    ),
    company_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社名を上書きする場合に指定します。' }),
    ),
    company_description: Type.Optional(
      Type.String({ maxLength: 255, description: '自社説明を上書きする場合に指定します。' }),
    ),
    lines: Type.Array(PaymentNoticeRequestLinesSchema, { description: '支払通知書の明細行' }),
  },
  { ref: 'PaymentNoticeRequest' },
)

export type PaymentNoticeRequest = Static<typeof PaymentNoticeRequestSchema>

export const PaymentNoticeResponsePaymentNoticeTemplateSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: '支払通知書タイトル' })),
    company_name: Type.Optional(Type.String({ description: '自社名' })),
    company_description: Type.Optional(Type.String({ description: '自社情報' })),
    message: Type.Optional(Type.String({ description: 'メッセージ' })),
  },
  {
    ref: 'PaymentNoticeResponse_payment_notice_template',
    description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）',
  },
)

export type PaymentNoticeResponsePaymentNoticeTemplate = Static<
  typeof PaymentNoticeResponsePaymentNoticeTemplateSchema
>

export const PaymentNoticeResponsePaymentNoticeLinesSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '明細行ID' }),
    type: Type.Union([Type.Literal('item'), Type.Literal('text')], {
      description: '明細の種類\n- item: 品目行\n- text: テキスト行',
    }),
    description: Type.String({ maxLength: 255, description: '摘要（品名）' }),
    sales_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '取引日',
        }),
        Type.Null(),
      ]),
    ),
    unit: Type.Optional(Type.String({ maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -99999999.999,
          maximum: 99999999.999,
          description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
        }),
        Type.Null(),
      ]),
    ),
    unit_price: Type.Optional(
      Type.Union([
        Type.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
        Type.Null(),
      ]),
    ),
    tax_rate: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
          description: '税率（%）',
        }),
        Type.Null(),
      ]),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
    ),
    amount_excluding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '税別金額' }), Type.Null()]),
    ),
  },
  { ref: 'PaymentNoticeResponse_payment_notice_lines' },
)

export type PaymentNoticeResponsePaymentNoticeLines = Static<
  typeof PaymentNoticeResponsePaymentNoticeLinesSchema
>

export const PaymentNoticeResponsePaymentNoticeSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '支払通知書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    payment_notice_number: Type.String({ maxLength: 255, description: '支払通知書番号' }),
    branch_no: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
        Type.Null(),
      ]),
    ),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    template_name: Type.Optional(
      Type.String({ maxLength: 255, description: '帳票テンプレート名' }),
    ),
    payment_notice_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '支払通知書日付',
    }),
    collects_on: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '支払予定日',
        }),
        Type.Null(),
      ]),
    ),
    payment_condition: Type.Optional(Type.String({ maxLength: 255, description: '支払方法' })),
    payment_notice_note: Type.String({ maxLength: 4000, description: '備考' }),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        }),
        Type.Null(),
      ]),
    ),
    tax_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description:
            '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: '合計金額' }),
    created_at: Type.String({
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      description: '作成日時',
    }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    amount_including_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 消費税' }), Type.Null()]),
    ),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_title: Type.Optional(
      Type.Union([Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)')], {
        description: '敬称（御中、様、(空白)の3つから選択）',
      }),
    ),
    partner_address_zipcode: Type.Optional(Type.String({ maxLength: 10, description: '郵便番号' })),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先部署' }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者名' }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者名' }),
    ),
    company_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
      }),
    ),
    company_description: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
      }),
    ),
    template: Type.Optional(PaymentNoticeResponsePaymentNoticeTemplateSchema),
    lines: Type.Array(PaymentNoticeResponsePaymentNoticeLinesSchema, {
      description: '支払通知書の明細行',
    }),
    email_url_file_downloaded_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description: 'URL共有で送付された送付先のメールのダウンロード時刻',
        }),
        Type.Null(),
      ]),
    ),
    email_url_file_downloaded_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('downloaded'), Type.Literal('undownloaded')], {
          description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        }),
        Type.Null(),
      ]),
    ),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  },
  { ref: 'PaymentNoticeResponse_payment_notice' },
)

export type PaymentNoticeResponsePaymentNotice = Static<
  typeof PaymentNoticeResponsePaymentNoticeSchema
>

export const PaymentNoticeResponseSchema = Type.Object(
  { payment_notice: PaymentNoticeResponsePaymentNoticeSchema },
  { ref: 'PaymentNoticeResponse' },
)

export type PaymentNoticeResponse = Static<typeof PaymentNoticeResponseSchema>

export const PaymentNoticeShowResponsePaymentNoticeLinesSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '明細行ID' }),
    type: Type.Union([Type.Literal('item'), Type.Literal('text')], {
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    }),
    description: Type.String({ maxLength: 255, description: '摘要（品名）' }),
    sales_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '取引日',
        }),
        Type.Null(),
      ]),
    ),
    unit: Type.Optional(Type.String({ maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -99999999.999,
          maximum: 99999999.999,
          description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
        }),
        Type.Null(),
      ]),
    ),
    unit_price: Type.Optional(
      Type.Union([
        Type.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
        Type.Null(),
      ]),
    ),
    tax_rate: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
          description: '税率（%）',
        }),
        Type.Null(),
      ]),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
    ),
    amount_excluding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '税別金額' }), Type.Null()]),
    ),
  },
  { ref: 'PaymentNoticeShowResponse_payment_notice_lines' },
)

export type PaymentNoticeShowResponsePaymentNoticeLines = Static<
  typeof PaymentNoticeShowResponsePaymentNoticeLinesSchema
>

export const PaymentNoticeShowResponsePaymentNoticeSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '支払通知書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    payment_notice_number: Type.String({ maxLength: 255, description: '支払通知書番号' }),
    branch_no: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
        Type.Null(),
      ]),
    ),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    template_name: Type.Optional(
      Type.String({ maxLength: 255, description: '帳票テンプレート名' }),
    ),
    payment_notice_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '支払通知書日付',
    }),
    collects_on: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '支払予定日',
        }),
        Type.Null(),
      ]),
    ),
    payment_condition: Type.Optional(Type.String({ maxLength: 255, description: '支払方法' })),
    payment_notice_note: Type.String({ maxLength: 4000, description: '備考' }),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        }),
        Type.Null(),
      ]),
    ),
    tax_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description:
            '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: '合計金額' }),
    created_at: Type.String({
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      description: '作成日時',
    }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    amount_including_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 消費税' }), Type.Null()]),
    ),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_title: Type.Optional(
      Type.Union([Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)')], {
        description: '敬称（御中、様、(空白)の3つから選択）',
      }),
    ),
    partner_address_zipcode: Type.Optional(Type.String({ maxLength: 10, description: '郵便番号' })),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先部署' }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者名' }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者名' }),
    ),
    company_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
      }),
    ),
    company_description: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
      }),
    ),
    template: Type.Optional(PaymentNoticeResponsePaymentNoticeTemplateSchema),
    lines: Type.Array(PaymentNoticeShowResponsePaymentNoticeLinesSchema, {
      description: '支払通知書の明細行',
    }),
    email_url_file_downloaded_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description: 'URL共有で送付された送付先のメールのダウンロード時刻',
        }),
        Type.Null(),
      ]),
    ),
    email_url_file_downloaded_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('downloaded'), Type.Literal('undownloaded')], {
          description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        }),
        Type.Null(),
      ]),
    ),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  },
  { ref: 'PaymentNoticeShowResponse_payment_notice' },
)

export type PaymentNoticeShowResponsePaymentNotice = Static<
  typeof PaymentNoticeShowResponsePaymentNoticeSchema
>

export const PaymentNoticeShowResponseSchema = Type.Object(
  { payment_notice: PaymentNoticeShowResponsePaymentNoticeSchema },
  { ref: 'PaymentNoticeShowResponse' },
)

export type PaymentNoticeShowResponse = Static<typeof PaymentNoticeShowResponseSchema>

export const PurchaseOrderCancelStatusResponseSchema = Type.Object(
  {
    purchase_order: Type.Object({
      id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '発注書ID' }),
      cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
        description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
      }),
    }),
  },
  { ref: 'PurchaseOrderCancelStatusResponse' },
)

export type PurchaseOrderCancelStatusResponse = Static<
  typeof PurchaseOrderCancelStatusResponseSchema
>

export const PurchaseOrderIndexResponsePurchaseOrdersSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '発注書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    purchase_order_number: Type.String({ maxLength: 255, description: '発注書番号' }),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    purchase_order_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '発注日',
    }),
    issue_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '発生日',
        }),
        Type.Null(),
      ]),
    ),
    collects_on: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '支払予定日',
        }),
        Type.Null(),
      ]),
    ),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    deal_status: Type.Union([Type.Literal('registered'), Type.Literal('unregistered')], {
      description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    }),
    payment_status: Type.Union([Type.Literal('settled'), Type.Literal('unsettled')], {
      description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
    }),
    deal_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854775000,
          description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: '合計金額' }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
    ),
    email_url_file_downloaded_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description: 'URL共有で送付された送付先のメールのダウンロード時刻',
        }),
        Type.Null(),
      ]),
    ),
    email_url_file_downloaded_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('downloaded'), Type.Literal('undownloaded')], {
          description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        }),
        Type.Null(),
      ]),
    ),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  },
  { ref: 'PurchaseOrderIndexResponse_purchase_orders' },
)

export type PurchaseOrderIndexResponsePurchaseOrders = Static<
  typeof PurchaseOrderIndexResponsePurchaseOrdersSchema
>

export const PurchaseOrderIndexResponseSchema = Type.Object(
  { purchase_orders: Type.Array(PurchaseOrderIndexResponsePurchaseOrdersSchema) },
  { ref: 'PurchaseOrderIndexResponse' },
)

export type PurchaseOrderIndexResponse = Static<typeof PurchaseOrderIndexResponseSchema>

export const PurchaseOrderRequestLinesSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('item'), Type.Literal('text')], {
        description:
          '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
        default: 'item',
      }),
    ),
    description: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: '摘要（品名）' }),
    ),
    unit: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
    ),
    unit_price: Type.Optional(
      Type.String({
        pattern: '^-?[0-9]{0,13}(\\.[0-9]{1,3})?$',
        description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
      }),
    ),
    tax_rate: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
        description: '税率（%）（帳票の税額計算に用います。）',
      }),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({
        description:
          '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
      }),
    ),
    withholding: Type.Optional(Type.Boolean({ description: '源泉徴収対象' })),
    account_item_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '勘定科目ID（取引登録の下書き保存で利用されます。）',
      }),
    ),
    tax_code: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: '税区分コード（取引登録の下書き保存で利用されます。）',
      }),
    ),
    item_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '品目ID（取引登録の下書き保存で利用されます。）',
      }),
    ),
    section_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description:
          '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
      }),
    ),
    tag_ids: Type.Optional(Type.Array(Type.Integer())),
    segment_1_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
    ),
    segment_2_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
    ),
    segment_3_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
    ),
  },
  { ref: 'PurchaseOrderRequest_lines' },
)

export type PurchaseOrderRequestLines = Static<typeof PurchaseOrderRequestLinesSchema>

export const PurchaseOrderRequestSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    template_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      }),
    ),
    purchase_order_number: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '発注書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
      }),
    ),
    branch_no: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
    ),
    purchase_order_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '発注日',
    }),
    issue_date: Type.Optional(
      Type.String({
        format: 'date',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        description:
          '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、発注日が補完されます。',
      }),
    ),
    subject: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: '件名' })),
    tax_entry_method: Type.Union([Type.Literal('in'), Type.Literal('out')], {
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
    tax_fraction: Type.Union(
      [Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')],
      {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
      },
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    withholding_tax_entry_method: Type.Union([Type.Literal('in'), Type.Literal('out')], {
      description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    }),
    purchase_order_note: Type.Optional(
      Type.String({ minLength: 0, maxLength: 4000, description: '発注書備考' }),
    ),
    collects_on: Type.Optional(
      Type.String({
        format: 'date',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        description: '支払予定日\n- 発注日（purchase_order_date）以降の日付を指定してください。',
      }),
    ),
    delivery_deadline: Type.Optional(Type.String({ maxLength: 255, description: '納品期限' })),
    delivery_location: Type.Optional(Type.String({ maxLength: 256, description: '納品場所' })),
    payment_condition: Type.Optional(Type.String({ maxLength: 256, description: '支払条件' })),
    memo: Type.Optional(Type.String({ minLength: 1, maxLength: 2000, description: '社内メモ' })),
    partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
    ),
    partner_code: Type.Optional(
      Type.String({
        description:
          "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
    ),
    partner_title: Type.Union(
      [Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)'), Type.Literal('（空白）')],
      {
        description:
          '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
      },
    ),
    partner_address_zipcode: Type.Optional(
      Type.String({
        pattern: '^[0-9]{3}-?[0-9]{4}$',
        minLength: 1,
        maxLength: 10,
        description:
          '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
      }),
    ),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
      }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
      }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
      }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
      }),
    ),
    partner_display_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
      }),
    ),
    company_contact_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description: '自社担当者(デフォルトは表示ユーザー名が補完されます)',
      }),
    ),
    company_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社名を上書きする場合に指定します。' }),
    ),
    company_description: Type.Optional(
      Type.String({ maxLength: 255, description: '自社説明を上書きする場合に指定します。' }),
    ),
    lines: Type.Array(PurchaseOrderRequestLinesSchema, { description: '発注書の明細行' }),
  },
  { ref: 'PurchaseOrderRequest' },
)

export type PurchaseOrderRequest = Static<typeof PurchaseOrderRequestSchema>

export const PurchaseOrderResponsePurchaseOrderTemplateSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: '発注書タイトル' })),
    invoice_registration_number: Type.Optional(
      Type.String({
        description:
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
      }),
    ),
    company_name: Type.Optional(Type.String({ description: '自社名' })),
    company_description: Type.Optional(Type.String({ description: '自社情報' })),
    message: Type.Optional(Type.String({ description: 'メッセージ' })),
  },
  {
    ref: 'PurchaseOrderResponse_purchase_order_template',
    description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）',
  },
)

export type PurchaseOrderResponsePurchaseOrderTemplate = Static<
  typeof PurchaseOrderResponsePurchaseOrderTemplateSchema
>

export const PurchaseOrderResponsePurchaseOrderLinesSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '明細行ID' }),
    type: Type.Union([Type.Literal('item'), Type.Literal('text')], {
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
    }),
    description: Type.String({ maxLength: 255, description: '摘要（品名）' }),
    unit: Type.Optional(Type.String({ maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -99999999.999,
          maximum: 99999999.999,
          description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
        }),
        Type.Null(),
      ]),
    ),
    unit_price: Type.Optional(
      Type.Union([
        Type.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
        Type.Null(),
      ]),
    ),
    tax_rate: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
          description: '税率（%）',
        }),
        Type.Null(),
      ]),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
    ),
    withholding: Type.Boolean({ description: '源泉徴収対象' }),
    amount_excluding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '税別金額' }), Type.Null()]),
    ),
    account_item_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 2147483647, description: '勘定科目ID' }),
        Type.Null(),
      ]),
    ),
    tax_code: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 2147483647, description: '税区分コード' }),
        Type.Null(),
      ]),
    ),
    item_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 2147483647, description: '品目ID' }),
        Type.Null(),
      ]),
    ),
    section_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 2147483647, description: '部門ID' }),
        Type.Null(),
      ]),
    ),
    tag_ids: Type.Optional(Type.Array(Type.Integer())),
    segment_1_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: 'セグメント１ID' }),
        Type.Null(),
      ]),
    ),
    segment_2_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: 'セグメント２ID' }),
        Type.Null(),
      ]),
    ),
    segment_3_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: 'セグメント３ID' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PurchaseOrderResponse_purchase_order_lines' },
)

export type PurchaseOrderResponsePurchaseOrderLines = Static<
  typeof PurchaseOrderResponsePurchaseOrderLinesSchema
>

export const PurchaseOrderResponsePurchaseOrderSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '発注書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    purchase_order_number: Type.String({ maxLength: 255, description: '発注書番号' }),
    branch_no: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
        Type.Null(),
      ]),
    ),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    template_name: Type.Optional(
      Type.String({ maxLength: 255, description: '帳票テンプレート名' }),
    ),
    purchase_order_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '発注日',
    }),
    issue_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '発生日',
        }),
        Type.Null(),
      ]),
    ),
    purchase_order_note: Type.String({ maxLength: 4000, description: '発注書備考' }),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    deal_status: Type.Union([Type.Literal('registered'), Type.Literal('unregistered')], {
      description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    }),
    deal_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854775000,
          description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
        }),
        Type.Null(),
      ]),
    ),
    tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        }),
        Type.Null(),
      ]),
    ),
    tax_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description:
            '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    withholding_tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: '合計金額' }),
    created_at: Type.String({
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      description: '作成日時',
    }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    amount_including_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 消費税' }), Type.Null()]),
    ),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_title: Type.Optional(
      Type.Union([Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)')], {
        description: '敬称（御中、様、(空白)の3つから選択）',
      }),
    ),
    partner_address_zipcode: Type.Optional(Type.String({ maxLength: 10, description: '郵便番号' })),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先部署' }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者名' }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者名' }),
    ),
    company_name: Type.Optional(Type.String({ maxLength: 255, description: '自社名' })),
    company_description: Type.Optional(Type.String({ description: '自社情報' })),
    template: Type.Optional(PurchaseOrderResponsePurchaseOrderTemplateSchema),
    lines: Type.Array(PurchaseOrderResponsePurchaseOrderLinesSchema, {
      description: '発注書の明細行',
    }),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  },
  { ref: 'PurchaseOrderResponse_purchase_order' },
)

export type PurchaseOrderResponsePurchaseOrder = Static<
  typeof PurchaseOrderResponsePurchaseOrderSchema
>

export const PurchaseOrderResponseSchema = Type.Object(
  { purchase_order: PurchaseOrderResponsePurchaseOrderSchema },
  { ref: 'PurchaseOrderResponse' },
)

export type PurchaseOrderResponse = Static<typeof PurchaseOrderResponseSchema>

export const PurchaseOrderShowResponsePurchaseOrderLinesSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '明細行ID' }),
    type: Type.Union([Type.Literal('item'), Type.Literal('text')], {
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    }),
    description: Type.String({ maxLength: 255, description: '摘要（品名）' }),
    unit: Type.Optional(Type.String({ maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -99999999.999,
          maximum: 99999999.999,
          description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
        }),
        Type.Null(),
      ]),
    ),
    unit_price: Type.Optional(
      Type.Union([
        Type.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
        Type.Null(),
      ]),
    ),
    tax_rate: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
          description: '税率（%）',
        }),
        Type.Null(),
      ]),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
    ),
    withholding: Type.Boolean({ description: '源泉徴収対象' }),
    amount_excluding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '税別金額' }), Type.Null()]),
    ),
  },
  { ref: 'PurchaseOrderShowResponse_purchase_order_lines' },
)

export type PurchaseOrderShowResponsePurchaseOrderLines = Static<
  typeof PurchaseOrderShowResponsePurchaseOrderLinesSchema
>

export const PurchaseOrderShowResponsePurchaseOrderSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '発注書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    purchase_order_number: Type.String({ maxLength: 255, description: '発注書番号' }),
    branch_no: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
        Type.Null(),
      ]),
    ),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    template_name: Type.Optional(
      Type.String({ maxLength: 255, description: '帳票テンプレート名' }),
    ),
    purchase_order_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '発注日',
    }),
    issue_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '発生日',
        }),
        Type.Null(),
      ]),
    ),
    purchase_order_note: Type.String({ maxLength: 4000, description: '発注書備考' }),
    order_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '発注日',
        }),
        Type.Null(),
      ]),
    ),
    delivery_deadline: Type.Optional(
      Type.Union([Type.String({ maxLength: 255, description: '納品期限' }), Type.Null()]),
    ),
    delivery_location: Type.Optional(
      Type.Union([Type.String({ maxLength: 256, description: '納品場所' }), Type.Null()]),
    ),
    payment_condition: Type.Optional(
      Type.Union([Type.String({ maxLength: 256, description: '支払条件' }), Type.Null()]),
    ),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    deal_status: Type.Union([Type.Literal('registered'), Type.Literal('unregistered')], {
      description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    }),
    deal_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854775000,
          description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
        }),
        Type.Null(),
      ]),
    ),
    tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        }),
        Type.Null(),
      ]),
    ),
    tax_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description:
            '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    withholding_tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: '合計金額' }),
    created_at: Type.String({
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      description: '作成日時',
    }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    amount_including_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 消費税' }), Type.Null()]),
    ),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_title: Type.Optional(
      Type.Union([Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)')], {
        description: '敬称（御中、様、(空白)の3つから選択）',
      }),
    ),
    partner_address_zipcode: Type.Optional(Type.String({ maxLength: 10, description: '郵便番号' })),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先部署' }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者名' }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者名' }),
    ),
    company_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
      }),
    ),
    company_description: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
      }),
    ),
    template: Type.Optional(PurchaseOrderResponsePurchaseOrderTemplateSchema),
    lines: Type.Array(PurchaseOrderShowResponsePurchaseOrderLinesSchema, {
      description: '発注書の明細行',
    }),
    email_url_file_downloaded_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description: 'URL共有で送付された送付先のメールのダウンロード時刻',
        }),
        Type.Null(),
      ]),
    ),
    email_url_file_downloaded_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('downloaded'), Type.Literal('undownloaded')], {
          description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        }),
        Type.Null(),
      ]),
    ),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  },
  { ref: 'PurchaseOrderShowResponse_purchase_order' },
)

export type PurchaseOrderShowResponsePurchaseOrder = Static<
  typeof PurchaseOrderShowResponsePurchaseOrderSchema
>

export const PurchaseOrderShowResponseSchema = Type.Object(
  { purchase_order: PurchaseOrderShowResponsePurchaseOrderSchema },
  { ref: 'PurchaseOrderShowResponse' },
)

export type PurchaseOrderShowResponse = Static<typeof PurchaseOrderShowResponseSchema>

export const QuotationCancelStatusResponseSchema = Type.Object(
  {
    quotation: Type.Object({
      id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '見積書ID' }),
      cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
        description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
      }),
    }),
  },
  { ref: 'QuotationCancelStatusResponse' },
)

export type QuotationCancelStatusResponse = Static<typeof QuotationCancelStatusResponseSchema>

export const QuotationIndexResponseQuotationsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '見積書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    quotation_number: Type.String({ maxLength: 255, description: '見積書番号' }),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    quotation_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '見積日',
    }),
    expiration_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '有効期限',
        }),
        Type.Null(),
      ]),
    ),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    total_amount: Type.Number({ description: '合計金額' }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
    ),
    email_url_file_downloaded_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description: 'URL共有で送付された送付先のメールのダウンロード時刻',
        }),
        Type.Null(),
      ]),
    ),
    email_url_file_downloaded_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('downloaded'), Type.Literal('undownloaded')], {
          description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        }),
        Type.Null(),
      ]),
    ),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
    sales_management_origin: Type.Optional(
      Type.Boolean({ description: 'freee販売から作成された帳票かどうか' }),
    ),
  },
  { ref: 'QuotationIndexResponse_quotations' },
)

export type QuotationIndexResponseQuotations = Static<typeof QuotationIndexResponseQuotationsSchema>

export const QuotationIndexResponseSchema = Type.Object(
  { quotations: Type.Array(QuotationIndexResponseQuotationsSchema) },
  { ref: 'QuotationIndexResponse' },
)

export type QuotationIndexResponse = Static<typeof QuotationIndexResponseSchema>

export const QuotationRequestLinesSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('item'), Type.Literal('text')], {
        description:
          '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
        default: 'item',
      }),
    ),
    description: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: '摘要（品名）' }),
    ),
    unit: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
    ),
    unit_price: Type.Optional(
      Type.String({
        pattern: '^-?[0-9]{0,13}(\\.[0-9]{1,3})?$',
        description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
      }),
    ),
    tax_rate: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
        description: '税率（%）（帳票の税率計算に用います。）',
      }),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({
        description:
          '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
      }),
    ),
    withholding: Type.Optional(Type.Boolean({ description: '源泉徴収対象' })),
  },
  { ref: 'QuotationRequest_lines' },
)

export type QuotationRequestLines = Static<typeof QuotationRequestLinesSchema>

export const QuotationRequestSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    template_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      }),
    ),
    quotation_number: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '見積書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
      }),
    ),
    branch_no: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
    ),
    quotation_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '見積日',
    }),
    expiration_date: Type.Optional(
      Type.String({
        format: 'date',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        description: '有効期限',
      }),
    ),
    delivery_deadline: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: '納品期限' }),
    ),
    delivery_location: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: '納品場所' }),
    ),
    subject: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: '件名' })),
    tax_entry_method: Type.Union([Type.Literal('in'), Type.Literal('out')], {
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
    tax_fraction: Type.Union(
      [Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')],
      {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
      },
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    withholding_tax_entry_method: Type.Union([Type.Literal('in'), Type.Literal('out')], {
      description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    }),
    quotation_note: Type.Optional(
      Type.String({ minLength: 0, maxLength: 4000, description: '備考' }),
    ),
    memo: Type.Optional(Type.String({ minLength: 1, maxLength: 2000, description: '社内メモ' })),
    partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
    ),
    partner_code: Type.Optional(
      Type.String({
        description:
          "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
    ),
    partner_title: Type.Union(
      [Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)'), Type.Literal('（空白）')],
      {
        description:
          '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
      },
    ),
    partner_address_zipcode: Type.Optional(
      Type.String({
        pattern: '^[0-9]{3}-?[0-9]{4}$',
        minLength: 1,
        maxLength: 10,
        description:
          '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
      }),
    ),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
      }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
      }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
      }),
    ),
    partner_contact_email_cc: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
      }),
    ),
    partner_contact_email_to: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
      }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
      }),
    ),
    partner_display_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
      }),
    ),
    partner_sending_method: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('email'), Type.Literal('posting'), Type.Literal('email_and_posting')],
          {
            description:
              '取引先への送付方法\n- 一括送付時に取引先マスタに登録された送付方法以外を利用したい場合に指定します。\n- 入力がない場合、取引先マスタに登録された送付方法で一括送付を行います。',
          },
        ),
        Type.Null(),
      ]),
    ),
    company_contact_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description: '自社担当者(デフォルトは操作者の表示ユーザー名が補完されます)',
      }),
    ),
    company_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社名を上書きする場合に指定します。' }),
    ),
    company_description: Type.Optional(
      Type.String({ maxLength: 255, description: '自社説明を上書きする場合に指定します。。' }),
    ),
    lines: Type.Array(QuotationRequestLinesSchema, { description: '見積書の明細行' }),
  },
  { ref: 'QuotationRequest' },
)

export type QuotationRequest = Static<typeof QuotationRequestSchema>

export const QuotationResponseQuotationTemplateSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: '見積書タイトル' })),
    company_name: Type.Optional(Type.String({ description: '自社名' })),
    company_description: Type.Optional(Type.String({ description: '自社情報' })),
    message: Type.Optional(Type.String({ description: 'メッセージ' })),
  },
  {
    ref: 'QuotationResponse_quotation_template',
    description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）',
  },
)

export type QuotationResponseQuotationTemplate = Static<
  typeof QuotationResponseQuotationTemplateSchema
>

export const QuotationResponseQuotationLinesSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '明細行ID' }),
    type: Type.Union([Type.Literal('item'), Type.Literal('text')], {
      description: '明細の種類\n- item: 品目行\n- text: テキスト行',
    }),
    description: Type.String({ maxLength: 255, description: '摘要（品名）' }),
    unit: Type.Optional(Type.String({ maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -99999999.999,
          maximum: 99999999.999,
          description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
        }),
        Type.Null(),
      ]),
    ),
    unit_price: Type.Optional(
      Type.Union([
        Type.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
        Type.Null(),
      ]),
    ),
    tax_rate: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
          description: '税率（%）',
        }),
        Type.Null(),
      ]),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
    ),
    withholding: Type.Boolean({ description: '源泉徴収対象' }),
    amount_excluding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '税別金額' }), Type.Null()]),
    ),
  },
  { ref: 'QuotationResponse_quotation_lines' },
)

export type QuotationResponseQuotationLines = Static<typeof QuotationResponseQuotationLinesSchema>

export const QuotationResponseQuotationSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '見積書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    quotation_number: Type.String({ maxLength: 255, description: '見積書番号' }),
    branch_no: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
        Type.Null(),
      ]),
    ),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    template_name: Type.Optional(
      Type.String({ maxLength: 255, description: '帳票テンプレート名' }),
    ),
    quotation_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '見積日',
    }),
    expiration_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '有効期限',
        }),
        Type.Null(),
      ]),
    ),
    delivery_deadline: Type.String({ maxLength: 255, description: '納品期限' }),
    delivery_location: Type.String({ maxLength: 255, description: '納品場所' }),
    quotation_note: Type.String({ maxLength: 4000, description: '備考' }),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        }),
        Type.Null(),
      ]),
    ),
    tax_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description:
            '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    withholding_tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: '合計金額' }),
    created_at: Type.String({
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      description: '作成日時',
    }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    amount_including_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 消費税' }), Type.Null()]),
    ),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_title: Type.Optional(
      Type.Union([Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)')], {
        description: '敬称（御中、様、(空白)の3つから選択）',
      }),
    ),
    partner_address_zipcode: Type.Optional(Type.String({ maxLength: 10, description: '郵便番号' })),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先部署' }),
    ),
    partner_contact_email_cc: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者メールアドレス（CC）' }),
    ),
    partner_contact_email_to: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者メールアドレス（TO）' }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者名' }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    partner_sending_method: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('email'), Type.Literal('posting'), Type.Literal('email_and_posting')],
          { description: '取引先への送付方法' },
        ),
        Type.Null(),
      ]),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者名' }),
    ),
    company_name: Type.Optional(Type.String({ maxLength: 255, description: '自社名' })),
    company_description: Type.Optional(Type.String({ maxLength: 255, description: '自社情報' })),
    template: Type.Optional(QuotationResponseQuotationTemplateSchema),
    lines: Type.Array(QuotationResponseQuotationLinesSchema, { description: '見積書の明細行' }),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  },
  { ref: 'QuotationResponse_quotation' },
)

export type QuotationResponseQuotation = Static<typeof QuotationResponseQuotationSchema>

export const QuotationResponseSchema = Type.Object(
  { quotation: QuotationResponseQuotationSchema },
  { ref: 'QuotationResponse' },
)

export type QuotationResponse = Static<typeof QuotationResponseSchema>

export const QuotationShowResponseQuotationLinesSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '明細行ID' }),
    type: Type.Union([Type.Literal('item'), Type.Literal('text')], {
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    }),
    description: Type.String({ maxLength: 255, description: '摘要（品名）' }),
    unit: Type.Optional(Type.String({ maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -99999999.999,
          maximum: 99999999.999,
          description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
        }),
        Type.Null(),
      ]),
    ),
    unit_price: Type.Optional(
      Type.Union([
        Type.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
        Type.Null(),
      ]),
    ),
    tax_rate: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
          description: '税率（%）',
        }),
        Type.Null(),
      ]),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
    ),
    withholding: Type.Boolean({ description: '源泉徴収対象' }),
    amount_excluding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '税別金額' }), Type.Null()]),
    ),
  },
  { ref: 'QuotationShowResponse_quotation_lines' },
)

export type QuotationShowResponseQuotationLines = Static<
  typeof QuotationShowResponseQuotationLinesSchema
>

export const QuotationShowResponseQuotationSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '見積書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    quotation_number: Type.String({ maxLength: 255, description: '見積書番号' }),
    branch_no: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
        Type.Null(),
      ]),
    ),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    template_name: Type.Optional(
      Type.String({ maxLength: 255, description: '帳票テンプレート名' }),
    ),
    quotation_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '見積日',
    }),
    expiration_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '有効期限',
        }),
        Type.Null(),
      ]),
    ),
    delivery_deadline: Type.String({ maxLength: 255, description: '納品期限' }),
    delivery_location: Type.String({ maxLength: 255, description: '納品場所' }),
    quotation_note: Type.String({ maxLength: 4000, description: '備考' }),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        }),
        Type.Null(),
      ]),
    ),
    tax_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description:
            '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    withholding_tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: '合計金額' }),
    created_at: Type.String({
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      description: '作成日時',
    }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    amount_including_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 消費税' }), Type.Null()]),
    ),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_title: Type.Optional(
      Type.Union([Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)')], {
        description: '敬称（御中、様、(空白)の3つから選択）',
      }),
    ),
    partner_address_zipcode: Type.Optional(Type.String({ maxLength: 10, description: '郵便番号' })),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先部署' }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者名' }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者名' }),
    ),
    company_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
      }),
    ),
    company_description: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
      }),
    ),
    template: Type.Optional(QuotationResponseQuotationTemplateSchema),
    lines: Type.Array(QuotationShowResponseQuotationLinesSchema, { description: '見積書の明細行' }),
    email_url_file_downloaded_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description: 'URL共有で送付された送付先のメールのダウンロード時刻',
        }),
        Type.Null(),
      ]),
    ),
    email_url_file_downloaded_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('downloaded'), Type.Literal('undownloaded')], {
          description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        }),
        Type.Null(),
      ]),
    ),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
    sales_management_origin: Type.Optional(
      Type.Boolean({ description: 'freee販売から作成された帳票かどうか' }),
    ),
  },
  { ref: 'QuotationShowResponse_quotation' },
)

export type QuotationShowResponseQuotation = Static<typeof QuotationShowResponseQuotationSchema>

export const QuotationShowResponseSchema = Type.Object(
  { quotation: QuotationShowResponseQuotationSchema },
  { ref: 'QuotationShowResponse' },
)

export type QuotationShowResponse = Static<typeof QuotationShowResponseSchema>

export const ReceiptCancelStatusResponseSchema = Type.Object(
  {
    receipt: Type.Object({
      id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '領収書ID' }),
      cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
        description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
      }),
    }),
  },
  { ref: 'ReceiptCancelStatusResponse' },
)

export type ReceiptCancelStatusResponse = Static<typeof ReceiptCancelStatusResponseSchema>

export const ReceiptIndexResponseReceiptsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '領収書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    receipt_number: Type.String({ maxLength: 255, description: '領収書番号' }),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    receipt_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '領収日',
    }),
    issue_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '発生日',
        }),
        Type.Null(),
      ]),
    ),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    payment_status: Type.Union([Type.Literal('settled'), Type.Literal('unsettled')], {
      description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
    }),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    deal_status: Type.Union([Type.Literal('registered'), Type.Literal('unregistered')], {
      description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    }),
    deal_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854775000,
          description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: '合計金額' }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
    ),
    email_url_file_downloaded_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description: 'URL共有で送付された送付先のメールのダウンロード時刻',
        }),
        Type.Null(),
      ]),
    ),
    email_url_file_downloaded_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('downloaded'), Type.Literal('undownloaded')], {
          description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        }),
        Type.Null(),
      ]),
    ),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  },
  { ref: 'ReceiptIndexResponse_receipts' },
)

export type ReceiptIndexResponseReceipts = Static<typeof ReceiptIndexResponseReceiptsSchema>

export const ReceiptIndexResponseSchema = Type.Object(
  { receipts: Type.Array(ReceiptIndexResponseReceiptsSchema) },
  { ref: 'ReceiptIndexResponse' },
)

export type ReceiptIndexResponse = Static<typeof ReceiptIndexResponseSchema>

export const ReceiptRequestLinesSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('item'), Type.Literal('text')], {
        description:
          '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
        default: 'item',
      }),
    ),
    description: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: '摘要（品名）' }),
    ),
    unit: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Number({
        minimum: -99999999.999,
        maximum: 99999999.999,
        description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
      }),
    ),
    unit_price: Type.Optional(
      Type.String({
        pattern: '^-?[0-9]{0,13}(\\.[0-9]{1,3})?$',
        description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
      }),
    ),
    tax_rate: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
        description: '税率（%）（帳票の税額計算に用います。）',
      }),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({
        description:
          '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
      }),
    ),
    withholding: Type.Optional(Type.Boolean({ description: '源泉徴収対象' })),
    account_item_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '勘定科目ID（取引登録の下書き保存で利用されます。）',
      }),
    ),
    tax_code: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: '税区分コード（取引登録の下書き保存で利用されます。）',
      }),
    ),
    item_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: '品目ID（取引登録の下書き保存で利用されます。）',
      }),
    ),
    section_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description:
          '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
      }),
    ),
    tag_ids: Type.Optional(Type.Array(Type.Integer())),
    segment_1_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
    ),
    segment_2_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
    ),
    segment_3_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
    ),
  },
  { ref: 'ReceiptRequest_lines' },
)

export type ReceiptRequestLines = Static<typeof ReceiptRequestLinesSchema>

export const ReceiptRequestSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    template_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      }),
    ),
    receipt_number: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '領収書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
      }),
    ),
    branch_no: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
    ),
    receipt_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '領収日',
    }),
    issue_date: Type.Optional(
      Type.String({
        format: 'date',
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        description:
          '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、領収日が補完されます。',
      }),
    ),
    subject: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: '件名' })),
    tax_entry_method: Type.Union([Type.Literal('in'), Type.Literal('out')], {
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
    tax_fraction: Type.Union(
      [Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')],
      {
        description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
      },
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    withholding_tax_entry_method: Type.Union([Type.Literal('in'), Type.Literal('out')], {
      description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    }),
    receipt_note: Type.Optional(
      Type.String({ minLength: 0, maxLength: 4000, description: '備考' }),
    ),
    memo: Type.Optional(Type.String({ minLength: 1, maxLength: 2000, description: '社内メモ' })),
    partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854775000,
        description:
          "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
    ),
    partner_code: Type.Optional(
      Type.String({
        description:
          "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
    ),
    partner_title: Type.Union(
      [Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)'), Type.Literal('（空白）')],
      {
        description:
          '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
      },
    ),
    partner_address_zipcode: Type.Optional(
      Type.String({
        pattern: '^[0-9]{3}-?[0-9]{4}$',
        minLength: 1,
        maxLength: 10,
        description:
          '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
      }),
    ),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
      }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
      }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
      }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
      }),
    ),
    partner_display_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
      }),
    ),
    company_contact_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description: '自社担当者(デフォルトは表示ユーザー名が補完されます)',
      }),
    ),
    company_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社名を上書きする場合に指定します。' }),
    ),
    company_description: Type.Optional(
      Type.String({ maxLength: 255, description: '自社説明を上書きする場合に指定します。' }),
    ),
    lines: Type.Array(ReceiptRequestLinesSchema, { description: '領収書の明細行' }),
  },
  { ref: 'ReceiptRequest' },
)

export type ReceiptRequest = Static<typeof ReceiptRequestSchema>

export const ReceiptResponseReceiptTemplateSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: '領収書タイトル' })),
    invoice_registration_number: Type.Optional(
      Type.String({
        description:
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
      }),
    ),
    company_name: Type.Optional(Type.String({ description: '自社名' })),
    company_description: Type.Optional(Type.String({ description: '自社情報' })),
    message: Type.Optional(Type.String({ description: 'メッセージ' })),
  },
  {
    ref: 'ReceiptResponse_receipt_template',
    description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）',
  },
)

export type ReceiptResponseReceiptTemplate = Static<typeof ReceiptResponseReceiptTemplateSchema>

export const ReceiptResponseReceiptLinesSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '明細行ID' }),
    type: Type.Union([Type.Literal('item'), Type.Literal('text')], {
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
    }),
    description: Type.String({ maxLength: 255, description: '摘要（品名）' }),
    unit: Type.Optional(Type.String({ maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -99999999.999,
          maximum: 99999999.999,
          description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
        }),
        Type.Null(),
      ]),
    ),
    unit_price: Type.Optional(
      Type.Union([
        Type.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
        Type.Null(),
      ]),
    ),
    tax_rate: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
          description: '税率（%）',
        }),
        Type.Null(),
      ]),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
    ),
    withholding: Type.Boolean({ description: '源泉徴収対象' }),
    amount_excluding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '税別金額' }), Type.Null()]),
    ),
    account_item_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 2147483647, description: '勘定科目ID' }),
        Type.Null(),
      ]),
    ),
    tax_code: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 2147483647, description: '税区分コード' }),
        Type.Null(),
      ]),
    ),
    item_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 2147483647, description: '品目ID' }),
        Type.Null(),
      ]),
    ),
    section_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 2147483647, description: '部門ID' }),
        Type.Null(),
      ]),
    ),
    tag_ids: Type.Optional(Type.Array(Type.Integer())),
    segment_1_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: 'セグメント１ID' }),
        Type.Null(),
      ]),
    ),
    segment_2_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: 'セグメント２ID' }),
        Type.Null(),
      ]),
    ),
    segment_3_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: 'セグメント３ID' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ReceiptResponse_receipt_lines' },
)

export type ReceiptResponseReceiptLines = Static<typeof ReceiptResponseReceiptLinesSchema>

export const ReceiptResponseReceiptSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '領収書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    receipt_number: Type.String({ maxLength: 255, description: '領収書番号' }),
    branch_no: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
        Type.Null(),
      ]),
    ),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    template_name: Type.Optional(
      Type.String({ maxLength: 255, description: '帳票テンプレート名' }),
    ),
    receipt_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '領収日',
    }),
    issue_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '発生日',
        }),
        Type.Null(),
      ]),
    ),
    receipt_note: Type.String({ maxLength: 4000, description: '備考' }),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    payment_status: Type.Union([Type.Literal('settled'), Type.Literal('unsettled')], {
      description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
    }),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    deal_status: Type.Union([Type.Literal('registered'), Type.Literal('unregistered')], {
      description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    }),
    deal_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854775000,
          description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
        }),
        Type.Null(),
      ]),
    ),
    tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        }),
        Type.Null(),
      ]),
    ),
    tax_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description:
            '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    withholding_tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: '合計金額' }),
    created_at: Type.String({
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      description: '作成日時',
    }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    amount_including_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 消費税' }), Type.Null()]),
    ),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_title: Type.Optional(
      Type.Union([Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)')], {
        description: '敬称（御中、様、(空白)の3つから選択）',
      }),
    ),
    partner_address_zipcode: Type.Optional(Type.String({ maxLength: 10, description: '郵便番号' })),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先部署' }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者名' }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者名' }),
    ),
    company_name: Type.Optional(Type.String({ maxLength: 255, description: '自社名' })),
    company_description: Type.Optional(Type.String({ description: '自社情報' })),
    template: Type.Optional(ReceiptResponseReceiptTemplateSchema),
    lines: Type.Array(ReceiptResponseReceiptLinesSchema, { description: '領収書の明細行' }),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  },
  { ref: 'ReceiptResponse_receipt' },
)

export type ReceiptResponseReceipt = Static<typeof ReceiptResponseReceiptSchema>

export const ReceiptResponseSchema = Type.Object(
  { receipt: ReceiptResponseReceiptSchema },
  { ref: 'ReceiptResponse' },
)

export type ReceiptResponse = Static<typeof ReceiptResponseSchema>

export const ReceiptShowResponseReceiptLinesSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '明細行ID' }),
    type: Type.Union([Type.Literal('item'), Type.Literal('text')], {
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    }),
    description: Type.String({ maxLength: 255, description: '摘要（品名）' }),
    unit: Type.Optional(Type.String({ maxLength: 255, description: '明細の単位名' })),
    quantity: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: -99999999.999,
          maximum: 99999999.999,
          description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
        }),
        Type.Null(),
      ]),
    ),
    unit_price: Type.Optional(
      Type.Union([
        Type.String({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' }),
        Type.Null(),
      ]),
    ),
    tax_rate: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(0), Type.Literal(8), Type.Literal(10)], {
          description: '税率（%）',
        }),
        Type.Null(),
      ]),
    ),
    reduced_tax_rate: Type.Optional(
      Type.Boolean({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
    ),
    withholding: Type.Boolean({ description: '源泉徴収対象' }),
    amount_excluding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '税別金額' }), Type.Null()]),
    ),
  },
  { ref: 'ReceiptShowResponse_receipt_lines' },
)

export type ReceiptShowResponseReceiptLines = Static<typeof ReceiptShowResponseReceiptLinesSchema>

export const ReceiptShowResponseReceiptSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '領収書ID' }),
    company_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '事業所ID' }),
    receipt_number: Type.String({ maxLength: 255, description: '領収書番号' }),
    branch_no: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 2147483647, description: '枝番' }),
        Type.Null(),
      ]),
    ),
    subject: Type.String({ maxLength: 255, description: '件名' }),
    template_id: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '帳票テンプレートID' }),
    ),
    template_name: Type.Optional(
      Type.String({ maxLength: 255, description: '帳票テンプレート名' }),
    ),
    receipt_date: Type.String({
      format: 'date',
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
      description: '領収日',
    }),
    issue_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
          description: '発生日',
        }),
        Type.Null(),
      ]),
    ),
    receipt_note: Type.String({ maxLength: 4000, description: '備考' }),
    memo: Type.String({ maxLength: 2000, description: '社内メモ' }),
    sending_status: Type.Union([Type.Literal('sent'), Type.Literal('unsent')], {
      description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
    }),
    payment_status: Type.Union([Type.Literal('settled'), Type.Literal('unsettled')], {
      description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
    }),
    cancel_status: Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')], {
      description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
    }),
    deal_status: Type.Union([Type.Literal('registered'), Type.Literal('unregistered')], {
      description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
    }),
    deal_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 9223372036854775000,
          description: '取引ID （deal_statusがunregisteredの場合、nullになります。）',
        }),
        Type.Null(),
      ]),
    ),
    tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
        }),
        Type.Null(),
      ]),
    ),
    tax_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description:
            '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    line_amount_fraction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        }),
        Type.Null(),
      ]),
    ),
    withholding_tax_entry_method: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('in'), Type.Literal('out')], {
          description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: '合計金額' }),
    created_at: Type.String({
      pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
      description: '作成日時',
    }),
    amount_withholding_tax: Type.Optional(
      Type.Union([Type.Number({ description: '源泉所得税' }), Type.Null()]),
    ),
    amount_including_tax: Type.Number({ description: '税込金額' }),
    amount_excluding_tax: Type.Number({ description: '小計（税別）' }),
    amount_tax: Type.Number({ description: '消費税額' }),
    amount_including_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_10: Type.Optional(
      Type.Union([Type.Number({ description: '10%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8: Type.Optional(
      Type.Union([Type.Number({ description: '8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_8_reduced: Type.Optional(
      Type.Union([Type.Number({ description: '軽減税率8%対象 消費税' }), Type.Null()]),
    ),
    amount_including_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税込' }), Type.Null()]),
    ),
    amount_excluding_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 税抜' }), Type.Null()]),
    ),
    amount_tax_0: Type.Optional(
      Type.Union([Type.Number({ description: '0%対象 消費税' }), Type.Null()]),
    ),
    partner_id: Type.Integer({ minimum: 1, maximum: 9223372036854775000, description: '取引先ID' }),
    partner_code: Type.Optional(
      Type.Union([Type.String({ description: '取引先コード' }), Type.Null()]),
    ),
    partner_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      }),
    ),
    partner_title: Type.Optional(
      Type.Union([Type.Literal('御中'), Type.Literal('様'), Type.Literal('(空白)')], {
        description: '敬称（御中、様、(空白)の3つから選択）',
      }),
    ),
    partner_address_zipcode: Type.Optional(Type.String({ maxLength: 10, description: '郵便番号' })),
    partner_address_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 46,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      }),
    ),
    partner_address_street_name1: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 市区町村・番地' }),
    ),
    partner_address_street_name2: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先 建物名・部屋番号など' }),
    ),
    partner_contact_department: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先部署' }),
    ),
    partner_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先担当者名' }),
    ),
    partner_display_name: Type.Optional(
      Type.String({ maxLength: 255, description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
    ),
    company_contact_name: Type.Optional(
      Type.String({ maxLength: 255, description: '自社担当者名' }),
    ),
    company_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
      }),
    ),
    company_description: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
      }),
    ),
    template: Type.Optional(ReceiptResponseReceiptTemplateSchema),
    lines: Type.Array(ReceiptShowResponseReceiptLinesSchema, { description: '領収書の明細行' }),
    email_url_file_downloaded_at: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$',
          description: 'URL共有で送付された送付先のメールのダウンロード時刻',
        }),
        Type.Null(),
      ]),
    ),
    email_url_file_downloaded_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('downloaded'), Type.Literal('undownloaded')], {
          description: 'URL共有で送付された送付先のメールのダウンロードステータス',
        }),
        Type.Null(),
      ]),
    ),
    report_url: Type.String({ format: 'uri', description: '帳票詳細ページのURL' }),
  },
  { ref: 'ReceiptShowResponse_receipt' },
)

export type ReceiptShowResponseReceipt = Static<typeof ReceiptShowResponseReceiptSchema>

export const ReceiptShowResponseSchema = Type.Object(
  { receipt: ReceiptShowResponseReceiptSchema },
  { ref: 'ReceiptShowResponse' },
)

export type ReceiptShowResponse = Static<typeof ReceiptShowResponseSchema>

export const TemplateIndexResponseTemplatesSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, maximum: 2147483647, description: '帳票テンプレートID' }),
    name: Type.String({ minLength: 1, maxLength: 255, description: '帳票テンプレート名' }),
  },
  { ref: 'TemplateIndexResponse_templates' },
)

export type TemplateIndexResponseTemplates = Static<typeof TemplateIndexResponseTemplatesSchema>

export const TemplateIndexResponseSchema = Type.Object(
  { templates: Type.Array(TemplateIndexResponseTemplatesSchema) },
  { ref: 'TemplateIndexResponse' },
)

export type TemplateIndexResponse = Static<typeof TemplateIndexResponseSchema>

export const AccessDeniedErrorSchema = Type.Object(
  {
    error: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
  },
  { ref: 'accessDeniedError' },
)

export type AccessDeniedError = Static<typeof AccessDeniedErrorSchema>

export const BadRequestErrorsSchema = Type.Object(
  { type: Type.Optional(Type.String()), messages: Type.Optional(Type.Array(Type.String())) },
  { ref: 'badRequest_errors' },
)

export type BadRequestErrors = Static<typeof BadRequestErrorsSchema>

export const BadRequestSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer()),
    errors: Type.Optional(Type.Array(BadRequestErrorsSchema)),
  },
  { ref: 'badRequest' },
)

export type BadRequest = Static<typeof BadRequestSchema>

export const ForbiddenErrorErrorsSchema = Type.Object(
  { type: Type.Optional(Type.String()), messages: Type.Optional(Type.Array(Type.String())) },
  { ref: 'forbiddenError_errors' },
)

export type ForbiddenErrorErrors = Static<typeof ForbiddenErrorErrorsSchema>

export const ForbiddenErrorSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer()),
    errors: Type.Optional(Type.Array(ForbiddenErrorErrorsSchema)),
  },
  { ref: 'forbiddenError' },
)

export type ForbiddenError = Static<typeof ForbiddenErrorSchema>

export const InternalServerErrorErrorsSchema = Type.Object(
  { type: Type.Optional(Type.String()), messages: Type.Optional(Type.Array(Type.String())) },
  { ref: 'internalServerError_errors' },
)

export type InternalServerErrorErrors = Static<typeof InternalServerErrorErrorsSchema>

export const InternalServerErrorSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer()),
    errors: Type.Optional(Type.Array(InternalServerErrorErrorsSchema)),
  },
  { ref: 'internalServerError' },
)

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const NotfoundErrorErrorsSchema = Type.Object(
  { type: Type.Optional(Type.String()), messages: Type.Optional(Type.Array(Type.String())) },
  { ref: 'notfoundError_errors' },
)

export type NotfoundErrorErrors = Static<typeof NotfoundErrorErrorsSchema>

export const NotfoundErrorSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer()),
    errors: Type.Optional(Type.Array(NotfoundErrorErrorsSchema)),
  },
  { ref: 'notfoundError' },
)

export type NotfoundError = Static<typeof NotfoundErrorSchema>

export const UnauthorizedErrorSchema = Type.Object(
  { message: Type.Optional(Type.String()), messages: Type.Optional(Type.String()) },
  { ref: 'unauthorizedError' },
)

export type UnauthorizedError = Static<typeof UnauthorizedErrorSchema>

export const OAuth2AuthSecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.secure.freee.co.jp/public_api/authorize',
      tokenUrl: 'https://accounts.secure.freee.co.jp/public_api/token',
      scopes: { write: '', read: '' },
    },
  },
}
