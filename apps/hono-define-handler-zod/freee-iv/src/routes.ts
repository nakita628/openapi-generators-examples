import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DeliverySlipCancelStatusResponseSchema = z.object({
  delivery_slip: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '納品書ID' }),
    cancel_status: z
      .enum(['canceled', 'uncanceled'])
      .meta({ description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）' }),
  }),
})

export type DeliverySlipCancelStatusResponse = z.infer<
  typeof DeliverySlipCancelStatusResponseSchema
>

export const DeliverySlipIndexResponseDeliverySlipsSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '納品書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  delivery_slip_number: z.string().max(255).meta({ description: '納品書番号' }),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  delivery_slip_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '納品日' }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '発生日' })
    .exactOptional(),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  payment_status: z
    .enum(['settled', 'unsettled'])
    .meta({ description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）' }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  deal_status: z
    .enum(['registered', 'unregistered'])
    .meta({ description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）' }),
  deal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' })
    .exactOptional(),
  total_amount: z.number().meta({ description: '合計金額' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  company_contact_name: z
    .string()
    .max(255)
    .meta({ description: '自社担当者 (デフォルト: 表示ユーザー名)' })
    .exactOptional(),
  email_url_file_downloaded_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' })
    .exactOptional(),
  email_url_file_downloaded_status: z
    .enum(['downloaded', 'undownloaded'])
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロードステータス' })
    .exactOptional(),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
  sales_management_origin: z
    .boolean()
    .meta({ description: 'freee販売から作成された帳票かどうか' })
    .exactOptional(),
})

export type DeliverySlipIndexResponseDeliverySlips = z.infer<
  typeof DeliverySlipIndexResponseDeliverySlipsSchema
>

export const DeliverySlipIndexResponseSchema = z.object({
  delivery_slips: z.array(DeliverySlipIndexResponseDeliverySlipsSchema),
})

export type DeliverySlipIndexResponse = z.infer<typeof DeliverySlipIndexResponseSchema>

export const DeliverySlipRequestLinesSchema = z.object({
  type: z
    .enum(['item', 'text'])
    .default('item')
    .meta({
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    })
    .exactOptional(),
  description: z.string().min(1).max(255).meta({ description: '摘要（品名）' }).exactOptional(),
  unit: z.string().min(1).max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .regex(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .meta({ description: '税率（%）（帳票の税額計算に用います。）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    })
    .exactOptional(),
  withholding: z.boolean().meta({ description: '源泉徴収対象' }).exactOptional(),
  account_item_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '勘定科目ID（取引登録の下書き保存で利用されます。）' })
    .exactOptional(),
  tax_code: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: '税区分コード（取引登録の下書き保存で利用されます。）' })
    .exactOptional(),
  item_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '品目ID（取引登録の下書き保存で利用されます。）' })
    .exactOptional(),
  section_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({
      description:
        '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
    })
    .exactOptional(),
  tag_ids: z.array(z.int()).exactOptional(),
  segment_1_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    })
    .exactOptional(),
  segment_2_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    })
    .exactOptional(),
  segment_3_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    })
    .exactOptional(),
})

export type DeliverySlipRequestLines = z.infer<typeof DeliverySlipRequestLinesSchema>

export const DeliverySlipRequestSchema = z.object({
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
    })
    .exactOptional(),
  delivery_slip_number: z
    .string()
    .max(255)
    .meta({
      description:
        '納品書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    })
    .exactOptional(),
  branch_no: z.int().min(0).max(2147483647).meta({ description: '枝番' }).exactOptional(),
  delivery_slip_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '納品日' }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({
      description:
        '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、納品日が補完されます。',
    })
    .exactOptional(),
  subject: z.string().min(1).max(255).meta({ description: '件名' }).exactOptional(),
  tax_entry_method: z
    .enum(['in', 'out'])
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' }),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  withholding_tax_entry_method: z
    .enum(['in', 'out'])
    .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' }),
  delivery_slip_note: z.string().min(0).max(4000).meta({ description: '備考' }).exactOptional(),
  memo: z.string().min(1).max(2000).meta({ description: '社内メモ' }).exactOptional(),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    })
    .exactOptional(),
  partner_code: z
    .string()
    .meta({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)', '（空白）'])
    .meta({
      description:
        '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    }),
  partner_address_zipcode: z
    .string()
    .regex(/^[0-9]{3}-?[0-9]{4}$/)
    .min(1)
    .max(10)
    .meta({
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    })
    .exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    })
    .exactOptional(),
  partner_contact_email_cc: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    })
    .exactOptional(),
  partner_contact_email_to: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    })
    .exactOptional(),
  partner_contact_name: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    })
    .exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    })
    .exactOptional(),
  partner_sending_method: z
    .enum(['email', 'posting', 'email_and_posting'])
    .nullable()
    .meta({ description: '取引先への送付方法' })
    .exactOptional(),
  company_contact_name: z
    .string()
    .max(255)
    .meta({ description: '自社担当者(デフォルトは表示ユーザー名が補完されます)' })
    .exactOptional(),
  company_name: z
    .string()
    .max(255)
    .meta({ description: '自社名を上書きする場合に指定します。' })
    .exactOptional(),
  company_description: z
    .string()
    .max(255)
    .meta({ description: '自社説明を上書きする場合に指定します。' })
    .exactOptional(),
  lines: z.array(DeliverySlipRequestLinesSchema).meta({ description: '納品書の明細行' }),
})

export type DeliverySlipRequest = z.infer<typeof DeliverySlipRequestSchema>

export const DeliverySlipResponseDeliverySlipTemplateSchema = z
  .object({
    title: z.string().meta({ description: '納品書タイトル' }).exactOptional(),
    invoice_registration_number: z
      .string()
      .meta({
        description:
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
      })
      .exactOptional(),
    company_name: z.string().meta({ description: '自社名' }).exactOptional(),
    company_description: z.string().meta({ description: '自社情報' }).exactOptional(),
    message: z.string().meta({ description: 'メッセージ' }).exactOptional(),
  })
  .meta({ description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）' })

export type DeliverySlipResponseDeliverySlipTemplate = z.infer<
  typeof DeliverySlipResponseDeliverySlipTemplateSchema
>

export const DeliverySlipResponseDeliverySlipLinesSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '明細行ID' }),
  type: z
    .enum(['item', 'text'])
    .meta({
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
    }),
  description: z.string().max(255).meta({ description: '摘要（品名）' }),
  unit: z.string().max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .nullable()
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .nullable()
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .nullable()
    .meta({ description: '税率（%）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({ description: '軽減税率対象（true: 対象、 false: 対象外）' })
    .exactOptional(),
  withholding: z.boolean().meta({ description: '源泉徴収対象' }),
  amount_excluding_tax: z.number().nullable().meta({ description: '税別金額' }).exactOptional(),
  account_item_id: z
    .int()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '勘定科目ID' })
    .exactOptional(),
  tax_code: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: '税区分コード' })
    .exactOptional(),
  item_id: z
    .int()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '品目ID' })
    .exactOptional(),
  section_id: z
    .int()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '部門ID' })
    .exactOptional(),
  tag_ids: z.array(z.int()).exactOptional(),
  segment_1_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: 'セグメント１ID' })
    .exactOptional(),
  segment_2_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: 'セグメント２ID' })
    .exactOptional(),
  segment_3_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: 'セグメント３ID' })
    .exactOptional(),
})

export type DeliverySlipResponseDeliverySlipLines = z.infer<
  typeof DeliverySlipResponseDeliverySlipLinesSchema
>

export const DeliverySlipResponseDeliverySlipSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '納品書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  delivery_slip_number: z.string().max(255).meta({ description: '納品書番号' }),
  branch_no: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: '枝番' })
    .exactOptional(),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  template_name: z.string().max(255).meta({ description: '帳票テンプレート名' }).exactOptional(),
  delivery_slip_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '納品日' }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '発生日' })
    .exactOptional(),
  payment_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({
      description:
        '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。',
    })
    .exactOptional(),
  payment_type: z
    .enum(['transfer', 'direct_debit'])
    .meta({ description: '入金方法 (振込: transfer, 振替: direct_debit)' })
    .exactOptional(),
  delivery_slip_note: z.string().max(4000).meta({ description: '備考' }),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  payment_status: z
    .enum(['settled', 'unsettled'])
    .meta({ description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）' }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  deal_status: z
    .enum(['registered', 'unregistered'])
    .meta({ description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）' }),
  deal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' })
    .exactOptional(),
  tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' })
    .exactOptional(),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  withholding_tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' })
    .exactOptional(),
  total_amount: z.number().meta({ description: '合計金額' }),
  created_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '作成日時' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  amount_including_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税抜' })
    .exactOptional(),
  amount_tax_10: z.number().nullable().meta({ description: '10%対象 消費税' }).exactOptional(),
  amount_including_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税抜' })
    .exactOptional(),
  amount_tax_8: z.number().nullable().meta({ description: '8%対象 消費税' }).exactOptional(),
  amount_including_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税抜' })
    .exactOptional(),
  amount_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 消費税' })
    .exactOptional(),
  amount_including_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税抜' })
    .exactOptional(),
  amount_tax_0: z.number().nullable().meta({ description: '0%対象 消費税' }).exactOptional(),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)'])
    .meta({ description: '敬称（御中、様、(空白)の3つから選択）' })
    .exactOptional(),
  partner_address_zipcode: z.string().max(10).meta({ description: '郵便番号' }).exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .max(255)
    .meta({ description: '取引先 市区町村・番地' })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .max(255)
    .meta({ description: '取引先 建物名・部屋番号など' })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .max(255)
    .meta({ description: '取引先部署' })
    .exactOptional(),
  partner_contact_email_cc: z
    .string()
    .max(255)
    .meta({ description: '取引先担当者メールアドレス（CC）' })
    .exactOptional(),
  partner_contact_email_to: z
    .string()
    .max(255)
    .meta({ description: '取引先担当者メールアドレス（TO）' })
    .exactOptional(),
  partner_contact_name: z.string().max(255).meta({ description: '取引先担当者名' }).exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  partner_bank_account: z.string().max(255).meta({ description: '取引先口座' }).exactOptional(),
  partner_sending_method: z
    .enum(['email', 'posting', 'email_and_posting'])
    .nullable()
    .meta({ description: '取引先への送付方法' })
    .exactOptional(),
  company_contact_name: z.string().max(255).meta({ description: '自社担当者名' }).exactOptional(),
  company_name: z.string().max(255).meta({ description: '自社名' }).exactOptional(),
  company_description: z.string().meta({ description: '自社情報' }).exactOptional(),
  template: DeliverySlipResponseDeliverySlipTemplateSchema.exactOptional(),
  lines: z
    .array(DeliverySlipResponseDeliverySlipLinesSchema)
    .meta({ description: '納品書の明細行' }),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
})

export type DeliverySlipResponseDeliverySlip = z.infer<
  typeof DeliverySlipResponseDeliverySlipSchema
>

export const DeliverySlipResponseSchema = z.object({
  delivery_slip: DeliverySlipResponseDeliverySlipSchema,
})

export type DeliverySlipResponse = z.infer<typeof DeliverySlipResponseSchema>

export const DeliverySlipShowResponseDeliverySlipLinesSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '明細行ID' }),
  type: z
    .enum(['item', 'text'])
    .meta({
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    }),
  description: z.string().max(255).meta({ description: '摘要（品名）' }),
  unit: z.string().max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .nullable()
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .nullable()
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .nullable()
    .meta({ description: '税率（%）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({ description: '軽減税率対象（true: 対象、 false: 対象外）' })
    .exactOptional(),
  withholding: z.boolean().meta({ description: '源泉徴収対象' }),
  amount_excluding_tax: z.number().nullable().meta({ description: '税別金額' }).exactOptional(),
})

export type DeliverySlipShowResponseDeliverySlipLines = z.infer<
  typeof DeliverySlipShowResponseDeliverySlipLinesSchema
>

export const DeliverySlipShowResponseDeliverySlipSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '納品書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  delivery_slip_number: z.string().max(255).meta({ description: '納品書番号' }),
  branch_no: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: '枝番' })
    .exactOptional(),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  template_name: z.string().max(255).meta({ description: '帳票テンプレート名' }).exactOptional(),
  delivery_slip_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '納品日' }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '発生日' })
    .exactOptional(),
  delivery_slip_note: z.string().max(4000).meta({ description: '備考' }),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  payment_status: z
    .enum(['settled', 'unsettled'])
    .meta({ description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）' }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  deal_status: z
    .enum(['registered', 'unregistered'])
    .meta({ description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）' }),
  deal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' })
    .exactOptional(),
  tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' })
    .exactOptional(),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  withholding_tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' })
    .exactOptional(),
  total_amount: z.number().meta({ description: '合計金額' }),
  created_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '作成日時' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  amount_including_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税抜' })
    .exactOptional(),
  amount_tax_10: z.number().nullable().meta({ description: '10%対象 消費税' }).exactOptional(),
  amount_including_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税抜' })
    .exactOptional(),
  amount_tax_8: z.number().nullable().meta({ description: '8%対象 消費税' }).exactOptional(),
  amount_including_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税抜' })
    .exactOptional(),
  amount_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 消費税' })
    .exactOptional(),
  amount_including_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税抜' })
    .exactOptional(),
  amount_tax_0: z.number().nullable().meta({ description: '0%対象 消費税' }).exactOptional(),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)'])
    .meta({ description: '敬称（御中、様、(空白)の3つから選択）' })
    .exactOptional(),
  partner_address_zipcode: z.string().max(10).meta({ description: '郵便番号' }).exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .max(255)
    .meta({ description: '取引先 市区町村・番地' })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .max(255)
    .meta({ description: '取引先 建物名・部屋番号など' })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .max(255)
    .meta({ description: '取引先部署' })
    .exactOptional(),
  partner_contact_name: z.string().max(255).meta({ description: '取引先担当者名' }).exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  company_contact_name: z.string().max(255).meta({ description: '自社担当者名' }).exactOptional(),
  company_name: z
    .string()
    .max(255)
    .meta({
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    })
    .exactOptional(),
  company_description: z
    .string()
    .max(255)
    .meta({
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    })
    .exactOptional(),
  template: DeliverySlipResponseDeliverySlipTemplateSchema.exactOptional(),
  lines: z
    .array(DeliverySlipShowResponseDeliverySlipLinesSchema)
    .meta({ description: '納品書の明細行' }),
  email_url_file_downloaded_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' })
    .exactOptional(),
  email_url_file_downloaded_status: z
    .enum(['downloaded', 'undownloaded'])
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロードステータス' })
    .exactOptional(),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
  sales_management_origin: z
    .boolean()
    .meta({ description: 'freee販売から作成された帳票かどうか' })
    .exactOptional(),
})

export type DeliverySlipShowResponseDeliverySlip = z.infer<
  typeof DeliverySlipShowResponseDeliverySlipSchema
>

export const DeliverySlipShowResponseSchema = z.object({
  delivery_slip: DeliverySlipShowResponseDeliverySlipSchema,
})

export type DeliverySlipShowResponse = z.infer<typeof DeliverySlipShowResponseSchema>

export const InvoiceCancelStatusResponseSchema = z.object({
  invoice: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '請求書ID' }),
    cancel_status: z
      .enum(['canceled', 'uncanceled'])
      .meta({ description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）' }),
  }),
})

export type InvoiceCancelStatusResponse = z.infer<typeof InvoiceCancelStatusResponseSchema>

export const InvoiceIndexResponseInvoicesSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '請求書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  invoice_number: z.string().max(255).meta({ description: '請求書番号' }),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  billing_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '請求日' }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '発生日' })
    .exactOptional(),
  payment_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({
      description:
        '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
    })
    .exactOptional(),
  payment_type: z
    .enum(['transfer', 'direct_debit', 'card', 'cash', 'bill_payable'])
    .meta({
      description:
        "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
    })
    .exactOptional(),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  payment_status: z
    .enum(['settled', 'unsettled', 'canceled', 'unprocessed', 'failed'])
    .meta({
      description:
        '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
    }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  deal_status: z
    .enum(['registered', 'unregistered'])
    .meta({ description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）' }),
  deal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' })
    .exactOptional(),
  total_amount: z.number().meta({ description: '合計金額' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  amount_brought_forward: z
    .number()
    .min(-999999999999)
    .max(999999999999)
    .nullable()
    .meta({ description: '繰越金額' }),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  company_contact_name: z
    .string()
    .max(255)
    .meta({ description: '自社担当者 (デフォルト: 表示ユーザー名)' })
    .exactOptional(),
  email_url_file_downloaded_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' })
    .exactOptional(),
  email_url_file_downloaded_status: z
    .enum(['downloaded', 'undownloaded'])
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロードステータス' })
    .exactOptional(),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
  sales_management_origin: z
    .boolean()
    .meta({ description: 'freee販売から作成された帳票かどうか' })
    .exactOptional(),
})

export type InvoiceIndexResponseInvoices = z.infer<typeof InvoiceIndexResponseInvoicesSchema>

export const InvoiceIndexResponseSchema = z.object({
  invoices: z.array(InvoiceIndexResponseInvoicesSchema),
})

export type InvoiceIndexResponse = z.infer<typeof InvoiceIndexResponseSchema>

export const InvoiceRequestLinesSchema = z.object({
  type: z
    .enum(['item', 'text'])
    .default('item')
    .meta({
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    })
    .exactOptional(),
  description: z.string().min(1).max(255).meta({ description: '摘要（品名）' }).exactOptional(),
  sales_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '取引日' })
    .exactOptional(),
  unit: z.string().min(1).max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .regex(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .meta({ description: '税率（%）（帳票の税額計算に用います。）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    })
    .exactOptional(),
  withholding: z.boolean().meta({ description: '源泉徴収対象' }).exactOptional(),
  account_item_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '勘定科目ID（取引登録の下書き保存で利用されます。）' })
    .exactOptional(),
  tax_code: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: '税区分コード（取引登録の下書き保存で利用されます。）' })
    .exactOptional(),
  item_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '品目ID（取引登録の下書き保存で利用されます。）' })
    .exactOptional(),
  section_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({
      description:
        '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
    })
    .exactOptional(),
  tag_ids: z.array(z.int()).exactOptional(),
  segment_1_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    })
    .exactOptional(),
  segment_2_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    })
    .exactOptional(),
  segment_3_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    })
    .exactOptional(),
})

export type InvoiceRequestLines = z.infer<typeof InvoiceRequestLinesSchema>

export const InvoiceRequestSchema = z.object({
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
    })
    .exactOptional(),
  invoice_number: z
    .string()
    .max(255)
    .meta({
      description:
        '請求書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    })
    .exactOptional(),
  branch_no: z.int().min(0).max(2147483647).meta({ description: '枝番' }).exactOptional(),
  billing_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '請求日' }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({
      description:
        '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、請求日が補完されます。',
    })
    .exactOptional(),
  payment_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({
      description:
        '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
    })
    .exactOptional(),
  payment_type: z
    .enum(['transfer', 'direct_debit', 'card'])
    .default('transfer')
    .meta({
      description:
        "入金方法 (振込: transfer, 振替: direct_debit, カード: card)\n- payment_typeがcardの場合、決済連携（M's PayBridge連携）の設定が必要です。\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。",
    })
    .exactOptional(),
  subject: z.string().min(1).max(255).meta({ description: '件名' }).exactOptional(),
  tax_entry_method: z
    .enum(['in', 'out'])
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' }),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  withholding_tax_entry_method: z
    .enum(['in', 'out'])
    .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' }),
  include_amount_brought_forward: z
    .boolean()
    .meta({
      description:
        '繰越金額を含めるかどうか（true: 含める、false: 含めない）<br>\n- 含める場合は、amount_brought_forwardに繰越金額を指定することができます。\n- 含める場合でamount_brought_forwardの指定がない場合は、 帳票に指定されたpartner_id, partner_codeに紐づく未決済残高が繰越金額として利用されます。',
    })
    .exactOptional(),
  amount_brought_forward: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(-999999999999n).max(999999999999n))
    .meta({
      description:
        '繰越金額<br>\ninclude_amount_brought_forward に true を指定する場合のみ、指定できます。',
    })
    .exactOptional(),
  invoice_note: z.string().min(0).max(4000).meta({ description: '備考' }).exactOptional(),
  memo: z.string().min(1).max(2000).meta({ description: '社内メモ' }).exactOptional(),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    })
    .exactOptional(),
  partner_code: z
    .string()
    .meta({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)', '（空白）'])
    .meta({
      description:
        '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    }),
  partner_address_zipcode: z
    .string()
    .regex(/^[0-9]{3}-?[0-9]{4}$/)
    .min(1)
    .max(10)
    .meta({
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    })
    .exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    })
    .exactOptional(),
  partner_contact_email_cc: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    })
    .exactOptional(),
  partner_contact_email_to: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    })
    .exactOptional(),
  partner_contact_name: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    })
    .exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    })
    .exactOptional(),
  partner_sending_method: z
    .enum(['email', 'posting', 'email_and_posting'])
    .nullable()
    .meta({
      description:
        '取引先への送付方法\n- 一括送付時に取引先マスタに登録された送付方法以外を利用したい場合に指定します。\n- 入力がない場合、取引先マスタに登録された送付方法で一括送付を行います。',
    })
    .exactOptional(),
  partner_bank_account: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先口座\n- payment_typeがdirect_debitの場合に指定可能です。\n- 入力がない場合またはpayment_typeがtransferの場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先口座が利用されます。',
    })
    .exactOptional(),
  company_contact_name: z
    .string()
    .max(255)
    .meta({ description: '自社担当者(デフォルトは表示ユーザー名が補完されます)' })
    .exactOptional(),
  company_name: z
    .string()
    .max(255)
    .meta({ description: '自社名を上書きする場合に指定します。' })
    .exactOptional(),
  company_description: z
    .string()
    .max(255)
    .meta({ description: '自社説明を上書きする場合に指定します。' })
    .exactOptional(),
  bank_account_to_transfer: z
    .string()
    .max(255)
    .meta({ description: '振込先を上書きする場合に指定します。' })
    .exactOptional(),
  lines: z.array(InvoiceRequestLinesSchema).meta({ description: '請求書の明細行' }),
})

export type InvoiceRequest = z.infer<typeof InvoiceRequestSchema>

export const InvoiceResponseInvoiceTemplateSchema = z
  .object({
    title: z.string().meta({ description: '請求書タイトル' }).exactOptional(),
    invoice_registration_number: z
      .string()
      .meta({
        description:
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
      })
      .exactOptional(),
    company_name: z.string().meta({ description: '自社名' }).exactOptional(),
    company_description: z.string().meta({ description: '自社情報' }).exactOptional(),
    bank_account_to_transfer: z.string().meta({ description: '振込先' }).exactOptional(),
    message: z.string().meta({ description: 'メッセージ' }).exactOptional(),
  })
  .meta({ description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）' })

export type InvoiceResponseInvoiceTemplate = z.infer<typeof InvoiceResponseInvoiceTemplateSchema>

export const InvoiceResponseInvoiceLinesSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '明細行ID' }),
  type: z
    .enum(['item', 'text'])
    .meta({
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
    }),
  description: z.string().max(255).meta({ description: '摘要（品名）' }),
  sales_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '取引日' })
    .exactOptional(),
  unit: z.string().max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .nullable()
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .nullable()
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .nullable()
    .meta({ description: '税率（%）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({ description: '軽減税率対象（true: 対象、 false: 対象外）' })
    .exactOptional(),
  withholding: z.boolean().meta({ description: '源泉徴収対象' }),
  amount_excluding_tax: z.number().nullable().meta({ description: '税別金額' }).exactOptional(),
  account_item_id: z
    .int()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '勘定科目ID' })
    .exactOptional(),
  tax_code: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: '税区分コード' })
    .exactOptional(),
  item_id: z
    .int()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '品目ID' })
    .exactOptional(),
  section_id: z
    .int()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '部門ID' })
    .exactOptional(),
  tag_ids: z.array(z.int()).exactOptional(),
  segment_1_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: 'セグメント１ID' })
    .exactOptional(),
  segment_2_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: 'セグメント２ID' })
    .exactOptional(),
  segment_3_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: 'セグメント３ID' })
    .exactOptional(),
})

export type InvoiceResponseInvoiceLines = z.infer<typeof InvoiceResponseInvoiceLinesSchema>

export const InvoiceResponseInvoiceSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '請求書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  invoice_number: z.string().max(255).meta({ description: '請求書番号' }),
  branch_no: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: '枝番' })
    .exactOptional(),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  template_name: z.string().max(255).meta({ description: '帳票テンプレート名' }).exactOptional(),
  billing_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '請求日' }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '発生日' })
    .exactOptional(),
  payment_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({
      description:
        '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
    })
    .exactOptional(),
  payment_type: z
    .enum(['transfer', 'direct_debit', 'card', 'cash', 'bill_payable'])
    .meta({
      description:
        "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがcardの場合、決済連携（M's PayBridge連携）の設定が必要です。\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
    })
    .exactOptional(),
  invoice_note: z.string().max(4000).meta({ description: '備考' }),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  payment_status: z
    .enum(['settled', 'unsettled', 'canceled', 'unprocessed', 'failed'])
    .meta({
      description:
        '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
    }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  deal_status: z
    .enum(['registered', 'unregistered'])
    .meta({ description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）' }),
  deal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' })
    .exactOptional(),
  tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' })
    .exactOptional(),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  withholding_tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' })
    .exactOptional(),
  total_amount: z.number().meta({ description: '合計金額' }),
  created_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '作成日時' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  amount_including_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税抜' })
    .exactOptional(),
  amount_tax_10: z.number().nullable().meta({ description: '10%対象 消費税' }).exactOptional(),
  amount_including_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税抜' })
    .exactOptional(),
  amount_tax_8: z.number().nullable().meta({ description: '8%対象 消費税' }).exactOptional(),
  amount_including_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税抜' })
    .exactOptional(),
  amount_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 消費税' })
    .exactOptional(),
  amount_including_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税抜' })
    .exactOptional(),
  amount_tax_0: z.number().nullable().meta({ description: '0%対象 消費税' }).exactOptional(),
  amount_brought_forward: z
    .number()
    .min(-999999999999)
    .max(999999999999)
    .nullable()
    .meta({ description: '繰越金額' }),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)'])
    .meta({ description: '敬称（御中、様、(空白)の3つから選択）' })
    .exactOptional(),
  partner_address_zipcode: z.string().max(10).meta({ description: '郵便番号' }).exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .max(255)
    .meta({ description: '取引先 市区町村・番地' })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .max(255)
    .meta({ description: '取引先 建物名・部屋番号など' })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .max(255)
    .meta({ description: '取引先部署' })
    .exactOptional(),
  partner_contact_email_cc: z
    .string()
    .max(255)
    .meta({ description: '取引先担当者メールアドレス（CC）' })
    .exactOptional(),
  partner_contact_email_to: z
    .string()
    .max(255)
    .meta({ description: '取引先担当者メールアドレス（TO）' })
    .exactOptional(),
  partner_contact_name: z.string().max(255).meta({ description: '取引先担当者名' }).exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  partner_bank_account: z.string().max(255).meta({ description: '取引先口座' }).exactOptional(),
  partner_sending_method: z
    .enum(['email', 'posting', 'email_and_posting'])
    .nullable()
    .meta({ description: '取引先への送付方法' })
    .exactOptional(),
  company_contact_name: z.string().max(255).meta({ description: '自社担当者名' }).exactOptional(),
  company_name: z.string().max(255).meta({ description: '自社名' }).exactOptional(),
  company_description: z.string().meta({ description: '自社情報' }).exactOptional(),
  bank_account_to_transfer: z.string().meta({ description: '振込先' }).exactOptional(),
  template: InvoiceResponseInvoiceTemplateSchema.exactOptional(),
  lines: z.array(InvoiceResponseInvoiceLinesSchema).meta({ description: '請求書の明細行' }),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
})

export type InvoiceResponseInvoice = z.infer<typeof InvoiceResponseInvoiceSchema>

export const InvoiceResponseSchema = z.object({ invoice: InvoiceResponseInvoiceSchema })

export type InvoiceResponse = z.infer<typeof InvoiceResponseSchema>

export const InvoiceShowResponseInvoiceLinesSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '明細行ID' }),
  type: z
    .enum(['item', 'text'])
    .meta({
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    }),
  description: z.string().max(255).meta({ description: '摘要（品名）' }),
  sales_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '取引日' })
    .exactOptional(),
  unit: z.string().max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .nullable()
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .nullable()
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .nullable()
    .meta({ description: '税率（%）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({ description: '軽減税率対象（true: 対象、 false: 対象外）' })
    .exactOptional(),
  withholding: z.boolean().meta({ description: '源泉徴収対象' }),
  amount_excluding_tax: z.number().nullable().meta({ description: '税別金額' }).exactOptional(),
})

export type InvoiceShowResponseInvoiceLines = z.infer<typeof InvoiceShowResponseInvoiceLinesSchema>

export const InvoiceShowResponseInvoiceSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '請求書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  invoice_number: z.string().max(255).meta({ description: '請求書番号' }),
  branch_no: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: '枝番' })
    .exactOptional(),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  template_name: z.string().max(255).meta({ description: '帳票テンプレート名' }).exactOptional(),
  billing_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '請求日' }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '発生日' })
    .exactOptional(),
  payment_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({
      description:
        '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
    })
    .exactOptional(),
  payment_type: z
    .enum(['transfer', 'direct_debit', 'card', 'cash', 'bill_payable'])
    .meta({
      description:
        "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
    })
    .exactOptional(),
  invoice_note: z.string().max(4000).meta({ description: '備考' }),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  payment_status: z
    .enum(['settled', 'unsettled', 'canceled', 'unprocessed', 'failed'])
    .meta({
      description:
        '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
    }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  deal_status: z
    .enum(['registered', 'unregistered'])
    .meta({ description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）' }),
  deal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' })
    .exactOptional(),
  tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' })
    .exactOptional(),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  withholding_tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' })
    .exactOptional(),
  total_amount: z.number().meta({ description: '合計金額' }),
  created_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '作成日時' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  amount_including_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税抜' })
    .exactOptional(),
  amount_tax_10: z.number().nullable().meta({ description: '10%対象 消費税' }).exactOptional(),
  amount_including_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税抜' })
    .exactOptional(),
  amount_tax_8: z.number().nullable().meta({ description: '8%対象 消費税' }).exactOptional(),
  amount_including_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税抜' })
    .exactOptional(),
  amount_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 消費税' })
    .exactOptional(),
  amount_including_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税抜' })
    .exactOptional(),
  amount_tax_0: z.number().nullable().meta({ description: '0%対象 消費税' }).exactOptional(),
  amount_brought_forward: z
    .number()
    .min(-999999999999)
    .max(999999999999)
    .nullable()
    .meta({ description: '繰越金額' }),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)'])
    .meta({ description: '敬称（御中、様、(空白)の3つから選択）' })
    .exactOptional(),
  partner_address_zipcode: z.string().max(10).meta({ description: '郵便番号' }).exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .max(255)
    .meta({ description: '取引先 市区町村・番地' })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .max(255)
    .meta({ description: '取引先 建物名・部屋番号など' })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .max(255)
    .meta({ description: '取引先部署' })
    .exactOptional(),
  partner_contact_name: z.string().max(255).meta({ description: '取引先担当者名' }).exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  partner_bank_account: z.string().max(255).meta({ description: '取引先口座' }).exactOptional(),
  company_contact_name: z.string().max(255).meta({ description: '自社担当者名' }).exactOptional(),
  company_name: z
    .string()
    .max(255)
    .meta({
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    })
    .exactOptional(),
  company_description: z
    .string()
    .meta({
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    })
    .exactOptional(),
  bank_account_to_transfer: z.string().meta({ description: '振込先' }).exactOptional(),
  template: InvoiceResponseInvoiceTemplateSchema.exactOptional(),
  lines: z.array(InvoiceShowResponseInvoiceLinesSchema).meta({ description: '請求書の明細行' }),
  email_url_file_downloaded_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' })
    .exactOptional(),
  email_url_file_downloaded_status: z
    .enum(['downloaded', 'undownloaded'])
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロードステータス' })
    .exactOptional(),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
  sales_management_origin: z
    .boolean()
    .meta({ description: 'freee販売から作成された帳票かどうか' })
    .exactOptional(),
})

export type InvoiceShowResponseInvoice = z.infer<typeof InvoiceShowResponseInvoiceSchema>

export const InvoiceShowResponseSchema = z.object({ invoice: InvoiceShowResponseInvoiceSchema })

export type InvoiceShowResponse = z.infer<typeof InvoiceShowResponseSchema>

export const PaymentNoticeCancelStatusResponseSchema = z.object({
  payment_notice: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '支払通知書ID' }),
    cancel_status: z
      .enum(['canceled', 'uncanceled'])
      .meta({ description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）' }),
  }),
})

export type PaymentNoticeCancelStatusResponse = z.infer<
  typeof PaymentNoticeCancelStatusResponseSchema
>

export const PaymentNoticeIndexResponsePaymentNoticesSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '支払通知書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  payment_notice_number: z.string().max(255).meta({ description: '支払通知書番号' }),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  payment_notice_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '支払通知書日付' }),
  collects_on: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '支払予定日' })
    .exactOptional(),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  total_amount: z.number().meta({ description: '合計金額' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  company_contact_name: z
    .string()
    .max(255)
    .meta({ description: '自社担当者 (デフォルト: 表示ユーザー名)' })
    .exactOptional(),
  email_url_file_downloaded_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' })
    .exactOptional(),
  email_url_file_downloaded_status: z
    .enum(['downloaded', 'undownloaded'])
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロードステータス' })
    .exactOptional(),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
})

export type PaymentNoticeIndexResponsePaymentNotices = z.infer<
  typeof PaymentNoticeIndexResponsePaymentNoticesSchema
>

export const PaymentNoticeIndexResponseSchema = z.object({
  payment_notices: z.array(PaymentNoticeIndexResponsePaymentNoticesSchema),
})

export type PaymentNoticeIndexResponse = z.infer<typeof PaymentNoticeIndexResponseSchema>

export const PaymentNoticeRequestLinesSchema = z.object({
  type: z
    .enum(['item', 'text'])
    .default('item')
    .meta({
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    })
    .exactOptional(),
  description: z.string().min(1).max(255).meta({ description: '摘要（品名）' }).exactOptional(),
  sales_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '取引日' })
    .exactOptional(),
  unit: z.string().min(1).max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .regex(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .meta({ description: '税率（%）（帳票の税率計算に用います。）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    })
    .exactOptional(),
})

export type PaymentNoticeRequestLines = z.infer<typeof PaymentNoticeRequestLinesSchema>

export const PaymentNoticeRequestSchema = z.object({
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
    })
    .exactOptional(),
  payment_notice_number: z
    .string()
    .max(255)
    .meta({
      description:
        '支払通知書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    })
    .exactOptional(),
  branch_no: z.int().min(0).max(2147483647).meta({ description: '枝番' }).exactOptional(),
  payment_notice_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '支払通知書日付' }),
  collects_on: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '支払予定日' })
    .exactOptional(),
  payment_condition: z.string().min(1).max(255).meta({ description: '支払方法' }).exactOptional(),
  subject: z.string().min(1).max(255).meta({ description: '件名' }).exactOptional(),
  tax_entry_method: z
    .enum(['in', 'out'])
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' }),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  payment_notice_note: z.string().min(0).max(4000).meta({ description: '備考' }).exactOptional(),
  memo: z.string().min(1).max(2000).meta({ description: '社内メモ' }).exactOptional(),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    })
    .exactOptional(),
  partner_code: z
    .string()
    .meta({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)', '（空白）'])
    .meta({
      description:
        '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    }),
  partner_address_zipcode: z
    .string()
    .regex(/^[0-9]{3}-?[0-9]{4}$/)
    .min(1)
    .max(10)
    .meta({
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    })
    .exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    })
    .exactOptional(),
  partner_contact_name: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    })
    .exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    })
    .exactOptional(),
  company_contact_name: z
    .string()
    .max(255)
    .meta({ description: '自社担当者(デフォルトは操作者の表示ユーザー名が補完されます)' })
    .exactOptional(),
  company_name: z
    .string()
    .max(255)
    .meta({ description: '自社名を上書きする場合に指定します。' })
    .exactOptional(),
  company_description: z
    .string()
    .max(255)
    .meta({ description: '自社説明を上書きする場合に指定します。' })
    .exactOptional(),
  lines: z.array(PaymentNoticeRequestLinesSchema).meta({ description: '支払通知書の明細行' }),
})

export type PaymentNoticeRequest = z.infer<typeof PaymentNoticeRequestSchema>

export const PaymentNoticeResponsePaymentNoticeTemplateSchema = z
  .object({
    title: z.string().meta({ description: '支払通知書タイトル' }).exactOptional(),
    company_name: z.string().meta({ description: '自社名' }).exactOptional(),
    company_description: z.string().meta({ description: '自社情報' }).exactOptional(),
    message: z.string().meta({ description: 'メッセージ' }).exactOptional(),
  })
  .meta({ description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）' })

export type PaymentNoticeResponsePaymentNoticeTemplate = z.infer<
  typeof PaymentNoticeResponsePaymentNoticeTemplateSchema
>

export const PaymentNoticeResponsePaymentNoticeLinesSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '明細行ID' }),
  type: z
    .enum(['item', 'text'])
    .meta({ description: '明細の種類\n- item: 品目行\n- text: テキスト行' }),
  description: z.string().max(255).meta({ description: '摘要（品名）' }),
  sales_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '取引日' })
    .exactOptional(),
  unit: z.string().max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .nullable()
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .nullable()
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .nullable()
    .meta({ description: '税率（%）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({ description: '軽減税率対象（true: 対象、 false: 対象外）' })
    .exactOptional(),
  amount_excluding_tax: z.number().nullable().meta({ description: '税別金額' }).exactOptional(),
})

export type PaymentNoticeResponsePaymentNoticeLines = z.infer<
  typeof PaymentNoticeResponsePaymentNoticeLinesSchema
>

export const PaymentNoticeResponsePaymentNoticeSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '支払通知書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  payment_notice_number: z.string().max(255).meta({ description: '支払通知書番号' }),
  branch_no: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: '枝番' })
    .exactOptional(),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  template_name: z.string().max(255).meta({ description: '帳票テンプレート名' }).exactOptional(),
  payment_notice_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '支払通知書日付' }),
  collects_on: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '支払予定日' })
    .exactOptional(),
  payment_condition: z.string().max(255).meta({ description: '支払方法' }).exactOptional(),
  payment_notice_note: z.string().max(4000).meta({ description: '備考' }),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' })
    .exactOptional(),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  total_amount: z.number().meta({ description: '合計金額' }),
  created_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '作成日時' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  amount_including_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税抜' })
    .exactOptional(),
  amount_tax_10: z.number().nullable().meta({ description: '10%対象 消費税' }).exactOptional(),
  amount_including_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税抜' })
    .exactOptional(),
  amount_tax_8: z.number().nullable().meta({ description: '8%対象 消費税' }).exactOptional(),
  amount_including_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税抜' })
    .exactOptional(),
  amount_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 消費税' })
    .exactOptional(),
  amount_including_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税抜' })
    .exactOptional(),
  amount_tax_0: z.number().nullable().meta({ description: '0%対象 消費税' }).exactOptional(),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)'])
    .meta({ description: '敬称（御中、様、(空白)の3つから選択）' })
    .exactOptional(),
  partner_address_zipcode: z.string().max(10).meta({ description: '郵便番号' }).exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .max(255)
    .meta({ description: '取引先 市区町村・番地' })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .max(255)
    .meta({ description: '取引先 建物名・部屋番号など' })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .max(255)
    .meta({ description: '取引先部署' })
    .exactOptional(),
  partner_contact_name: z.string().max(255).meta({ description: '取引先担当者名' }).exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  company_contact_name: z.string().max(255).meta({ description: '自社担当者名' }).exactOptional(),
  company_name: z
    .string()
    .max(255)
    .meta({
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    })
    .exactOptional(),
  company_description: z
    .string()
    .max(255)
    .meta({
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    })
    .exactOptional(),
  template: PaymentNoticeResponsePaymentNoticeTemplateSchema.exactOptional(),
  lines: z
    .array(PaymentNoticeResponsePaymentNoticeLinesSchema)
    .meta({ description: '支払通知書の明細行' }),
  email_url_file_downloaded_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' })
    .exactOptional(),
  email_url_file_downloaded_status: z
    .enum(['downloaded', 'undownloaded'])
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロードステータス' })
    .exactOptional(),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
})

export type PaymentNoticeResponsePaymentNotice = z.infer<
  typeof PaymentNoticeResponsePaymentNoticeSchema
>

export const PaymentNoticeResponseSchema = z.object({
  payment_notice: PaymentNoticeResponsePaymentNoticeSchema,
})

export type PaymentNoticeResponse = z.infer<typeof PaymentNoticeResponseSchema>

export const PaymentNoticeShowResponsePaymentNoticeLinesSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '明細行ID' }),
  type: z
    .enum(['item', 'text'])
    .meta({
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    }),
  description: z.string().max(255).meta({ description: '摘要（品名）' }),
  sales_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '取引日' })
    .exactOptional(),
  unit: z.string().max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .nullable()
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .nullable()
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .nullable()
    .meta({ description: '税率（%）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({ description: '軽減税率対象（true: 対象、 false: 対象外）' })
    .exactOptional(),
  amount_excluding_tax: z.number().nullable().meta({ description: '税別金額' }).exactOptional(),
})

export type PaymentNoticeShowResponsePaymentNoticeLines = z.infer<
  typeof PaymentNoticeShowResponsePaymentNoticeLinesSchema
>

export const PaymentNoticeShowResponsePaymentNoticeSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '支払通知書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  payment_notice_number: z.string().max(255).meta({ description: '支払通知書番号' }),
  branch_no: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: '枝番' })
    .exactOptional(),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  template_name: z.string().max(255).meta({ description: '帳票テンプレート名' }).exactOptional(),
  payment_notice_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '支払通知書日付' }),
  collects_on: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '支払予定日' })
    .exactOptional(),
  payment_condition: z.string().max(255).meta({ description: '支払方法' }).exactOptional(),
  payment_notice_note: z.string().max(4000).meta({ description: '備考' }),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' })
    .exactOptional(),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  total_amount: z.number().meta({ description: '合計金額' }),
  created_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '作成日時' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  amount_including_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税抜' })
    .exactOptional(),
  amount_tax_10: z.number().nullable().meta({ description: '10%対象 消費税' }).exactOptional(),
  amount_including_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税抜' })
    .exactOptional(),
  amount_tax_8: z.number().nullable().meta({ description: '8%対象 消費税' }).exactOptional(),
  amount_including_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税抜' })
    .exactOptional(),
  amount_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 消費税' })
    .exactOptional(),
  amount_including_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税抜' })
    .exactOptional(),
  amount_tax_0: z.number().nullable().meta({ description: '0%対象 消費税' }).exactOptional(),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)'])
    .meta({ description: '敬称（御中、様、(空白)の3つから選択）' })
    .exactOptional(),
  partner_address_zipcode: z.string().max(10).meta({ description: '郵便番号' }).exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .max(255)
    .meta({ description: '取引先 市区町村・番地' })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .max(255)
    .meta({ description: '取引先 建物名・部屋番号など' })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .max(255)
    .meta({ description: '取引先部署' })
    .exactOptional(),
  partner_contact_name: z.string().max(255).meta({ description: '取引先担当者名' }).exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  company_contact_name: z.string().max(255).meta({ description: '自社担当者名' }).exactOptional(),
  company_name: z
    .string()
    .max(255)
    .meta({
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    })
    .exactOptional(),
  company_description: z
    .string()
    .max(255)
    .meta({
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    })
    .exactOptional(),
  template: PaymentNoticeResponsePaymentNoticeTemplateSchema.exactOptional(),
  lines: z
    .array(PaymentNoticeShowResponsePaymentNoticeLinesSchema)
    .meta({ description: '支払通知書の明細行' }),
  email_url_file_downloaded_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' })
    .exactOptional(),
  email_url_file_downloaded_status: z
    .enum(['downloaded', 'undownloaded'])
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロードステータス' })
    .exactOptional(),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
})

export type PaymentNoticeShowResponsePaymentNotice = z.infer<
  typeof PaymentNoticeShowResponsePaymentNoticeSchema
>

export const PaymentNoticeShowResponseSchema = z.object({
  payment_notice: PaymentNoticeShowResponsePaymentNoticeSchema,
})

export type PaymentNoticeShowResponse = z.infer<typeof PaymentNoticeShowResponseSchema>

export const PurchaseOrderCancelStatusResponseSchema = z.object({
  purchase_order: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '発注書ID' }),
    cancel_status: z
      .enum(['canceled', 'uncanceled'])
      .meta({ description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）' }),
  }),
})

export type PurchaseOrderCancelStatusResponse = z.infer<
  typeof PurchaseOrderCancelStatusResponseSchema
>

export const PurchaseOrderIndexResponsePurchaseOrdersSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '発注書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  purchase_order_number: z.string().max(255).meta({ description: '発注書番号' }),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  purchase_order_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '発注日' }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '発生日' })
    .exactOptional(),
  collects_on: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '支払予定日' })
    .exactOptional(),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  deal_status: z
    .enum(['registered', 'unregistered'])
    .meta({ description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）' }),
  payment_status: z
    .enum(['settled', 'unsettled'])
    .meta({ description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）' }),
  deal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' })
    .exactOptional(),
  total_amount: z.number().meta({ description: '合計金額' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  company_contact_name: z
    .string()
    .max(255)
    .meta({ description: '自社担当者 (デフォルト: 表示ユーザー名)' })
    .exactOptional(),
  email_url_file_downloaded_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' })
    .exactOptional(),
  email_url_file_downloaded_status: z
    .enum(['downloaded', 'undownloaded'])
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロードステータス' })
    .exactOptional(),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
})

export type PurchaseOrderIndexResponsePurchaseOrders = z.infer<
  typeof PurchaseOrderIndexResponsePurchaseOrdersSchema
>

export const PurchaseOrderIndexResponseSchema = z.object({
  purchase_orders: z.array(PurchaseOrderIndexResponsePurchaseOrdersSchema),
})

export type PurchaseOrderIndexResponse = z.infer<typeof PurchaseOrderIndexResponseSchema>

export const PurchaseOrderRequestLinesSchema = z.object({
  type: z
    .enum(['item', 'text'])
    .default('item')
    .meta({
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    })
    .exactOptional(),
  description: z.string().min(1).max(255).meta({ description: '摘要（品名）' }).exactOptional(),
  unit: z.string().min(1).max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .regex(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .meta({ description: '税率（%）（帳票の税額計算に用います。）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    })
    .exactOptional(),
  withholding: z.boolean().meta({ description: '源泉徴収対象' }).exactOptional(),
  account_item_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '勘定科目ID（取引登録の下書き保存で利用されます。）' })
    .exactOptional(),
  tax_code: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: '税区分コード（取引登録の下書き保存で利用されます。）' })
    .exactOptional(),
  item_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '品目ID（取引登録の下書き保存で利用されます。）' })
    .exactOptional(),
  section_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({
      description:
        '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
    })
    .exactOptional(),
  tag_ids: z.array(z.int()).exactOptional(),
  segment_1_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    })
    .exactOptional(),
  segment_2_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    })
    .exactOptional(),
  segment_3_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    })
    .exactOptional(),
})

export type PurchaseOrderRequestLines = z.infer<typeof PurchaseOrderRequestLinesSchema>

export const PurchaseOrderRequestSchema = z.object({
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
    })
    .exactOptional(),
  purchase_order_number: z
    .string()
    .max(255)
    .meta({
      description:
        '発注書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    })
    .exactOptional(),
  branch_no: z.int().min(0).max(2147483647).meta({ description: '枝番' }).exactOptional(),
  purchase_order_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '発注日' }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({
      description:
        '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、発注日が補完されます。',
    })
    .exactOptional(),
  subject: z.string().min(1).max(255).meta({ description: '件名' }).exactOptional(),
  tax_entry_method: z
    .enum(['in', 'out'])
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' }),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  withholding_tax_entry_method: z
    .enum(['in', 'out'])
    .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' }),
  purchase_order_note: z
    .string()
    .min(0)
    .max(4000)
    .meta({ description: '発注書備考' })
    .exactOptional(),
  collects_on: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({
      description: '支払予定日\n- 発注日（purchase_order_date）以降の日付を指定してください。',
    })
    .exactOptional(),
  delivery_deadline: z.string().max(255).meta({ description: '納品期限' }).exactOptional(),
  delivery_location: z.string().max(256).meta({ description: '納品場所' }).exactOptional(),
  payment_condition: z.string().max(256).meta({ description: '支払条件' }).exactOptional(),
  memo: z.string().min(1).max(2000).meta({ description: '社内メモ' }).exactOptional(),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    })
    .exactOptional(),
  partner_code: z
    .string()
    .meta({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)', '（空白）'])
    .meta({
      description:
        '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    }),
  partner_address_zipcode: z
    .string()
    .regex(/^[0-9]{3}-?[0-9]{4}$/)
    .min(1)
    .max(10)
    .meta({
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    })
    .exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    })
    .exactOptional(),
  partner_contact_name: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    })
    .exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    })
    .exactOptional(),
  company_contact_name: z
    .string()
    .max(255)
    .meta({ description: '自社担当者(デフォルトは表示ユーザー名が補完されます)' })
    .exactOptional(),
  company_name: z
    .string()
    .max(255)
    .meta({ description: '自社名を上書きする場合に指定します。' })
    .exactOptional(),
  company_description: z
    .string()
    .max(255)
    .meta({ description: '自社説明を上書きする場合に指定します。' })
    .exactOptional(),
  lines: z.array(PurchaseOrderRequestLinesSchema).meta({ description: '発注書の明細行' }),
})

export type PurchaseOrderRequest = z.infer<typeof PurchaseOrderRequestSchema>

export const PurchaseOrderResponsePurchaseOrderTemplateSchema = z
  .object({
    title: z.string().meta({ description: '発注書タイトル' }).exactOptional(),
    invoice_registration_number: z
      .string()
      .meta({
        description:
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
      })
      .exactOptional(),
    company_name: z.string().meta({ description: '自社名' }).exactOptional(),
    company_description: z.string().meta({ description: '自社情報' }).exactOptional(),
    message: z.string().meta({ description: 'メッセージ' }).exactOptional(),
  })
  .meta({ description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）' })

export type PurchaseOrderResponsePurchaseOrderTemplate = z.infer<
  typeof PurchaseOrderResponsePurchaseOrderTemplateSchema
>

export const PurchaseOrderResponsePurchaseOrderLinesSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '明細行ID' }),
  type: z
    .enum(['item', 'text'])
    .meta({
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
    }),
  description: z.string().max(255).meta({ description: '摘要（品名）' }),
  unit: z.string().max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .nullable()
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .nullable()
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .nullable()
    .meta({ description: '税率（%）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({ description: '軽減税率対象（true: 対象、 false: 対象外）' })
    .exactOptional(),
  withholding: z.boolean().meta({ description: '源泉徴収対象' }),
  amount_excluding_tax: z.number().nullable().meta({ description: '税別金額' }).exactOptional(),
  account_item_id: z
    .int()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '勘定科目ID' })
    .exactOptional(),
  tax_code: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: '税区分コード' })
    .exactOptional(),
  item_id: z
    .int()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '品目ID' })
    .exactOptional(),
  section_id: z
    .int()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '部門ID' })
    .exactOptional(),
  tag_ids: z.array(z.int()).exactOptional(),
  segment_1_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: 'セグメント１ID' })
    .exactOptional(),
  segment_2_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: 'セグメント２ID' })
    .exactOptional(),
  segment_3_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: 'セグメント３ID' })
    .exactOptional(),
})

export type PurchaseOrderResponsePurchaseOrderLines = z.infer<
  typeof PurchaseOrderResponsePurchaseOrderLinesSchema
>

export const PurchaseOrderResponsePurchaseOrderSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '発注書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  purchase_order_number: z.string().max(255).meta({ description: '発注書番号' }),
  branch_no: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: '枝番' })
    .exactOptional(),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  template_name: z.string().max(255).meta({ description: '帳票テンプレート名' }).exactOptional(),
  purchase_order_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '発注日' }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '発生日' })
    .exactOptional(),
  purchase_order_note: z.string().max(4000).meta({ description: '発注書備考' }),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  deal_status: z
    .enum(['registered', 'unregistered'])
    .meta({ description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）' }),
  deal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' })
    .exactOptional(),
  tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' })
    .exactOptional(),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  withholding_tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' })
    .exactOptional(),
  total_amount: z.number().meta({ description: '合計金額' }),
  created_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '作成日時' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  amount_including_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税抜' })
    .exactOptional(),
  amount_tax_10: z.number().nullable().meta({ description: '10%対象 消費税' }).exactOptional(),
  amount_including_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税抜' })
    .exactOptional(),
  amount_tax_8: z.number().nullable().meta({ description: '8%対象 消費税' }).exactOptional(),
  amount_including_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税抜' })
    .exactOptional(),
  amount_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 消費税' })
    .exactOptional(),
  amount_including_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税抜' })
    .exactOptional(),
  amount_tax_0: z.number().nullable().meta({ description: '0%対象 消費税' }).exactOptional(),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)'])
    .meta({ description: '敬称（御中、様、(空白)の3つから選択）' })
    .exactOptional(),
  partner_address_zipcode: z.string().max(10).meta({ description: '郵便番号' }).exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .max(255)
    .meta({ description: '取引先 市区町村・番地' })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .max(255)
    .meta({ description: '取引先 建物名・部屋番号など' })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .max(255)
    .meta({ description: '取引先部署' })
    .exactOptional(),
  partner_contact_name: z.string().max(255).meta({ description: '取引先担当者名' }).exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  company_contact_name: z.string().max(255).meta({ description: '自社担当者名' }).exactOptional(),
  company_name: z.string().max(255).meta({ description: '自社名' }).exactOptional(),
  company_description: z.string().meta({ description: '自社情報' }).exactOptional(),
  template: PurchaseOrderResponsePurchaseOrderTemplateSchema.exactOptional(),
  lines: z
    .array(PurchaseOrderResponsePurchaseOrderLinesSchema)
    .meta({ description: '発注書の明細行' }),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
})

export type PurchaseOrderResponsePurchaseOrder = z.infer<
  typeof PurchaseOrderResponsePurchaseOrderSchema
>

export const PurchaseOrderResponseSchema = z.object({
  purchase_order: PurchaseOrderResponsePurchaseOrderSchema,
})

export type PurchaseOrderResponse = z.infer<typeof PurchaseOrderResponseSchema>

export const PurchaseOrderShowResponsePurchaseOrderLinesSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '明細行ID' }),
  type: z
    .enum(['item', 'text'])
    .meta({
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    }),
  description: z.string().max(255).meta({ description: '摘要（品名）' }),
  unit: z.string().max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .nullable()
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .nullable()
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .nullable()
    .meta({ description: '税率（%）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({ description: '軽減税率対象（true: 対象、 false: 対象外）' })
    .exactOptional(),
  withholding: z.boolean().meta({ description: '源泉徴収対象' }),
  amount_excluding_tax: z.number().nullable().meta({ description: '税別金額' }).exactOptional(),
})

export type PurchaseOrderShowResponsePurchaseOrderLines = z.infer<
  typeof PurchaseOrderShowResponsePurchaseOrderLinesSchema
>

export const PurchaseOrderShowResponsePurchaseOrderSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '発注書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  purchase_order_number: z.string().max(255).meta({ description: '発注書番号' }),
  branch_no: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: '枝番' })
    .exactOptional(),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  template_name: z.string().max(255).meta({ description: '帳票テンプレート名' }).exactOptional(),
  purchase_order_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '発注日' }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '発生日' })
    .exactOptional(),
  purchase_order_note: z.string().max(4000).meta({ description: '発注書備考' }),
  order_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '発注日' })
    .exactOptional(),
  delivery_deadline: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: '納品期限' })
    .exactOptional(),
  delivery_location: z
    .string()
    .max(256)
    .nullable()
    .meta({ description: '納品場所' })
    .exactOptional(),
  payment_condition: z
    .string()
    .max(256)
    .nullable()
    .meta({ description: '支払条件' })
    .exactOptional(),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  deal_status: z
    .enum(['registered', 'unregistered'])
    .meta({ description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）' }),
  deal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' })
    .exactOptional(),
  tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' })
    .exactOptional(),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  withholding_tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' })
    .exactOptional(),
  total_amount: z.number().meta({ description: '合計金額' }),
  created_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '作成日時' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  amount_including_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税抜' })
    .exactOptional(),
  amount_tax_10: z.number().nullable().meta({ description: '10%対象 消費税' }).exactOptional(),
  amount_including_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税抜' })
    .exactOptional(),
  amount_tax_8: z.number().nullable().meta({ description: '8%対象 消費税' }).exactOptional(),
  amount_including_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税抜' })
    .exactOptional(),
  amount_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 消費税' })
    .exactOptional(),
  amount_including_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税抜' })
    .exactOptional(),
  amount_tax_0: z.number().nullable().meta({ description: '0%対象 消費税' }).exactOptional(),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)'])
    .meta({ description: '敬称（御中、様、(空白)の3つから選択）' })
    .exactOptional(),
  partner_address_zipcode: z.string().max(10).meta({ description: '郵便番号' }).exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .max(255)
    .meta({ description: '取引先 市区町村・番地' })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .max(255)
    .meta({ description: '取引先 建物名・部屋番号など' })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .max(255)
    .meta({ description: '取引先部署' })
    .exactOptional(),
  partner_contact_name: z.string().max(255).meta({ description: '取引先担当者名' }).exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  company_contact_name: z.string().max(255).meta({ description: '自社担当者名' }).exactOptional(),
  company_name: z
    .string()
    .max(255)
    .meta({
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    })
    .exactOptional(),
  company_description: z
    .string()
    .max(255)
    .meta({
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    })
    .exactOptional(),
  template: PurchaseOrderResponsePurchaseOrderTemplateSchema.exactOptional(),
  lines: z
    .array(PurchaseOrderShowResponsePurchaseOrderLinesSchema)
    .meta({ description: '発注書の明細行' }),
  email_url_file_downloaded_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' })
    .exactOptional(),
  email_url_file_downloaded_status: z
    .enum(['downloaded', 'undownloaded'])
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロードステータス' })
    .exactOptional(),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
})

export type PurchaseOrderShowResponsePurchaseOrder = z.infer<
  typeof PurchaseOrderShowResponsePurchaseOrderSchema
>

export const PurchaseOrderShowResponseSchema = z.object({
  purchase_order: PurchaseOrderShowResponsePurchaseOrderSchema,
})

export type PurchaseOrderShowResponse = z.infer<typeof PurchaseOrderShowResponseSchema>

export const QuotationCancelStatusResponseSchema = z.object({
  quotation: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '見積書ID' }),
    cancel_status: z
      .enum(['canceled', 'uncanceled'])
      .meta({ description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）' }),
  }),
})

export type QuotationCancelStatusResponse = z.infer<typeof QuotationCancelStatusResponseSchema>

export const QuotationIndexResponseQuotationsSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '見積書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  quotation_number: z.string().max(255).meta({ description: '見積書番号' }),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  quotation_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '見積日' }),
  expiration_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '有効期限' })
    .exactOptional(),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  total_amount: z.number().meta({ description: '合計金額' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  company_contact_name: z
    .string()
    .max(255)
    .meta({ description: '自社担当者 (デフォルト: 表示ユーザー名)' })
    .exactOptional(),
  email_url_file_downloaded_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' })
    .exactOptional(),
  email_url_file_downloaded_status: z
    .enum(['downloaded', 'undownloaded'])
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロードステータス' })
    .exactOptional(),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
  sales_management_origin: z
    .boolean()
    .meta({ description: 'freee販売から作成された帳票かどうか' })
    .exactOptional(),
})

export type QuotationIndexResponseQuotations = z.infer<
  typeof QuotationIndexResponseQuotationsSchema
>

export const QuotationIndexResponseSchema = z.object({
  quotations: z.array(QuotationIndexResponseQuotationsSchema),
})

export type QuotationIndexResponse = z.infer<typeof QuotationIndexResponseSchema>

export const QuotationRequestLinesSchema = z.object({
  type: z
    .enum(['item', 'text'])
    .default('item')
    .meta({
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    })
    .exactOptional(),
  description: z.string().min(1).max(255).meta({ description: '摘要（品名）' }).exactOptional(),
  unit: z.string().min(1).max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .regex(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .meta({ description: '税率（%）（帳票の税率計算に用います。）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    })
    .exactOptional(),
  withholding: z.boolean().meta({ description: '源泉徴収対象' }).exactOptional(),
})

export type QuotationRequestLines = z.infer<typeof QuotationRequestLinesSchema>

export const QuotationRequestSchema = z.object({
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
    })
    .exactOptional(),
  quotation_number: z
    .string()
    .max(255)
    .meta({
      description:
        '見積書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    })
    .exactOptional(),
  branch_no: z.int().min(0).max(2147483647).meta({ description: '枝番' }).exactOptional(),
  quotation_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '見積日' }),
  expiration_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '有効期限' })
    .exactOptional(),
  delivery_deadline: z.string().min(1).max(255).meta({ description: '納品期限' }).exactOptional(),
  delivery_location: z.string().min(1).max(255).meta({ description: '納品場所' }).exactOptional(),
  subject: z.string().min(1).max(255).meta({ description: '件名' }).exactOptional(),
  tax_entry_method: z
    .enum(['in', 'out'])
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' }),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  withholding_tax_entry_method: z
    .enum(['in', 'out'])
    .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' }),
  quotation_note: z.string().min(0).max(4000).meta({ description: '備考' }).exactOptional(),
  memo: z.string().min(1).max(2000).meta({ description: '社内メモ' }).exactOptional(),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    })
    .exactOptional(),
  partner_code: z
    .string()
    .meta({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)', '（空白）'])
    .meta({
      description:
        '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    }),
  partner_address_zipcode: z
    .string()
    .regex(/^[0-9]{3}-?[0-9]{4}$/)
    .min(1)
    .max(10)
    .meta({
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    })
    .exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    })
    .exactOptional(),
  partner_contact_email_cc: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    })
    .exactOptional(),
  partner_contact_email_to: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    })
    .exactOptional(),
  partner_contact_name: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    })
    .exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    })
    .exactOptional(),
  partner_sending_method: z
    .enum(['email', 'posting', 'email_and_posting'])
    .nullable()
    .meta({
      description:
        '取引先への送付方法\n- 一括送付時に取引先マスタに登録された送付方法以外を利用したい場合に指定します。\n- 入力がない場合、取引先マスタに登録された送付方法で一括送付を行います。',
    })
    .exactOptional(),
  company_contact_name: z
    .string()
    .max(255)
    .meta({ description: '自社担当者(デフォルトは操作者の表示ユーザー名が補完されます)' })
    .exactOptional(),
  company_name: z
    .string()
    .max(255)
    .meta({ description: '自社名を上書きする場合に指定します。' })
    .exactOptional(),
  company_description: z
    .string()
    .max(255)
    .meta({ description: '自社説明を上書きする場合に指定します。。' })
    .exactOptional(),
  lines: z.array(QuotationRequestLinesSchema).meta({ description: '見積書の明細行' }),
})

export type QuotationRequest = z.infer<typeof QuotationRequestSchema>

export const QuotationResponseQuotationTemplateSchema = z
  .object({
    title: z.string().meta({ description: '見積書タイトル' }).exactOptional(),
    company_name: z.string().meta({ description: '自社名' }).exactOptional(),
    company_description: z.string().meta({ description: '自社情報' }).exactOptional(),
    message: z.string().meta({ description: 'メッセージ' }).exactOptional(),
  })
  .meta({ description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）' })

export type QuotationResponseQuotationTemplate = z.infer<
  typeof QuotationResponseQuotationTemplateSchema
>

export const QuotationResponseQuotationLinesSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '明細行ID' }),
  type: z
    .enum(['item', 'text'])
    .meta({ description: '明細の種類\n- item: 品目行\n- text: テキスト行' }),
  description: z.string().max(255).meta({ description: '摘要（品名）' }),
  unit: z.string().max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .nullable()
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .nullable()
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .nullable()
    .meta({ description: '税率（%）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({ description: '軽減税率対象（true: 対象、 false: 対象外）' })
    .exactOptional(),
  withholding: z.boolean().meta({ description: '源泉徴収対象' }),
  amount_excluding_tax: z.number().nullable().meta({ description: '税別金額' }).exactOptional(),
})

export type QuotationResponseQuotationLines = z.infer<typeof QuotationResponseQuotationLinesSchema>

export const QuotationResponseQuotationSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '見積書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  quotation_number: z.string().max(255).meta({ description: '見積書番号' }),
  branch_no: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: '枝番' })
    .exactOptional(),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  template_name: z.string().max(255).meta({ description: '帳票テンプレート名' }).exactOptional(),
  quotation_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '見積日' }),
  expiration_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '有効期限' })
    .exactOptional(),
  delivery_deadline: z.string().max(255).meta({ description: '納品期限' }),
  delivery_location: z.string().max(255).meta({ description: '納品場所' }),
  quotation_note: z.string().max(4000).meta({ description: '備考' }),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' })
    .exactOptional(),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  withholding_tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' })
    .exactOptional(),
  total_amount: z.number().meta({ description: '合計金額' }),
  created_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '作成日時' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  amount_including_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税抜' })
    .exactOptional(),
  amount_tax_10: z.number().nullable().meta({ description: '10%対象 消費税' }).exactOptional(),
  amount_including_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税抜' })
    .exactOptional(),
  amount_tax_8: z.number().nullable().meta({ description: '8%対象 消費税' }).exactOptional(),
  amount_including_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税抜' })
    .exactOptional(),
  amount_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 消費税' })
    .exactOptional(),
  amount_including_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税抜' })
    .exactOptional(),
  amount_tax_0: z.number().nullable().meta({ description: '0%対象 消費税' }).exactOptional(),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)'])
    .meta({ description: '敬称（御中、様、(空白)の3つから選択）' })
    .exactOptional(),
  partner_address_zipcode: z.string().max(10).meta({ description: '郵便番号' }).exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .max(255)
    .meta({ description: '取引先 市区町村・番地' })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .max(255)
    .meta({ description: '取引先 建物名・部屋番号など' })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .max(255)
    .meta({ description: '取引先部署' })
    .exactOptional(),
  partner_contact_email_cc: z
    .string()
    .max(255)
    .meta({ description: '取引先担当者メールアドレス（CC）' })
    .exactOptional(),
  partner_contact_email_to: z
    .string()
    .max(255)
    .meta({ description: '取引先担当者メールアドレス（TO）' })
    .exactOptional(),
  partner_contact_name: z.string().max(255).meta({ description: '取引先担当者名' }).exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  partner_sending_method: z
    .enum(['email', 'posting', 'email_and_posting'])
    .nullable()
    .meta({ description: '取引先への送付方法' })
    .exactOptional(),
  company_contact_name: z.string().max(255).meta({ description: '自社担当者名' }).exactOptional(),
  company_name: z.string().max(255).meta({ description: '自社名' }).exactOptional(),
  company_description: z.string().max(255).meta({ description: '自社情報' }).exactOptional(),
  template: QuotationResponseQuotationTemplateSchema.exactOptional(),
  lines: z.array(QuotationResponseQuotationLinesSchema).meta({ description: '見積書の明細行' }),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
})

export type QuotationResponseQuotation = z.infer<typeof QuotationResponseQuotationSchema>

export const QuotationResponseSchema = z.object({ quotation: QuotationResponseQuotationSchema })

export type QuotationResponse = z.infer<typeof QuotationResponseSchema>

export const QuotationShowResponseQuotationLinesSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '明細行ID' }),
  type: z
    .enum(['item', 'text'])
    .meta({
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    }),
  description: z.string().max(255).meta({ description: '摘要（品名）' }),
  unit: z.string().max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .nullable()
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .nullable()
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .nullable()
    .meta({ description: '税率（%）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({ description: '軽減税率対象（true: 対象、 false: 対象外）' })
    .exactOptional(),
  withholding: z.boolean().meta({ description: '源泉徴収対象' }),
  amount_excluding_tax: z.number().nullable().meta({ description: '税別金額' }).exactOptional(),
})

export type QuotationShowResponseQuotationLines = z.infer<
  typeof QuotationShowResponseQuotationLinesSchema
>

export const QuotationShowResponseQuotationSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '見積書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  quotation_number: z.string().max(255).meta({ description: '見積書番号' }),
  branch_no: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: '枝番' })
    .exactOptional(),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  template_name: z.string().max(255).meta({ description: '帳票テンプレート名' }).exactOptional(),
  quotation_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '見積日' }),
  expiration_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '有効期限' })
    .exactOptional(),
  delivery_deadline: z.string().max(255).meta({ description: '納品期限' }),
  delivery_location: z.string().max(255).meta({ description: '納品場所' }),
  quotation_note: z.string().max(4000).meta({ description: '備考' }),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' })
    .exactOptional(),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  withholding_tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' })
    .exactOptional(),
  total_amount: z.number().meta({ description: '合計金額' }),
  created_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '作成日時' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  amount_including_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税抜' })
    .exactOptional(),
  amount_tax_10: z.number().nullable().meta({ description: '10%対象 消費税' }).exactOptional(),
  amount_including_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税抜' })
    .exactOptional(),
  amount_tax_8: z.number().nullable().meta({ description: '8%対象 消費税' }).exactOptional(),
  amount_including_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税抜' })
    .exactOptional(),
  amount_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 消費税' })
    .exactOptional(),
  amount_including_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税抜' })
    .exactOptional(),
  amount_tax_0: z.number().nullable().meta({ description: '0%対象 消費税' }).exactOptional(),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)'])
    .meta({ description: '敬称（御中、様、(空白)の3つから選択）' })
    .exactOptional(),
  partner_address_zipcode: z.string().max(10).meta({ description: '郵便番号' }).exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .max(255)
    .meta({ description: '取引先 市区町村・番地' })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .max(255)
    .meta({ description: '取引先 建物名・部屋番号など' })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .max(255)
    .meta({ description: '取引先部署' })
    .exactOptional(),
  partner_contact_name: z.string().max(255).meta({ description: '取引先担当者名' }).exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  company_contact_name: z.string().max(255).meta({ description: '自社担当者名' }).exactOptional(),
  company_name: z
    .string()
    .max(255)
    .meta({
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    })
    .exactOptional(),
  company_description: z
    .string()
    .max(255)
    .meta({
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    })
    .exactOptional(),
  template: QuotationResponseQuotationTemplateSchema.exactOptional(),
  lines: z.array(QuotationShowResponseQuotationLinesSchema).meta({ description: '見積書の明細行' }),
  email_url_file_downloaded_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' })
    .exactOptional(),
  email_url_file_downloaded_status: z
    .enum(['downloaded', 'undownloaded'])
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロードステータス' })
    .exactOptional(),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
  sales_management_origin: z
    .boolean()
    .meta({ description: 'freee販売から作成された帳票かどうか' })
    .exactOptional(),
})

export type QuotationShowResponseQuotation = z.infer<typeof QuotationShowResponseQuotationSchema>

export const QuotationShowResponseSchema = z.object({
  quotation: QuotationShowResponseQuotationSchema,
})

export type QuotationShowResponse = z.infer<typeof QuotationShowResponseSchema>

export const ReceiptCancelStatusResponseSchema = z.object({
  receipt: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '領収書ID' }),
    cancel_status: z
      .enum(['canceled', 'uncanceled'])
      .meta({ description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）' }),
  }),
})

export type ReceiptCancelStatusResponse = z.infer<typeof ReceiptCancelStatusResponseSchema>

export const ReceiptIndexResponseReceiptsSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '領収書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  receipt_number: z.string().max(255).meta({ description: '領収書番号' }),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  receipt_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '領収日' }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '発生日' })
    .exactOptional(),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  payment_status: z
    .enum(['settled', 'unsettled'])
    .meta({ description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）' }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  deal_status: z
    .enum(['registered', 'unregistered'])
    .meta({ description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）' }),
  deal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' })
    .exactOptional(),
  total_amount: z.number().meta({ description: '合計金額' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  company_contact_name: z
    .string()
    .max(255)
    .meta({ description: '自社担当者 (デフォルト: 表示ユーザー名)' })
    .exactOptional(),
  email_url_file_downloaded_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' })
    .exactOptional(),
  email_url_file_downloaded_status: z
    .enum(['downloaded', 'undownloaded'])
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロードステータス' })
    .exactOptional(),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
})

export type ReceiptIndexResponseReceipts = z.infer<typeof ReceiptIndexResponseReceiptsSchema>

export const ReceiptIndexResponseSchema = z.object({
  receipts: z.array(ReceiptIndexResponseReceiptsSchema),
})

export type ReceiptIndexResponse = z.infer<typeof ReceiptIndexResponseSchema>

export const ReceiptRequestLinesSchema = z.object({
  type: z
    .enum(['item', 'text'])
    .default('item')
    .meta({
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    })
    .exactOptional(),
  description: z.string().min(1).max(255).meta({ description: '摘要（品名）' }).exactOptional(),
  unit: z.string().min(1).max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .regex(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .meta({ description: '税率（%）（帳票の税額計算に用います。）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    })
    .exactOptional(),
  withholding: z.boolean().meta({ description: '源泉徴収対象' }).exactOptional(),
  account_item_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '勘定科目ID（取引登録の下書き保存で利用されます。）' })
    .exactOptional(),
  tax_code: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: '税区分コード（取引登録の下書き保存で利用されます。）' })
    .exactOptional(),
  item_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: '品目ID（取引登録の下書き保存で利用されます。）' })
    .exactOptional(),
  section_id: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({
      description:
        '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
    })
    .exactOptional(),
  tag_ids: z.array(z.int()).exactOptional(),
  segment_1_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    })
    .exactOptional(),
  segment_2_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    })
    .exactOptional(),
  segment_3_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
    })
    .exactOptional(),
})

export type ReceiptRequestLines = z.infer<typeof ReceiptRequestLinesSchema>

export const ReceiptRequestSchema = z.object({
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
    })
    .exactOptional(),
  receipt_number: z
    .string()
    .max(255)
    .meta({
      description:
        '領収書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    })
    .exactOptional(),
  branch_no: z.int().min(0).max(2147483647).meta({ description: '枝番' }).exactOptional(),
  receipt_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '領収日' }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({
      description:
        '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、領収日が補完されます。',
    })
    .exactOptional(),
  subject: z.string().min(1).max(255).meta({ description: '件名' }).exactOptional(),
  tax_entry_method: z
    .enum(['in', 'out'])
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' }),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  withholding_tax_entry_method: z
    .enum(['in', 'out'])
    .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' }),
  receipt_note: z.string().min(0).max(4000).meta({ description: '備考' }).exactOptional(),
  memo: z.string().min(1).max(2000).meta({ description: '社内メモ' }).exactOptional(),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({
      description:
        "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    })
    .exactOptional(),
  partner_code: z
    .string()
    .meta({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)', '（空白）'])
    .meta({
      description:
        '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
    }),
  partner_address_zipcode: z
    .string()
    .regex(/^[0-9]{3}-?[0-9]{4}$/)
    .min(1)
    .max(10)
    .meta({
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    })
    .exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    })
    .exactOptional(),
  partner_contact_name: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    })
    .exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    })
    .exactOptional(),
  company_contact_name: z
    .string()
    .max(255)
    .meta({ description: '自社担当者(デフォルトは表示ユーザー名が補完されます)' })
    .exactOptional(),
  company_name: z
    .string()
    .max(255)
    .meta({ description: '自社名を上書きする場合に指定します。' })
    .exactOptional(),
  company_description: z
    .string()
    .max(255)
    .meta({ description: '自社説明を上書きする場合に指定します。' })
    .exactOptional(),
  lines: z.array(ReceiptRequestLinesSchema).meta({ description: '領収書の明細行' }),
})

export type ReceiptRequest = z.infer<typeof ReceiptRequestSchema>

export const ReceiptResponseReceiptTemplateSchema = z
  .object({
    title: z.string().meta({ description: '領収書タイトル' }).exactOptional(),
    invoice_registration_number: z
      .string()
      .meta({
        description:
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
      })
      .exactOptional(),
    company_name: z.string().meta({ description: '自社名' }).exactOptional(),
    company_description: z.string().meta({ description: '自社情報' }).exactOptional(),
    message: z.string().meta({ description: 'メッセージ' }).exactOptional(),
  })
  .meta({ description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）' })

export type ReceiptResponseReceiptTemplate = z.infer<typeof ReceiptResponseReceiptTemplateSchema>

export const ReceiptResponseReceiptLinesSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '明細行ID' }),
  type: z
    .enum(['item', 'text'])
    .meta({
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
    }),
  description: z.string().max(255).meta({ description: '摘要（品名）' }),
  unit: z.string().max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .nullable()
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .nullable()
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .nullable()
    .meta({ description: '税率（%）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({ description: '軽減税率対象（true: 対象、 false: 対象外）' })
    .exactOptional(),
  withholding: z.boolean().meta({ description: '源泉徴収対象' }),
  amount_excluding_tax: z.number().nullable().meta({ description: '税別金額' }).exactOptional(),
  account_item_id: z
    .int()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '勘定科目ID' })
    .exactOptional(),
  tax_code: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: '税区分コード' })
    .exactOptional(),
  item_id: z
    .int()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '品目ID' })
    .exactOptional(),
  section_id: z
    .int()
    .min(1)
    .max(2147483647)
    .nullable()
    .meta({ description: '部門ID' })
    .exactOptional(),
  tag_ids: z.array(z.int()).exactOptional(),
  segment_1_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: 'セグメント１ID' })
    .exactOptional(),
  segment_2_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: 'セグメント２ID' })
    .exactOptional(),
  segment_3_tag_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: 'セグメント３ID' })
    .exactOptional(),
})

export type ReceiptResponseReceiptLines = z.infer<typeof ReceiptResponseReceiptLinesSchema>

export const ReceiptResponseReceiptSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '領収書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  receipt_number: z.string().max(255).meta({ description: '領収書番号' }),
  branch_no: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: '枝番' })
    .exactOptional(),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  template_name: z.string().max(255).meta({ description: '帳票テンプレート名' }).exactOptional(),
  receipt_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '領収日' }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '発生日' })
    .exactOptional(),
  receipt_note: z.string().max(4000).meta({ description: '備考' }),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  payment_status: z
    .enum(['settled', 'unsettled'])
    .meta({ description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）' }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  deal_status: z
    .enum(['registered', 'unregistered'])
    .meta({ description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）' }),
  deal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' })
    .exactOptional(),
  tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' })
    .exactOptional(),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  withholding_tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' })
    .exactOptional(),
  total_amount: z.number().meta({ description: '合計金額' }),
  created_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '作成日時' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  amount_including_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税抜' })
    .exactOptional(),
  amount_tax_10: z.number().nullable().meta({ description: '10%対象 消費税' }).exactOptional(),
  amount_including_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税抜' })
    .exactOptional(),
  amount_tax_8: z.number().nullable().meta({ description: '8%対象 消費税' }).exactOptional(),
  amount_including_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税抜' })
    .exactOptional(),
  amount_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 消費税' })
    .exactOptional(),
  amount_including_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税抜' })
    .exactOptional(),
  amount_tax_0: z.number().nullable().meta({ description: '0%対象 消費税' }).exactOptional(),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)'])
    .meta({ description: '敬称（御中、様、(空白)の3つから選択）' })
    .exactOptional(),
  partner_address_zipcode: z.string().max(10).meta({ description: '郵便番号' }).exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .max(255)
    .meta({ description: '取引先 市区町村・番地' })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .max(255)
    .meta({ description: '取引先 建物名・部屋番号など' })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .max(255)
    .meta({ description: '取引先部署' })
    .exactOptional(),
  partner_contact_name: z.string().max(255).meta({ description: '取引先担当者名' }).exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  company_contact_name: z.string().max(255).meta({ description: '自社担当者名' }).exactOptional(),
  company_name: z.string().max(255).meta({ description: '自社名' }).exactOptional(),
  company_description: z.string().meta({ description: '自社情報' }).exactOptional(),
  template: ReceiptResponseReceiptTemplateSchema.exactOptional(),
  lines: z.array(ReceiptResponseReceiptLinesSchema).meta({ description: '領収書の明細行' }),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
})

export type ReceiptResponseReceipt = z.infer<typeof ReceiptResponseReceiptSchema>

export const ReceiptResponseSchema = z.object({ receipt: ReceiptResponseReceiptSchema })

export type ReceiptResponse = z.infer<typeof ReceiptResponseSchema>

export const ReceiptShowResponseReceiptLinesSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '明細行ID' }),
  type: z
    .enum(['item', 'text'])
    .meta({
      description:
        '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
    }),
  description: z.string().max(255).meta({ description: '摘要（品名）' }),
  unit: z.string().max(255).meta({ description: '明細の単位名' }).exactOptional(),
  quantity: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .nullable()
    .meta({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' })
    .exactOptional(),
  unit_price: z
    .string()
    .nullable()
    .meta({ description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)' })
    .exactOptional(),
  tax_rate: z
    .union([z.literal(0), z.literal(8), z.literal(10)])
    .nullable()
    .meta({ description: '税率（%）' })
    .exactOptional(),
  reduced_tax_rate: z
    .boolean()
    .meta({ description: '軽減税率対象（true: 対象、 false: 対象外）' })
    .exactOptional(),
  withholding: z.boolean().meta({ description: '源泉徴収対象' }),
  amount_excluding_tax: z.number().nullable().meta({ description: '税別金額' }).exactOptional(),
})

export type ReceiptShowResponseReceiptLines = z.infer<typeof ReceiptShowResponseReceiptLinesSchema>

export const ReceiptShowResponseReceiptSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '領収書ID' }),
  company_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '事業所ID' }),
  receipt_number: z.string().max(255).meta({ description: '領収書番号' }),
  branch_no: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ description: '枝番' })
    .exactOptional(),
  subject: z.string().max(255).meta({ description: '件名' }),
  template_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '帳票テンプレートID' })
    .exactOptional(),
  template_name: z.string().max(255).meta({ description: '帳票テンプレート名' }).exactOptional(),
  receipt_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .meta({ description: '領収日' }),
  issue_date: z.iso
    .date()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .nullable()
    .meta({ description: '発生日' })
    .exactOptional(),
  receipt_note: z.string().max(4000).meta({ description: '備考' }),
  memo: z.string().max(2000).meta({ description: '社内メモ' }),
  sending_status: z
    .enum(['sent', 'unsent'])
    .meta({ description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）' }),
  payment_status: z
    .enum(['settled', 'unsettled'])
    .meta({ description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）' }),
  cancel_status: z
    .enum(['canceled', 'uncanceled'])
    .meta({ description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）' }),
  deal_status: z
    .enum(['registered', 'unregistered'])
    .meta({ description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）' }),
  deal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .nullable()
    .meta({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' })
    .exactOptional(),
  tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））' })
    .exactOptional(),
  tax_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  line_amount_fraction: z
    .enum(['omit', 'round_up', 'round'])
    .nullable()
    .meta({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    })
    .exactOptional(),
  withholding_tax_entry_method: z
    .enum(['in', 'out'])
    .nullable()
    .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' })
    .exactOptional(),
  total_amount: z.number().meta({ description: '合計金額' }),
  created_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .meta({ description: '作成日時' }),
  amount_withholding_tax: z.number().nullable().meta({ description: '源泉所得税' }).exactOptional(),
  amount_including_tax: z.number().meta({ description: '税込金額' }),
  amount_excluding_tax: z.number().meta({ description: '小計（税別）' }),
  amount_tax: z.number().meta({ description: '消費税額' }),
  amount_including_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_10: z
    .number()
    .nullable()
    .meta({ description: '10%対象 税抜' })
    .exactOptional(),
  amount_tax_10: z.number().nullable().meta({ description: '10%対象 消費税' }).exactOptional(),
  amount_including_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8: z
    .number()
    .nullable()
    .meta({ description: '8%対象 税抜' })
    .exactOptional(),
  amount_tax_8: z.number().nullable().meta({ description: '8%対象 消費税' }).exactOptional(),
  amount_including_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 税抜' })
    .exactOptional(),
  amount_tax_8_reduced: z
    .number()
    .nullable()
    .meta({ description: '軽減税率8%対象 消費税' })
    .exactOptional(),
  amount_including_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税込' })
    .exactOptional(),
  amount_excluding_tax_0: z
    .number()
    .nullable()
    .meta({ description: '0%対象 税抜' })
    .exactOptional(),
  amount_tax_0: z.number().nullable().meta({ description: '0%対象 消費税' }).exactOptional(),
  partner_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(9223372036854774784n))
    .meta({ description: '取引先ID' }),
  partner_code: z.string().nullable().meta({ description: '取引先コード' }).exactOptional(),
  partner_name: z
    .string()
    .max(255)
    .meta({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    })
    .exactOptional(),
  partner_title: z
    .enum(['御中', '様', '(空白)'])
    .meta({ description: '敬称（御中、様、(空白)の3つから選択）' })
    .exactOptional(),
  partner_address_zipcode: z.string().max(10).meta({ description: '郵便番号' }).exactOptional(),
  partner_address_prefecture_code: z
    .int()
    .min(-1)
    .max(46)
    .meta({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    })
    .exactOptional(),
  partner_address_street_name1: z
    .string()
    .max(255)
    .meta({ description: '取引先 市区町村・番地' })
    .exactOptional(),
  partner_address_street_name2: z
    .string()
    .max(255)
    .meta({ description: '取引先 建物名・部屋番号など' })
    .exactOptional(),
  partner_contact_department: z
    .string()
    .max(255)
    .meta({ description: '取引先部署' })
    .exactOptional(),
  partner_contact_name: z.string().max(255).meta({ description: '取引先担当者名' }).exactOptional(),
  partner_display_name: z
    .string()
    .max(255)
    .meta({ description: '取引先宛名\n- 帳票の宛名に利用されます。' })
    .exactOptional(),
  company_contact_name: z.string().max(255).meta({ description: '自社担当者名' }).exactOptional(),
  company_name: z
    .string()
    .max(255)
    .meta({
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    })
    .exactOptional(),
  company_description: z
    .string()
    .max(255)
    .meta({
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    })
    .exactOptional(),
  template: ReceiptResponseReceiptTemplateSchema.exactOptional(),
  lines: z.array(ReceiptShowResponseReceiptLinesSchema).meta({ description: '領収書の明細行' }),
  email_url_file_downloaded_at: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/)
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' })
    .exactOptional(),
  email_url_file_downloaded_status: z
    .enum(['downloaded', 'undownloaded'])
    .nullable()
    .meta({ description: 'URL共有で送付された送付先のメールのダウンロードステータス' })
    .exactOptional(),
  report_url: z.url().meta({ description: '帳票詳細ページのURL' }),
})

export type ReceiptShowResponseReceipt = z.infer<typeof ReceiptShowResponseReceiptSchema>

export const ReceiptShowResponseSchema = z.object({ receipt: ReceiptShowResponseReceiptSchema })

export type ReceiptShowResponse = z.infer<typeof ReceiptShowResponseSchema>

export const TemplateIndexResponseTemplatesSchema = z.object({
  id: z.int().min(1).max(2147483647).meta({ description: '帳票テンプレートID' }),
  name: z.string().min(1).max(255).meta({ description: '帳票テンプレート名' }),
})

export type TemplateIndexResponseTemplates = z.infer<typeof TemplateIndexResponseTemplatesSchema>

export const TemplateIndexResponseSchema = z.object({
  templates: z.array(TemplateIndexResponseTemplatesSchema),
})

export type TemplateIndexResponse = z.infer<typeof TemplateIndexResponseSchema>

export const AccessDeniedErrorSchema = z.object({
  error: z.string().exactOptional(),
  message: z.string().exactOptional(),
  code: z.string().exactOptional(),
})

export type AccessDeniedError = z.infer<typeof AccessDeniedErrorSchema>

export const BadRequestErrorsSchema = z.object({
  type: z.string().exactOptional(),
  messages: z.array(z.string()).exactOptional(),
})

export type BadRequestErrors = z.infer<typeof BadRequestErrorsSchema>

export const BadRequestSchema = z.object({
  status_code: z.int().exactOptional(),
  errors: z.array(BadRequestErrorsSchema).exactOptional(),
})

export type BadRequest = z.infer<typeof BadRequestSchema>

export const ForbiddenErrorErrorsSchema = z.object({
  type: z.string().exactOptional(),
  messages: z.array(z.string()).exactOptional(),
})

export type ForbiddenErrorErrors = z.infer<typeof ForbiddenErrorErrorsSchema>

export const ForbiddenErrorSchema = z.object({
  status_code: z.int().exactOptional(),
  errors: z.array(ForbiddenErrorErrorsSchema).exactOptional(),
})

export type ForbiddenError = z.infer<typeof ForbiddenErrorSchema>

export const InternalServerErrorErrorsSchema = z.object({
  type: z.string().exactOptional(),
  messages: z.array(z.string()).exactOptional(),
})

export type InternalServerErrorErrors = z.infer<typeof InternalServerErrorErrorsSchema>

export const InternalServerErrorSchema = z.object({
  status_code: z.int().exactOptional(),
  errors: z.array(InternalServerErrorErrorsSchema).exactOptional(),
})

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const NotfoundErrorErrorsSchema = z.object({
  type: z.string().exactOptional(),
  messages: z.array(z.string()).exactOptional(),
})

export type NotfoundErrorErrors = z.infer<typeof NotfoundErrorErrorsSchema>

export const NotfoundErrorSchema = z.object({
  status_code: z.int().exactOptional(),
  errors: z.array(NotfoundErrorErrorsSchema).exactOptional(),
})

export type NotfoundError = z.infer<typeof NotfoundErrorSchema>

export const UnauthorizedErrorSchema = z.object({
  message: z.string().exactOptional(),
  messages: z.string().exactOptional(),
})

export type UnauthorizedError = z.infer<typeof UnauthorizedErrorSchema>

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
  query: z.object({
    company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    delivery_slip_number: z.string().min(1).max(255).exactOptional(),
    subject: z.string().min(1).max(255).exactOptional(),
    partner_ids: z.string().max(255).exactOptional(),
    payment_status: z.enum(['settled', 'unsettled']).exactOptional(),
    deal_status: z.enum(['registered', 'unregistered']).exactOptional(),
    sending_status: z.enum(['sent', 'unsent']).exactOptional(),
    cancel_status: z.enum(['canceled', 'uncanceled']).exactOptional(),
    start_delivery_slip_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_delivery_slip_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .exactOptional(),
    sales_management_origin: z.stringbool().default(false).exactOptional(),
  }),
  response: DeliverySlipIndexResponseSchema,
})

export const postDeliverySlipsHandler = defineHandler({
  json: DeliverySlipRequestSchema,
  response: DeliverySlipResponseSchema,
})

export const getDeliverySlipsTemplatesHandler = defineHandler({
  query: z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: TemplateIndexResponseSchema,
})

export const getDeliverySlipsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: DeliverySlipShowResponseSchema,
})

export const putDeliverySlipsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: DeliverySlipRequestSchema,
  response: DeliverySlipResponseSchema,
})

export const putDeliverySlipsIdCancelHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: z.object({
    company_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '事業所ID' }),
  }),
  response: DeliverySlipCancelStatusResponseSchema,
})

export const putDeliverySlipsIdUncancelHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: z.object({
    company_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '事業所ID' }),
  }),
  response: DeliverySlipCancelStatusResponseSchema,
})

export const getInvoicesHandler = defineHandler({
  query: z.object({
    company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    invoice_number: z.string().min(1).max(255).exactOptional(),
    subject: z.string().min(1).max(255).exactOptional(),
    partner_ids: z.string().max(255).exactOptional(),
    payment_status: z
      .enum(['settled', 'unsettled', 'canceled', 'unprocessed', 'failed'])
      .exactOptional(),
    deal_status: z.enum(['registered', 'unregistered']).exactOptional(),
    sending_status: z.enum(['sent', 'unsent']).exactOptional(),
    cancel_status: z.enum(['canceled', 'uncanceled']).exactOptional(),
    start_billing_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_billing_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    start_payment_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_payment_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .exactOptional(),
    sales_management_origin: z.stringbool().default(false).exactOptional(),
  }),
  response: InvoiceIndexResponseSchema,
})

export const postInvoicesHandler = defineHandler({
  json: InvoiceRequestSchema,
  response: InvoiceResponseSchema,
})

export const getInvoicesTemplatesHandler = defineHandler({
  query: z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: TemplateIndexResponseSchema,
})

export const getInvoicesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: InvoiceShowResponseSchema,
})

export const putInvoicesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: InvoiceRequestSchema,
  response: InvoiceResponseSchema,
})

export const putInvoicesIdCancelHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: z.object({
    company_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '事業所ID' }),
  }),
  response: InvoiceCancelStatusResponseSchema,
})

export const putInvoicesIdUncancelHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: z.object({
    company_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '事業所ID' }),
  }),
  response: InvoiceCancelStatusResponseSchema,
})

export const getPaymentNoticesHandler = defineHandler({
  query: z.object({
    company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    payment_notice_number: z.string().min(1).max(255).exactOptional(),
    subject: z.string().min(1).max(255).exactOptional(),
    partner_ids: z.string().max(255).exactOptional(),
    sending_status: z.enum(['sent', 'unsent']).exactOptional(),
    cancel_status: z.enum(['canceled', 'uncanceled']).exactOptional(),
    start_payment_notice_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_payment_notice_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    start_collects_on: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_collects_on: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .exactOptional(),
  }),
  response: PaymentNoticeIndexResponseSchema,
})

export const postPaymentNoticesHandler = defineHandler({
  json: PaymentNoticeRequestSchema,
  response: PaymentNoticeResponseSchema,
})

export const getPaymentNoticesTemplatesHandler = defineHandler({
  query: z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: TemplateIndexResponseSchema,
})

export const getPaymentNoticesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: PaymentNoticeShowResponseSchema,
})

export const putPaymentNoticesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: PaymentNoticeRequestSchema,
  response: PaymentNoticeResponseSchema,
})

export const putPaymentNoticesIdCancelHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: z.object({
    company_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '事業所ID' }),
  }),
  response: PaymentNoticeCancelStatusResponseSchema,
})

export const putPaymentNoticesIdUncancelHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: z.object({
    company_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '事業所ID' }),
  }),
  response: PaymentNoticeCancelStatusResponseSchema,
})

export const getPurchaseOrdersHandler = defineHandler({
  query: z.object({
    company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    purchase_order_number: z.string().min(1).max(255).exactOptional(),
    subject: z.string().min(1).max(255).exactOptional(),
    partner_ids: z.string().max(255).exactOptional(),
    deal_status: z.enum(['registered', 'unregistered']).exactOptional(),
    sending_status: z.enum(['sent', 'unsent']).exactOptional(),
    cancel_status: z.enum(['canceled', 'uncanceled']).exactOptional(),
    payment_status: z.enum(['settled', 'unsettled']).exactOptional(),
    start_purchase_order_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_purchase_order_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    start_collects_on: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_collects_on: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .exactOptional(),
  }),
  response: PurchaseOrderIndexResponseSchema,
})

export const postPurchaseOrdersHandler = defineHandler({
  json: PurchaseOrderRequestSchema,
  response: PurchaseOrderResponseSchema,
})

export const getPurchaseOrdersTemplatesHandler = defineHandler({
  query: z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: TemplateIndexResponseSchema,
})

export const getPurchaseOrdersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: PurchaseOrderShowResponseSchema,
})

export const putPurchaseOrdersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: PurchaseOrderRequestSchema,
  response: PurchaseOrderResponseSchema,
})

export const putPurchaseOrdersIdCancelHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: z.object({
    company_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '事業所ID' }),
  }),
  response: PurchaseOrderCancelStatusResponseSchema,
})

export const putPurchaseOrdersIdUncancelHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: z.object({
    company_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '事業所ID' }),
  }),
  response: PurchaseOrderCancelStatusResponseSchema,
})

export const getQuotationsHandler = defineHandler({
  query: z.object({
    company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    quotation_number: z.string().min(1).max(255).exactOptional(),
    subject: z.string().min(1).max(255).exactOptional(),
    partner_ids: z.string().max(255).exactOptional(),
    sending_status: z.enum(['sent', 'unsent']).exactOptional(),
    cancel_status: z.enum(['canceled', 'uncanceled']).exactOptional(),
    start_quotation_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_quotation_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    start_expiration_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_expiration_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .exactOptional(),
    sales_management_origin: z.stringbool().default(false).exactOptional(),
  }),
  response: QuotationIndexResponseSchema,
})

export const postQuotationsHandler = defineHandler({
  json: QuotationRequestSchema,
  response: QuotationResponseSchema,
})

export const getQuotationsTemplatesHandler = defineHandler({
  query: z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: TemplateIndexResponseSchema,
})

export const getQuotationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: QuotationShowResponseSchema,
})

export const putQuotationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: QuotationRequestSchema,
  response: QuotationResponseSchema,
})

export const putQuotationsIdCancelHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: z.object({
    company_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '事業所ID' }),
  }),
  response: QuotationCancelStatusResponseSchema,
})

export const putQuotationsIdUncancelHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: z.object({
    company_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '事業所ID' }),
  }),
  response: QuotationCancelStatusResponseSchema,
})

export const getReceiptsHandler = defineHandler({
  query: z.object({
    company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
    receipt_number: z.string().min(1).max(255).exactOptional(),
    subject: z.string().min(1).max(255).exactOptional(),
    partner_ids: z.string().max(255).exactOptional(),
    deal_status: z.enum(['registered', 'unregistered']).exactOptional(),
    sending_status: z.enum(['sent', 'unsent']).exactOptional(),
    payment_status: z.enum(['settled', 'unsettled']).exactOptional(),
    cancel_status: z.enum(['canceled', 'uncanceled']).exactOptional(),
    start_receipt_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    end_receipt_date: z.iso
      .date()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .exactOptional(),
  }),
  response: ReceiptIndexResponseSchema,
})

export const postReceiptsHandler = defineHandler({
  json: ReceiptRequestSchema,
  response: ReceiptResponseSchema,
})

export const getReceiptsTemplatesHandler = defineHandler({
  query: z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: TemplateIndexResponseSchema,
})

export const getReceiptsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  query: z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  response: ReceiptShowResponseSchema,
})

export const putReceiptsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: ReceiptRequestSchema,
  response: ReceiptResponseSchema,
})

export const putReceiptsIdCancelHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: z.object({
    company_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '事業所ID' }),
  }),
  response: ReceiptCancelStatusResponseSchema,
})

export const putReceiptsIdUncancelHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  json: z.object({
    company_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854774784n))
      .meta({ description: '事業所ID' }),
  }),
  response: ReceiptCancelStatusResponseSchema,
})
