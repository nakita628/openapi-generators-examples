import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DeliverySlipCancelStatusResponseSchema = v.object({
  delivery_slip: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('納品書ID'),
    ),
    cancel_status: v.pipe(
      v.picklist(['canceled', 'uncanceled']),
      v.description('取消状態（canceled: 取消済み、uncanceled: 取消されていない）'),
    ),
  }),
})

export type DeliverySlipCancelStatusResponse = v.InferOutput<
  typeof DeliverySlipCancelStatusResponseSchema
>

export const DeliverySlipIndexResponseDeliverySlipsSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('納品書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  delivery_slip_number: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('納品書番号'),
  ),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  delivery_slip_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('納品日'),
  ),
  issue_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('発生日'),
    ),
  ),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  payment_status: v.pipe(
    v.picklist(['settled', 'unsettled']),
    v.description('決済ステータス（unsettled: 決済待ち, settled: 決済済み）'),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  deal_status: v.pipe(
    v.picklist(['registered', 'unregistered']),
    v.description('取引ステータス（registered: 登録済み、 unregistered: 登録待ち）'),
  ),
  deal_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
    ),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社担当者 (デフォルト: 表示ユーザー名)'),
    ),
  ),
  email_url_file_downloaded_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      ),
      v.description('URL共有で送付された送付先のメールのダウンロード時刻'),
    ),
  ),
  email_url_file_downloaded_status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['downloaded', 'undownloaded'])),
      v.description('URL共有で送付された送付先のメールのダウンロードステータス'),
    ),
  ),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
  sales_management_origin: v.optional(
    v.pipe(v.boolean(), v.description('freee販売から作成された帳票かどうか')),
  ),
})

export type DeliverySlipIndexResponseDeliverySlips = v.InferOutput<
  typeof DeliverySlipIndexResponseDeliverySlipsSchema
>

export const DeliverySlipIndexResponseSchema = v.object({
  delivery_slips: v.array(DeliverySlipIndexResponseDeliverySlipsSchema),
})

export type DeliverySlipIndexResponse = v.InferOutput<typeof DeliverySlipIndexResponseSchema>

export const DeliverySlipRequestLinesSchema = v.object({
  type: v.pipe(
    v.optional(v.picklist(['item', 'text']), 'item'),
    v.description(
      '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('摘要（品名）'),
    ),
  ),
  unit: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('明細の単位名'),
    ),
  ),
  quantity: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999)),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)),
      v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
    ),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.union([v.literal(0), v.literal(8), v.literal(10)]),
      v.description('税率（%）（帳票の税額計算に用います。）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
      ),
    ),
  ),
  withholding: v.optional(v.pipe(v.boolean(), v.description('源泉徴収対象'))),
  account_item_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description('勘定科目ID（取引登録の下書き保存で利用されます。）'),
    ),
  ),
  tax_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('税区分コード（取引登録の下書き保存で利用されます。）'),
    ),
  ),
  item_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description('品目ID（取引登録の下書き保存で利用されます。）'),
    ),
  ),
  section_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description(
        '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
      ),
    ),
  ),
  tag_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
  segment_1_tag_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      ),
    ),
  ),
  segment_2_tag_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      ),
    ),
  ),
  segment_3_tag_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      ),
    ),
  ),
})

export type DeliverySlipRequestLines = v.InferOutput<typeof DeliverySlipRequestLinesSchema>

export const DeliverySlipRequestSchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      ),
    ),
  ),
  delivery_slip_number: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '納品書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
      ),
    ),
  ),
  branch_no: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('枝番'),
    ),
  ),
  delivery_slip_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('納品日'),
  ),
  issue_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
      v.description(
        '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、納品日が補完されます。',
      ),
    ),
  ),
  subject: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)), v.description('件名')),
  ),
  tax_entry_method: v.pipe(
    v.picklist(['in', 'out']),
    v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
  ),
  tax_fraction: v.pipe(
    v.picklist(['omit', 'round_up', 'round']),
    v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  withholding_tax_entry_method: v.pipe(
    v.picklist(['in', 'out']),
    v.description('源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）'),
  ),
  delivery_slip_note: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4000)), v.description('備考')),
  ),
  memo: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
      v.description('社内メモ'),
    ),
  ),
  partner_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      ),
    ),
  ),
  partner_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      ),
    ),
  ),
  partner_title: v.pipe(
    v.picklist(['御中', '様', '(空白)', '（空白）']),
    v.description(
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{3}-?[0-9]{4}$/), v.minCodePoints(1), v.maxCodePoints(10)),
      v.description(
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
      ),
    ),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
      ),
    ),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
      ),
    ),
  ),
  partner_contact_department: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
      ),
    ),
  ),
  partner_contact_email_cc: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
      ),
    ),
  ),
  partner_contact_email_to: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
      ),
    ),
  ),
  partner_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
      ),
    ),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
      ),
    ),
  ),
  partner_sending_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['email', 'posting', 'email_and_posting'])),
      v.description('取引先への送付方法'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社担当者(デフォルトは表示ユーザー名が補完されます)'),
    ),
  ),
  company_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社名を上書きする場合に指定します。'),
    ),
  ),
  company_description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社説明を上書きする場合に指定します。'),
    ),
  ),
  lines: v.pipe(v.array(DeliverySlipRequestLinesSchema), v.description('納品書の明細行')),
})

export type DeliverySlipRequest = v.InferOutput<typeof DeliverySlipRequestSchema>

export const DeliverySlipResponseDeliverySlipTemplateSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(v.string(), v.description('納品書タイトル')),
      invoice_registration_number: v.pipe(
        v.string(),
        v.description(
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
        ),
      ),
      company_name: v.pipe(v.string(), v.description('自社名')),
      company_description: v.pipe(v.string(), v.description('自社情報')),
      message: v.pipe(v.string(), v.description('メッセージ')),
    }),
  ),
  v.description('帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）'),
)

export type DeliverySlipResponseDeliverySlipTemplate = v.InferOutput<
  typeof DeliverySlipResponseDeliverySlipTemplateSchema
>

export const DeliverySlipResponseDeliverySlipLinesSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('明細行ID'),
  ),
  type: v.pipe(
    v.picklist(['item', 'text']),
    v.description(
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
    ),
  ),
  description: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('摘要（品名）')),
  unit: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('明細の単位名'))),
  quantity: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999))),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(v.nullable(v.string()), v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)')),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.nullable(v.union([v.literal(0), v.literal(8), v.literal(10)])),
      v.description('税率（%）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(v.boolean(), v.description('軽減税率対象（true: 対象、 false: 対象外）')),
  ),
  withholding: v.pipe(v.boolean(), v.description('源泉徴収対象')),
  amount_excluding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('税別金額'))),
  account_item_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      v.description('勘定科目ID'),
    ),
  ),
  tax_code: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('税区分コード'),
    ),
  ),
  item_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      v.description('品目ID'),
    ),
  ),
  section_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      v.description('部門ID'),
    ),
  ),
  tag_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
  segment_1_tag_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('セグメント１ID'),
    ),
  ),
  segment_2_tag_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('セグメント２ID'),
    ),
  ),
  segment_3_tag_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('セグメント３ID'),
    ),
  ),
})

export type DeliverySlipResponseDeliverySlipLines = v.InferOutput<
  typeof DeliverySlipResponseDeliverySlipLinesSchema
>

export const DeliverySlipResponseDeliverySlipSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('納品書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  delivery_slip_number: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('納品書番号'),
  ),
  branch_no: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('枝番'),
    ),
  ),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  template_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('帳票テンプレート名')),
  ),
  delivery_slip_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('納品日'),
  ),
  issue_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('発生日'),
    ),
  ),
  payment_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description(
        '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。',
      ),
    ),
  ),
  payment_type: v.optional(
    v.pipe(
      v.picklist(['transfer', 'direct_debit']),
      v.description('入金方法 (振込: transfer, 振替: direct_debit)'),
    ),
  ),
  delivery_slip_note: v.pipe(v.pipe(v.string(), v.maxCodePoints(4000)), v.description('備考')),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  payment_status: v.pipe(
    v.picklist(['settled', 'unsettled']),
    v.description('決済ステータス（unsettled: 決済待ち, settled: 決済済み）'),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  deal_status: v.pipe(
    v.picklist(['registered', 'unregistered']),
    v.description('取引ステータス（registered: 登録済み、 unregistered: 登録待ち）'),
  ),
  deal_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
    ),
  ),
  tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
    ),
  ),
  tax_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  withholding_tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）'),
    ),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  created_at: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    v.description('作成日時'),
  ),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  amount_including_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税込')),
  ),
  amount_excluding_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税抜')),
  ),
  amount_tax_10: v.optional(v.pipe(v.nullable(v.number()), v.description('10%対象 消費税'))),
  amount_including_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税込'))),
  amount_excluding_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税抜'))),
  amount_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 消費税'))),
  amount_including_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税込')),
  ),
  amount_excluding_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税抜')),
  ),
  amount_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 消費税')),
  ),
  amount_including_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税込'))),
  amount_excluding_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税抜'))),
  amount_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 消費税'))),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_title: v.optional(
    v.pipe(
      v.picklist(['御中', '様', '(空白)']),
      v.description('敬称（御中、様、(空白)の3つから選択）'),
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(10)), v.description('郵便番号')),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 市区町村・番地')),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 建物名・部屋番号など')),
  ),
  partner_contact_department: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先部署')),
  ),
  partner_contact_email_cc: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先担当者メールアドレス（CC）'),
    ),
  ),
  partner_contact_email_to: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先担当者メールアドレス（TO）'),
    ),
  ),
  partner_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先担当者名')),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  partner_bank_account: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先口座')),
  ),
  partner_sending_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['email', 'posting', 'email_and_posting'])),
      v.description('取引先への送付方法'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社担当者名')),
  ),
  company_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社名')),
  ),
  company_description: v.optional(v.pipe(v.string(), v.description('自社情報'))),
  template: v.optional(DeliverySlipResponseDeliverySlipTemplateSchema),
  lines: v.pipe(
    v.array(DeliverySlipResponseDeliverySlipLinesSchema),
    v.description('納品書の明細行'),
  ),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
})

export type DeliverySlipResponseDeliverySlip = v.InferOutput<
  typeof DeliverySlipResponseDeliverySlipSchema
>

export const DeliverySlipResponseSchema = v.object({
  delivery_slip: DeliverySlipResponseDeliverySlipSchema,
})

export type DeliverySlipResponse = v.InferOutput<typeof DeliverySlipResponseSchema>

export const DeliverySlipShowResponseDeliverySlipLinesSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('明細行ID'),
  ),
  type: v.pipe(
    v.picklist(['item', 'text']),
    v.description(
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    ),
  ),
  description: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('摘要（品名）')),
  unit: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('明細の単位名'))),
  quantity: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999))),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(v.nullable(v.string()), v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)')),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.nullable(v.union([v.literal(0), v.literal(8), v.literal(10)])),
      v.description('税率（%）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(v.boolean(), v.description('軽減税率対象（true: 対象、 false: 対象外）')),
  ),
  withholding: v.pipe(v.boolean(), v.description('源泉徴収対象')),
  amount_excluding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('税別金額'))),
})

export type DeliverySlipShowResponseDeliverySlipLines = v.InferOutput<
  typeof DeliverySlipShowResponseDeliverySlipLinesSchema
>

export const DeliverySlipShowResponseDeliverySlipSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('納品書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  delivery_slip_number: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('納品書番号'),
  ),
  branch_no: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('枝番'),
    ),
  ),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  template_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('帳票テンプレート名')),
  ),
  delivery_slip_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('納品日'),
  ),
  issue_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('発生日'),
    ),
  ),
  delivery_slip_note: v.pipe(v.pipe(v.string(), v.maxCodePoints(4000)), v.description('備考')),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  payment_status: v.pipe(
    v.picklist(['settled', 'unsettled']),
    v.description('決済ステータス（unsettled: 決済待ち, settled: 決済済み）'),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  deal_status: v.pipe(
    v.picklist(['registered', 'unregistered']),
    v.description('取引ステータス（registered: 登録済み、 unregistered: 登録待ち）'),
  ),
  deal_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
    ),
  ),
  tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
    ),
  ),
  tax_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  withholding_tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）'),
    ),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  created_at: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    v.description('作成日時'),
  ),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  amount_including_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税込')),
  ),
  amount_excluding_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税抜')),
  ),
  amount_tax_10: v.optional(v.pipe(v.nullable(v.number()), v.description('10%対象 消費税'))),
  amount_including_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税込'))),
  amount_excluding_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税抜'))),
  amount_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 消費税'))),
  amount_including_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税込')),
  ),
  amount_excluding_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税抜')),
  ),
  amount_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 消費税')),
  ),
  amount_including_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税込'))),
  amount_excluding_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税抜'))),
  amount_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 消費税'))),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_title: v.optional(
    v.pipe(
      v.picklist(['御中', '様', '(空白)']),
      v.description('敬称（御中、様、(空白)の3つから選択）'),
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(10)), v.description('郵便番号')),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 市区町村・番地')),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 建物名・部屋番号など')),
  ),
  partner_contact_department: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先部署')),
  ),
  partner_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先担当者名')),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社担当者名')),
  ),
  company_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
      ),
    ),
  ),
  company_description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
      ),
    ),
  ),
  template: v.optional(DeliverySlipResponseDeliverySlipTemplateSchema),
  lines: v.pipe(
    v.array(DeliverySlipShowResponseDeliverySlipLinesSchema),
    v.description('納品書の明細行'),
  ),
  email_url_file_downloaded_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      ),
      v.description('URL共有で送付された送付先のメールのダウンロード時刻'),
    ),
  ),
  email_url_file_downloaded_status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['downloaded', 'undownloaded'])),
      v.description('URL共有で送付された送付先のメールのダウンロードステータス'),
    ),
  ),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
  sales_management_origin: v.optional(
    v.pipe(v.boolean(), v.description('freee販売から作成された帳票かどうか')),
  ),
})

export type DeliverySlipShowResponseDeliverySlip = v.InferOutput<
  typeof DeliverySlipShowResponseDeliverySlipSchema
>

export const DeliverySlipShowResponseSchema = v.object({
  delivery_slip: DeliverySlipShowResponseDeliverySlipSchema,
})

export type DeliverySlipShowResponse = v.InferOutput<typeof DeliverySlipShowResponseSchema>

export const InvoiceCancelStatusResponseSchema = v.object({
  invoice: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('請求書ID'),
    ),
    cancel_status: v.pipe(
      v.picklist(['canceled', 'uncanceled']),
      v.description('取消状態（canceled: 取消済み、uncanceled: 取消されていない）'),
    ),
  }),
})

export type InvoiceCancelStatusResponse = v.InferOutput<typeof InvoiceCancelStatusResponseSchema>

export const InvoiceIndexResponseInvoicesSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('請求書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  invoice_number: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('請求書番号')),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  billing_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('請求日'),
  ),
  issue_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('発生日'),
    ),
  ),
  payment_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description(
        '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
      ),
    ),
  ),
  payment_type: v.optional(
    v.pipe(
      v.picklist(['transfer', 'direct_debit', 'card', 'cash', 'bill_payable']),
      v.description(
        "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
      ),
    ),
  ),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  payment_status: v.pipe(
    v.picklist(['settled', 'unsettled', 'canceled', 'unprocessed', 'failed']),
    v.description(
      '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
    ),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  deal_status: v.pipe(
    v.picklist(['registered', 'unregistered']),
    v.description('取引ステータス（registered: 登録済み、 unregistered: 登録待ち）'),
  ),
  deal_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
    ),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  amount_brought_forward: v.pipe(
    v.nullable(v.pipe(v.number(), v.minValue(-999999999999), v.maxValue(999999999999))),
    v.description('繰越金額'),
  ),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社担当者 (デフォルト: 表示ユーザー名)'),
    ),
  ),
  email_url_file_downloaded_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      ),
      v.description('URL共有で送付された送付先のメールのダウンロード時刻'),
    ),
  ),
  email_url_file_downloaded_status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['downloaded', 'undownloaded'])),
      v.description('URL共有で送付された送付先のメールのダウンロードステータス'),
    ),
  ),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
  sales_management_origin: v.optional(
    v.pipe(v.boolean(), v.description('freee販売から作成された帳票かどうか')),
  ),
})

export type InvoiceIndexResponseInvoices = v.InferOutput<typeof InvoiceIndexResponseInvoicesSchema>

export const InvoiceIndexResponseSchema = v.object({
  invoices: v.array(InvoiceIndexResponseInvoicesSchema),
})

export type InvoiceIndexResponse = v.InferOutput<typeof InvoiceIndexResponseSchema>

export const InvoiceRequestLinesSchema = v.object({
  type: v.pipe(
    v.optional(v.picklist(['item', 'text']), 'item'),
    v.description(
      '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('摘要（品名）'),
    ),
  ),
  sales_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
      v.description('取引日'),
    ),
  ),
  unit: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('明細の単位名'),
    ),
  ),
  quantity: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999)),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)),
      v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
    ),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.union([v.literal(0), v.literal(8), v.literal(10)]),
      v.description('税率（%）（帳票の税額計算に用います。）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
      ),
    ),
  ),
  withholding: v.optional(v.pipe(v.boolean(), v.description('源泉徴収対象'))),
  account_item_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description('勘定科目ID（取引登録の下書き保存で利用されます。）'),
    ),
  ),
  tax_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('税区分コード（取引登録の下書き保存で利用されます。）'),
    ),
  ),
  item_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description('品目ID（取引登録の下書き保存で利用されます。）'),
    ),
  ),
  section_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description(
        '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
      ),
    ),
  ),
  tag_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
  segment_1_tag_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      ),
    ),
  ),
  segment_2_tag_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      ),
    ),
  ),
  segment_3_tag_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      ),
    ),
  ),
})

export type InvoiceRequestLines = v.InferOutput<typeof InvoiceRequestLinesSchema>

export const InvoiceRequestSchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      ),
    ),
  ),
  invoice_number: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '請求書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
      ),
    ),
  ),
  branch_no: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('枝番'),
    ),
  ),
  billing_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('請求日'),
  ),
  issue_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
      v.description(
        '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、請求日が補完されます。',
      ),
    ),
  ),
  payment_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
      v.description(
        '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
      ),
    ),
  ),
  payment_type: v.pipe(
    v.optional(v.picklist(['transfer', 'direct_debit', 'card']), 'transfer'),
    v.description(
      "入金方法 (振込: transfer, 振替: direct_debit, カード: card)\n- payment_typeがcardの場合、決済連携（M's PayBridge連携）の設定が必要です。\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。",
    ),
  ),
  subject: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)), v.description('件名')),
  ),
  tax_entry_method: v.pipe(
    v.picklist(['in', 'out']),
    v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
  ),
  tax_fraction: v.pipe(
    v.picklist(['omit', 'round_up', 'round']),
    v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  withholding_tax_entry_method: v.pipe(
    v.picklist(['in', 'out']),
    v.description('源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）'),
  ),
  include_amount_brought_forward: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '繰越金額を含めるかどうか（true: 含める、false: 含めない）<br>\n- 含める場合は、amount_brought_forwardに繰越金額を指定することができます。\n- 含める場合でamount_brought_forwardの指定がない場合は、 帳票に指定されたpartner_id, partner_codeに紐づく未決済残高が繰越金額として利用されます。',
      ),
    ),
  ),
  amount_brought_forward: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(-999999999999n),
        v.maxValue(999999999999n),
      ),
      v.description(
        '繰越金額<br>\ninclude_amount_brought_forward に true を指定する場合のみ、指定できます。',
      ),
    ),
  ),
  invoice_note: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4000)), v.description('備考')),
  ),
  memo: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
      v.description('社内メモ'),
    ),
  ),
  partner_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      ),
    ),
  ),
  partner_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      ),
    ),
  ),
  partner_title: v.pipe(
    v.picklist(['御中', '様', '(空白)', '（空白）']),
    v.description(
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{3}-?[0-9]{4}$/), v.minCodePoints(1), v.maxCodePoints(10)),
      v.description(
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
      ),
    ),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
      ),
    ),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
      ),
    ),
  ),
  partner_contact_department: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
      ),
    ),
  ),
  partner_contact_email_cc: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
      ),
    ),
  ),
  partner_contact_email_to: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
      ),
    ),
  ),
  partner_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
      ),
    ),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
      ),
    ),
  ),
  partner_sending_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['email', 'posting', 'email_and_posting'])),
      v.description(
        '取引先への送付方法\n- 一括送付時に取引先マスタに登録された送付方法以外を利用したい場合に指定します。\n- 入力がない場合、取引先マスタに登録された送付方法で一括送付を行います。',
      ),
    ),
  ),
  partner_bank_account: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先口座\n- payment_typeがdirect_debitの場合に指定可能です。\n- 入力がない場合またはpayment_typeがtransferの場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先口座が利用されます。',
      ),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社担当者(デフォルトは表示ユーザー名が補完されます)'),
    ),
  ),
  company_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社名を上書きする場合に指定します。'),
    ),
  ),
  company_description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社説明を上書きする場合に指定します。'),
    ),
  ),
  bank_account_to_transfer: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('振込先を上書きする場合に指定します。'),
    ),
  ),
  lines: v.pipe(v.array(InvoiceRequestLinesSchema), v.description('請求書の明細行')),
})

export type InvoiceRequest = v.InferOutput<typeof InvoiceRequestSchema>

export const InvoiceResponseInvoiceTemplateSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(v.string(), v.description('請求書タイトル')),
      invoice_registration_number: v.pipe(
        v.string(),
        v.description(
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
        ),
      ),
      company_name: v.pipe(v.string(), v.description('自社名')),
      company_description: v.pipe(v.string(), v.description('自社情報')),
      bank_account_to_transfer: v.pipe(v.string(), v.description('振込先')),
      message: v.pipe(v.string(), v.description('メッセージ')),
    }),
  ),
  v.description('帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）'),
)

export type InvoiceResponseInvoiceTemplate = v.InferOutput<
  typeof InvoiceResponseInvoiceTemplateSchema
>

export const InvoiceResponseInvoiceLinesSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('明細行ID'),
  ),
  type: v.pipe(
    v.picklist(['item', 'text']),
    v.description(
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
    ),
  ),
  description: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('摘要（品名）')),
  sales_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('取引日'),
    ),
  ),
  unit: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('明細の単位名'))),
  quantity: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999))),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(v.nullable(v.string()), v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)')),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.nullable(v.union([v.literal(0), v.literal(8), v.literal(10)])),
      v.description('税率（%）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(v.boolean(), v.description('軽減税率対象（true: 対象、 false: 対象外）')),
  ),
  withholding: v.pipe(v.boolean(), v.description('源泉徴収対象')),
  amount_excluding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('税別金額'))),
  account_item_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      v.description('勘定科目ID'),
    ),
  ),
  tax_code: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('税区分コード'),
    ),
  ),
  item_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      v.description('品目ID'),
    ),
  ),
  section_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      v.description('部門ID'),
    ),
  ),
  tag_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
  segment_1_tag_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('セグメント１ID'),
    ),
  ),
  segment_2_tag_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('セグメント２ID'),
    ),
  ),
  segment_3_tag_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('セグメント３ID'),
    ),
  ),
})

export type InvoiceResponseInvoiceLines = v.InferOutput<typeof InvoiceResponseInvoiceLinesSchema>

export const InvoiceResponseInvoiceSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('請求書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  invoice_number: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('請求書番号')),
  branch_no: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('枝番'),
    ),
  ),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  template_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('帳票テンプレート名')),
  ),
  billing_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('請求日'),
  ),
  issue_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('発生日'),
    ),
  ),
  payment_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description(
        '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
      ),
    ),
  ),
  payment_type: v.optional(
    v.pipe(
      v.picklist(['transfer', 'direct_debit', 'card', 'cash', 'bill_payable']),
      v.description(
        "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがcardの場合、決済連携（M's PayBridge連携）の設定が必要です。\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
      ),
    ),
  ),
  invoice_note: v.pipe(v.pipe(v.string(), v.maxCodePoints(4000)), v.description('備考')),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  payment_status: v.pipe(
    v.picklist(['settled', 'unsettled', 'canceled', 'unprocessed', 'failed']),
    v.description(
      '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
    ),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  deal_status: v.pipe(
    v.picklist(['registered', 'unregistered']),
    v.description('取引ステータス（registered: 登録済み、 unregistered: 登録待ち）'),
  ),
  deal_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
    ),
  ),
  tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
    ),
  ),
  tax_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  withholding_tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）'),
    ),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  created_at: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    v.description('作成日時'),
  ),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  amount_including_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税込')),
  ),
  amount_excluding_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税抜')),
  ),
  amount_tax_10: v.optional(v.pipe(v.nullable(v.number()), v.description('10%対象 消費税'))),
  amount_including_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税込'))),
  amount_excluding_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税抜'))),
  amount_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 消費税'))),
  amount_including_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税込')),
  ),
  amount_excluding_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税抜')),
  ),
  amount_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 消費税')),
  ),
  amount_including_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税込'))),
  amount_excluding_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税抜'))),
  amount_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 消費税'))),
  amount_brought_forward: v.pipe(
    v.nullable(v.pipe(v.number(), v.minValue(-999999999999), v.maxValue(999999999999))),
    v.description('繰越金額'),
  ),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_title: v.optional(
    v.pipe(
      v.picklist(['御中', '様', '(空白)']),
      v.description('敬称（御中、様、(空白)の3つから選択）'),
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(10)), v.description('郵便番号')),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 市区町村・番地')),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 建物名・部屋番号など')),
  ),
  partner_contact_department: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先部署')),
  ),
  partner_contact_email_cc: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先担当者メールアドレス（CC）'),
    ),
  ),
  partner_contact_email_to: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先担当者メールアドレス（TO）'),
    ),
  ),
  partner_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先担当者名')),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  partner_bank_account: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先口座')),
  ),
  partner_sending_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['email', 'posting', 'email_and_posting'])),
      v.description('取引先への送付方法'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社担当者名')),
  ),
  company_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社名')),
  ),
  company_description: v.optional(v.pipe(v.string(), v.description('自社情報'))),
  bank_account_to_transfer: v.optional(v.pipe(v.string(), v.description('振込先'))),
  template: v.optional(InvoiceResponseInvoiceTemplateSchema),
  lines: v.pipe(v.array(InvoiceResponseInvoiceLinesSchema), v.description('請求書の明細行')),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
})

export type InvoiceResponseInvoice = v.InferOutput<typeof InvoiceResponseInvoiceSchema>

export const InvoiceResponseSchema = v.object({ invoice: InvoiceResponseInvoiceSchema })

export type InvoiceResponse = v.InferOutput<typeof InvoiceResponseSchema>

export const InvoiceShowResponseInvoiceLinesSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('明細行ID'),
  ),
  type: v.pipe(
    v.picklist(['item', 'text']),
    v.description(
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    ),
  ),
  description: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('摘要（品名）')),
  sales_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('取引日'),
    ),
  ),
  unit: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('明細の単位名'))),
  quantity: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999))),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(v.nullable(v.string()), v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)')),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.nullable(v.union([v.literal(0), v.literal(8), v.literal(10)])),
      v.description('税率（%）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(v.boolean(), v.description('軽減税率対象（true: 対象、 false: 対象外）')),
  ),
  withholding: v.pipe(v.boolean(), v.description('源泉徴収対象')),
  amount_excluding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('税別金額'))),
})

export type InvoiceShowResponseInvoiceLines = v.InferOutput<
  typeof InvoiceShowResponseInvoiceLinesSchema
>

export const InvoiceShowResponseInvoiceSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('請求書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  invoice_number: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('請求書番号')),
  branch_no: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('枝番'),
    ),
  ),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  template_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('帳票テンプレート名')),
  ),
  billing_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('請求日'),
  ),
  issue_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('発生日'),
    ),
  ),
  payment_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description(
        '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
      ),
    ),
  ),
  payment_type: v.optional(
    v.pipe(
      v.picklist(['transfer', 'direct_debit', 'card', 'cash', 'bill_payable']),
      v.description(
        "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
      ),
    ),
  ),
  invoice_note: v.pipe(v.pipe(v.string(), v.maxCodePoints(4000)), v.description('備考')),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  payment_status: v.pipe(
    v.picklist(['settled', 'unsettled', 'canceled', 'unprocessed', 'failed']),
    v.description(
      '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
    ),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  deal_status: v.pipe(
    v.picklist(['registered', 'unregistered']),
    v.description('取引ステータス（registered: 登録済み、 unregistered: 登録待ち）'),
  ),
  deal_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
    ),
  ),
  tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
    ),
  ),
  tax_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  withholding_tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）'),
    ),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  created_at: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    v.description('作成日時'),
  ),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  amount_including_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税込')),
  ),
  amount_excluding_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税抜')),
  ),
  amount_tax_10: v.optional(v.pipe(v.nullable(v.number()), v.description('10%対象 消費税'))),
  amount_including_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税込'))),
  amount_excluding_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税抜'))),
  amount_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 消費税'))),
  amount_including_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税込')),
  ),
  amount_excluding_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税抜')),
  ),
  amount_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 消費税')),
  ),
  amount_including_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税込'))),
  amount_excluding_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税抜'))),
  amount_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 消費税'))),
  amount_brought_forward: v.pipe(
    v.nullable(v.pipe(v.number(), v.minValue(-999999999999), v.maxValue(999999999999))),
    v.description('繰越金額'),
  ),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_title: v.optional(
    v.pipe(
      v.picklist(['御中', '様', '(空白)']),
      v.description('敬称（御中、様、(空白)の3つから選択）'),
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(10)), v.description('郵便番号')),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 市区町村・番地')),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 建物名・部屋番号など')),
  ),
  partner_contact_department: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先部署')),
  ),
  partner_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先担当者名')),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  partner_bank_account: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先口座')),
  ),
  company_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社担当者名')),
  ),
  company_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
      ),
    ),
  ),
  company_description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
      ),
    ),
  ),
  bank_account_to_transfer: v.optional(v.pipe(v.string(), v.description('振込先'))),
  template: v.optional(InvoiceResponseInvoiceTemplateSchema),
  lines: v.pipe(v.array(InvoiceShowResponseInvoiceLinesSchema), v.description('請求書の明細行')),
  email_url_file_downloaded_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      ),
      v.description('URL共有で送付された送付先のメールのダウンロード時刻'),
    ),
  ),
  email_url_file_downloaded_status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['downloaded', 'undownloaded'])),
      v.description('URL共有で送付された送付先のメールのダウンロードステータス'),
    ),
  ),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
  sales_management_origin: v.optional(
    v.pipe(v.boolean(), v.description('freee販売から作成された帳票かどうか')),
  ),
})

export type InvoiceShowResponseInvoice = v.InferOutput<typeof InvoiceShowResponseInvoiceSchema>

export const InvoiceShowResponseSchema = v.object({ invoice: InvoiceShowResponseInvoiceSchema })

export type InvoiceShowResponse = v.InferOutput<typeof InvoiceShowResponseSchema>

export const PaymentNoticeCancelStatusResponseSchema = v.object({
  payment_notice: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('支払通知書ID'),
    ),
    cancel_status: v.pipe(
      v.picklist(['canceled', 'uncanceled']),
      v.description('取消状態（canceled: 取消済み、uncanceled: 取消されていない）'),
    ),
  }),
})

export type PaymentNoticeCancelStatusResponse = v.InferOutput<
  typeof PaymentNoticeCancelStatusResponseSchema
>

export const PaymentNoticeIndexResponsePaymentNoticesSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('支払通知書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  payment_notice_number: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('支払通知書番号'),
  ),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  payment_notice_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('支払通知書日付'),
  ),
  collects_on: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('支払予定日'),
    ),
  ),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社担当者 (デフォルト: 表示ユーザー名)'),
    ),
  ),
  email_url_file_downloaded_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      ),
      v.description('URL共有で送付された送付先のメールのダウンロード時刻'),
    ),
  ),
  email_url_file_downloaded_status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['downloaded', 'undownloaded'])),
      v.description('URL共有で送付された送付先のメールのダウンロードステータス'),
    ),
  ),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
})

export type PaymentNoticeIndexResponsePaymentNotices = v.InferOutput<
  typeof PaymentNoticeIndexResponsePaymentNoticesSchema
>

export const PaymentNoticeIndexResponseSchema = v.object({
  payment_notices: v.array(PaymentNoticeIndexResponsePaymentNoticesSchema),
})

export type PaymentNoticeIndexResponse = v.InferOutput<typeof PaymentNoticeIndexResponseSchema>

export const PaymentNoticeRequestLinesSchema = v.object({
  type: v.pipe(
    v.optional(v.picklist(['item', 'text']), 'item'),
    v.description(
      '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('摘要（品名）'),
    ),
  ),
  sales_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
      v.description('取引日'),
    ),
  ),
  unit: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('明細の単位名'),
    ),
  ),
  quantity: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999)),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)),
      v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
    ),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.union([v.literal(0), v.literal(8), v.literal(10)]),
      v.description('税率（%）（帳票の税率計算に用います。）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
      ),
    ),
  ),
})

export type PaymentNoticeRequestLines = v.InferOutput<typeof PaymentNoticeRequestLinesSchema>

export const PaymentNoticeRequestSchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      ),
    ),
  ),
  payment_notice_number: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '支払通知書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
      ),
    ),
  ),
  branch_no: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('枝番'),
    ),
  ),
  payment_notice_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('支払通知書日付'),
  ),
  collects_on: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
      v.description('支払予定日'),
    ),
  ),
  payment_condition: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)), v.description('支払方法')),
  ),
  subject: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)), v.description('件名')),
  ),
  tax_entry_method: v.pipe(
    v.picklist(['in', 'out']),
    v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
  ),
  tax_fraction: v.pipe(
    v.picklist(['omit', 'round_up', 'round']),
    v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  payment_notice_note: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4000)), v.description('備考')),
  ),
  memo: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
      v.description('社内メモ'),
    ),
  ),
  partner_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      ),
    ),
  ),
  partner_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      ),
    ),
  ),
  partner_title: v.pipe(
    v.picklist(['御中', '様', '(空白)', '（空白）']),
    v.description(
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{3}-?[0-9]{4}$/), v.minCodePoints(1), v.maxCodePoints(10)),
      v.description(
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
      ),
    ),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
      ),
    ),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
      ),
    ),
  ),
  partner_contact_department: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
      ),
    ),
  ),
  partner_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
      ),
    ),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
      ),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社担当者(デフォルトは操作者の表示ユーザー名が補完されます)'),
    ),
  ),
  company_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社名を上書きする場合に指定します。'),
    ),
  ),
  company_description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社説明を上書きする場合に指定します。'),
    ),
  ),
  lines: v.pipe(v.array(PaymentNoticeRequestLinesSchema), v.description('支払通知書の明細行')),
})

export type PaymentNoticeRequest = v.InferOutput<typeof PaymentNoticeRequestSchema>

export const PaymentNoticeResponsePaymentNoticeTemplateSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(v.string(), v.description('支払通知書タイトル')),
      company_name: v.pipe(v.string(), v.description('自社名')),
      company_description: v.pipe(v.string(), v.description('自社情報')),
      message: v.pipe(v.string(), v.description('メッセージ')),
    }),
  ),
  v.description('帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）'),
)

export type PaymentNoticeResponsePaymentNoticeTemplate = v.InferOutput<
  typeof PaymentNoticeResponsePaymentNoticeTemplateSchema
>

export const PaymentNoticeResponsePaymentNoticeLinesSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('明細行ID'),
  ),
  type: v.pipe(
    v.picklist(['item', 'text']),
    v.description('明細の種類\n- item: 品目行\n- text: テキスト行'),
  ),
  description: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('摘要（品名）')),
  sales_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('取引日'),
    ),
  ),
  unit: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('明細の単位名'))),
  quantity: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999))),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(v.nullable(v.string()), v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)')),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.nullable(v.union([v.literal(0), v.literal(8), v.literal(10)])),
      v.description('税率（%）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(v.boolean(), v.description('軽減税率対象（true: 対象、 false: 対象外）')),
  ),
  amount_excluding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('税別金額'))),
})

export type PaymentNoticeResponsePaymentNoticeLines = v.InferOutput<
  typeof PaymentNoticeResponsePaymentNoticeLinesSchema
>

export const PaymentNoticeResponsePaymentNoticeSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('支払通知書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  payment_notice_number: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('支払通知書番号'),
  ),
  branch_no: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('枝番'),
    ),
  ),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  template_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('帳票テンプレート名')),
  ),
  payment_notice_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('支払通知書日付'),
  ),
  collects_on: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('支払予定日'),
    ),
  ),
  payment_condition: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('支払方法')),
  ),
  payment_notice_note: v.pipe(v.pipe(v.string(), v.maxCodePoints(4000)), v.description('備考')),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
    ),
  ),
  tax_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  created_at: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    v.description('作成日時'),
  ),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  amount_including_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税込')),
  ),
  amount_excluding_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税抜')),
  ),
  amount_tax_10: v.optional(v.pipe(v.nullable(v.number()), v.description('10%対象 消費税'))),
  amount_including_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税込'))),
  amount_excluding_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税抜'))),
  amount_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 消費税'))),
  amount_including_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税込')),
  ),
  amount_excluding_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税抜')),
  ),
  amount_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 消費税')),
  ),
  amount_including_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税込'))),
  amount_excluding_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税抜'))),
  amount_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 消費税'))),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_title: v.optional(
    v.pipe(
      v.picklist(['御中', '様', '(空白)']),
      v.description('敬称（御中、様、(空白)の3つから選択）'),
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(10)), v.description('郵便番号')),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 市区町村・番地')),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 建物名・部屋番号など')),
  ),
  partner_contact_department: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先部署')),
  ),
  partner_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先担当者名')),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社担当者名')),
  ),
  company_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
      ),
    ),
  ),
  company_description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
      ),
    ),
  ),
  template: v.optional(PaymentNoticeResponsePaymentNoticeTemplateSchema),
  lines: v.pipe(
    v.array(PaymentNoticeResponsePaymentNoticeLinesSchema),
    v.description('支払通知書の明細行'),
  ),
  email_url_file_downloaded_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      ),
      v.description('URL共有で送付された送付先のメールのダウンロード時刻'),
    ),
  ),
  email_url_file_downloaded_status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['downloaded', 'undownloaded'])),
      v.description('URL共有で送付された送付先のメールのダウンロードステータス'),
    ),
  ),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
})

export type PaymentNoticeResponsePaymentNotice = v.InferOutput<
  typeof PaymentNoticeResponsePaymentNoticeSchema
>

export const PaymentNoticeResponseSchema = v.object({
  payment_notice: PaymentNoticeResponsePaymentNoticeSchema,
})

export type PaymentNoticeResponse = v.InferOutput<typeof PaymentNoticeResponseSchema>

export const PaymentNoticeShowResponsePaymentNoticeLinesSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('明細行ID'),
  ),
  type: v.pipe(
    v.picklist(['item', 'text']),
    v.description(
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    ),
  ),
  description: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('摘要（品名）')),
  sales_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('取引日'),
    ),
  ),
  unit: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('明細の単位名'))),
  quantity: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999))),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(v.nullable(v.string()), v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)')),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.nullable(v.union([v.literal(0), v.literal(8), v.literal(10)])),
      v.description('税率（%）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(v.boolean(), v.description('軽減税率対象（true: 対象、 false: 対象外）')),
  ),
  amount_excluding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('税別金額'))),
})

export type PaymentNoticeShowResponsePaymentNoticeLines = v.InferOutput<
  typeof PaymentNoticeShowResponsePaymentNoticeLinesSchema
>

export const PaymentNoticeShowResponsePaymentNoticeSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('支払通知書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  payment_notice_number: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('支払通知書番号'),
  ),
  branch_no: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('枝番'),
    ),
  ),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  template_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('帳票テンプレート名')),
  ),
  payment_notice_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('支払通知書日付'),
  ),
  collects_on: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('支払予定日'),
    ),
  ),
  payment_condition: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('支払方法')),
  ),
  payment_notice_note: v.pipe(v.pipe(v.string(), v.maxCodePoints(4000)), v.description('備考')),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
    ),
  ),
  tax_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  created_at: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    v.description('作成日時'),
  ),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  amount_including_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税込')),
  ),
  amount_excluding_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税抜')),
  ),
  amount_tax_10: v.optional(v.pipe(v.nullable(v.number()), v.description('10%対象 消費税'))),
  amount_including_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税込'))),
  amount_excluding_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税抜'))),
  amount_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 消費税'))),
  amount_including_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税込')),
  ),
  amount_excluding_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税抜')),
  ),
  amount_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 消費税')),
  ),
  amount_including_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税込'))),
  amount_excluding_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税抜'))),
  amount_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 消費税'))),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_title: v.optional(
    v.pipe(
      v.picklist(['御中', '様', '(空白)']),
      v.description('敬称（御中、様、(空白)の3つから選択）'),
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(10)), v.description('郵便番号')),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 市区町村・番地')),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 建物名・部屋番号など')),
  ),
  partner_contact_department: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先部署')),
  ),
  partner_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先担当者名')),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社担当者名')),
  ),
  company_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
      ),
    ),
  ),
  company_description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
      ),
    ),
  ),
  template: v.optional(PaymentNoticeResponsePaymentNoticeTemplateSchema),
  lines: v.pipe(
    v.array(PaymentNoticeShowResponsePaymentNoticeLinesSchema),
    v.description('支払通知書の明細行'),
  ),
  email_url_file_downloaded_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      ),
      v.description('URL共有で送付された送付先のメールのダウンロード時刻'),
    ),
  ),
  email_url_file_downloaded_status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['downloaded', 'undownloaded'])),
      v.description('URL共有で送付された送付先のメールのダウンロードステータス'),
    ),
  ),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
})

export type PaymentNoticeShowResponsePaymentNotice = v.InferOutput<
  typeof PaymentNoticeShowResponsePaymentNoticeSchema
>

export const PaymentNoticeShowResponseSchema = v.object({
  payment_notice: PaymentNoticeShowResponsePaymentNoticeSchema,
})

export type PaymentNoticeShowResponse = v.InferOutput<typeof PaymentNoticeShowResponseSchema>

export const PurchaseOrderCancelStatusResponseSchema = v.object({
  purchase_order: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('発注書ID'),
    ),
    cancel_status: v.pipe(
      v.picklist(['canceled', 'uncanceled']),
      v.description('取消状態（canceled: 取消済み、uncanceled: 取消されていない）'),
    ),
  }),
})

export type PurchaseOrderCancelStatusResponse = v.InferOutput<
  typeof PurchaseOrderCancelStatusResponseSchema
>

export const PurchaseOrderIndexResponsePurchaseOrdersSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('発注書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  purchase_order_number: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('発注書番号'),
  ),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  purchase_order_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('発注日'),
  ),
  issue_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('発生日'),
    ),
  ),
  collects_on: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('支払予定日'),
    ),
  ),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  deal_status: v.pipe(
    v.picklist(['registered', 'unregistered']),
    v.description('取引ステータス（registered: 登録済み、 unregistered: 登録待ち）'),
  ),
  payment_status: v.pipe(
    v.picklist(['settled', 'unsettled']),
    v.description('決済ステータス（unsettled: 決済待ち, settled: 決済済み）'),
  ),
  deal_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
    ),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社担当者 (デフォルト: 表示ユーザー名)'),
    ),
  ),
  email_url_file_downloaded_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      ),
      v.description('URL共有で送付された送付先のメールのダウンロード時刻'),
    ),
  ),
  email_url_file_downloaded_status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['downloaded', 'undownloaded'])),
      v.description('URL共有で送付された送付先のメールのダウンロードステータス'),
    ),
  ),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
})

export type PurchaseOrderIndexResponsePurchaseOrders = v.InferOutput<
  typeof PurchaseOrderIndexResponsePurchaseOrdersSchema
>

export const PurchaseOrderIndexResponseSchema = v.object({
  purchase_orders: v.array(PurchaseOrderIndexResponsePurchaseOrdersSchema),
})

export type PurchaseOrderIndexResponse = v.InferOutput<typeof PurchaseOrderIndexResponseSchema>

export const PurchaseOrderRequestLinesSchema = v.object({
  type: v.pipe(
    v.optional(v.picklist(['item', 'text']), 'item'),
    v.description(
      '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('摘要（品名）'),
    ),
  ),
  unit: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('明細の単位名'),
    ),
  ),
  quantity: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999)),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)),
      v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
    ),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.union([v.literal(0), v.literal(8), v.literal(10)]),
      v.description('税率（%）（帳票の税額計算に用います。）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
      ),
    ),
  ),
  withholding: v.optional(v.pipe(v.boolean(), v.description('源泉徴収対象'))),
  account_item_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description('勘定科目ID（取引登録の下書き保存で利用されます。）'),
    ),
  ),
  tax_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('税区分コード（取引登録の下書き保存で利用されます。）'),
    ),
  ),
  item_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description('品目ID（取引登録の下書き保存で利用されます。）'),
    ),
  ),
  section_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description(
        '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
      ),
    ),
  ),
  tag_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
  segment_1_tag_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      ),
    ),
  ),
  segment_2_tag_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      ),
    ),
  ),
  segment_3_tag_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      ),
    ),
  ),
})

export type PurchaseOrderRequestLines = v.InferOutput<typeof PurchaseOrderRequestLinesSchema>

export const PurchaseOrderRequestSchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      ),
    ),
  ),
  purchase_order_number: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '発注書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
      ),
    ),
  ),
  branch_no: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('枝番'),
    ),
  ),
  purchase_order_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('発注日'),
  ),
  issue_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
      v.description(
        '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、発注日が補完されます。',
      ),
    ),
  ),
  subject: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)), v.description('件名')),
  ),
  tax_entry_method: v.pipe(
    v.picklist(['in', 'out']),
    v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
  ),
  tax_fraction: v.pipe(
    v.picklist(['omit', 'round_up', 'round']),
    v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  withholding_tax_entry_method: v.pipe(
    v.picklist(['in', 'out']),
    v.description('源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）'),
  ),
  purchase_order_note: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4000)),
      v.description('発注書備考'),
    ),
  ),
  collects_on: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
      v.description('支払予定日\n- 発注日（purchase_order_date）以降の日付を指定してください。'),
    ),
  ),
  delivery_deadline: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('納品期限')),
  ),
  delivery_location: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('納品場所')),
  ),
  payment_condition: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('支払条件')),
  ),
  memo: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
      v.description('社内メモ'),
    ),
  ),
  partner_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      ),
    ),
  ),
  partner_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      ),
    ),
  ),
  partner_title: v.pipe(
    v.picklist(['御中', '様', '(空白)', '（空白）']),
    v.description(
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{3}-?[0-9]{4}$/), v.minCodePoints(1), v.maxCodePoints(10)),
      v.description(
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
      ),
    ),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
      ),
    ),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
      ),
    ),
  ),
  partner_contact_department: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
      ),
    ),
  ),
  partner_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
      ),
    ),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
      ),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社担当者(デフォルトは表示ユーザー名が補完されます)'),
    ),
  ),
  company_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社名を上書きする場合に指定します。'),
    ),
  ),
  company_description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社説明を上書きする場合に指定します。'),
    ),
  ),
  lines: v.pipe(v.array(PurchaseOrderRequestLinesSchema), v.description('発注書の明細行')),
})

export type PurchaseOrderRequest = v.InferOutput<typeof PurchaseOrderRequestSchema>

export const PurchaseOrderResponsePurchaseOrderTemplateSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(v.string(), v.description('発注書タイトル')),
      invoice_registration_number: v.pipe(
        v.string(),
        v.description(
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
        ),
      ),
      company_name: v.pipe(v.string(), v.description('自社名')),
      company_description: v.pipe(v.string(), v.description('自社情報')),
      message: v.pipe(v.string(), v.description('メッセージ')),
    }),
  ),
  v.description('帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）'),
)

export type PurchaseOrderResponsePurchaseOrderTemplate = v.InferOutput<
  typeof PurchaseOrderResponsePurchaseOrderTemplateSchema
>

export const PurchaseOrderResponsePurchaseOrderLinesSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('明細行ID'),
  ),
  type: v.pipe(
    v.picklist(['item', 'text']),
    v.description(
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
    ),
  ),
  description: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('摘要（品名）')),
  unit: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('明細の単位名'))),
  quantity: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999))),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(v.nullable(v.string()), v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)')),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.nullable(v.union([v.literal(0), v.literal(8), v.literal(10)])),
      v.description('税率（%）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(v.boolean(), v.description('軽減税率対象（true: 対象、 false: 対象外）')),
  ),
  withholding: v.pipe(v.boolean(), v.description('源泉徴収対象')),
  amount_excluding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('税別金額'))),
  account_item_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      v.description('勘定科目ID'),
    ),
  ),
  tax_code: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('税区分コード'),
    ),
  ),
  item_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      v.description('品目ID'),
    ),
  ),
  section_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      v.description('部門ID'),
    ),
  ),
  tag_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
  segment_1_tag_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('セグメント１ID'),
    ),
  ),
  segment_2_tag_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('セグメント２ID'),
    ),
  ),
  segment_3_tag_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('セグメント３ID'),
    ),
  ),
})

export type PurchaseOrderResponsePurchaseOrderLines = v.InferOutput<
  typeof PurchaseOrderResponsePurchaseOrderLinesSchema
>

export const PurchaseOrderResponsePurchaseOrderSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('発注書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  purchase_order_number: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('発注書番号'),
  ),
  branch_no: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('枝番'),
    ),
  ),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  template_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('帳票テンプレート名')),
  ),
  purchase_order_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('発注日'),
  ),
  issue_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('発生日'),
    ),
  ),
  purchase_order_note: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(4000)),
    v.description('発注書備考'),
  ),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  deal_status: v.pipe(
    v.picklist(['registered', 'unregistered']),
    v.description('取引ステータス（registered: 登録済み、 unregistered: 登録待ち）'),
  ),
  deal_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
    ),
  ),
  tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
    ),
  ),
  tax_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  withholding_tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）'),
    ),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  created_at: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    v.description('作成日時'),
  ),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  amount_including_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税込')),
  ),
  amount_excluding_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税抜')),
  ),
  amount_tax_10: v.optional(v.pipe(v.nullable(v.number()), v.description('10%対象 消費税'))),
  amount_including_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税込'))),
  amount_excluding_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税抜'))),
  amount_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 消費税'))),
  amount_including_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税込')),
  ),
  amount_excluding_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税抜')),
  ),
  amount_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 消費税')),
  ),
  amount_including_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税込'))),
  amount_excluding_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税抜'))),
  amount_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 消費税'))),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_title: v.optional(
    v.pipe(
      v.picklist(['御中', '様', '(空白)']),
      v.description('敬称（御中、様、(空白)の3つから選択）'),
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(10)), v.description('郵便番号')),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 市区町村・番地')),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 建物名・部屋番号など')),
  ),
  partner_contact_department: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先部署')),
  ),
  partner_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先担当者名')),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社担当者名')),
  ),
  company_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社名')),
  ),
  company_description: v.optional(v.pipe(v.string(), v.description('自社情報'))),
  template: v.optional(PurchaseOrderResponsePurchaseOrderTemplateSchema),
  lines: v.pipe(
    v.array(PurchaseOrderResponsePurchaseOrderLinesSchema),
    v.description('発注書の明細行'),
  ),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
})

export type PurchaseOrderResponsePurchaseOrder = v.InferOutput<
  typeof PurchaseOrderResponsePurchaseOrderSchema
>

export const PurchaseOrderResponseSchema = v.object({
  purchase_order: PurchaseOrderResponsePurchaseOrderSchema,
})

export type PurchaseOrderResponse = v.InferOutput<typeof PurchaseOrderResponseSchema>

export const PurchaseOrderShowResponsePurchaseOrderLinesSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('明細行ID'),
  ),
  type: v.pipe(
    v.picklist(['item', 'text']),
    v.description(
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    ),
  ),
  description: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('摘要（品名）')),
  unit: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('明細の単位名'))),
  quantity: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999))),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(v.nullable(v.string()), v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)')),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.nullable(v.union([v.literal(0), v.literal(8), v.literal(10)])),
      v.description('税率（%）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(v.boolean(), v.description('軽減税率対象（true: 対象、 false: 対象外）')),
  ),
  withholding: v.pipe(v.boolean(), v.description('源泉徴収対象')),
  amount_excluding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('税別金額'))),
})

export type PurchaseOrderShowResponsePurchaseOrderLines = v.InferOutput<
  typeof PurchaseOrderShowResponsePurchaseOrderLinesSchema
>

export const PurchaseOrderShowResponsePurchaseOrderSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('発注書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  purchase_order_number: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('発注書番号'),
  ),
  branch_no: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('枝番'),
    ),
  ),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  template_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('帳票テンプレート名')),
  ),
  purchase_order_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('発注日'),
  ),
  issue_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('発生日'),
    ),
  ),
  purchase_order_note: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(4000)),
    v.description('発注書備考'),
  ),
  order_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('発注日'),
    ),
  ),
  delivery_deadline: v.optional(
    v.pipe(v.nullable(v.pipe(v.string(), v.maxCodePoints(255))), v.description('納品期限')),
  ),
  delivery_location: v.optional(
    v.pipe(v.nullable(v.pipe(v.string(), v.maxCodePoints(256))), v.description('納品場所')),
  ),
  payment_condition: v.optional(
    v.pipe(v.nullable(v.pipe(v.string(), v.maxCodePoints(256))), v.description('支払条件')),
  ),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  deal_status: v.pipe(
    v.picklist(['registered', 'unregistered']),
    v.description('取引ステータス（registered: 登録済み、 unregistered: 登録待ち）'),
  ),
  deal_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
    ),
  ),
  tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
    ),
  ),
  tax_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  withholding_tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）'),
    ),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  created_at: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    v.description('作成日時'),
  ),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  amount_including_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税込')),
  ),
  amount_excluding_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税抜')),
  ),
  amount_tax_10: v.optional(v.pipe(v.nullable(v.number()), v.description('10%対象 消費税'))),
  amount_including_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税込'))),
  amount_excluding_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税抜'))),
  amount_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 消費税'))),
  amount_including_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税込')),
  ),
  amount_excluding_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税抜')),
  ),
  amount_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 消費税')),
  ),
  amount_including_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税込'))),
  amount_excluding_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税抜'))),
  amount_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 消費税'))),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_title: v.optional(
    v.pipe(
      v.picklist(['御中', '様', '(空白)']),
      v.description('敬称（御中、様、(空白)の3つから選択）'),
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(10)), v.description('郵便番号')),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 市区町村・番地')),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 建物名・部屋番号など')),
  ),
  partner_contact_department: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先部署')),
  ),
  partner_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先担当者名')),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社担当者名')),
  ),
  company_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
      ),
    ),
  ),
  company_description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
      ),
    ),
  ),
  template: v.optional(PurchaseOrderResponsePurchaseOrderTemplateSchema),
  lines: v.pipe(
    v.array(PurchaseOrderShowResponsePurchaseOrderLinesSchema),
    v.description('発注書の明細行'),
  ),
  email_url_file_downloaded_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      ),
      v.description('URL共有で送付された送付先のメールのダウンロード時刻'),
    ),
  ),
  email_url_file_downloaded_status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['downloaded', 'undownloaded'])),
      v.description('URL共有で送付された送付先のメールのダウンロードステータス'),
    ),
  ),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
})

export type PurchaseOrderShowResponsePurchaseOrder = v.InferOutput<
  typeof PurchaseOrderShowResponsePurchaseOrderSchema
>

export const PurchaseOrderShowResponseSchema = v.object({
  purchase_order: PurchaseOrderShowResponsePurchaseOrderSchema,
})

export type PurchaseOrderShowResponse = v.InferOutput<typeof PurchaseOrderShowResponseSchema>

export const QuotationCancelStatusResponseSchema = v.object({
  quotation: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('見積書ID'),
    ),
    cancel_status: v.pipe(
      v.picklist(['canceled', 'uncanceled']),
      v.description('取消状態（canceled: 取消済み、uncanceled: 取消されていない）'),
    ),
  }),
})

export type QuotationCancelStatusResponse = v.InferOutput<
  typeof QuotationCancelStatusResponseSchema
>

export const QuotationIndexResponseQuotationsSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('見積書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  quotation_number: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('見積書番号')),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  quotation_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('見積日'),
  ),
  expiration_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('有効期限'),
    ),
  ),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社担当者 (デフォルト: 表示ユーザー名)'),
    ),
  ),
  email_url_file_downloaded_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      ),
      v.description('URL共有で送付された送付先のメールのダウンロード時刻'),
    ),
  ),
  email_url_file_downloaded_status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['downloaded', 'undownloaded'])),
      v.description('URL共有で送付された送付先のメールのダウンロードステータス'),
    ),
  ),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
  sales_management_origin: v.optional(
    v.pipe(v.boolean(), v.description('freee販売から作成された帳票かどうか')),
  ),
})

export type QuotationIndexResponseQuotations = v.InferOutput<
  typeof QuotationIndexResponseQuotationsSchema
>

export const QuotationIndexResponseSchema = v.object({
  quotations: v.array(QuotationIndexResponseQuotationsSchema),
})

export type QuotationIndexResponse = v.InferOutput<typeof QuotationIndexResponseSchema>

export const QuotationRequestLinesSchema = v.object({
  type: v.pipe(
    v.optional(v.picklist(['item', 'text']), 'item'),
    v.description(
      '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('摘要（品名）'),
    ),
  ),
  unit: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('明細の単位名'),
    ),
  ),
  quantity: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999)),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)),
      v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
    ),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.union([v.literal(0), v.literal(8), v.literal(10)]),
      v.description('税率（%）（帳票の税率計算に用います。）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
      ),
    ),
  ),
  withholding: v.optional(v.pipe(v.boolean(), v.description('源泉徴収対象'))),
})

export type QuotationRequestLines = v.InferOutput<typeof QuotationRequestLinesSchema>

export const QuotationRequestSchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      ),
    ),
  ),
  quotation_number: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '見積書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
      ),
    ),
  ),
  branch_no: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('枝番'),
    ),
  ),
  quotation_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('見積日'),
  ),
  expiration_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
      v.description('有効期限'),
    ),
  ),
  delivery_deadline: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)), v.description('納品期限')),
  ),
  delivery_location: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)), v.description('納品場所')),
  ),
  subject: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)), v.description('件名')),
  ),
  tax_entry_method: v.pipe(
    v.picklist(['in', 'out']),
    v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
  ),
  tax_fraction: v.pipe(
    v.picklist(['omit', 'round_up', 'round']),
    v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  withholding_tax_entry_method: v.pipe(
    v.picklist(['in', 'out']),
    v.description('源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）'),
  ),
  quotation_note: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4000)), v.description('備考')),
  ),
  memo: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
      v.description('社内メモ'),
    ),
  ),
  partner_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      ),
    ),
  ),
  partner_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      ),
    ),
  ),
  partner_title: v.pipe(
    v.picklist(['御中', '様', '(空白)', '（空白）']),
    v.description(
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{3}-?[0-9]{4}$/), v.minCodePoints(1), v.maxCodePoints(10)),
      v.description(
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
      ),
    ),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
      ),
    ),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
      ),
    ),
  ),
  partner_contact_department: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
      ),
    ),
  ),
  partner_contact_email_cc: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
      ),
    ),
  ),
  partner_contact_email_to: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
      ),
    ),
  ),
  partner_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
      ),
    ),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
      ),
    ),
  ),
  partner_sending_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['email', 'posting', 'email_and_posting'])),
      v.description(
        '取引先への送付方法\n- 一括送付時に取引先マスタに登録された送付方法以外を利用したい場合に指定します。\n- 入力がない場合、取引先マスタに登録された送付方法で一括送付を行います。',
      ),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社担当者(デフォルトは操作者の表示ユーザー名が補完されます)'),
    ),
  ),
  company_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社名を上書きする場合に指定します。'),
    ),
  ),
  company_description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社説明を上書きする場合に指定します。。'),
    ),
  ),
  lines: v.pipe(v.array(QuotationRequestLinesSchema), v.description('見積書の明細行')),
})

export type QuotationRequest = v.InferOutput<typeof QuotationRequestSchema>

export const QuotationResponseQuotationTemplateSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(v.string(), v.description('見積書タイトル')),
      company_name: v.pipe(v.string(), v.description('自社名')),
      company_description: v.pipe(v.string(), v.description('自社情報')),
      message: v.pipe(v.string(), v.description('メッセージ')),
    }),
  ),
  v.description('帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）'),
)

export type QuotationResponseQuotationTemplate = v.InferOutput<
  typeof QuotationResponseQuotationTemplateSchema
>

export const QuotationResponseQuotationLinesSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('明細行ID'),
  ),
  type: v.pipe(
    v.picklist(['item', 'text']),
    v.description('明細の種類\n- item: 品目行\n- text: テキスト行'),
  ),
  description: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('摘要（品名）')),
  unit: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('明細の単位名'))),
  quantity: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999))),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(v.nullable(v.string()), v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)')),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.nullable(v.union([v.literal(0), v.literal(8), v.literal(10)])),
      v.description('税率（%）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(v.boolean(), v.description('軽減税率対象（true: 対象、 false: 対象外）')),
  ),
  withholding: v.pipe(v.boolean(), v.description('源泉徴収対象')),
  amount_excluding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('税別金額'))),
})

export type QuotationResponseQuotationLines = v.InferOutput<
  typeof QuotationResponseQuotationLinesSchema
>

export const QuotationResponseQuotationSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('見積書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  quotation_number: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('見積書番号')),
  branch_no: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('枝番'),
    ),
  ),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  template_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('帳票テンプレート名')),
  ),
  quotation_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('見積日'),
  ),
  expiration_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('有効期限'),
    ),
  ),
  delivery_deadline: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('納品期限')),
  delivery_location: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('納品場所')),
  quotation_note: v.pipe(v.pipe(v.string(), v.maxCodePoints(4000)), v.description('備考')),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
    ),
  ),
  tax_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  withholding_tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）'),
    ),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  created_at: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    v.description('作成日時'),
  ),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  amount_including_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税込')),
  ),
  amount_excluding_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税抜')),
  ),
  amount_tax_10: v.optional(v.pipe(v.nullable(v.number()), v.description('10%対象 消費税'))),
  amount_including_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税込'))),
  amount_excluding_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税抜'))),
  amount_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 消費税'))),
  amount_including_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税込')),
  ),
  amount_excluding_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税抜')),
  ),
  amount_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 消費税')),
  ),
  amount_including_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税込'))),
  amount_excluding_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税抜'))),
  amount_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 消費税'))),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_title: v.optional(
    v.pipe(
      v.picklist(['御中', '様', '(空白)']),
      v.description('敬称（御中、様、(空白)の3つから選択）'),
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(10)), v.description('郵便番号')),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 市区町村・番地')),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 建物名・部屋番号など')),
  ),
  partner_contact_department: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先部署')),
  ),
  partner_contact_email_cc: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先担当者メールアドレス（CC）'),
    ),
  ),
  partner_contact_email_to: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先担当者メールアドレス（TO）'),
    ),
  ),
  partner_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先担当者名')),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  partner_sending_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['email', 'posting', 'email_and_posting'])),
      v.description('取引先への送付方法'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社担当者名')),
  ),
  company_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社名')),
  ),
  company_description: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社情報')),
  ),
  template: v.optional(QuotationResponseQuotationTemplateSchema),
  lines: v.pipe(v.array(QuotationResponseQuotationLinesSchema), v.description('見積書の明細行')),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
})

export type QuotationResponseQuotation = v.InferOutput<typeof QuotationResponseQuotationSchema>

export const QuotationResponseSchema = v.object({ quotation: QuotationResponseQuotationSchema })

export type QuotationResponse = v.InferOutput<typeof QuotationResponseSchema>

export const QuotationShowResponseQuotationLinesSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('明細行ID'),
  ),
  type: v.pipe(
    v.picklist(['item', 'text']),
    v.description(
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    ),
  ),
  description: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('摘要（品名）')),
  unit: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('明細の単位名'))),
  quantity: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999))),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(v.nullable(v.string()), v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)')),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.nullable(v.union([v.literal(0), v.literal(8), v.literal(10)])),
      v.description('税率（%）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(v.boolean(), v.description('軽減税率対象（true: 対象、 false: 対象外）')),
  ),
  withholding: v.pipe(v.boolean(), v.description('源泉徴収対象')),
  amount_excluding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('税別金額'))),
})

export type QuotationShowResponseQuotationLines = v.InferOutput<
  typeof QuotationShowResponseQuotationLinesSchema
>

export const QuotationShowResponseQuotationSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('見積書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  quotation_number: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('見積書番号')),
  branch_no: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('枝番'),
    ),
  ),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  template_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('帳票テンプレート名')),
  ),
  quotation_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('見積日'),
  ),
  expiration_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('有効期限'),
    ),
  ),
  delivery_deadline: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('納品期限')),
  delivery_location: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('納品場所')),
  quotation_note: v.pipe(v.pipe(v.string(), v.maxCodePoints(4000)), v.description('備考')),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
    ),
  ),
  tax_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  withholding_tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）'),
    ),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  created_at: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    v.description('作成日時'),
  ),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  amount_including_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税込')),
  ),
  amount_excluding_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税抜')),
  ),
  amount_tax_10: v.optional(v.pipe(v.nullable(v.number()), v.description('10%対象 消費税'))),
  amount_including_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税込'))),
  amount_excluding_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税抜'))),
  amount_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 消費税'))),
  amount_including_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税込')),
  ),
  amount_excluding_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税抜')),
  ),
  amount_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 消費税')),
  ),
  amount_including_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税込'))),
  amount_excluding_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税抜'))),
  amount_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 消費税'))),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_title: v.optional(
    v.pipe(
      v.picklist(['御中', '様', '(空白)']),
      v.description('敬称（御中、様、(空白)の3つから選択）'),
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(10)), v.description('郵便番号')),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 市区町村・番地')),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 建物名・部屋番号など')),
  ),
  partner_contact_department: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先部署')),
  ),
  partner_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先担当者名')),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社担当者名')),
  ),
  company_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
      ),
    ),
  ),
  company_description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
      ),
    ),
  ),
  template: v.optional(QuotationResponseQuotationTemplateSchema),
  lines: v.pipe(
    v.array(QuotationShowResponseQuotationLinesSchema),
    v.description('見積書の明細行'),
  ),
  email_url_file_downloaded_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      ),
      v.description('URL共有で送付された送付先のメールのダウンロード時刻'),
    ),
  ),
  email_url_file_downloaded_status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['downloaded', 'undownloaded'])),
      v.description('URL共有で送付された送付先のメールのダウンロードステータス'),
    ),
  ),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
  sales_management_origin: v.optional(
    v.pipe(v.boolean(), v.description('freee販売から作成された帳票かどうか')),
  ),
})

export type QuotationShowResponseQuotation = v.InferOutput<
  typeof QuotationShowResponseQuotationSchema
>

export const QuotationShowResponseSchema = v.object({
  quotation: QuotationShowResponseQuotationSchema,
})

export type QuotationShowResponse = v.InferOutput<typeof QuotationShowResponseSchema>

export const ReceiptCancelStatusResponseSchema = v.object({
  receipt: v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('領収書ID'),
    ),
    cancel_status: v.pipe(
      v.picklist(['canceled', 'uncanceled']),
      v.description('取消状態（canceled: 取消済み、uncanceled: 取消されていない）'),
    ),
  }),
})

export type ReceiptCancelStatusResponse = v.InferOutput<typeof ReceiptCancelStatusResponseSchema>

export const ReceiptIndexResponseReceiptsSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('領収書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  receipt_number: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('領収書番号')),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  receipt_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('領収日'),
  ),
  issue_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('発生日'),
    ),
  ),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  payment_status: v.pipe(
    v.picklist(['settled', 'unsettled']),
    v.description('決済ステータス（unsettled: 決済待ち, settled: 決済済み）'),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  deal_status: v.pipe(
    v.picklist(['registered', 'unregistered']),
    v.description('取引ステータス（registered: 登録済み、 unregistered: 登録待ち）'),
  ),
  deal_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
    ),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社担当者 (デフォルト: 表示ユーザー名)'),
    ),
  ),
  email_url_file_downloaded_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      ),
      v.description('URL共有で送付された送付先のメールのダウンロード時刻'),
    ),
  ),
  email_url_file_downloaded_status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['downloaded', 'undownloaded'])),
      v.description('URL共有で送付された送付先のメールのダウンロードステータス'),
    ),
  ),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
})

export type ReceiptIndexResponseReceipts = v.InferOutput<typeof ReceiptIndexResponseReceiptsSchema>

export const ReceiptIndexResponseSchema = v.object({
  receipts: v.array(ReceiptIndexResponseReceiptsSchema),
})

export type ReceiptIndexResponse = v.InferOutput<typeof ReceiptIndexResponseSchema>

export const ReceiptRequestLinesSchema = v.object({
  type: v.pipe(
    v.optional(v.picklist(['item', 'text']), 'item'),
    v.description(
      '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('摘要（品名）'),
    ),
  ),
  unit: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('明細の単位名'),
    ),
  ),
  quantity: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999)),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)),
      v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)'),
    ),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.union([v.literal(0), v.literal(8), v.literal(10)]),
      v.description('税率（%）（帳票の税額計算に用います。）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
      ),
    ),
  ),
  withholding: v.optional(v.pipe(v.boolean(), v.description('源泉徴収対象'))),
  account_item_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description('勘定科目ID（取引登録の下書き保存で利用されます。）'),
    ),
  ),
  tax_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('税区分コード（取引登録の下書き保存で利用されます。）'),
    ),
  ),
  item_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description('品目ID（取引登録の下書き保存で利用されます。）'),
    ),
  ),
  section_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description(
        '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
      ),
    ),
  ),
  tag_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
  segment_1_tag_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      ),
    ),
  ),
  segment_2_tag_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      ),
    ),
  ),
  segment_3_tag_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      ),
    ),
  ),
})

export type ReceiptRequestLines = v.InferOutput<typeof ReceiptRequestLinesSchema>

export const ReceiptRequestSchema = v.object({
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      ),
    ),
  ),
  receipt_number: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '領収書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
      ),
    ),
  ),
  branch_no: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('枝番'),
    ),
  ),
  receipt_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('領収日'),
  ),
  issue_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
      v.description(
        '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、領収日が補完されます。',
      ),
    ),
  ),
  subject: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)), v.description('件名')),
  ),
  tax_entry_method: v.pipe(
    v.picklist(['in', 'out']),
    v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
  ),
  tax_fraction: v.pipe(
    v.picklist(['omit', 'round_up', 'round']),
    v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  withholding_tax_entry_method: v.pipe(
    v.picklist(['in', 'out']),
    v.description('源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）'),
  ),
  receipt_note: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4000)), v.description('備考')),
  ),
  memo: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
      v.description('社内メモ'),
    ),
  ),
  partner_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description(
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      ),
    ),
  ),
  partner_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      ),
    ),
  ),
  partner_title: v.pipe(
    v.picklist(['御中', '様', '(空白)', '（空白）']),
    v.description(
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{3}-?[0-9]{4}$/), v.minCodePoints(1), v.maxCodePoints(10)),
      v.description(
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
      ),
    ),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
      ),
    ),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
      ),
    ),
  ),
  partner_contact_department: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
      ),
    ),
  ),
  partner_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
      ),
    ),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
      ),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社担当者(デフォルトは表示ユーザー名が補完されます)'),
    ),
  ),
  company_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社名を上書きする場合に指定します。'),
    ),
  ),
  company_description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('自社説明を上書きする場合に指定します。'),
    ),
  ),
  lines: v.pipe(v.array(ReceiptRequestLinesSchema), v.description('領収書の明細行')),
})

export type ReceiptRequest = v.InferOutput<typeof ReceiptRequestSchema>

export const ReceiptResponseReceiptTemplateSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(v.string(), v.description('領収書タイトル')),
      invoice_registration_number: v.pipe(
        v.string(),
        v.description(
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
        ),
      ),
      company_name: v.pipe(v.string(), v.description('自社名')),
      company_description: v.pipe(v.string(), v.description('自社情報')),
      message: v.pipe(v.string(), v.description('メッセージ')),
    }),
  ),
  v.description('帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）'),
)

export type ReceiptResponseReceiptTemplate = v.InferOutput<
  typeof ReceiptResponseReceiptTemplateSchema
>

export const ReceiptResponseReceiptLinesSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('明細行ID'),
  ),
  type: v.pipe(
    v.picklist(['item', 'text']),
    v.description(
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
    ),
  ),
  description: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('摘要（品名）')),
  unit: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('明細の単位名'))),
  quantity: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999))),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(v.nullable(v.string()), v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)')),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.nullable(v.union([v.literal(0), v.literal(8), v.literal(10)])),
      v.description('税率（%）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(v.boolean(), v.description('軽減税率対象（true: 対象、 false: 対象外）')),
  ),
  withholding: v.pipe(v.boolean(), v.description('源泉徴収対象')),
  amount_excluding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('税別金額'))),
  account_item_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      v.description('勘定科目ID'),
    ),
  ),
  tax_code: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('税区分コード'),
    ),
  ),
  item_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      v.description('品目ID'),
    ),
  ),
  section_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      v.description('部門ID'),
    ),
  ),
  tag_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
  segment_1_tag_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('セグメント１ID'),
    ),
  ),
  segment_2_tag_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('セグメント２ID'),
    ),
  ),
  segment_3_tag_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('セグメント３ID'),
    ),
  ),
})

export type ReceiptResponseReceiptLines = v.InferOutput<typeof ReceiptResponseReceiptLinesSchema>

export const ReceiptResponseReceiptSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('領収書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  receipt_number: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('領収書番号')),
  branch_no: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('枝番'),
    ),
  ),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  template_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('帳票テンプレート名')),
  ),
  receipt_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('領収日'),
  ),
  issue_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('発生日'),
    ),
  ),
  receipt_note: v.pipe(v.pipe(v.string(), v.maxCodePoints(4000)), v.description('備考')),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  payment_status: v.pipe(
    v.picklist(['settled', 'unsettled']),
    v.description('決済ステータス（unsettled: 決済待ち, settled: 決済済み）'),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  deal_status: v.pipe(
    v.picklist(['registered', 'unregistered']),
    v.description('取引ステータス（registered: 登録済み、 unregistered: 登録待ち）'),
  ),
  deal_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
    ),
  ),
  tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
    ),
  ),
  tax_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  withholding_tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）'),
    ),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  created_at: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    v.description('作成日時'),
  ),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  amount_including_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税込')),
  ),
  amount_excluding_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税抜')),
  ),
  amount_tax_10: v.optional(v.pipe(v.nullable(v.number()), v.description('10%対象 消費税'))),
  amount_including_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税込'))),
  amount_excluding_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税抜'))),
  amount_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 消費税'))),
  amount_including_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税込')),
  ),
  amount_excluding_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税抜')),
  ),
  amount_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 消費税')),
  ),
  amount_including_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税込'))),
  amount_excluding_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税抜'))),
  amount_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 消費税'))),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_title: v.optional(
    v.pipe(
      v.picklist(['御中', '様', '(空白)']),
      v.description('敬称（御中、様、(空白)の3つから選択）'),
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(10)), v.description('郵便番号')),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 市区町村・番地')),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 建物名・部屋番号など')),
  ),
  partner_contact_department: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先部署')),
  ),
  partner_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先担当者名')),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社担当者名')),
  ),
  company_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社名')),
  ),
  company_description: v.optional(v.pipe(v.string(), v.description('自社情報'))),
  template: v.optional(ReceiptResponseReceiptTemplateSchema),
  lines: v.pipe(v.array(ReceiptResponseReceiptLinesSchema), v.description('領収書の明細行')),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
})

export type ReceiptResponseReceipt = v.InferOutput<typeof ReceiptResponseReceiptSchema>

export const ReceiptResponseSchema = v.object({ receipt: ReceiptResponseReceiptSchema })

export type ReceiptResponse = v.InferOutput<typeof ReceiptResponseSchema>

export const ReceiptShowResponseReceiptLinesSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('明細行ID'),
  ),
  type: v.pipe(
    v.picklist(['item', 'text']),
    v.description(
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    ),
  ),
  description: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('摘要（品名）')),
  unit: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('明細の単位名'))),
  quantity: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(-99999999.999), v.maxValue(99999999.999))),
      v.description('明細の数量 (整数部は8桁まで、小数部は3桁まで)'),
    ),
  ),
  unit_price: v.optional(
    v.pipe(v.nullable(v.string()), v.description('明細の単価 (整数部は13桁まで、小数部は3桁まで)')),
  ),
  tax_rate: v.optional(
    v.pipe(
      v.nullable(v.union([v.literal(0), v.literal(8), v.literal(10)])),
      v.description('税率（%）'),
    ),
  ),
  reduced_tax_rate: v.optional(
    v.pipe(v.boolean(), v.description('軽減税率対象（true: 対象、 false: 対象外）')),
  ),
  withholding: v.pipe(v.boolean(), v.description('源泉徴収対象')),
  amount_excluding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('税別金額'))),
})

export type ReceiptShowResponseReceiptLines = v.InferOutput<
  typeof ReceiptShowResponseReceiptLinesSchema
>

export const ReceiptShowResponseReceiptSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('領収書ID'),
  ),
  company_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('事業所ID'),
  ),
  receipt_number: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('領収書番号')),
  branch_no: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('枝番'),
    ),
  ),
  subject: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('件名')),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('帳票テンプレートID'),
    ),
  ),
  template_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('帳票テンプレート名')),
  ),
  receipt_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ),
    v.description('領収日'),
  ),
  issue_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      v.description('発生日'),
    ),
  ),
  receipt_note: v.pipe(v.pipe(v.string(), v.maxCodePoints(4000)), v.description('備考')),
  memo: v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('社内メモ')),
  sending_status: v.pipe(
    v.picklist(['sent', 'unsent']),
    v.description('送付ステータス（sent: 送付済み、 unsent: 送付待ち）'),
  ),
  payment_status: v.pipe(
    v.picklist(['settled', 'unsettled']),
    v.description('決済ステータス（unsettled: 決済待ち, settled: 決済済み）'),
  ),
  cancel_status: v.pipe(
    v.picklist(['canceled', 'uncanceled']),
    v.description('取消済み（canceled: 該当する、 uncanceled: 該当しない）'),
  ),
  deal_status: v.pipe(
    v.picklist(['registered', 'unregistered']),
    v.description('取引ステータス（registered: 登録済み、 unregistered: 登録待ち）'),
  ),
  deal_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
      ),
      v.description('取引ID （deal_statusがunregisteredの場合、nullになります。）'),
    ),
  ),
  tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
    ),
  ),
  tax_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  line_amount_fraction: v.optional(
    v.pipe(
      v.nullable(v.picklist(['omit', 'round_up', 'round'])),
      v.description('金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）'),
    ),
  ),
  withholding_tax_entry_method: v.optional(
    v.pipe(
      v.nullable(v.picklist(['in', 'out'])),
      v.description('源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）'),
    ),
  ),
  total_amount: v.pipe(v.number(), v.description('合計金額')),
  created_at: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
    v.description('作成日時'),
  ),
  amount_withholding_tax: v.optional(v.pipe(v.nullable(v.number()), v.description('源泉所得税'))),
  amount_including_tax: v.pipe(v.number(), v.description('税込金額')),
  amount_excluding_tax: v.pipe(v.number(), v.description('小計（税別）')),
  amount_tax: v.pipe(v.number(), v.description('消費税額')),
  amount_including_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税込')),
  ),
  amount_excluding_tax_10: v.optional(
    v.pipe(v.nullable(v.number()), v.description('10%対象 税抜')),
  ),
  amount_tax_10: v.optional(v.pipe(v.nullable(v.number()), v.description('10%対象 消費税'))),
  amount_including_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税込'))),
  amount_excluding_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 税抜'))),
  amount_tax_8: v.optional(v.pipe(v.nullable(v.number()), v.description('8%対象 消費税'))),
  amount_including_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税込')),
  ),
  amount_excluding_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 税抜')),
  ),
  amount_tax_8_reduced: v.optional(
    v.pipe(v.nullable(v.number()), v.description('軽減税率8%対象 消費税')),
  ),
  amount_including_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税込'))),
  amount_excluding_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 税抜'))),
  amount_tax_0: v.optional(v.pipe(v.nullable(v.number()), v.description('0%対象 消費税'))),
  partner_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854774784n),
    ),
    v.description('取引先ID'),
  ),
  partner_code: v.optional(v.pipe(v.nullable(v.string()), v.description('取引先コード'))),
  partner_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
      ),
    ),
  ),
  partner_title: v.optional(
    v.pipe(
      v.picklist(['御中', '様', '(空白)']),
      v.description('敬称（御中、様、(空白)の3つから選択）'),
    ),
  ),
  partner_address_zipcode: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(10)), v.description('郵便番号')),
  ),
  partner_address_prefecture_code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
      v.description(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
      ),
    ),
  ),
  partner_address_street_name1: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 市区町村・番地')),
  ),
  partner_address_street_name2: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先 建物名・部屋番号など')),
  ),
  partner_contact_department: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先部署')),
  ),
  partner_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('取引先担当者名')),
  ),
  partner_display_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('取引先宛名\n- 帳票の宛名に利用されます。'),
    ),
  ),
  company_contact_name: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('自社担当者名')),
  ),
  company_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
      ),
    ),
  ),
  company_description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
      ),
    ),
  ),
  template: v.optional(ReceiptResponseReceiptTemplateSchema),
  lines: v.pipe(v.array(ReceiptShowResponseReceiptLinesSchema), v.description('領収書の明細行')),
  email_url_file_downloaded_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)),
      ),
      v.description('URL共有で送付された送付先のメールのダウンロード時刻'),
    ),
  ),
  email_url_file_downloaded_status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['downloaded', 'undownloaded'])),
      v.description('URL共有で送付された送付先のメールのダウンロードステータス'),
    ),
  ),
  report_url: v.pipe(v.pipe(v.string(), v.url()), v.description('帳票詳細ページのURL')),
})

export type ReceiptShowResponseReceipt = v.InferOutput<typeof ReceiptShowResponseReceiptSchema>

export const ReceiptShowResponseSchema = v.object({ receipt: ReceiptShowResponseReceiptSchema })

export type ReceiptShowResponse = v.InferOutput<typeof ReceiptShowResponseSchema>

export const TemplateIndexResponseTemplatesSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
    v.description('帳票テンプレートID'),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description('帳票テンプレート名'),
  ),
})

export type TemplateIndexResponseTemplates = v.InferOutput<
  typeof TemplateIndexResponseTemplatesSchema
>

export const TemplateIndexResponseSchema = v.object({
  templates: v.array(TemplateIndexResponseTemplatesSchema),
})

export type TemplateIndexResponse = v.InferOutput<typeof TemplateIndexResponseSchema>

export const AccessDeniedErrorSchema = v.partial(
  v.object({ error: v.string(), message: v.string(), code: v.string() }),
)

export type AccessDeniedError = v.InferOutput<typeof AccessDeniedErrorSchema>

export const BadRequestErrorsSchema = v.partial(
  v.object({ type: v.string(), messages: v.array(v.string()) }),
)

export type BadRequestErrors = v.InferOutput<typeof BadRequestErrorsSchema>

export const BadRequestSchema = v.partial(
  v.object({
    status_code: v.pipe(v.number(), v.integer()),
    errors: v.array(BadRequestErrorsSchema),
  }),
)

export type BadRequest = v.InferOutput<typeof BadRequestSchema>

export const ForbiddenErrorErrorsSchema = v.partial(
  v.object({ type: v.string(), messages: v.array(v.string()) }),
)

export type ForbiddenErrorErrors = v.InferOutput<typeof ForbiddenErrorErrorsSchema>

export const ForbiddenErrorSchema = v.partial(
  v.object({
    status_code: v.pipe(v.number(), v.integer()),
    errors: v.array(ForbiddenErrorErrorsSchema),
  }),
)

export type ForbiddenError = v.InferOutput<typeof ForbiddenErrorSchema>

export const InternalServerErrorErrorsSchema = v.partial(
  v.object({ type: v.string(), messages: v.array(v.string()) }),
)

export type InternalServerErrorErrors = v.InferOutput<typeof InternalServerErrorErrorsSchema>

export const InternalServerErrorSchema = v.partial(
  v.object({
    status_code: v.pipe(v.number(), v.integer()),
    errors: v.array(InternalServerErrorErrorsSchema),
  }),
)

export type InternalServerError = v.InferOutput<typeof InternalServerErrorSchema>

export const NotfoundErrorErrorsSchema = v.partial(
  v.object({ type: v.string(), messages: v.array(v.string()) }),
)

export type NotfoundErrorErrors = v.InferOutput<typeof NotfoundErrorErrorsSchema>

export const NotfoundErrorSchema = v.partial(
  v.object({
    status_code: v.pipe(v.number(), v.integer()),
    errors: v.array(NotfoundErrorErrorsSchema),
  }),
)

export type NotfoundError = v.InferOutput<typeof NotfoundErrorSchema>

export const UnauthorizedErrorSchema = v.partial(
  v.object({ message: v.string(), messages: v.string() }),
)

export type UnauthorizedError = v.InferOutput<typeof UnauthorizedErrorSchema>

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
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
    delivery_slip_number: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    subject: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    partner_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    payment_status: v.optional(v.picklist(['settled', 'unsettled'])),
    deal_status: v.optional(v.picklist(['registered', 'unregistered'])),
    sending_status: v.optional(v.picklist(['sent', 'unsent'])),
    cancel_status: v.optional(v.picklist(['canceled', 'uncanceled'])),
    start_delivery_slip_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_delivery_slip_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
    ),
    sales_management_origin: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  response: DeliverySlipIndexResponseSchema,
})

export const postDeliverySlipsHandler = defineHandler({
  json: DeliverySlipRequestSchema,
  response: DeliverySlipResponseSchema,
})

export const getDeliverySlipsTemplatesHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
  }),
  response: TemplateIndexResponseSchema,
})

export const getDeliverySlipsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
  }),
  response: DeliverySlipShowResponseSchema,
})

export const putDeliverySlipsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: DeliverySlipRequestSchema,
  response: DeliverySlipResponseSchema,
})

export const putDeliverySlipsIdCancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: v.object({
    company_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('事業所ID'),
    ),
  }),
  response: DeliverySlipCancelStatusResponseSchema,
})

export const putDeliverySlipsIdUncancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: v.object({
    company_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('事業所ID'),
    ),
  }),
  response: DeliverySlipCancelStatusResponseSchema,
})

export const getInvoicesHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
    invoice_number: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    subject: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    partner_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    payment_status: v.optional(
      v.picklist(['settled', 'unsettled', 'canceled', 'unprocessed', 'failed']),
    ),
    deal_status: v.optional(v.picklist(['registered', 'unregistered'])),
    sending_status: v.optional(v.picklist(['sent', 'unsent'])),
    cancel_status: v.optional(v.picklist(['canceled', 'uncanceled'])),
    start_billing_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_billing_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    start_payment_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_payment_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
    ),
    sales_management_origin: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  response: InvoiceIndexResponseSchema,
})

export const postInvoicesHandler = defineHandler({
  json: InvoiceRequestSchema,
  response: InvoiceResponseSchema,
})

export const getInvoicesTemplatesHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
  }),
  response: TemplateIndexResponseSchema,
})

export const getInvoicesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
  }),
  response: InvoiceShowResponseSchema,
})

export const putInvoicesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: InvoiceRequestSchema,
  response: InvoiceResponseSchema,
})

export const putInvoicesIdCancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: v.object({
    company_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('事業所ID'),
    ),
  }),
  response: InvoiceCancelStatusResponseSchema,
})

export const putInvoicesIdUncancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: v.object({
    company_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('事業所ID'),
    ),
  }),
  response: InvoiceCancelStatusResponseSchema,
})

export const getPaymentNoticesHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
    payment_notice_number: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    subject: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    partner_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    sending_status: v.optional(v.picklist(['sent', 'unsent'])),
    cancel_status: v.optional(v.picklist(['canceled', 'uncanceled'])),
    start_payment_notice_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_payment_notice_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    start_collects_on: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_collects_on: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: PaymentNoticeIndexResponseSchema,
})

export const postPaymentNoticesHandler = defineHandler({
  json: PaymentNoticeRequestSchema,
  response: PaymentNoticeResponseSchema,
})

export const getPaymentNoticesTemplatesHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
  }),
  response: TemplateIndexResponseSchema,
})

export const getPaymentNoticesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
  }),
  response: PaymentNoticeShowResponseSchema,
})

export const putPaymentNoticesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: PaymentNoticeRequestSchema,
  response: PaymentNoticeResponseSchema,
})

export const putPaymentNoticesIdCancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: v.object({
    company_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('事業所ID'),
    ),
  }),
  response: PaymentNoticeCancelStatusResponseSchema,
})

export const putPaymentNoticesIdUncancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: v.object({
    company_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('事業所ID'),
    ),
  }),
  response: PaymentNoticeCancelStatusResponseSchema,
})

export const getPurchaseOrdersHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
    purchase_order_number: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    subject: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    partner_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    deal_status: v.optional(v.picklist(['registered', 'unregistered'])),
    sending_status: v.optional(v.picklist(['sent', 'unsent'])),
    cancel_status: v.optional(v.picklist(['canceled', 'uncanceled'])),
    payment_status: v.optional(v.picklist(['settled', 'unsettled'])),
    start_purchase_order_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_purchase_order_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    start_collects_on: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_collects_on: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: PurchaseOrderIndexResponseSchema,
})

export const postPurchaseOrdersHandler = defineHandler({
  json: PurchaseOrderRequestSchema,
  response: PurchaseOrderResponseSchema,
})

export const getPurchaseOrdersTemplatesHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
  }),
  response: TemplateIndexResponseSchema,
})

export const getPurchaseOrdersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
  }),
  response: PurchaseOrderShowResponseSchema,
})

export const putPurchaseOrdersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: PurchaseOrderRequestSchema,
  response: PurchaseOrderResponseSchema,
})

export const putPurchaseOrdersIdCancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: v.object({
    company_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('事業所ID'),
    ),
  }),
  response: PurchaseOrderCancelStatusResponseSchema,
})

export const putPurchaseOrdersIdUncancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: v.object({
    company_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('事業所ID'),
    ),
  }),
  response: PurchaseOrderCancelStatusResponseSchema,
})

export const getQuotationsHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
    quotation_number: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    subject: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    partner_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    sending_status: v.optional(v.picklist(['sent', 'unsent'])),
    cancel_status: v.optional(v.picklist(['canceled', 'uncanceled'])),
    start_quotation_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_quotation_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    start_expiration_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_expiration_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
    ),
    sales_management_origin: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
  }),
  response: QuotationIndexResponseSchema,
})

export const postQuotationsHandler = defineHandler({
  json: QuotationRequestSchema,
  response: QuotationResponseSchema,
})

export const getQuotationsTemplatesHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
  }),
  response: TemplateIndexResponseSchema,
})

export const getQuotationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
  }),
  response: QuotationShowResponseSchema,
})

export const putQuotationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: QuotationRequestSchema,
  response: QuotationResponseSchema,
})

export const putQuotationsIdCancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: v.object({
    company_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('事業所ID'),
    ),
  }),
  response: QuotationCancelStatusResponseSchema,
})

export const putQuotationsIdUncancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: v.object({
    company_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('事業所ID'),
    ),
  }),
  response: QuotationCancelStatusResponseSchema,
})

export const getReceiptsHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
    receipt_number: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    subject: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    partner_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    deal_status: v.optional(v.picklist(['registered', 'unregistered'])),
    sending_status: v.optional(v.picklist(['sent', 'unsent'])),
    payment_status: v.optional(v.picklist(['settled', 'unsettled'])),
    cancel_status: v.optional(v.picklist(['canceled', 'uncanceled'])),
    start_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    end_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: ReceiptIndexResponseSchema,
})

export const postReceiptsHandler = defineHandler({
  json: ReceiptRequestSchema,
  response: ReceiptResponseSchema,
})

export const getReceiptsTemplatesHandler = defineHandler({
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
  }),
  response: TemplateIndexResponseSchema,
})

export const getReceiptsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    company_id: v.pipe(
      v.string(),
      v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
  }),
  response: ReceiptShowResponseSchema,
})

export const putReceiptsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: ReceiptRequestSchema,
  response: ReceiptResponseSchema,
})

export const putReceiptsIdCancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: v.object({
    company_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('事業所ID'),
    ),
  }),
  response: ReceiptCancelStatusResponseSchema,
})

export const putReceiptsIdUncancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2147483647),
    ),
  }),
  json: v.object({
    company_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854774784n),
      ),
      v.description('事業所ID'),
    ),
  }),
  response: ReceiptCancelStatusResponseSchema,
})
