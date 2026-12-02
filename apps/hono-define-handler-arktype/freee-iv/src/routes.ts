import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DeliverySlipCancelStatusResponseSchema = type({
  delivery_slip: type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      )
      .describe('納品書ID'),
    cancel_status: type("'canceled' | 'uncanceled'").describe(
      '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
    ),
  }),
})

export type DeliverySlipCancelStatusResponse = typeof DeliverySlipCancelStatusResponseSchema.infer

export const DeliverySlipIndexResponseDeliverySlipsSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('納品書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  delivery_slip_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('納品書番号'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  delivery_slip_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('納品日'),
  'issue_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('発生日'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  payment_status: type("'settled' | 'unsettled'").describe(
    '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  deal_status: type("'registered' | 'unregistered'").describe(
    '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  ),
  'deal_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
  total_amount: type('number').describe('合計金額'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者 (デフォルト: 表示ユーザー名)'),
  'email_url_file_downloaded_at?': type(
    type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  )
    .or('null')
    .describe('URL共有で送付された送付先のメールのダウンロード時刻'),
  'email_url_file_downloaded_status?': type("'downloaded' | 'undownloaded' | null").describe(
    'URL共有で送付された送付先のメールのダウンロードステータス',
  ),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
  'sales_management_origin?': type('boolean').describe('freee販売から作成された帳票かどうか'),
})

export type DeliverySlipIndexResponseDeliverySlips =
  typeof DeliverySlipIndexResponseDeliverySlipsSchema.infer

export const DeliverySlipIndexResponseSchema = type({
  delivery_slips: type(DeliverySlipIndexResponseDeliverySlipsSchema).array(),
})

export type DeliverySlipIndexResponse = typeof DeliverySlipIndexResponseSchema.infer

export const DeliverySlipRequestLinesSchema = type({
  'type?': type("'item' | 'text'").describe(
    '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string')
    .and(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)
    .describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10').describe('税率（%）（帳票の税額計算に用います。）'),
  'reduced_tax_rate?': type('boolean').describe(
    '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
  ),
  'withholding?': type('boolean').describe('源泉徴収対象'),
  'account_item_id?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '勘定科目ID（取引登録の下書き保存で利用されます。）',
  ),
  'tax_code?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    '税区分コード（取引登録の下書き保存で利用されます。）',
  ),
  'item_id?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '品目ID（取引登録の下書き保存で利用されます。）',
  ),
  'section_id?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
  ),
  'tag_ids?': 'number.integer[]',
  'segment_1_tag_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    ),
  'segment_2_tag_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    ),
  'segment_3_tag_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    ),
})

export type DeliverySlipRequestLines = typeof DeliverySlipRequestLinesSchema.infer

export const DeliverySlipRequestSchema = type({
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）'),
  'delivery_slip_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '納品書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    ),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647').describe('枝番'),
  delivery_slip_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('納品日'),
  'issue_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe(
      '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、納品日が補完されます。',
    ),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  tax_entry_method: type("'in' | 'out'").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  tax_fraction: type("'omit' | 'round_up' | 'round'").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  withholding_tax_entry_method: type("'in' | 'out'").describe(
    '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  ),
  'delivery_slip_note?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('備考'),
  'memo?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  'partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    ),
  'partner_code?': type('string').describe(
    "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
  ),
  partner_title: type("'御中' | '様' | '(空白)' | '（空白）'").describe(
    '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
  ),
  'partner_address_zipcode?': type('string')
    .and(/^[0-9]{3}-?[0-9]{4}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    ),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    ),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    ),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    ),
  'partner_contact_email_cc?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    ),
  'partner_contact_email_to?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    ),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    ),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    ),
  'partner_sending_method?': type("'email' | 'posting' | 'email_and_posting' | null").describe(
    '取引先への送付方法',
  ),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者(デフォルトは表示ユーザー名が補完されます)'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社名を上書きする場合に指定します。'),
  'company_description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社説明を上書きする場合に指定します。'),
  lines: type(DeliverySlipRequestLinesSchema).array().describe('納品書の明細行'),
})

export type DeliverySlipRequest = typeof DeliverySlipRequestSchema.infer

export const DeliverySlipResponseDeliverySlipTemplateSchema = type({
  'title?': type('string').describe('納品書タイトル'),
  'invoice_registration_number?': type('string').describe(
    'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
  ),
  'company_name?': type('string').describe('自社名'),
  'company_description?': type('string').describe('自社情報'),
  'message?': type('string').describe('メッセージ'),
}).describe('帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）')

export type DeliverySlipResponseDeliverySlipTemplate =
  typeof DeliverySlipResponseDeliverySlipTemplateSchema.infer

export const DeliverySlipResponseDeliverySlipLinesSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('明細行ID'),
  type: type("'item' | 'text'").describe(
    '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999 | null').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string | null').describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10 | null').describe('税率（%）'),
  'reduced_tax_rate?': type('boolean').describe('軽減税率対象（true: 対象、 false: 対象外）'),
  withholding: type('boolean').describe('源泉徴収対象'),
  'amount_excluding_tax?': type('number | null').describe('税別金額'),
  'account_item_id?': type('number.integer >= 1 & number.integer <= 2147483647 | null').describe(
    '勘定科目ID',
  ),
  'tax_code?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
    '税区分コード',
  ),
  'item_id?': type('number.integer >= 1 & number.integer <= 2147483647 | null').describe('品目ID'),
  'section_id?': type('number.integer >= 1 & number.integer <= 2147483647 | null').describe(
    '部門ID',
  ),
  'tag_ids?': 'number.integer[]',
  'segment_1_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('セグメント１ID'),
  'segment_2_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('セグメント２ID'),
  'segment_3_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('セグメント３ID'),
})

export type DeliverySlipResponseDeliverySlipLines =
  typeof DeliverySlipResponseDeliverySlipLinesSchema.infer

export const DeliverySlipResponseDeliverySlipSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('納品書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  delivery_slip_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('納品書番号'),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe('枝番'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  'template_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('帳票テンプレート名'),
  delivery_slip_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('納品日'),
  'issue_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('発生日'),
  'payment_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe(
      '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。',
    ),
  'payment_type?': type("'transfer' | 'direct_debit'").describe(
    '入金方法 (振込: transfer, 振替: direct_debit)',
  ),
  delivery_slip_note: type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('備考'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  payment_status: type("'settled' | 'unsettled'").describe(
    '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  deal_status: type("'registered' | 'unregistered'").describe(
    '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  ),
  'deal_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
  'tax_entry_method?': type("'in' | 'out' | null").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  'tax_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'withholding_tax_entry_method?': type("'in' | 'out' | null").describe(
    '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  ),
  total_amount: type('number').describe('合計金額'),
  created_at: type('string')
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('作成日時'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  'amount_including_tax_10?': type('number | null').describe('10%対象 税込'),
  'amount_excluding_tax_10?': type('number | null').describe('10%対象 税抜'),
  'amount_tax_10?': type('number | null').describe('10%対象 消費税'),
  'amount_including_tax_8?': type('number | null').describe('8%対象 税込'),
  'amount_excluding_tax_8?': type('number | null').describe('8%対象 税抜'),
  'amount_tax_8?': type('number | null').describe('8%対象 消費税'),
  'amount_including_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税込'),
  'amount_excluding_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税抜'),
  'amount_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 消費税'),
  'amount_including_tax_0?': type('number | null').describe('0%対象 税込'),
  'amount_excluding_tax_0?': type('number | null').describe('0%対象 税抜'),
  'amount_tax_0?': type('number | null').describe('0%対象 消費税'),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_title?': type("'御中' | '様' | '(空白)'").describe(
    '敬称（御中、様、(空白)の3つから選択）',
  ),
  'partner_address_zipcode?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('郵便番号'),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 市区町村・番地'),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 建物名・部屋番号など'),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先部署'),
  'partner_contact_email_cc?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者メールアドレス（CC）'),
  'partner_contact_email_to?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者メールアドレス（TO）'),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者名'),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'partner_bank_account?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先口座'),
  'partner_sending_method?': type("'email' | 'posting' | 'email_and_posting' | null").describe(
    '取引先への送付方法',
  ),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者名'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社名'),
  'company_description?': type('string').describe('自社情報'),
  'template?': DeliverySlipResponseDeliverySlipTemplateSchema,
  lines: type(DeliverySlipResponseDeliverySlipLinesSchema).array().describe('納品書の明細行'),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
})

export type DeliverySlipResponseDeliverySlip = typeof DeliverySlipResponseDeliverySlipSchema.infer

export const DeliverySlipResponseSchema = type({
  delivery_slip: DeliverySlipResponseDeliverySlipSchema,
})

export type DeliverySlipResponse = typeof DeliverySlipResponseSchema.infer

export const DeliverySlipShowResponseDeliverySlipLinesSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('明細行ID'),
  type: type("'item' | 'text'").describe(
    '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999 | null').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string | null').describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10 | null').describe('税率（%）'),
  'reduced_tax_rate?': type('boolean').describe('軽減税率対象（true: 対象、 false: 対象外）'),
  withholding: type('boolean').describe('源泉徴収対象'),
  'amount_excluding_tax?': type('number | null').describe('税別金額'),
})

export type DeliverySlipShowResponseDeliverySlipLines =
  typeof DeliverySlipShowResponseDeliverySlipLinesSchema.infer

export const DeliverySlipShowResponseDeliverySlipSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('納品書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  delivery_slip_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('納品書番号'),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe('枝番'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  'template_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('帳票テンプレート名'),
  delivery_slip_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('納品日'),
  'issue_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('発生日'),
  delivery_slip_note: type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('備考'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  payment_status: type("'settled' | 'unsettled'").describe(
    '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  deal_status: type("'registered' | 'unregistered'").describe(
    '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  ),
  'deal_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
  'tax_entry_method?': type("'in' | 'out' | null").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  'tax_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'withholding_tax_entry_method?': type("'in' | 'out' | null").describe(
    '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  ),
  total_amount: type('number').describe('合計金額'),
  created_at: type('string')
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('作成日時'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  'amount_including_tax_10?': type('number | null').describe('10%対象 税込'),
  'amount_excluding_tax_10?': type('number | null').describe('10%対象 税抜'),
  'amount_tax_10?': type('number | null').describe('10%対象 消費税'),
  'amount_including_tax_8?': type('number | null').describe('8%対象 税込'),
  'amount_excluding_tax_8?': type('number | null').describe('8%対象 税抜'),
  'amount_tax_8?': type('number | null').describe('8%対象 消費税'),
  'amount_including_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税込'),
  'amount_excluding_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税抜'),
  'amount_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 消費税'),
  'amount_including_tax_0?': type('number | null').describe('0%対象 税込'),
  'amount_excluding_tax_0?': type('number | null').describe('0%対象 税抜'),
  'amount_tax_0?': type('number | null').describe('0%対象 消費税'),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_title?': type("'御中' | '様' | '(空白)'").describe(
    '敬称（御中、様、(空白)の3つから選択）',
  ),
  'partner_address_zipcode?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('郵便番号'),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 市区町村・番地'),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 建物名・部屋番号など'),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先部署'),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者名'),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者名'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    ),
  'company_description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    ),
  'template?': DeliverySlipResponseDeliverySlipTemplateSchema,
  lines: type(DeliverySlipShowResponseDeliverySlipLinesSchema).array().describe('納品書の明細行'),
  'email_url_file_downloaded_at?': type(
    type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  )
    .or('null')
    .describe('URL共有で送付された送付先のメールのダウンロード時刻'),
  'email_url_file_downloaded_status?': type("'downloaded' | 'undownloaded' | null").describe(
    'URL共有で送付された送付先のメールのダウンロードステータス',
  ),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
  'sales_management_origin?': type('boolean').describe('freee販売から作成された帳票かどうか'),
})

export type DeliverySlipShowResponseDeliverySlip =
  typeof DeliverySlipShowResponseDeliverySlipSchema.infer

export const DeliverySlipShowResponseSchema = type({
  delivery_slip: DeliverySlipShowResponseDeliverySlipSchema,
})

export type DeliverySlipShowResponse = typeof DeliverySlipShowResponseSchema.infer

export const InvoiceCancelStatusResponseSchema = type({
  invoice: type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      )
      .describe('請求書ID'),
    cancel_status: type("'canceled' | 'uncanceled'").describe(
      '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
    ),
  }),
})

export type InvoiceCancelStatusResponse = typeof InvoiceCancelStatusResponseSchema.infer

export const InvoiceIndexResponseInvoicesSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('請求書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  invoice_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('請求書番号'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  billing_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('請求日'),
  'issue_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('発生日'),
  'payment_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe(
      '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
    ),
  'payment_type?': type("'transfer' | 'direct_debit' | 'card' | 'cash' | 'bill_payable'").describe(
    "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
  ),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  payment_status: type("'settled' | 'unsettled' | 'canceled' | 'unprocessed' | 'failed'").describe(
    '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  deal_status: type("'registered' | 'unregistered'").describe(
    '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  ),
  'deal_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
  total_amount: type('number').describe('合計金額'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  amount_brought_forward: type('number >= -999999999999 & number <= 999999999999 | null').describe(
    '繰越金額',
  ),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者 (デフォルト: 表示ユーザー名)'),
  'email_url_file_downloaded_at?': type(
    type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  )
    .or('null')
    .describe('URL共有で送付された送付先のメールのダウンロード時刻'),
  'email_url_file_downloaded_status?': type("'downloaded' | 'undownloaded' | null").describe(
    'URL共有で送付された送付先のメールのダウンロードステータス',
  ),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
  'sales_management_origin?': type('boolean').describe('freee販売から作成された帳票かどうか'),
})

export type InvoiceIndexResponseInvoices = typeof InvoiceIndexResponseInvoicesSchema.infer

export const InvoiceIndexResponseSchema = type({
  invoices: type(InvoiceIndexResponseInvoicesSchema).array(),
})

export type InvoiceIndexResponse = typeof InvoiceIndexResponseSchema.infer

export const InvoiceRequestLinesSchema = type({
  'type?': type("'item' | 'text'").describe(
    '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'sales_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('取引日'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string')
    .and(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)
    .describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10').describe('税率（%）（帳票の税額計算に用います。）'),
  'reduced_tax_rate?': type('boolean').describe(
    '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
  ),
  'withholding?': type('boolean').describe('源泉徴収対象'),
  'account_item_id?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '勘定科目ID（取引登録の下書き保存で利用されます。）',
  ),
  'tax_code?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    '税区分コード（取引登録の下書き保存で利用されます。）',
  ),
  'item_id?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '品目ID（取引登録の下書き保存で利用されます。）',
  ),
  'section_id?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
  ),
  'tag_ids?': 'number.integer[]',
  'segment_1_tag_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    ),
  'segment_2_tag_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    ),
  'segment_3_tag_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    ),
})

export type InvoiceRequestLines = typeof InvoiceRequestLinesSchema.infer

export const InvoiceRequestSchema = type({
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）'),
  'invoice_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '請求書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    ),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647').describe('枝番'),
  billing_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('請求日'),
  'issue_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe(
      '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、請求日が補完されます。',
    ),
  'payment_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe(
      '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
    ),
  'payment_type?': type("'transfer' | 'direct_debit' | 'card'").describe(
    "入金方法 (振込: transfer, 振替: direct_debit, カード: card)\n- payment_typeがcardの場合、決済連携（M's PayBridge連携）の設定が必要です。\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。",
  ),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  tax_entry_method: type("'in' | 'out'").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  tax_fraction: type("'omit' | 'round_up' | 'round'").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  withholding_tax_entry_method: type("'in' | 'out'").describe(
    '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  ),
  'include_amount_brought_forward?': type('boolean').describe(
    '繰越金額を含めるかどうか（true: 含める、false: 含めない）<br>\n- 含める場合は、amount_brought_forwardに繰越金額を指定することができます。\n- 含める場合でamount_brought_forwardの指定がない場合は、 帳票に指定されたpartner_id, partner_codeに紐づく未決済残高が繰越金額として利用されます。',
  ),
  'amount_brought_forward?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= -999999999999n || ctx.mustBe('at least -999999999999'))
    .narrow((data, ctx) => data <= 999999999999n || ctx.mustBe('at most 999999999999'))
    .describe(
      '繰越金額<br>\ninclude_amount_brought_forward に true を指定する場合のみ、指定できます。',
    ),
  'invoice_note?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('備考'),
  'memo?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  'partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    ),
  'partner_code?': type('string').describe(
    "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
  ),
  partner_title: type("'御中' | '様' | '(空白)' | '（空白）'").describe(
    '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
  ),
  'partner_address_zipcode?': type('string')
    .and(/^[0-9]{3}-?[0-9]{4}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    ),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    ),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    ),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    ),
  'partner_contact_email_cc?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    ),
  'partner_contact_email_to?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    ),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    ),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    ),
  'partner_sending_method?': type("'email' | 'posting' | 'email_and_posting' | null").describe(
    '取引先への送付方法\n- 一括送付時に取引先マスタに登録された送付方法以外を利用したい場合に指定します。\n- 入力がない場合、取引先マスタに登録された送付方法で一括送付を行います。',
  ),
  'partner_bank_account?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先口座\n- payment_typeがdirect_debitの場合に指定可能です。\n- 入力がない場合またはpayment_typeがtransferの場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先口座が利用されます。',
    ),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者(デフォルトは表示ユーザー名が補完されます)'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社名を上書きする場合に指定します。'),
  'company_description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社説明を上書きする場合に指定します。'),
  'bank_account_to_transfer?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('振込先を上書きする場合に指定します。'),
  lines: type(InvoiceRequestLinesSchema).array().describe('請求書の明細行'),
})

export type InvoiceRequest = typeof InvoiceRequestSchema.infer

export const InvoiceResponseInvoiceTemplateSchema = type({
  'title?': type('string').describe('請求書タイトル'),
  'invoice_registration_number?': type('string').describe(
    'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
  ),
  'company_name?': type('string').describe('自社名'),
  'company_description?': type('string').describe('自社情報'),
  'bank_account_to_transfer?': type('string').describe('振込先'),
  'message?': type('string').describe('メッセージ'),
}).describe('帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）')

export type InvoiceResponseInvoiceTemplate = typeof InvoiceResponseInvoiceTemplateSchema.infer

export const InvoiceResponseInvoiceLinesSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('明細行ID'),
  type: type("'item' | 'text'").describe(
    '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'sales_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('取引日'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999 | null').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string | null').describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10 | null').describe('税率（%）'),
  'reduced_tax_rate?': type('boolean').describe('軽減税率対象（true: 対象、 false: 対象外）'),
  withholding: type('boolean').describe('源泉徴収対象'),
  'amount_excluding_tax?': type('number | null').describe('税別金額'),
  'account_item_id?': type('number.integer >= 1 & number.integer <= 2147483647 | null').describe(
    '勘定科目ID',
  ),
  'tax_code?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
    '税区分コード',
  ),
  'item_id?': type('number.integer >= 1 & number.integer <= 2147483647 | null').describe('品目ID'),
  'section_id?': type('number.integer >= 1 & number.integer <= 2147483647 | null').describe(
    '部門ID',
  ),
  'tag_ids?': 'number.integer[]',
  'segment_1_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('セグメント１ID'),
  'segment_2_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('セグメント２ID'),
  'segment_3_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('セグメント３ID'),
})

export type InvoiceResponseInvoiceLines = typeof InvoiceResponseInvoiceLinesSchema.infer

export const InvoiceResponseInvoiceSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('請求書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  invoice_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('請求書番号'),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe('枝番'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  'template_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('帳票テンプレート名'),
  billing_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('請求日'),
  'issue_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('発生日'),
  'payment_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe(
      '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
    ),
  'payment_type?': type("'transfer' | 'direct_debit' | 'card' | 'cash' | 'bill_payable'").describe(
    "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがcardの場合、決済連携（M's PayBridge連携）の設定が必要です。\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
  ),
  invoice_note: type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('備考'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  payment_status: type("'settled' | 'unsettled' | 'canceled' | 'unprocessed' | 'failed'").describe(
    '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  deal_status: type("'registered' | 'unregistered'").describe(
    '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  ),
  'deal_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
  'tax_entry_method?': type("'in' | 'out' | null").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  'tax_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'withholding_tax_entry_method?': type("'in' | 'out' | null").describe(
    '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  ),
  total_amount: type('number').describe('合計金額'),
  created_at: type('string')
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('作成日時'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  'amount_including_tax_10?': type('number | null').describe('10%対象 税込'),
  'amount_excluding_tax_10?': type('number | null').describe('10%対象 税抜'),
  'amount_tax_10?': type('number | null').describe('10%対象 消費税'),
  'amount_including_tax_8?': type('number | null').describe('8%対象 税込'),
  'amount_excluding_tax_8?': type('number | null').describe('8%対象 税抜'),
  'amount_tax_8?': type('number | null').describe('8%対象 消費税'),
  'amount_including_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税込'),
  'amount_excluding_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税抜'),
  'amount_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 消費税'),
  'amount_including_tax_0?': type('number | null').describe('0%対象 税込'),
  'amount_excluding_tax_0?': type('number | null').describe('0%対象 税抜'),
  'amount_tax_0?': type('number | null').describe('0%対象 消費税'),
  amount_brought_forward: type('number >= -999999999999 & number <= 999999999999 | null').describe(
    '繰越金額',
  ),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_title?': type("'御中' | '様' | '(空白)'").describe(
    '敬称（御中、様、(空白)の3つから選択）',
  ),
  'partner_address_zipcode?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('郵便番号'),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 市区町村・番地'),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 建物名・部屋番号など'),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先部署'),
  'partner_contact_email_cc?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者メールアドレス（CC）'),
  'partner_contact_email_to?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者メールアドレス（TO）'),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者名'),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'partner_bank_account?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先口座'),
  'partner_sending_method?': type("'email' | 'posting' | 'email_and_posting' | null").describe(
    '取引先への送付方法',
  ),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者名'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社名'),
  'company_description?': type('string').describe('自社情報'),
  'bank_account_to_transfer?': type('string').describe('振込先'),
  'template?': InvoiceResponseInvoiceTemplateSchema,
  lines: type(InvoiceResponseInvoiceLinesSchema).array().describe('請求書の明細行'),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
})

export type InvoiceResponseInvoice = typeof InvoiceResponseInvoiceSchema.infer

export const InvoiceResponseSchema = type({ invoice: InvoiceResponseInvoiceSchema })

export type InvoiceResponse = typeof InvoiceResponseSchema.infer

export const InvoiceShowResponseInvoiceLinesSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('明細行ID'),
  type: type("'item' | 'text'").describe(
    '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'sales_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('取引日'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999 | null').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string | null').describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10 | null').describe('税率（%）'),
  'reduced_tax_rate?': type('boolean').describe('軽減税率対象（true: 対象、 false: 対象外）'),
  withholding: type('boolean').describe('源泉徴収対象'),
  'amount_excluding_tax?': type('number | null').describe('税別金額'),
})

export type InvoiceShowResponseInvoiceLines = typeof InvoiceShowResponseInvoiceLinesSchema.infer

export const InvoiceShowResponseInvoiceSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('請求書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  invoice_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('請求書番号'),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe('枝番'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  'template_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('帳票テンプレート名'),
  billing_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('請求日'),
  'issue_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('発生日'),
  'payment_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe(
      '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
    ),
  'payment_type?': type("'transfer' | 'direct_debit' | 'card' | 'cash' | 'bill_payable'").describe(
    "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
  ),
  invoice_note: type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('備考'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  payment_status: type("'settled' | 'unsettled' | 'canceled' | 'unprocessed' | 'failed'").describe(
    '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  deal_status: type("'registered' | 'unregistered'").describe(
    '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  ),
  'deal_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
  'tax_entry_method?': type("'in' | 'out' | null").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  'tax_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'withholding_tax_entry_method?': type("'in' | 'out' | null").describe(
    '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  ),
  total_amount: type('number').describe('合計金額'),
  created_at: type('string')
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('作成日時'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  'amount_including_tax_10?': type('number | null').describe('10%対象 税込'),
  'amount_excluding_tax_10?': type('number | null').describe('10%対象 税抜'),
  'amount_tax_10?': type('number | null').describe('10%対象 消費税'),
  'amount_including_tax_8?': type('number | null').describe('8%対象 税込'),
  'amount_excluding_tax_8?': type('number | null').describe('8%対象 税抜'),
  'amount_tax_8?': type('number | null').describe('8%対象 消費税'),
  'amount_including_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税込'),
  'amount_excluding_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税抜'),
  'amount_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 消費税'),
  'amount_including_tax_0?': type('number | null').describe('0%対象 税込'),
  'amount_excluding_tax_0?': type('number | null').describe('0%対象 税抜'),
  'amount_tax_0?': type('number | null').describe('0%対象 消費税'),
  amount_brought_forward: type('number >= -999999999999 & number <= 999999999999 | null').describe(
    '繰越金額',
  ),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_title?': type("'御中' | '様' | '(空白)'").describe(
    '敬称（御中、様、(空白)の3つから選択）',
  ),
  'partner_address_zipcode?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('郵便番号'),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 市区町村・番地'),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 建物名・部屋番号など'),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先部署'),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者名'),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'partner_bank_account?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先口座'),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者名'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    ),
  'company_description?': type('string').describe(
    '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
  ),
  'bank_account_to_transfer?': type('string').describe('振込先'),
  'template?': InvoiceResponseInvoiceTemplateSchema,
  lines: type(InvoiceShowResponseInvoiceLinesSchema).array().describe('請求書の明細行'),
  'email_url_file_downloaded_at?': type(
    type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  )
    .or('null')
    .describe('URL共有で送付された送付先のメールのダウンロード時刻'),
  'email_url_file_downloaded_status?': type("'downloaded' | 'undownloaded' | null").describe(
    'URL共有で送付された送付先のメールのダウンロードステータス',
  ),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
  'sales_management_origin?': type('boolean').describe('freee販売から作成された帳票かどうか'),
})

export type InvoiceShowResponseInvoice = typeof InvoiceShowResponseInvoiceSchema.infer

export const InvoiceShowResponseSchema = type({ invoice: InvoiceShowResponseInvoiceSchema })

export type InvoiceShowResponse = typeof InvoiceShowResponseSchema.infer

export const PaymentNoticeCancelStatusResponseSchema = type({
  payment_notice: type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      )
      .describe('支払通知書ID'),
    cancel_status: type("'canceled' | 'uncanceled'").describe(
      '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
    ),
  }),
})

export type PaymentNoticeCancelStatusResponse = typeof PaymentNoticeCancelStatusResponseSchema.infer

export const PaymentNoticeIndexResponsePaymentNoticesSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('支払通知書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  payment_notice_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('支払通知書番号'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  payment_notice_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('支払通知書日付'),
  'collects_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('支払予定日'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  total_amount: type('number').describe('合計金額'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者 (デフォルト: 表示ユーザー名)'),
  'email_url_file_downloaded_at?': type(
    type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  )
    .or('null')
    .describe('URL共有で送付された送付先のメールのダウンロード時刻'),
  'email_url_file_downloaded_status?': type("'downloaded' | 'undownloaded' | null").describe(
    'URL共有で送付された送付先のメールのダウンロードステータス',
  ),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
})

export type PaymentNoticeIndexResponsePaymentNotices =
  typeof PaymentNoticeIndexResponsePaymentNoticesSchema.infer

export const PaymentNoticeIndexResponseSchema = type({
  payment_notices: type(PaymentNoticeIndexResponsePaymentNoticesSchema).array(),
})

export type PaymentNoticeIndexResponse = typeof PaymentNoticeIndexResponseSchema.infer

export const PaymentNoticeRequestLinesSchema = type({
  'type?': type("'item' | 'text'").describe(
    '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'sales_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('取引日'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string')
    .and(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)
    .describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10').describe('税率（%）（帳票の税率計算に用います。）'),
  'reduced_tax_rate?': type('boolean').describe(
    '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
  ),
})

export type PaymentNoticeRequestLines = typeof PaymentNoticeRequestLinesSchema.infer

export const PaymentNoticeRequestSchema = type({
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）'),
  'payment_notice_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '支払通知書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    ),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647').describe('枝番'),
  payment_notice_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('支払通知書日付'),
  'collects_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('支払予定日'),
  'payment_condition?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('支払方法'),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  tax_entry_method: type("'in' | 'out'").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  tax_fraction: type("'omit' | 'round_up' | 'round'").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'payment_notice_note?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('備考'),
  'memo?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  'partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    ),
  'partner_code?': type('string').describe(
    "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
  ),
  partner_title: type("'御中' | '様' | '(空白)' | '（空白）'").describe(
    '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
  ),
  'partner_address_zipcode?': type('string')
    .and(/^[0-9]{3}-?[0-9]{4}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    ),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    ),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    ),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    ),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    ),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    ),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者(デフォルトは操作者の表示ユーザー名が補完されます)'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社名を上書きする場合に指定します。'),
  'company_description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社説明を上書きする場合に指定します。'),
  lines: type(PaymentNoticeRequestLinesSchema).array().describe('支払通知書の明細行'),
})

export type PaymentNoticeRequest = typeof PaymentNoticeRequestSchema.infer

export const PaymentNoticeResponsePaymentNoticeTemplateSchema = type({
  'title?': type('string').describe('支払通知書タイトル'),
  'company_name?': type('string').describe('自社名'),
  'company_description?': type('string').describe('自社情報'),
  'message?': type('string').describe('メッセージ'),
}).describe('帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）')

export type PaymentNoticeResponsePaymentNoticeTemplate =
  typeof PaymentNoticeResponsePaymentNoticeTemplateSchema.infer

export const PaymentNoticeResponsePaymentNoticeLinesSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('明細行ID'),
  type: type("'item' | 'text'").describe('明細の種類\n- item: 品目行\n- text: テキスト行'),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'sales_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('取引日'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999 | null').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string | null').describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10 | null').describe('税率（%）'),
  'reduced_tax_rate?': type('boolean').describe('軽減税率対象（true: 対象、 false: 対象外）'),
  'amount_excluding_tax?': type('number | null').describe('税別金額'),
})

export type PaymentNoticeResponsePaymentNoticeLines =
  typeof PaymentNoticeResponsePaymentNoticeLinesSchema.infer

export const PaymentNoticeResponsePaymentNoticeSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('支払通知書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  payment_notice_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('支払通知書番号'),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe('枝番'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  'template_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('帳票テンプレート名'),
  payment_notice_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('支払通知書日付'),
  'collects_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('支払予定日'),
  'payment_condition?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('支払方法'),
  payment_notice_note: type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('備考'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  'tax_entry_method?': type("'in' | 'out' | null").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  'tax_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  total_amount: type('number').describe('合計金額'),
  created_at: type('string')
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('作成日時'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  'amount_including_tax_10?': type('number | null').describe('10%対象 税込'),
  'amount_excluding_tax_10?': type('number | null').describe('10%対象 税抜'),
  'amount_tax_10?': type('number | null').describe('10%対象 消費税'),
  'amount_including_tax_8?': type('number | null').describe('8%対象 税込'),
  'amount_excluding_tax_8?': type('number | null').describe('8%対象 税抜'),
  'amount_tax_8?': type('number | null').describe('8%対象 消費税'),
  'amount_including_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税込'),
  'amount_excluding_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税抜'),
  'amount_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 消費税'),
  'amount_including_tax_0?': type('number | null').describe('0%対象 税込'),
  'amount_excluding_tax_0?': type('number | null').describe('0%対象 税抜'),
  'amount_tax_0?': type('number | null').describe('0%対象 消費税'),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_title?': type("'御中' | '様' | '(空白)'").describe(
    '敬称（御中、様、(空白)の3つから選択）',
  ),
  'partner_address_zipcode?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('郵便番号'),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 市区町村・番地'),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 建物名・部屋番号など'),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先部署'),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者名'),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者名'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    ),
  'company_description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    ),
  'template?': PaymentNoticeResponsePaymentNoticeTemplateSchema,
  lines: type(PaymentNoticeResponsePaymentNoticeLinesSchema).array().describe('支払通知書の明細行'),
  'email_url_file_downloaded_at?': type(
    type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  )
    .or('null')
    .describe('URL共有で送付された送付先のメールのダウンロード時刻'),
  'email_url_file_downloaded_status?': type("'downloaded' | 'undownloaded' | null").describe(
    'URL共有で送付された送付先のメールのダウンロードステータス',
  ),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
})

export type PaymentNoticeResponsePaymentNotice =
  typeof PaymentNoticeResponsePaymentNoticeSchema.infer

export const PaymentNoticeResponseSchema = type({
  payment_notice: PaymentNoticeResponsePaymentNoticeSchema,
})

export type PaymentNoticeResponse = typeof PaymentNoticeResponseSchema.infer

export const PaymentNoticeShowResponsePaymentNoticeLinesSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('明細行ID'),
  type: type("'item' | 'text'").describe(
    '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'sales_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('取引日'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999 | null').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string | null').describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10 | null').describe('税率（%）'),
  'reduced_tax_rate?': type('boolean').describe('軽減税率対象（true: 対象、 false: 対象外）'),
  'amount_excluding_tax?': type('number | null').describe('税別金額'),
})

export type PaymentNoticeShowResponsePaymentNoticeLines =
  typeof PaymentNoticeShowResponsePaymentNoticeLinesSchema.infer

export const PaymentNoticeShowResponsePaymentNoticeSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('支払通知書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  payment_notice_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('支払通知書番号'),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe('枝番'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  'template_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('帳票テンプレート名'),
  payment_notice_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('支払通知書日付'),
  'collects_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('支払予定日'),
  'payment_condition?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('支払方法'),
  payment_notice_note: type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('備考'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  'tax_entry_method?': type("'in' | 'out' | null").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  'tax_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  total_amount: type('number').describe('合計金額'),
  created_at: type('string')
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('作成日時'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  'amount_including_tax_10?': type('number | null').describe('10%対象 税込'),
  'amount_excluding_tax_10?': type('number | null').describe('10%対象 税抜'),
  'amount_tax_10?': type('number | null').describe('10%対象 消費税'),
  'amount_including_tax_8?': type('number | null').describe('8%対象 税込'),
  'amount_excluding_tax_8?': type('number | null').describe('8%対象 税抜'),
  'amount_tax_8?': type('number | null').describe('8%対象 消費税'),
  'amount_including_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税込'),
  'amount_excluding_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税抜'),
  'amount_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 消費税'),
  'amount_including_tax_0?': type('number | null').describe('0%対象 税込'),
  'amount_excluding_tax_0?': type('number | null').describe('0%対象 税抜'),
  'amount_tax_0?': type('number | null').describe('0%対象 消費税'),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_title?': type("'御中' | '様' | '(空白)'").describe(
    '敬称（御中、様、(空白)の3つから選択）',
  ),
  'partner_address_zipcode?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('郵便番号'),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 市区町村・番地'),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 建物名・部屋番号など'),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先部署'),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者名'),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者名'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    ),
  'company_description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    ),
  'template?': PaymentNoticeResponsePaymentNoticeTemplateSchema,
  lines: type(PaymentNoticeShowResponsePaymentNoticeLinesSchema)
    .array()
    .describe('支払通知書の明細行'),
  'email_url_file_downloaded_at?': type(
    type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  )
    .or('null')
    .describe('URL共有で送付された送付先のメールのダウンロード時刻'),
  'email_url_file_downloaded_status?': type("'downloaded' | 'undownloaded' | null").describe(
    'URL共有で送付された送付先のメールのダウンロードステータス',
  ),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
})

export type PaymentNoticeShowResponsePaymentNotice =
  typeof PaymentNoticeShowResponsePaymentNoticeSchema.infer

export const PaymentNoticeShowResponseSchema = type({
  payment_notice: PaymentNoticeShowResponsePaymentNoticeSchema,
})

export type PaymentNoticeShowResponse = typeof PaymentNoticeShowResponseSchema.infer

export const PurchaseOrderCancelStatusResponseSchema = type({
  purchase_order: type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      )
      .describe('発注書ID'),
    cancel_status: type("'canceled' | 'uncanceled'").describe(
      '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
    ),
  }),
})

export type PurchaseOrderCancelStatusResponse = typeof PurchaseOrderCancelStatusResponseSchema.infer

export const PurchaseOrderIndexResponsePurchaseOrdersSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('発注書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  purchase_order_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('発注書番号'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  purchase_order_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('発注日'),
  'issue_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('発生日'),
  'collects_on?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('支払予定日'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  deal_status: type("'registered' | 'unregistered'").describe(
    '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  ),
  payment_status: type("'settled' | 'unsettled'").describe(
    '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
  ),
  'deal_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
  total_amount: type('number').describe('合計金額'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者 (デフォルト: 表示ユーザー名)'),
  'email_url_file_downloaded_at?': type(
    type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  )
    .or('null')
    .describe('URL共有で送付された送付先のメールのダウンロード時刻'),
  'email_url_file_downloaded_status?': type("'downloaded' | 'undownloaded' | null").describe(
    'URL共有で送付された送付先のメールのダウンロードステータス',
  ),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
})

export type PurchaseOrderIndexResponsePurchaseOrders =
  typeof PurchaseOrderIndexResponsePurchaseOrdersSchema.infer

export const PurchaseOrderIndexResponseSchema = type({
  purchase_orders: type(PurchaseOrderIndexResponsePurchaseOrdersSchema).array(),
})

export type PurchaseOrderIndexResponse = typeof PurchaseOrderIndexResponseSchema.infer

export const PurchaseOrderRequestLinesSchema = type({
  'type?': type("'item' | 'text'").describe(
    '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string')
    .and(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)
    .describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10').describe('税率（%）（帳票の税額計算に用います。）'),
  'reduced_tax_rate?': type('boolean').describe(
    '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
  ),
  'withholding?': type('boolean').describe('源泉徴収対象'),
  'account_item_id?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '勘定科目ID（取引登録の下書き保存で利用されます。）',
  ),
  'tax_code?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    '税区分コード（取引登録の下書き保存で利用されます。）',
  ),
  'item_id?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '品目ID（取引登録の下書き保存で利用されます。）',
  ),
  'section_id?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
  ),
  'tag_ids?': 'number.integer[]',
  'segment_1_tag_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    ),
  'segment_2_tag_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    ),
  'segment_3_tag_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    ),
})

export type PurchaseOrderRequestLines = typeof PurchaseOrderRequestLinesSchema.infer

export const PurchaseOrderRequestSchema = type({
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）'),
  'purchase_order_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '発注書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    ),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647').describe('枝番'),
  purchase_order_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('発注日'),
  'issue_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe(
      '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、発注日が補完されます。',
    ),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  tax_entry_method: type("'in' | 'out'").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  tax_fraction: type("'omit' | 'round_up' | 'round'").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  withholding_tax_entry_method: type("'in' | 'out'").describe(
    '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  ),
  'purchase_order_note?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('発注書備考'),
  'collects_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('支払予定日\n- 発注日（purchase_order_date）以降の日付を指定してください。'),
  'delivery_deadline?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('納品期限'),
  'delivery_location?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('納品場所'),
  'payment_condition?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('支払条件'),
  'memo?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  'partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    ),
  'partner_code?': type('string').describe(
    "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
  ),
  partner_title: type("'御中' | '様' | '(空白)' | '（空白）'").describe(
    '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
  ),
  'partner_address_zipcode?': type('string')
    .and(/^[0-9]{3}-?[0-9]{4}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    ),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    ),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    ),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    ),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    ),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    ),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者(デフォルトは表示ユーザー名が補完されます)'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社名を上書きする場合に指定します。'),
  'company_description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社説明を上書きする場合に指定します。'),
  lines: type(PurchaseOrderRequestLinesSchema).array().describe('発注書の明細行'),
})

export type PurchaseOrderRequest = typeof PurchaseOrderRequestSchema.infer

export const PurchaseOrderResponsePurchaseOrderTemplateSchema = type({
  'title?': type('string').describe('発注書タイトル'),
  'invoice_registration_number?': type('string').describe(
    'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
  ),
  'company_name?': type('string').describe('自社名'),
  'company_description?': type('string').describe('自社情報'),
  'message?': type('string').describe('メッセージ'),
}).describe('帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）')

export type PurchaseOrderResponsePurchaseOrderTemplate =
  typeof PurchaseOrderResponsePurchaseOrderTemplateSchema.infer

export const PurchaseOrderResponsePurchaseOrderLinesSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('明細行ID'),
  type: type("'item' | 'text'").describe(
    '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999 | null').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string | null').describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10 | null').describe('税率（%）'),
  'reduced_tax_rate?': type('boolean').describe('軽減税率対象（true: 対象、 false: 対象外）'),
  withholding: type('boolean').describe('源泉徴収対象'),
  'amount_excluding_tax?': type('number | null').describe('税別金額'),
  'account_item_id?': type('number.integer >= 1 & number.integer <= 2147483647 | null').describe(
    '勘定科目ID',
  ),
  'tax_code?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
    '税区分コード',
  ),
  'item_id?': type('number.integer >= 1 & number.integer <= 2147483647 | null').describe('品目ID'),
  'section_id?': type('number.integer >= 1 & number.integer <= 2147483647 | null').describe(
    '部門ID',
  ),
  'tag_ids?': 'number.integer[]',
  'segment_1_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('セグメント１ID'),
  'segment_2_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('セグメント２ID'),
  'segment_3_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('セグメント３ID'),
})

export type PurchaseOrderResponsePurchaseOrderLines =
  typeof PurchaseOrderResponsePurchaseOrderLinesSchema.infer

export const PurchaseOrderResponsePurchaseOrderSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('発注書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  purchase_order_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('発注書番号'),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe('枝番'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  'template_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('帳票テンプレート名'),
  purchase_order_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('発注日'),
  'issue_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('発生日'),
  purchase_order_note: type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('発注書備考'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  deal_status: type("'registered' | 'unregistered'").describe(
    '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  ),
  'deal_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
  'tax_entry_method?': type("'in' | 'out' | null").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  'tax_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'withholding_tax_entry_method?': type("'in' | 'out' | null").describe(
    '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  ),
  total_amount: type('number').describe('合計金額'),
  created_at: type('string')
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('作成日時'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  'amount_including_tax_10?': type('number | null').describe('10%対象 税込'),
  'amount_excluding_tax_10?': type('number | null').describe('10%対象 税抜'),
  'amount_tax_10?': type('number | null').describe('10%対象 消費税'),
  'amount_including_tax_8?': type('number | null').describe('8%対象 税込'),
  'amount_excluding_tax_8?': type('number | null').describe('8%対象 税抜'),
  'amount_tax_8?': type('number | null').describe('8%対象 消費税'),
  'amount_including_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税込'),
  'amount_excluding_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税抜'),
  'amount_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 消費税'),
  'amount_including_tax_0?': type('number | null').describe('0%対象 税込'),
  'amount_excluding_tax_0?': type('number | null').describe('0%対象 税抜'),
  'amount_tax_0?': type('number | null').describe('0%対象 消費税'),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_title?': type("'御中' | '様' | '(空白)'").describe(
    '敬称（御中、様、(空白)の3つから選択）',
  ),
  'partner_address_zipcode?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('郵便番号'),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 市区町村・番地'),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 建物名・部屋番号など'),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先部署'),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者名'),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者名'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社名'),
  'company_description?': type('string').describe('自社情報'),
  'template?': PurchaseOrderResponsePurchaseOrderTemplateSchema,
  lines: type(PurchaseOrderResponsePurchaseOrderLinesSchema).array().describe('発注書の明細行'),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
})

export type PurchaseOrderResponsePurchaseOrder =
  typeof PurchaseOrderResponsePurchaseOrderSchema.infer

export const PurchaseOrderResponseSchema = type({
  purchase_order: PurchaseOrderResponsePurchaseOrderSchema,
})

export type PurchaseOrderResponse = typeof PurchaseOrderResponseSchema.infer

export const PurchaseOrderShowResponsePurchaseOrderLinesSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('明細行ID'),
  type: type("'item' | 'text'").describe(
    '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999 | null').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string | null').describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10 | null').describe('税率（%）'),
  'reduced_tax_rate?': type('boolean').describe('軽減税率対象（true: 対象、 false: 対象外）'),
  withholding: type('boolean').describe('源泉徴収対象'),
  'amount_excluding_tax?': type('number | null').describe('税別金額'),
})

export type PurchaseOrderShowResponsePurchaseOrderLines =
  typeof PurchaseOrderShowResponsePurchaseOrderLinesSchema.infer

export const PurchaseOrderShowResponsePurchaseOrderSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('発注書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  purchase_order_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('発注書番号'),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe('枝番'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  'template_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('帳票テンプレート名'),
  purchase_order_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('発注日'),
  'issue_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('発生日'),
  purchase_order_note: type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('発注書備考'),
  'order_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('発注日'),
  'delivery_deadline?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('納品期限'),
  'delivery_location?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  )
    .or('null')
    .describe('納品場所'),
  'payment_condition?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  )
    .or('null')
    .describe('支払条件'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  deal_status: type("'registered' | 'unregistered'").describe(
    '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  ),
  'deal_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
  'tax_entry_method?': type("'in' | 'out' | null").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  'tax_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'withholding_tax_entry_method?': type("'in' | 'out' | null").describe(
    '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  ),
  total_amount: type('number').describe('合計金額'),
  created_at: type('string')
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('作成日時'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  'amount_including_tax_10?': type('number | null').describe('10%対象 税込'),
  'amount_excluding_tax_10?': type('number | null').describe('10%対象 税抜'),
  'amount_tax_10?': type('number | null').describe('10%対象 消費税'),
  'amount_including_tax_8?': type('number | null').describe('8%対象 税込'),
  'amount_excluding_tax_8?': type('number | null').describe('8%対象 税抜'),
  'amount_tax_8?': type('number | null').describe('8%対象 消費税'),
  'amount_including_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税込'),
  'amount_excluding_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税抜'),
  'amount_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 消費税'),
  'amount_including_tax_0?': type('number | null').describe('0%対象 税込'),
  'amount_excluding_tax_0?': type('number | null').describe('0%対象 税抜'),
  'amount_tax_0?': type('number | null').describe('0%対象 消費税'),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_title?': type("'御中' | '様' | '(空白)'").describe(
    '敬称（御中、様、(空白)の3つから選択）',
  ),
  'partner_address_zipcode?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('郵便番号'),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 市区町村・番地'),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 建物名・部屋番号など'),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先部署'),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者名'),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者名'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    ),
  'company_description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    ),
  'template?': PurchaseOrderResponsePurchaseOrderTemplateSchema,
  lines: type(PurchaseOrderShowResponsePurchaseOrderLinesSchema).array().describe('発注書の明細行'),
  'email_url_file_downloaded_at?': type(
    type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  )
    .or('null')
    .describe('URL共有で送付された送付先のメールのダウンロード時刻'),
  'email_url_file_downloaded_status?': type("'downloaded' | 'undownloaded' | null").describe(
    'URL共有で送付された送付先のメールのダウンロードステータス',
  ),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
})

export type PurchaseOrderShowResponsePurchaseOrder =
  typeof PurchaseOrderShowResponsePurchaseOrderSchema.infer

export const PurchaseOrderShowResponseSchema = type({
  purchase_order: PurchaseOrderShowResponsePurchaseOrderSchema,
})

export type PurchaseOrderShowResponse = typeof PurchaseOrderShowResponseSchema.infer

export const QuotationCancelStatusResponseSchema = type({
  quotation: type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      )
      .describe('見積書ID'),
    cancel_status: type("'canceled' | 'uncanceled'").describe(
      '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
    ),
  }),
})

export type QuotationCancelStatusResponse = typeof QuotationCancelStatusResponseSchema.infer

export const QuotationIndexResponseQuotationsSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('見積書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  quotation_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('見積書番号'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  quotation_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('見積日'),
  'expiration_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('有効期限'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  total_amount: type('number').describe('合計金額'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者 (デフォルト: 表示ユーザー名)'),
  'email_url_file_downloaded_at?': type(
    type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  )
    .or('null')
    .describe('URL共有で送付された送付先のメールのダウンロード時刻'),
  'email_url_file_downloaded_status?': type("'downloaded' | 'undownloaded' | null").describe(
    'URL共有で送付された送付先のメールのダウンロードステータス',
  ),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
  'sales_management_origin?': type('boolean').describe('freee販売から作成された帳票かどうか'),
})

export type QuotationIndexResponseQuotations = typeof QuotationIndexResponseQuotationsSchema.infer

export const QuotationIndexResponseSchema = type({
  quotations: type(QuotationIndexResponseQuotationsSchema).array(),
})

export type QuotationIndexResponse = typeof QuotationIndexResponseSchema.infer

export const QuotationRequestLinesSchema = type({
  'type?': type("'item' | 'text'").describe(
    '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string')
    .and(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)
    .describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10').describe('税率（%）（帳票の税率計算に用います。）'),
  'reduced_tax_rate?': type('boolean').describe(
    '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
  ),
  'withholding?': type('boolean').describe('源泉徴収対象'),
})

export type QuotationRequestLines = typeof QuotationRequestLinesSchema.infer

export const QuotationRequestSchema = type({
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）'),
  'quotation_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '見積書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    ),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647').describe('枝番'),
  quotation_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('見積日'),
  'expiration_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('有効期限'),
  'delivery_deadline?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('納品期限'),
  'delivery_location?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('納品場所'),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  tax_entry_method: type("'in' | 'out'").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  tax_fraction: type("'omit' | 'round_up' | 'round'").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  withholding_tax_entry_method: type("'in' | 'out'").describe(
    '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  ),
  'quotation_note?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('備考'),
  'memo?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  'partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    ),
  'partner_code?': type('string').describe(
    "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
  ),
  partner_title: type("'御中' | '様' | '(空白)' | '（空白）'").describe(
    '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
  ),
  'partner_address_zipcode?': type('string')
    .and(/^[0-9]{3}-?[0-9]{4}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    ),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    ),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    ),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    ),
  'partner_contact_email_cc?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    ),
  'partner_contact_email_to?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    ),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    ),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    ),
  'partner_sending_method?': type("'email' | 'posting' | 'email_and_posting' | null").describe(
    '取引先への送付方法\n- 一括送付時に取引先マスタに登録された送付方法以外を利用したい場合に指定します。\n- 入力がない場合、取引先マスタに登録された送付方法で一括送付を行います。',
  ),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者(デフォルトは操作者の表示ユーザー名が補完されます)'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社名を上書きする場合に指定します。'),
  'company_description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社説明を上書きする場合に指定します。。'),
  lines: type(QuotationRequestLinesSchema).array().describe('見積書の明細行'),
})

export type QuotationRequest = typeof QuotationRequestSchema.infer

export const QuotationResponseQuotationTemplateSchema = type({
  'title?': type('string').describe('見積書タイトル'),
  'company_name?': type('string').describe('自社名'),
  'company_description?': type('string').describe('自社情報'),
  'message?': type('string').describe('メッセージ'),
}).describe('帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）')

export type QuotationResponseQuotationTemplate =
  typeof QuotationResponseQuotationTemplateSchema.infer

export const QuotationResponseQuotationLinesSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('明細行ID'),
  type: type("'item' | 'text'").describe('明細の種類\n- item: 品目行\n- text: テキスト行'),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999 | null').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string | null').describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10 | null').describe('税率（%）'),
  'reduced_tax_rate?': type('boolean').describe('軽減税率対象（true: 対象、 false: 対象外）'),
  withholding: type('boolean').describe('源泉徴収対象'),
  'amount_excluding_tax?': type('number | null').describe('税別金額'),
})

export type QuotationResponseQuotationLines = typeof QuotationResponseQuotationLinesSchema.infer

export const QuotationResponseQuotationSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('見積書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  quotation_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('見積書番号'),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe('枝番'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  'template_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('帳票テンプレート名'),
  quotation_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('見積日'),
  'expiration_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('有効期限'),
  delivery_deadline: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('納品期限'),
  delivery_location: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('納品場所'),
  quotation_note: type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('備考'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  'tax_entry_method?': type("'in' | 'out' | null").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  'tax_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'withholding_tax_entry_method?': type("'in' | 'out' | null").describe(
    '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  ),
  total_amount: type('number').describe('合計金額'),
  created_at: type('string')
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('作成日時'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  'amount_including_tax_10?': type('number | null').describe('10%対象 税込'),
  'amount_excluding_tax_10?': type('number | null').describe('10%対象 税抜'),
  'amount_tax_10?': type('number | null').describe('10%対象 消費税'),
  'amount_including_tax_8?': type('number | null').describe('8%対象 税込'),
  'amount_excluding_tax_8?': type('number | null').describe('8%対象 税抜'),
  'amount_tax_8?': type('number | null').describe('8%対象 消費税'),
  'amount_including_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税込'),
  'amount_excluding_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税抜'),
  'amount_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 消費税'),
  'amount_including_tax_0?': type('number | null').describe('0%対象 税込'),
  'amount_excluding_tax_0?': type('number | null').describe('0%対象 税抜'),
  'amount_tax_0?': type('number | null').describe('0%対象 消費税'),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_title?': type("'御中' | '様' | '(空白)'").describe(
    '敬称（御中、様、(空白)の3つから選択）',
  ),
  'partner_address_zipcode?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('郵便番号'),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 市区町村・番地'),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 建物名・部屋番号など'),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先部署'),
  'partner_contact_email_cc?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者メールアドレス（CC）'),
  'partner_contact_email_to?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者メールアドレス（TO）'),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者名'),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'partner_sending_method?': type("'email' | 'posting' | 'email_and_posting' | null").describe(
    '取引先への送付方法',
  ),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者名'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社名'),
  'company_description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社情報'),
  'template?': QuotationResponseQuotationTemplateSchema,
  lines: type(QuotationResponseQuotationLinesSchema).array().describe('見積書の明細行'),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
})

export type QuotationResponseQuotation = typeof QuotationResponseQuotationSchema.infer

export const QuotationResponseSchema = type({ quotation: QuotationResponseQuotationSchema })

export type QuotationResponse = typeof QuotationResponseSchema.infer

export const QuotationShowResponseQuotationLinesSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('明細行ID'),
  type: type("'item' | 'text'").describe(
    '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999 | null').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string | null').describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10 | null').describe('税率（%）'),
  'reduced_tax_rate?': type('boolean').describe('軽減税率対象（true: 対象、 false: 対象外）'),
  withholding: type('boolean').describe('源泉徴収対象'),
  'amount_excluding_tax?': type('number | null').describe('税別金額'),
})

export type QuotationShowResponseQuotationLines =
  typeof QuotationShowResponseQuotationLinesSchema.infer

export const QuotationShowResponseQuotationSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('見積書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  quotation_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('見積書番号'),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe('枝番'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  'template_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('帳票テンプレート名'),
  quotation_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('見積日'),
  'expiration_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('有効期限'),
  delivery_deadline: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('納品期限'),
  delivery_location: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('納品場所'),
  quotation_note: type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('備考'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  'tax_entry_method?': type("'in' | 'out' | null").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  'tax_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'withholding_tax_entry_method?': type("'in' | 'out' | null").describe(
    '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  ),
  total_amount: type('number').describe('合計金額'),
  created_at: type('string')
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('作成日時'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  'amount_including_tax_10?': type('number | null').describe('10%対象 税込'),
  'amount_excluding_tax_10?': type('number | null').describe('10%対象 税抜'),
  'amount_tax_10?': type('number | null').describe('10%対象 消費税'),
  'amount_including_tax_8?': type('number | null').describe('8%対象 税込'),
  'amount_excluding_tax_8?': type('number | null').describe('8%対象 税抜'),
  'amount_tax_8?': type('number | null').describe('8%対象 消費税'),
  'amount_including_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税込'),
  'amount_excluding_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税抜'),
  'amount_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 消費税'),
  'amount_including_tax_0?': type('number | null').describe('0%対象 税込'),
  'amount_excluding_tax_0?': type('number | null').describe('0%対象 税抜'),
  'amount_tax_0?': type('number | null').describe('0%対象 消費税'),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_title?': type("'御中' | '様' | '(空白)'").describe(
    '敬称（御中、様、(空白)の3つから選択）',
  ),
  'partner_address_zipcode?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('郵便番号'),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 市区町村・番地'),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 建物名・部屋番号など'),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先部署'),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者名'),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者名'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    ),
  'company_description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    ),
  'template?': QuotationResponseQuotationTemplateSchema,
  lines: type(QuotationShowResponseQuotationLinesSchema).array().describe('見積書の明細行'),
  'email_url_file_downloaded_at?': type(
    type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  )
    .or('null')
    .describe('URL共有で送付された送付先のメールのダウンロード時刻'),
  'email_url_file_downloaded_status?': type("'downloaded' | 'undownloaded' | null").describe(
    'URL共有で送付された送付先のメールのダウンロードステータス',
  ),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
  'sales_management_origin?': type('boolean').describe('freee販売から作成された帳票かどうか'),
})

export type QuotationShowResponseQuotation = typeof QuotationShowResponseQuotationSchema.infer

export const QuotationShowResponseSchema = type({ quotation: QuotationShowResponseQuotationSchema })

export type QuotationShowResponse = typeof QuotationShowResponseSchema.infer

export const ReceiptCancelStatusResponseSchema = type({
  receipt: type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      )
      .describe('領収書ID'),
    cancel_status: type("'canceled' | 'uncanceled'").describe(
      '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
    ),
  }),
})

export type ReceiptCancelStatusResponse = typeof ReceiptCancelStatusResponseSchema.infer

export const ReceiptIndexResponseReceiptsSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('領収書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  receipt_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('領収書番号'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  receipt_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('領収日'),
  'issue_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('発生日'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  payment_status: type("'settled' | 'unsettled'").describe(
    '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  deal_status: type("'registered' | 'unregistered'").describe(
    '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  ),
  'deal_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
  total_amount: type('number').describe('合計金額'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者 (デフォルト: 表示ユーザー名)'),
  'email_url_file_downloaded_at?': type(
    type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  )
    .or('null')
    .describe('URL共有で送付された送付先のメールのダウンロード時刻'),
  'email_url_file_downloaded_status?': type("'downloaded' | 'undownloaded' | null").describe(
    'URL共有で送付された送付先のメールのダウンロードステータス',
  ),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
})

export type ReceiptIndexResponseReceipts = typeof ReceiptIndexResponseReceiptsSchema.infer

export const ReceiptIndexResponseSchema = type({
  receipts: type(ReceiptIndexResponseReceiptsSchema).array(),
})

export type ReceiptIndexResponse = typeof ReceiptIndexResponseSchema.infer

export const ReceiptRequestLinesSchema = type({
  'type?': type("'item' | 'text'").describe(
    '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string')
    .and(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)
    .describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10').describe('税率（%）（帳票の税額計算に用います。）'),
  'reduced_tax_rate?': type('boolean').describe(
    '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
  ),
  'withholding?': type('boolean').describe('源泉徴収対象'),
  'account_item_id?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '勘定科目ID（取引登録の下書き保存で利用されます。）',
  ),
  'tax_code?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    '税区分コード（取引登録の下書き保存で利用されます。）',
  ),
  'item_id?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '品目ID（取引登録の下書き保存で利用されます。）',
  ),
  'section_id?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
  ),
  'tag_ids?': 'number.integer[]',
  'segment_1_tag_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    ),
  'segment_2_tag_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    ),
  'segment_3_tag_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    ),
})

export type ReceiptRequestLines = typeof ReceiptRequestLinesSchema.infer

export const ReceiptRequestSchema = type({
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）'),
  'receipt_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '領収書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    ),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647').describe('枝番'),
  receipt_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('領収日'),
  'issue_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe(
      '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、領収日が補完されます。',
    ),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  tax_entry_method: type("'in' | 'out'").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  tax_fraction: type("'omit' | 'round_up' | 'round'").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  withholding_tax_entry_method: type("'in' | 'out'").describe(
    '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  ),
  'receipt_note?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('備考'),
  'memo?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  'partner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe(
      "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    ),
  'partner_code?': type('string').describe(
    "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
  ),
  partner_title: type("'御中' | '様' | '(空白)' | '（空白）'").describe(
    '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
  ),
  'partner_address_zipcode?': type('string')
    .and(/^[0-9]{3}-?[0-9]{4}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    ),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    ),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    ),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    ),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    ),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    ),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者(デフォルトは表示ユーザー名が補完されます)'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社名を上書きする場合に指定します。'),
  'company_description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社説明を上書きする場合に指定します。'),
  lines: type(ReceiptRequestLinesSchema).array().describe('領収書の明細行'),
})

export type ReceiptRequest = typeof ReceiptRequestSchema.infer

export const ReceiptResponseReceiptTemplateSchema = type({
  'title?': type('string').describe('領収書タイトル'),
  'invoice_registration_number?': type('string').describe(
    'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
  ),
  'company_name?': type('string').describe('自社名'),
  'company_description?': type('string').describe('自社情報'),
  'message?': type('string').describe('メッセージ'),
}).describe('帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）')

export type ReceiptResponseReceiptTemplate = typeof ReceiptResponseReceiptTemplateSchema.infer

export const ReceiptResponseReceiptLinesSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('明細行ID'),
  type: type("'item' | 'text'").describe(
    '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999 | null').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string | null').describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10 | null').describe('税率（%）'),
  'reduced_tax_rate?': type('boolean').describe('軽減税率対象（true: 対象、 false: 対象外）'),
  withholding: type('boolean').describe('源泉徴収対象'),
  'amount_excluding_tax?': type('number | null').describe('税別金額'),
  'account_item_id?': type('number.integer >= 1 & number.integer <= 2147483647 | null').describe(
    '勘定科目ID',
  ),
  'tax_code?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
    '税区分コード',
  ),
  'item_id?': type('number.integer >= 1 & number.integer <= 2147483647 | null').describe('品目ID'),
  'section_id?': type('number.integer >= 1 & number.integer <= 2147483647 | null').describe(
    '部門ID',
  ),
  'tag_ids?': 'number.integer[]',
  'segment_1_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('セグメント１ID'),
  'segment_2_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('セグメント２ID'),
  'segment_3_tag_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('セグメント３ID'),
})

export type ReceiptResponseReceiptLines = typeof ReceiptResponseReceiptLinesSchema.infer

export const ReceiptResponseReceiptSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('領収書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  receipt_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('領収書番号'),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe('枝番'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  'template_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('帳票テンプレート名'),
  receipt_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('領収日'),
  'issue_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('発生日'),
  receipt_note: type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('備考'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  payment_status: type("'settled' | 'unsettled'").describe(
    '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  deal_status: type("'registered' | 'unregistered'").describe(
    '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  ),
  'deal_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
  'tax_entry_method?': type("'in' | 'out' | null").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  'tax_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'withholding_tax_entry_method?': type("'in' | 'out' | null").describe(
    '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  ),
  total_amount: type('number').describe('合計金額'),
  created_at: type('string')
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('作成日時'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  'amount_including_tax_10?': type('number | null').describe('10%対象 税込'),
  'amount_excluding_tax_10?': type('number | null').describe('10%対象 税抜'),
  'amount_tax_10?': type('number | null').describe('10%対象 消費税'),
  'amount_including_tax_8?': type('number | null').describe('8%対象 税込'),
  'amount_excluding_tax_8?': type('number | null').describe('8%対象 税抜'),
  'amount_tax_8?': type('number | null').describe('8%対象 消費税'),
  'amount_including_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税込'),
  'amount_excluding_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税抜'),
  'amount_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 消費税'),
  'amount_including_tax_0?': type('number | null').describe('0%対象 税込'),
  'amount_excluding_tax_0?': type('number | null').describe('0%対象 税抜'),
  'amount_tax_0?': type('number | null').describe('0%対象 消費税'),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_title?': type("'御中' | '様' | '(空白)'").describe(
    '敬称（御中、様、(空白)の3つから選択）',
  ),
  'partner_address_zipcode?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('郵便番号'),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 市区町村・番地'),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 建物名・部屋番号など'),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先部署'),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者名'),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者名'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社名'),
  'company_description?': type('string').describe('自社情報'),
  'template?': ReceiptResponseReceiptTemplateSchema,
  lines: type(ReceiptResponseReceiptLinesSchema).array().describe('領収書の明細行'),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
})

export type ReceiptResponseReceipt = typeof ReceiptResponseReceiptSchema.infer

export const ReceiptResponseSchema = type({ receipt: ReceiptResponseReceiptSchema })

export type ReceiptResponse = typeof ReceiptResponseSchema.infer

export const ReceiptShowResponseReceiptLinesSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('明細行ID'),
  type: type("'item' | 'text'").describe(
    '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('摘要（品名）'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('明細の単位名'),
  'quantity?': type('number >= -99999999.999 & number <= 99999999.999 | null').describe(
    '明細の数量 (整数部は8桁まで、小数部は3桁まで)',
  ),
  'unit_price?': type('string | null').describe('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
  'tax_rate?': type('0 | 8 | 10 | null').describe('税率（%）'),
  'reduced_tax_rate?': type('boolean').describe('軽減税率対象（true: 対象、 false: 対象外）'),
  withholding: type('boolean').describe('源泉徴収対象'),
  'amount_excluding_tax?': type('number | null').describe('税別金額'),
})

export type ReceiptShowResponseReceiptLines = typeof ReceiptShowResponseReceiptLinesSchema.infer

export const ReceiptShowResponseReceiptSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('領収書ID'),
  company_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('事業所ID'),
  receipt_number: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('領収書番号'),
  'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe('枝番'),
  subject: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('件名'),
  'template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('帳票テンプレートID'),
  'template_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('帳票テンプレート名'),
  receipt_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .describe('領収日'),
  'issue_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  )
    .or('null')
    .describe('発生日'),
  receipt_note: type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('備考'),
  memo: type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('社内メモ'),
  sending_status: type("'sent' | 'unsent'").describe(
    '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  ),
  payment_status: type("'settled' | 'unsettled'").describe(
    '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
  ),
  cancel_status: type("'canceled' | 'uncanceled'").describe(
    '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  ),
  deal_status: type("'registered' | 'unregistered'").describe(
    '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  ),
  'deal_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow(
        (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
      ),
  )
    .or('null')
    .describe('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
  'tax_entry_method?': type("'in' | 'out' | null").describe(
    '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  ),
  'tax_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
    '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  ),
  'withholding_tax_entry_method?': type("'in' | 'out' | null").describe(
    '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  ),
  total_amount: type('number').describe('合計金額'),
  created_at: type('string')
    .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .describe('作成日時'),
  'amount_withholding_tax?': type('number | null').describe('源泉所得税'),
  amount_including_tax: type('number').describe('税込金額'),
  amount_excluding_tax: type('number').describe('小計（税別）'),
  amount_tax: type('number').describe('消費税額'),
  'amount_including_tax_10?': type('number | null').describe('10%対象 税込'),
  'amount_excluding_tax_10?': type('number | null').describe('10%対象 税抜'),
  'amount_tax_10?': type('number | null').describe('10%対象 消費税'),
  'amount_including_tax_8?': type('number | null').describe('8%対象 税込'),
  'amount_excluding_tax_8?': type('number | null').describe('8%対象 税抜'),
  'amount_tax_8?': type('number | null').describe('8%対象 消費税'),
  'amount_including_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税込'),
  'amount_excluding_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 税抜'),
  'amount_tax_8_reduced?': type('number | null').describe('軽減税率8%対象 消費税'),
  'amount_including_tax_0?': type('number | null').describe('0%対象 税込'),
  'amount_excluding_tax_0?': type('number | null').describe('0%対象 税抜'),
  'amount_tax_0?': type('number | null').describe('0%対象 消費税'),
  partner_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
    )
    .describe('取引先ID'),
  'partner_code?': type('string | null').describe('取引先コード'),
  'partner_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    ),
  'partner_title?': type("'御中' | '様' | '(空白)'").describe(
    '敬称（御中、様、(空白)の3つから選択）',
  ),
  'partner_address_zipcode?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('郵便番号'),
  'partner_address_prefecture_code?': type('number.integer >= -1 & number.integer <= 46').describe(
    '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
  ),
  'partner_address_street_name1?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 市区町村・番地'),
  'partner_address_street_name2?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先 建物名・部屋番号など'),
  'partner_contact_department?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先部署'),
  'partner_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先担当者名'),
  'partner_display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('取引先宛名\n- 帳票の宛名に利用されます。'),
  'company_contact_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('自社担当者名'),
  'company_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    ),
  'company_description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    ),
  'template?': ReceiptResponseReceiptTemplateSchema,
  lines: type(ReceiptShowResponseReceiptLinesSchema).array().describe('領収書の明細行'),
  'email_url_file_downloaded_at?': type(
    type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  )
    .or('null')
    .describe('URL共有で送付された送付先のメールのダウンロード時刻'),
  'email_url_file_downloaded_status?': type("'downloaded' | 'undownloaded' | null").describe(
    'URL共有で送付された送付先のメールのダウンロードステータス',
  ),
  report_url: type('string.url').describe('帳票詳細ページのURL'),
})

export type ReceiptShowResponseReceipt = typeof ReceiptShowResponseReceiptSchema.infer

export const ReceiptShowResponseSchema = type({ receipt: ReceiptShowResponseReceiptSchema })

export type ReceiptShowResponse = typeof ReceiptShowResponseSchema.infer

export const TemplateIndexResponseTemplatesSchema = type({
  id: type('number.integer >= 1 & number.integer <= 2147483647').describe('帳票テンプレートID'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('帳票テンプレート名'),
})

export type TemplateIndexResponseTemplates = typeof TemplateIndexResponseTemplatesSchema.infer

export const TemplateIndexResponseSchema = type({
  templates: type(TemplateIndexResponseTemplatesSchema).array(),
})

export type TemplateIndexResponse = typeof TemplateIndexResponseSchema.infer

export const AccessDeniedErrorSchema = type({
  'error?': 'string',
  'message?': 'string',
  'code?': 'string',
})

export type AccessDeniedError = typeof AccessDeniedErrorSchema.infer

export const BadRequestErrorsSchema = type({ 'type?': 'string', 'messages?': 'string[]' })

export type BadRequestErrors = typeof BadRequestErrorsSchema.infer

export const BadRequestSchema = type({
  'status_code?': 'number.integer',
  'errors?': type(BadRequestErrorsSchema).array(),
})

export type BadRequest = typeof BadRequestSchema.infer

export const ForbiddenErrorErrorsSchema = type({ 'type?': 'string', 'messages?': 'string[]' })

export type ForbiddenErrorErrors = typeof ForbiddenErrorErrorsSchema.infer

export const ForbiddenErrorSchema = type({
  'status_code?': 'number.integer',
  'errors?': type(ForbiddenErrorErrorsSchema).array(),
})

export type ForbiddenError = typeof ForbiddenErrorSchema.infer

export const InternalServerErrorErrorsSchema = type({ 'type?': 'string', 'messages?': 'string[]' })

export type InternalServerErrorErrors = typeof InternalServerErrorErrorsSchema.infer

export const InternalServerErrorSchema = type({
  'status_code?': 'number.integer',
  'errors?': type(InternalServerErrorErrorsSchema).array(),
})

export type InternalServerError = typeof InternalServerErrorSchema.infer

export const NotfoundErrorErrorsSchema = type({ 'type?': 'string', 'messages?': 'string[]' })

export type NotfoundErrorErrors = typeof NotfoundErrorErrorsSchema.infer

export const NotfoundErrorSchema = type({
  'status_code?': 'number.integer',
  'errors?': type(NotfoundErrorErrorsSchema).array(),
})

export type NotfoundError = typeof NotfoundErrorSchema.infer

export const UnauthorizedErrorSchema = type({ 'message?': 'string', 'messages?': 'string' })

export type UnauthorizedError = typeof UnauthorizedErrorSchema.infer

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

export const getDeliverySlipsHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'delivery_slip_number?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'partner_ids?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'payment_status?': "'settled' | 'unsettled'",
      'deal_status?': "'registered' | 'unregistered'",
      'sending_status?': "'sent' | 'unsent'",
      'cancel_status?': "'canceled' | 'uncanceled'",
      'start_delivery_slip_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_delivery_slip_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
      'sales_management_origin?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': DeliverySlipIndexResponseSchema['~standard'] },
})

export const postDeliverySlipsHandler = defineHandler({
  json: { '~standard': DeliverySlipRequestSchema['~standard'] },
  response: { '~standard': DeliverySlipResponseSchema['~standard'] },
})

export const getDeliverySlipsTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': TemplateIndexResponseSchema['~standard'] },
})

export const getDeliverySlipsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': DeliverySlipShowResponseSchema['~standard'] },
})

export const putDeliverySlipsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': DeliverySlipRequestSchema['~standard'] },
  response: { '~standard': DeliverySlipResponseSchema['~standard'] },
})

export const putDeliverySlipsIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe('事業所ID'),
    })['~standard'],
  },
  response: { '~standard': DeliverySlipCancelStatusResponseSchema['~standard'] },
})

export const putDeliverySlipsIdUncancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe('事業所ID'),
    })['~standard'],
  },
  response: { '~standard': DeliverySlipCancelStatusResponseSchema['~standard'] },
})

export const getInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'invoice_number?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'partner_ids?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'payment_status?': "'settled' | 'unsettled' | 'canceled' | 'unprocessed' | 'failed'",
      'deal_status?': "'registered' | 'unregistered'",
      'sending_status?': "'sent' | 'unsent'",
      'cancel_status?': "'canceled' | 'uncanceled'",
      'start_billing_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_billing_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'start_payment_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_payment_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
      'sales_management_origin?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': InvoiceIndexResponseSchema['~standard'] },
})

export const postInvoicesHandler = defineHandler({
  json: { '~standard': InvoiceRequestSchema['~standard'] },
  response: { '~standard': InvoiceResponseSchema['~standard'] },
})

export const getInvoicesTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': TemplateIndexResponseSchema['~standard'] },
})

export const getInvoicesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': InvoiceShowResponseSchema['~standard'] },
})

export const putInvoicesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': InvoiceRequestSchema['~standard'] },
  response: { '~standard': InvoiceResponseSchema['~standard'] },
})

export const putInvoicesIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe('事業所ID'),
    })['~standard'],
  },
  response: { '~standard': InvoiceCancelStatusResponseSchema['~standard'] },
})

export const putInvoicesIdUncancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe('事業所ID'),
    })['~standard'],
  },
  response: { '~standard': InvoiceCancelStatusResponseSchema['~standard'] },
})

export const getPaymentNoticesHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'payment_notice_number?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'partner_ids?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'sending_status?': "'sent' | 'unsent'",
      'cancel_status?': "'canceled' | 'uncanceled'",
      'start_payment_notice_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_payment_notice_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'start_collects_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_collects_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaymentNoticeIndexResponseSchema['~standard'] },
})

export const postPaymentNoticesHandler = defineHandler({
  json: { '~standard': PaymentNoticeRequestSchema['~standard'] },
  response: { '~standard': PaymentNoticeResponseSchema['~standard'] },
})

export const getPaymentNoticesTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': TemplateIndexResponseSchema['~standard'] },
})

export const getPaymentNoticesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': PaymentNoticeShowResponseSchema['~standard'] },
})

export const putPaymentNoticesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': PaymentNoticeRequestSchema['~standard'] },
  response: { '~standard': PaymentNoticeResponseSchema['~standard'] },
})

export const putPaymentNoticesIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe('事業所ID'),
    })['~standard'],
  },
  response: { '~standard': PaymentNoticeCancelStatusResponseSchema['~standard'] },
})

export const putPaymentNoticesIdUncancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe('事業所ID'),
    })['~standard'],
  },
  response: { '~standard': PaymentNoticeCancelStatusResponseSchema['~standard'] },
})

export const getPurchaseOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'purchase_order_number?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'partner_ids?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'deal_status?': "'registered' | 'unregistered'",
      'sending_status?': "'sent' | 'unsent'",
      'cancel_status?': "'canceled' | 'uncanceled'",
      'payment_status?': "'settled' | 'unsettled'",
      'start_purchase_order_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_purchase_order_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'start_collects_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_collects_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PurchaseOrderIndexResponseSchema['~standard'] },
})

export const postPurchaseOrdersHandler = defineHandler({
  json: { '~standard': PurchaseOrderRequestSchema['~standard'] },
  response: { '~standard': PurchaseOrderResponseSchema['~standard'] },
})

export const getPurchaseOrdersTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': TemplateIndexResponseSchema['~standard'] },
})

export const getPurchaseOrdersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': PurchaseOrderShowResponseSchema['~standard'] },
})

export const putPurchaseOrdersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': PurchaseOrderRequestSchema['~standard'] },
  response: { '~standard': PurchaseOrderResponseSchema['~standard'] },
})

export const putPurchaseOrdersIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe('事業所ID'),
    })['~standard'],
  },
  response: { '~standard': PurchaseOrderCancelStatusResponseSchema['~standard'] },
})

export const putPurchaseOrdersIdUncancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe('事業所ID'),
    })['~standard'],
  },
  response: { '~standard': PurchaseOrderCancelStatusResponseSchema['~standard'] },
})

export const getQuotationsHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'quotation_number?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'partner_ids?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'sending_status?': "'sent' | 'unsent'",
      'cancel_status?': "'canceled' | 'uncanceled'",
      'start_quotation_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_quotation_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'start_expiration_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_expiration_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
      'sales_management_origin?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': QuotationIndexResponseSchema['~standard'] },
})

export const postQuotationsHandler = defineHandler({
  json: { '~standard': QuotationRequestSchema['~standard'] },
  response: { '~standard': QuotationResponseSchema['~standard'] },
})

export const getQuotationsTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': TemplateIndexResponseSchema['~standard'] },
})

export const getQuotationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': QuotationShowResponseSchema['~standard'] },
})

export const putQuotationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': QuotationRequestSchema['~standard'] },
  response: { '~standard': QuotationResponseSchema['~standard'] },
})

export const putQuotationsIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe('事業所ID'),
    })['~standard'],
  },
  response: { '~standard': QuotationCancelStatusResponseSchema['~standard'] },
})

export const putQuotationsIdUncancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe('事業所ID'),
    })['~standard'],
  },
  response: { '~standard': QuotationCancelStatusResponseSchema['~standard'] },
})

export const getReceiptsHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'receipt_number?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'partner_ids?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'deal_status?': "'registered' | 'unregistered'",
      'sending_status?': "'sent' | 'unsent'",
      'payment_status?': "'settled' | 'unsettled'",
      'cancel_status?': "'canceled' | 'uncanceled'",
      'start_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ReceiptIndexResponseSchema['~standard'] },
})

export const postReceiptsHandler = defineHandler({
  json: { '~standard': ReceiptRequestSchema['~standard'] },
  response: { '~standard': ReceiptResponseSchema['~standard'] },
})

export const getReceiptsTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': TemplateIndexResponseSchema['~standard'] },
})

export const getReceiptsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
  response: { '~standard': ReceiptShowResponseSchema['~standard'] },
})

export const putReceiptsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ReceiptRequestSchema['~standard'] },
  response: { '~standard': ReceiptResponseSchema['~standard'] },
})

export const putReceiptsIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe('事業所ID'),
    })['~standard'],
  },
  response: { '~standard': ReceiptCancelStatusResponseSchema['~standard'] },
})

export const putReceiptsIdUncancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe('事業所ID'),
    })['~standard'],
  },
  response: { '~standard': ReceiptCancelStatusResponseSchema['~standard'] },
})
