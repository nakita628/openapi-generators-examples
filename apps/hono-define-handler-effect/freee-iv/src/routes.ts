import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DeliverySlipCancelStatusResponseSchema = Schema.Struct({
  delivery_slip: Schema.Struct({
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '納品書ID' }),
    cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
      description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
    }),
  }),
})

export type DeliverySlipCancelStatusResponse = Schema.Schema.Type<
  typeof DeliverySlipCancelStatusResponseSchema
>

export const DeliverySlipIndexResponseDeliverySlipsSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '納品書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  delivery_slip_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '納品書番号' }),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  delivery_slip_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '納品日' }),
  issue_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '発生日' }),
  ),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  payment_status: Schema.Literals(['settled', 'unsettled']).annotate({
    description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  deal_status: Schema.Literals(['registered', 'unregistered']).annotate({
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  }),
  deal_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' }),
  ),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
  ),
  email_url_file_downloaded_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
    ).annotate({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' }),
  ),
  email_url_file_downloaded_status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['downloaded', 'undownloaded'])).annotate({
      description: 'URL共有で送付された送付先のメールのダウンロードステータス',
    }),
  ),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
  sales_management_origin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'freee販売から作成された帳票かどうか' }),
  ),
})

export type DeliverySlipIndexResponseDeliverySlips = Schema.Schema.Type<
  typeof DeliverySlipIndexResponseDeliverySlipsSchema
>

export const DeliverySlipIndexResponseSchema = Schema.Struct({
  delivery_slips: Schema.Array(DeliverySlipIndexResponseDeliverySlipsSchema),
})

export type DeliverySlipIndexResponse = Schema.Schema.Type<typeof DeliverySlipIndexResponseSchema>

export const DeliverySlipRequestLinesSchema = Schema.Struct({
  type: Schema.Literals(['item', 'text'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('item')))
    .annotate({
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '摘要（品名）' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-99999999.999),
      Schema.isLessThanOrEqualTo(99999999.999),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.Literals([0, 8, 10]).annotate({
      description: '税率（%）（帳票の税額計算に用います。）',
    }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    }),
  ),
  withholding: Schema.optionalKey(Schema.Boolean.annotate({ description: '源泉徴収対象' })),
  account_item_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '勘定科目ID（取引登録の下書き保存で利用されます。）' }),
  ),
  tax_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '税区分コード（取引登録の下書き保存で利用されます。）' }),
  ),
  item_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '品目ID（取引登録の下書き保存で利用されます。）' }),
  ),
  section_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
    }),
  ),
  tag_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  segment_1_tag_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
  ),
  segment_2_tag_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
  ),
  segment_3_tag_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
  ),
})

export type DeliverySlipRequestLines = Schema.Schema.Type<typeof DeliverySlipRequestLinesSchema>

export const DeliverySlipRequestSchema = Schema.Struct({
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      }),
  ),
  delivery_slip_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '納品書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    }),
  ),
  branch_no: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '枝番' }),
  ),
  delivery_slip_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '納品日' }),
  issue_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ).annotate({
      description:
        '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、納品日が補完されます。',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '件名' }),
  ),
  tax_entry_method: Schema.Literals(['in', 'out']).annotate({
    description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  }),
  tax_fraction: Schema.Literals(['omit', 'round_up', 'round']).annotate({
    description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  }),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  withholding_tax_entry_method: Schema.Literals(['in', 'out']).annotate({
    description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  }),
  delivery_slip_note: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({ description: '備考' }),
  ),
  memo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ description: '社内メモ' }),
  ),
  partner_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
  ),
  partner_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_title: Schema.Literals(['御中', '様', '(空白)', '（空白）']).annotate({
    description:
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
  }),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{3}-?[0-9]{4}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    }),
  ),
  partner_contact_email_cc: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    }),
  ),
  partner_contact_email_to: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    }),
  ),
  partner_sending_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['email', 'posting', 'email_and_posting'])).annotate({
      description: '取引先への送付方法',
    }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者(デフォルトは表示ユーザー名が補完されます)' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社名を上書きする場合に指定します。' }),
  ),
  company_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社説明を上書きする場合に指定します。' }),
  ),
  lines: Schema.Array(DeliverySlipRequestLinesSchema).annotate({ description: '納品書の明細行' }),
})

export type DeliverySlipRequest = Schema.Schema.Type<typeof DeliverySlipRequestSchema>

export const DeliverySlipResponseDeliverySlipTemplateSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: '納品書タイトル' })),
  invoice_registration_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
    }),
  ),
  company_name: Schema.optionalKey(Schema.String.annotate({ description: '自社名' })),
  company_description: Schema.optionalKey(Schema.String.annotate({ description: '自社情報' })),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'メッセージ' })),
}).annotate({
  description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）',
})

export type DeliverySlipResponseDeliverySlipTemplate = Schema.Schema.Type<
  typeof DeliverySlipResponseDeliverySlipTemplateSchema
>

export const DeliverySlipResponseDeliverySlipLinesSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '明細行ID' }),
  type: Schema.Literals(['item', 'text']).annotate({
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '摘要（品名）' }),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-99999999.999),
        Schema.isLessThanOrEqualTo(99999999.999),
      ),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.NullOr(Schema.Literals([0, 8, 10])).annotate({ description: '税率（%）' }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: Schema.Boolean.annotate({ description: '源泉徴収対象' }),
  amount_excluding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '税別金額' }),
  ),
  account_item_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '勘定科目ID' }),
  ),
  tax_code: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '税区分コード' }),
  ),
  item_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '品目ID' }),
  ),
  section_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '部門ID' }),
  ),
  tag_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  segment_1_tag_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: 'セグメント１ID' }),
  ),
  segment_2_tag_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: 'セグメント２ID' }),
  ),
  segment_3_tag_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: 'セグメント３ID' }),
  ),
})

export type DeliverySlipResponseDeliverySlipLines = Schema.Schema.Type<
  typeof DeliverySlipResponseDeliverySlipLinesSchema
>

export const DeliverySlipResponseDeliverySlipSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '納品書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  delivery_slip_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '納品書番号' }),
  branch_no: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '枝番' }),
  ),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  template_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '帳票テンプレート名' }),
  ),
  delivery_slip_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '納品日' }),
  issue_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '発生日' }),
  ),
  payment_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({
      description:
        '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。',
    }),
  ),
  payment_type: Schema.optionalKey(
    Schema.Literals(['transfer', 'direct_debit']).annotate({
      description: '入金方法 (振込: transfer, 振替: direct_debit)',
    }),
  ),
  delivery_slip_note: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4000, {
      expected: 'a string of at most 4000 characters',
    }),
  ).annotate({ description: '備考' }),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  payment_status: Schema.Literals(['settled', 'unsettled']).annotate({
    description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  deal_status: Schema.Literals(['registered', 'unregistered']).annotate({
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  }),
  deal_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' }),
  ),
  tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
  ),
  tax_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  withholding_tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    }),
  ),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  created_at: Schema.String.check(
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  ).annotate({ description: '作成日時' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  amount_including_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税込' }),
  ),
  amount_excluding_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税抜' }),
  ),
  amount_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 消費税' }),
  ),
  amount_including_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税込' }),
  ),
  amount_excluding_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税抜' }),
  ),
  amount_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 消費税' }),
  ),
  amount_including_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税込' }),
  ),
  amount_excluding_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税抜' }),
  ),
  amount_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 消費税' }),
  ),
  amount_including_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税込' }),
  ),
  amount_excluding_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税抜' }),
  ),
  amount_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 消費税' }),
  ),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: Schema.optionalKey(
    Schema.Literals(['御中', '様', '(空白)']).annotate({
      description: '敬称（御中、様、(空白)の3つから選択）',
    }),
  ),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: '郵便番号' }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先部署' }),
  ),
  partner_contact_email_cc: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者メールアドレス（CC）' }),
  ),
  partner_contact_email_to: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者メールアドレス（TO）' }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者名' }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  partner_bank_account: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先口座' }),
  ),
  partner_sending_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['email', 'posting', 'email_and_posting'])).annotate({
      description: '取引先への送付方法',
    }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者名' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社名' }),
  ),
  company_description: Schema.optionalKey(Schema.String.annotate({ description: '自社情報' })),
  template: Schema.optionalKey(DeliverySlipResponseDeliverySlipTemplateSchema),
  lines: Schema.Array(DeliverySlipResponseDeliverySlipLinesSchema).annotate({
    description: '納品書の明細行',
  }),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
})

export type DeliverySlipResponseDeliverySlip = Schema.Schema.Type<
  typeof DeliverySlipResponseDeliverySlipSchema
>

export const DeliverySlipResponseSchema = Schema.Struct({
  delivery_slip: DeliverySlipResponseDeliverySlipSchema,
})

export type DeliverySlipResponse = Schema.Schema.Type<typeof DeliverySlipResponseSchema>

export const DeliverySlipShowResponseDeliverySlipLinesSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '明細行ID' }),
  type: Schema.Literals(['item', 'text']).annotate({
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '摘要（品名）' }),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-99999999.999),
        Schema.isLessThanOrEqualTo(99999999.999),
      ),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.NullOr(Schema.Literals([0, 8, 10])).annotate({ description: '税率（%）' }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: Schema.Boolean.annotate({ description: '源泉徴収対象' }),
  amount_excluding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '税別金額' }),
  ),
})

export type DeliverySlipShowResponseDeliverySlipLines = Schema.Schema.Type<
  typeof DeliverySlipShowResponseDeliverySlipLinesSchema
>

export const DeliverySlipShowResponseDeliverySlipSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '納品書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  delivery_slip_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '納品書番号' }),
  branch_no: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '枝番' }),
  ),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  template_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '帳票テンプレート名' }),
  ),
  delivery_slip_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '納品日' }),
  issue_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '発生日' }),
  ),
  delivery_slip_note: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4000, {
      expected: 'a string of at most 4000 characters',
    }),
  ).annotate({ description: '備考' }),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  payment_status: Schema.Literals(['settled', 'unsettled']).annotate({
    description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  deal_status: Schema.Literals(['registered', 'unregistered']).annotate({
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  }),
  deal_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' }),
  ),
  tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
  ),
  tax_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  withholding_tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    }),
  ),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  created_at: Schema.String.check(
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  ).annotate({ description: '作成日時' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  amount_including_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税込' }),
  ),
  amount_excluding_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税抜' }),
  ),
  amount_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 消費税' }),
  ),
  amount_including_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税込' }),
  ),
  amount_excluding_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税抜' }),
  ),
  amount_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 消費税' }),
  ),
  amount_including_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税込' }),
  ),
  amount_excluding_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税抜' }),
  ),
  amount_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 消費税' }),
  ),
  amount_including_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税込' }),
  ),
  amount_excluding_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税抜' }),
  ),
  amount_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 消費税' }),
  ),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: Schema.optionalKey(
    Schema.Literals(['御中', '様', '(空白)']).annotate({
      description: '敬称（御中、様、(空白)の3つから選択）',
    }),
  ),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: '郵便番号' }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先部署' }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者名' }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者名' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    }),
  ),
  company_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    }),
  ),
  template: Schema.optionalKey(DeliverySlipResponseDeliverySlipTemplateSchema),
  lines: Schema.Array(DeliverySlipShowResponseDeliverySlipLinesSchema).annotate({
    description: '納品書の明細行',
  }),
  email_url_file_downloaded_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
    ).annotate({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' }),
  ),
  email_url_file_downloaded_status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['downloaded', 'undownloaded'])).annotate({
      description: 'URL共有で送付された送付先のメールのダウンロードステータス',
    }),
  ),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
  sales_management_origin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'freee販売から作成された帳票かどうか' }),
  ),
})

export type DeliverySlipShowResponseDeliverySlip = Schema.Schema.Type<
  typeof DeliverySlipShowResponseDeliverySlipSchema
>

export const DeliverySlipShowResponseSchema = Schema.Struct({
  delivery_slip: DeliverySlipShowResponseDeliverySlipSchema,
})

export type DeliverySlipShowResponse = Schema.Schema.Type<typeof DeliverySlipShowResponseSchema>

export const InvoiceCancelStatusResponseSchema = Schema.Struct({
  invoice: Schema.Struct({
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '請求書ID' }),
    cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
      description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
    }),
  }),
})

export type InvoiceCancelStatusResponse = Schema.Schema.Type<
  typeof InvoiceCancelStatusResponseSchema
>

export const InvoiceIndexResponseInvoicesSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '請求書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  invoice_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '請求書番号' }),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  billing_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '請求日' }),
  issue_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '発生日' }),
  ),
  payment_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({
      description:
        '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
    }),
  ),
  payment_type: Schema.optionalKey(
    Schema.Literals(['transfer', 'direct_debit', 'card', 'cash', 'bill_payable']).annotate({
      description:
        "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
    }),
  ),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  payment_status: Schema.Literals([
    'settled',
    'unsettled',
    'canceled',
    'unprocessed',
    'failed',
  ]).annotate({
    description:
      '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  deal_status: Schema.Literals(['registered', 'unregistered']).annotate({
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  }),
  deal_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' }),
  ),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  amount_brought_forward: Schema.NullOr(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-999999999999),
      Schema.isLessThanOrEqualTo(999999999999),
    ),
  ).annotate({ description: '繰越金額' }),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
  ),
  email_url_file_downloaded_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
    ).annotate({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' }),
  ),
  email_url_file_downloaded_status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['downloaded', 'undownloaded'])).annotate({
      description: 'URL共有で送付された送付先のメールのダウンロードステータス',
    }),
  ),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
  sales_management_origin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'freee販売から作成された帳票かどうか' }),
  ),
})

export type InvoiceIndexResponseInvoices = Schema.Schema.Type<
  typeof InvoiceIndexResponseInvoicesSchema
>

export const InvoiceIndexResponseSchema = Schema.Struct({
  invoices: Schema.Array(InvoiceIndexResponseInvoicesSchema),
})

export type InvoiceIndexResponse = Schema.Schema.Type<typeof InvoiceIndexResponseSchema>

export const InvoiceRequestLinesSchema = Schema.Struct({
  type: Schema.Literals(['item', 'text'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('item')))
    .annotate({
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '摘要（品名）' }),
  ),
  sales_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ).annotate({ description: '取引日' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-99999999.999),
      Schema.isLessThanOrEqualTo(99999999.999),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.Literals([0, 8, 10]).annotate({
      description: '税率（%）（帳票の税額計算に用います。）',
    }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    }),
  ),
  withholding: Schema.optionalKey(Schema.Boolean.annotate({ description: '源泉徴収対象' })),
  account_item_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '勘定科目ID（取引登録の下書き保存で利用されます。）' }),
  ),
  tax_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '税区分コード（取引登録の下書き保存で利用されます。）' }),
  ),
  item_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '品目ID（取引登録の下書き保存で利用されます。）' }),
  ),
  section_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
    }),
  ),
  tag_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  segment_1_tag_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
  ),
  segment_2_tag_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
  ),
  segment_3_tag_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
  ),
})

export type InvoiceRequestLines = Schema.Schema.Type<typeof InvoiceRequestLinesSchema>

export const InvoiceRequestSchema = Schema.Struct({
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      }),
  ),
  invoice_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '請求書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    }),
  ),
  branch_no: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '枝番' }),
  ),
  billing_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '請求日' }),
  issue_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ).annotate({
      description:
        '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、請求日が補完されます。',
    }),
  ),
  payment_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ).annotate({
      description:
        '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
    }),
  ),
  payment_type: Schema.Literals(['transfer', 'direct_debit', 'card'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('transfer')))
    .annotate({
      description:
        "入金方法 (振込: transfer, 振替: direct_debit, カード: card)\n- payment_typeがcardの場合、決済連携（M's PayBridge連携）の設定が必要です。\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。",
    }),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '件名' }),
  ),
  tax_entry_method: Schema.Literals(['in', 'out']).annotate({
    description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  }),
  tax_fraction: Schema.Literals(['omit', 'round_up', 'round']).annotate({
    description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  }),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  withholding_tax_entry_method: Schema.Literals(['in', 'out']).annotate({
    description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  }),
  include_amount_brought_forward: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '繰越金額を含めるかどうか（true: 含める、false: 含めない）<br>\n- 含める場合は、amount_brought_forwardに繰越金額を指定することができます。\n- 含める場合でamount_brought_forwardの指定がない場合は、 帳票に指定されたpartner_id, partner_codeに紐づく未決済残高が繰越金額として利用されます。',
    }),
  ),
  amount_brought_forward: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
        Schema.isLessThanOrEqualToBigInt(999999999999n),
      )
      .annotate({
        description:
          '繰越金額<br>\ninclude_amount_brought_forward に true を指定する場合のみ、指定できます。',
      }),
  ),
  invoice_note: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({ description: '備考' }),
  ),
  memo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ description: '社内メモ' }),
  ),
  partner_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
  ),
  partner_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_title: Schema.Literals(['御中', '様', '(空白)', '（空白）']).annotate({
    description:
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
  }),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{3}-?[0-9]{4}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    }),
  ),
  partner_contact_email_cc: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    }),
  ),
  partner_contact_email_to: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    }),
  ),
  partner_sending_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['email', 'posting', 'email_and_posting'])).annotate({
      description:
        '取引先への送付方法\n- 一括送付時に取引先マスタに登録された送付方法以外を利用したい場合に指定します。\n- 入力がない場合、取引先マスタに登録された送付方法で一括送付を行います。',
    }),
  ),
  partner_bank_account: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先口座\n- payment_typeがdirect_debitの場合に指定可能です。\n- 入力がない場合またはpayment_typeがtransferの場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先口座が利用されます。',
    }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者(デフォルトは表示ユーザー名が補完されます)' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社名を上書きする場合に指定します。' }),
  ),
  company_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社説明を上書きする場合に指定します。' }),
  ),
  bank_account_to_transfer: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '振込先を上書きする場合に指定します。' }),
  ),
  lines: Schema.Array(InvoiceRequestLinesSchema).annotate({ description: '請求書の明細行' }),
})

export type InvoiceRequest = Schema.Schema.Type<typeof InvoiceRequestSchema>

export const InvoiceResponseInvoiceTemplateSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: '請求書タイトル' })),
  invoice_registration_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
    }),
  ),
  company_name: Schema.optionalKey(Schema.String.annotate({ description: '自社名' })),
  company_description: Schema.optionalKey(Schema.String.annotate({ description: '自社情報' })),
  bank_account_to_transfer: Schema.optionalKey(Schema.String.annotate({ description: '振込先' })),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'メッセージ' })),
}).annotate({
  description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）',
})

export type InvoiceResponseInvoiceTemplate = Schema.Schema.Type<
  typeof InvoiceResponseInvoiceTemplateSchema
>

export const InvoiceResponseInvoiceLinesSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '明細行ID' }),
  type: Schema.Literals(['item', 'text']).annotate({
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '摘要（品名）' }),
  sales_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '取引日' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-99999999.999),
        Schema.isLessThanOrEqualTo(99999999.999),
      ),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.NullOr(Schema.Literals([0, 8, 10])).annotate({ description: '税率（%）' }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: Schema.Boolean.annotate({ description: '源泉徴収対象' }),
  amount_excluding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '税別金額' }),
  ),
  account_item_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '勘定科目ID' }),
  ),
  tax_code: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '税区分コード' }),
  ),
  item_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '品目ID' }),
  ),
  section_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '部門ID' }),
  ),
  tag_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  segment_1_tag_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: 'セグメント１ID' }),
  ),
  segment_2_tag_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: 'セグメント２ID' }),
  ),
  segment_3_tag_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: 'セグメント３ID' }),
  ),
})

export type InvoiceResponseInvoiceLines = Schema.Schema.Type<
  typeof InvoiceResponseInvoiceLinesSchema
>

export const InvoiceResponseInvoiceSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '請求書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  invoice_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '請求書番号' }),
  branch_no: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '枝番' }),
  ),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  template_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '帳票テンプレート名' }),
  ),
  billing_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '請求日' }),
  issue_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '発生日' }),
  ),
  payment_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({
      description:
        '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
    }),
  ),
  payment_type: Schema.optionalKey(
    Schema.Literals(['transfer', 'direct_debit', 'card', 'cash', 'bill_payable']).annotate({
      description:
        "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがcardの場合、決済連携（M's PayBridge連携）の設定が必要です。\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
    }),
  ),
  invoice_note: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4000, {
      expected: 'a string of at most 4000 characters',
    }),
  ).annotate({ description: '備考' }),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  payment_status: Schema.Literals([
    'settled',
    'unsettled',
    'canceled',
    'unprocessed',
    'failed',
  ]).annotate({
    description:
      '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  deal_status: Schema.Literals(['registered', 'unregistered']).annotate({
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  }),
  deal_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' }),
  ),
  tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
  ),
  tax_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  withholding_tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    }),
  ),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  created_at: Schema.String.check(
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  ).annotate({ description: '作成日時' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  amount_including_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税込' }),
  ),
  amount_excluding_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税抜' }),
  ),
  amount_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 消費税' }),
  ),
  amount_including_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税込' }),
  ),
  amount_excluding_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税抜' }),
  ),
  amount_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 消費税' }),
  ),
  amount_including_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税込' }),
  ),
  amount_excluding_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税抜' }),
  ),
  amount_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 消費税' }),
  ),
  amount_including_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税込' }),
  ),
  amount_excluding_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税抜' }),
  ),
  amount_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 消費税' }),
  ),
  amount_brought_forward: Schema.NullOr(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-999999999999),
      Schema.isLessThanOrEqualTo(999999999999),
    ),
  ).annotate({ description: '繰越金額' }),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: Schema.optionalKey(
    Schema.Literals(['御中', '様', '(空白)']).annotate({
      description: '敬称（御中、様、(空白)の3つから選択）',
    }),
  ),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: '郵便番号' }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先部署' }),
  ),
  partner_contact_email_cc: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者メールアドレス（CC）' }),
  ),
  partner_contact_email_to: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者メールアドレス（TO）' }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者名' }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  partner_bank_account: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先口座' }),
  ),
  partner_sending_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['email', 'posting', 'email_and_posting'])).annotate({
      description: '取引先への送付方法',
    }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者名' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社名' }),
  ),
  company_description: Schema.optionalKey(Schema.String.annotate({ description: '自社情報' })),
  bank_account_to_transfer: Schema.optionalKey(Schema.String.annotate({ description: '振込先' })),
  template: Schema.optionalKey(InvoiceResponseInvoiceTemplateSchema),
  lines: Schema.Array(InvoiceResponseInvoiceLinesSchema).annotate({
    description: '請求書の明細行',
  }),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
})

export type InvoiceResponseInvoice = Schema.Schema.Type<typeof InvoiceResponseInvoiceSchema>

export const InvoiceResponseSchema = Schema.Struct({ invoice: InvoiceResponseInvoiceSchema })

export type InvoiceResponse = Schema.Schema.Type<typeof InvoiceResponseSchema>

export const InvoiceShowResponseInvoiceLinesSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '明細行ID' }),
  type: Schema.Literals(['item', 'text']).annotate({
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '摘要（品名）' }),
  sales_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '取引日' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-99999999.999),
        Schema.isLessThanOrEqualTo(99999999.999),
      ),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.NullOr(Schema.Literals([0, 8, 10])).annotate({ description: '税率（%）' }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: Schema.Boolean.annotate({ description: '源泉徴収対象' }),
  amount_excluding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '税別金額' }),
  ),
})

export type InvoiceShowResponseInvoiceLines = Schema.Schema.Type<
  typeof InvoiceShowResponseInvoiceLinesSchema
>

export const InvoiceShowResponseInvoiceSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '請求書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  invoice_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '請求書番号' }),
  branch_no: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '枝番' }),
  ),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  template_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '帳票テンプレート名' }),
  ),
  billing_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '請求日' }),
  issue_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '発生日' }),
  ),
  payment_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({
      description:
        '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
    }),
  ),
  payment_type: Schema.optionalKey(
    Schema.Literals(['transfer', 'direct_debit', 'card', 'cash', 'bill_payable']).annotate({
      description:
        "入金方法 (振込: transfer, 振替: direct_debit, カード: card, 現金: cash, 手形: bill_payable)\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。\n- cash（現金）、bill_payable（手形）はレスポンスでのみ返却される値です。既存データやインポート、freee販売連携などで登録された請求書で返却されます。Public APIの請求書の作成・更新では指定できません。",
    }),
  ),
  invoice_note: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4000, {
      expected: 'a string of at most 4000 characters',
    }),
  ).annotate({ description: '備考' }),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  payment_status: Schema.Literals([
    'settled',
    'unsettled',
    'canceled',
    'unprocessed',
    'failed',
  ]).annotate({
    description:
      '決済ステータス（unsettled: 決済待ち, settled: 決済済み, canceled: 決済キャンセル, unprocessed: 決済依頼前, failed: 決済失敗）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  deal_status: Schema.Literals(['registered', 'unregistered']).annotate({
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  }),
  deal_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' }),
  ),
  tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
  ),
  tax_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  withholding_tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    }),
  ),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  created_at: Schema.String.check(
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  ).annotate({ description: '作成日時' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  amount_including_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税込' }),
  ),
  amount_excluding_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税抜' }),
  ),
  amount_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 消費税' }),
  ),
  amount_including_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税込' }),
  ),
  amount_excluding_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税抜' }),
  ),
  amount_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 消費税' }),
  ),
  amount_including_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税込' }),
  ),
  amount_excluding_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税抜' }),
  ),
  amount_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 消費税' }),
  ),
  amount_including_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税込' }),
  ),
  amount_excluding_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税抜' }),
  ),
  amount_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 消費税' }),
  ),
  amount_brought_forward: Schema.NullOr(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-999999999999),
      Schema.isLessThanOrEqualTo(999999999999),
    ),
  ).annotate({ description: '繰越金額' }),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: Schema.optionalKey(
    Schema.Literals(['御中', '様', '(空白)']).annotate({
      description: '敬称（御中、様、(空白)の3つから選択）',
    }),
  ),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: '郵便番号' }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先部署' }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者名' }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  partner_bank_account: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先口座' }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者名' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    }),
  ),
  company_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    }),
  ),
  bank_account_to_transfer: Schema.optionalKey(Schema.String.annotate({ description: '振込先' })),
  template: Schema.optionalKey(InvoiceResponseInvoiceTemplateSchema),
  lines: Schema.Array(InvoiceShowResponseInvoiceLinesSchema).annotate({
    description: '請求書の明細行',
  }),
  email_url_file_downloaded_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
    ).annotate({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' }),
  ),
  email_url_file_downloaded_status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['downloaded', 'undownloaded'])).annotate({
      description: 'URL共有で送付された送付先のメールのダウンロードステータス',
    }),
  ),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
  sales_management_origin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'freee販売から作成された帳票かどうか' }),
  ),
})

export type InvoiceShowResponseInvoice = Schema.Schema.Type<typeof InvoiceShowResponseInvoiceSchema>

export const InvoiceShowResponseSchema = Schema.Struct({
  invoice: InvoiceShowResponseInvoiceSchema,
})

export type InvoiceShowResponse = Schema.Schema.Type<typeof InvoiceShowResponseSchema>

export const PaymentNoticeCancelStatusResponseSchema = Schema.Struct({
  payment_notice: Schema.Struct({
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '支払通知書ID' }),
    cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
      description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
    }),
  }),
})

export type PaymentNoticeCancelStatusResponse = Schema.Schema.Type<
  typeof PaymentNoticeCancelStatusResponseSchema
>

export const PaymentNoticeIndexResponsePaymentNoticesSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '支払通知書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  payment_notice_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '支払通知書番号' }),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  payment_notice_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '支払通知書日付' }),
  collects_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '支払予定日' }),
  ),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
  ),
  email_url_file_downloaded_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
    ).annotate({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' }),
  ),
  email_url_file_downloaded_status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['downloaded', 'undownloaded'])).annotate({
      description: 'URL共有で送付された送付先のメールのダウンロードステータス',
    }),
  ),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
})

export type PaymentNoticeIndexResponsePaymentNotices = Schema.Schema.Type<
  typeof PaymentNoticeIndexResponsePaymentNoticesSchema
>

export const PaymentNoticeIndexResponseSchema = Schema.Struct({
  payment_notices: Schema.Array(PaymentNoticeIndexResponsePaymentNoticesSchema),
})

export type PaymentNoticeIndexResponse = Schema.Schema.Type<typeof PaymentNoticeIndexResponseSchema>

export const PaymentNoticeRequestLinesSchema = Schema.Struct({
  type: Schema.Literals(['item', 'text'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('item')))
    .annotate({
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '摘要（品名）' }),
  ),
  sales_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ).annotate({ description: '取引日' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-99999999.999),
      Schema.isLessThanOrEqualTo(99999999.999),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.Literals([0, 8, 10]).annotate({
      description: '税率（%）（帳票の税率計算に用います。）',
    }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    }),
  ),
})

export type PaymentNoticeRequestLines = Schema.Schema.Type<typeof PaymentNoticeRequestLinesSchema>

export const PaymentNoticeRequestSchema = Schema.Struct({
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      }),
  ),
  payment_notice_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '支払通知書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    }),
  ),
  branch_no: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '枝番' }),
  ),
  payment_notice_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '支払通知書日付' }),
  collects_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ).annotate({ description: '支払予定日' }),
  ),
  payment_condition: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '支払方法' }),
  ),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '件名' }),
  ),
  tax_entry_method: Schema.Literals(['in', 'out']).annotate({
    description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  }),
  tax_fraction: Schema.Literals(['omit', 'round_up', 'round']).annotate({
    description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  }),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  payment_notice_note: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({ description: '備考' }),
  ),
  memo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ description: '社内メモ' }),
  ),
  partner_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
  ),
  partner_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_title: Schema.Literals(['御中', '様', '(空白)', '（空白）']).annotate({
    description:
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
  }),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{3}-?[0-9]{4}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者(デフォルトは操作者の表示ユーザー名が補完されます)' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社名を上書きする場合に指定します。' }),
  ),
  company_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社説明を上書きする場合に指定します。' }),
  ),
  lines: Schema.Array(PaymentNoticeRequestLinesSchema).annotate({
    description: '支払通知書の明細行',
  }),
})

export type PaymentNoticeRequest = Schema.Schema.Type<typeof PaymentNoticeRequestSchema>

export const PaymentNoticeResponsePaymentNoticeTemplateSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: '支払通知書タイトル' })),
  company_name: Schema.optionalKey(Schema.String.annotate({ description: '自社名' })),
  company_description: Schema.optionalKey(Schema.String.annotate({ description: '自社情報' })),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'メッセージ' })),
}).annotate({
  description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）',
})

export type PaymentNoticeResponsePaymentNoticeTemplate = Schema.Schema.Type<
  typeof PaymentNoticeResponsePaymentNoticeTemplateSchema
>

export const PaymentNoticeResponsePaymentNoticeLinesSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '明細行ID' }),
  type: Schema.Literals(['item', 'text']).annotate({
    description: '明細の種類\n- item: 品目行\n- text: テキスト行',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '摘要（品名）' }),
  sales_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '取引日' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-99999999.999),
        Schema.isLessThanOrEqualTo(99999999.999),
      ),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.NullOr(Schema.Literals([0, 8, 10])).annotate({ description: '税率（%）' }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  amount_excluding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '税別金額' }),
  ),
})

export type PaymentNoticeResponsePaymentNoticeLines = Schema.Schema.Type<
  typeof PaymentNoticeResponsePaymentNoticeLinesSchema
>

export const PaymentNoticeResponsePaymentNoticeSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '支払通知書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  payment_notice_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '支払通知書番号' }),
  branch_no: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '枝番' }),
  ),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  template_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '帳票テンプレート名' }),
  ),
  payment_notice_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '支払通知書日付' }),
  collects_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '支払予定日' }),
  ),
  payment_condition: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '支払方法' }),
  ),
  payment_notice_note: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4000, {
      expected: 'a string of at most 4000 characters',
    }),
  ).annotate({ description: '備考' }),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
  ),
  tax_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  created_at: Schema.String.check(
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  ).annotate({ description: '作成日時' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  amount_including_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税込' }),
  ),
  amount_excluding_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税抜' }),
  ),
  amount_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 消費税' }),
  ),
  amount_including_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税込' }),
  ),
  amount_excluding_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税抜' }),
  ),
  amount_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 消費税' }),
  ),
  amount_including_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税込' }),
  ),
  amount_excluding_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税抜' }),
  ),
  amount_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 消費税' }),
  ),
  amount_including_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税込' }),
  ),
  amount_excluding_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税抜' }),
  ),
  amount_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 消費税' }),
  ),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: Schema.optionalKey(
    Schema.Literals(['御中', '様', '(空白)']).annotate({
      description: '敬称（御中、様、(空白)の3つから選択）',
    }),
  ),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: '郵便番号' }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先部署' }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者名' }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者名' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    }),
  ),
  company_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    }),
  ),
  template: Schema.optionalKey(PaymentNoticeResponsePaymentNoticeTemplateSchema),
  lines: Schema.Array(PaymentNoticeResponsePaymentNoticeLinesSchema).annotate({
    description: '支払通知書の明細行',
  }),
  email_url_file_downloaded_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
    ).annotate({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' }),
  ),
  email_url_file_downloaded_status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['downloaded', 'undownloaded'])).annotate({
      description: 'URL共有で送付された送付先のメールのダウンロードステータス',
    }),
  ),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
})

export type PaymentNoticeResponsePaymentNotice = Schema.Schema.Type<
  typeof PaymentNoticeResponsePaymentNoticeSchema
>

export const PaymentNoticeResponseSchema = Schema.Struct({
  payment_notice: PaymentNoticeResponsePaymentNoticeSchema,
})

export type PaymentNoticeResponse = Schema.Schema.Type<typeof PaymentNoticeResponseSchema>

export const PaymentNoticeShowResponsePaymentNoticeLinesSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '明細行ID' }),
  type: Schema.Literals(['item', 'text']).annotate({
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '摘要（品名）' }),
  sales_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '取引日' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-99999999.999),
        Schema.isLessThanOrEqualTo(99999999.999),
      ),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.NullOr(Schema.Literals([0, 8, 10])).annotate({ description: '税率（%）' }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  amount_excluding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '税別金額' }),
  ),
})

export type PaymentNoticeShowResponsePaymentNoticeLines = Schema.Schema.Type<
  typeof PaymentNoticeShowResponsePaymentNoticeLinesSchema
>

export const PaymentNoticeShowResponsePaymentNoticeSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '支払通知書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  payment_notice_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '支払通知書番号' }),
  branch_no: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '枝番' }),
  ),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  template_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '帳票テンプレート名' }),
  ),
  payment_notice_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '支払通知書日付' }),
  collects_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '支払予定日' }),
  ),
  payment_condition: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '支払方法' }),
  ),
  payment_notice_note: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4000, {
      expected: 'a string of at most 4000 characters',
    }),
  ).annotate({ description: '備考' }),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
  ),
  tax_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  created_at: Schema.String.check(
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  ).annotate({ description: '作成日時' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  amount_including_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税込' }),
  ),
  amount_excluding_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税抜' }),
  ),
  amount_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 消費税' }),
  ),
  amount_including_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税込' }),
  ),
  amount_excluding_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税抜' }),
  ),
  amount_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 消費税' }),
  ),
  amount_including_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税込' }),
  ),
  amount_excluding_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税抜' }),
  ),
  amount_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 消費税' }),
  ),
  amount_including_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税込' }),
  ),
  amount_excluding_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税抜' }),
  ),
  amount_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 消費税' }),
  ),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: Schema.optionalKey(
    Schema.Literals(['御中', '様', '(空白)']).annotate({
      description: '敬称（御中、様、(空白)の3つから選択）',
    }),
  ),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: '郵便番号' }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先部署' }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者名' }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者名' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    }),
  ),
  company_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    }),
  ),
  template: Schema.optionalKey(PaymentNoticeResponsePaymentNoticeTemplateSchema),
  lines: Schema.Array(PaymentNoticeShowResponsePaymentNoticeLinesSchema).annotate({
    description: '支払通知書の明細行',
  }),
  email_url_file_downloaded_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
    ).annotate({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' }),
  ),
  email_url_file_downloaded_status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['downloaded', 'undownloaded'])).annotate({
      description: 'URL共有で送付された送付先のメールのダウンロードステータス',
    }),
  ),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
})

export type PaymentNoticeShowResponsePaymentNotice = Schema.Schema.Type<
  typeof PaymentNoticeShowResponsePaymentNoticeSchema
>

export const PaymentNoticeShowResponseSchema = Schema.Struct({
  payment_notice: PaymentNoticeShowResponsePaymentNoticeSchema,
})

export type PaymentNoticeShowResponse = Schema.Schema.Type<typeof PaymentNoticeShowResponseSchema>

export const PurchaseOrderCancelStatusResponseSchema = Schema.Struct({
  purchase_order: Schema.Struct({
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '発注書ID' }),
    cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
      description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
    }),
  }),
})

export type PurchaseOrderCancelStatusResponse = Schema.Schema.Type<
  typeof PurchaseOrderCancelStatusResponseSchema
>

export const PurchaseOrderIndexResponsePurchaseOrdersSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '発注書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  purchase_order_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '発注書番号' }),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  purchase_order_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '発注日' }),
  issue_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '発生日' }),
  ),
  collects_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '支払予定日' }),
  ),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  deal_status: Schema.Literals(['registered', 'unregistered']).annotate({
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  }),
  payment_status: Schema.Literals(['settled', 'unsettled']).annotate({
    description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
  }),
  deal_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' }),
  ),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
  ),
  email_url_file_downloaded_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
    ).annotate({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' }),
  ),
  email_url_file_downloaded_status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['downloaded', 'undownloaded'])).annotate({
      description: 'URL共有で送付された送付先のメールのダウンロードステータス',
    }),
  ),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
})

export type PurchaseOrderIndexResponsePurchaseOrders = Schema.Schema.Type<
  typeof PurchaseOrderIndexResponsePurchaseOrdersSchema
>

export const PurchaseOrderIndexResponseSchema = Schema.Struct({
  purchase_orders: Schema.Array(PurchaseOrderIndexResponsePurchaseOrdersSchema),
})

export type PurchaseOrderIndexResponse = Schema.Schema.Type<typeof PurchaseOrderIndexResponseSchema>

export const PurchaseOrderRequestLinesSchema = Schema.Struct({
  type: Schema.Literals(['item', 'text'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('item')))
    .annotate({
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '摘要（品名）' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-99999999.999),
      Schema.isLessThanOrEqualTo(99999999.999),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.Literals([0, 8, 10]).annotate({
      description: '税率（%）（帳票の税額計算に用います。）',
    }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    }),
  ),
  withholding: Schema.optionalKey(Schema.Boolean.annotate({ description: '源泉徴収対象' })),
  account_item_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '勘定科目ID（取引登録の下書き保存で利用されます。）' }),
  ),
  tax_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '税区分コード（取引登録の下書き保存で利用されます。）' }),
  ),
  item_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '品目ID（取引登録の下書き保存で利用されます。）' }),
  ),
  section_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
    }),
  ),
  tag_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  segment_1_tag_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
  ),
  segment_2_tag_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
  ),
  segment_3_tag_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
  ),
})

export type PurchaseOrderRequestLines = Schema.Schema.Type<typeof PurchaseOrderRequestLinesSchema>

export const PurchaseOrderRequestSchema = Schema.Struct({
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      }),
  ),
  purchase_order_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '発注書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    }),
  ),
  branch_no: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '枝番' }),
  ),
  purchase_order_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '発注日' }),
  issue_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ).annotate({
      description:
        '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、発注日が補完されます。',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '件名' }),
  ),
  tax_entry_method: Schema.Literals(['in', 'out']).annotate({
    description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  }),
  tax_fraction: Schema.Literals(['omit', 'round_up', 'round']).annotate({
    description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  }),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  withholding_tax_entry_method: Schema.Literals(['in', 'out']).annotate({
    description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  }),
  purchase_order_note: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({ description: '発注書備考' }),
  ),
  collects_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ).annotate({
      description: '支払予定日\n- 発注日（purchase_order_date）以降の日付を指定してください。',
    }),
  ),
  delivery_deadline: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '納品期限' }),
  ),
  delivery_location: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: '納品場所' }),
  ),
  payment_condition: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: '支払条件' }),
  ),
  memo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ description: '社内メモ' }),
  ),
  partner_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
  ),
  partner_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_title: Schema.Literals(['御中', '様', '(空白)', '（空白）']).annotate({
    description:
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
  }),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{3}-?[0-9]{4}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者(デフォルトは表示ユーザー名が補完されます)' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社名を上書きする場合に指定します。' }),
  ),
  company_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社説明を上書きする場合に指定します。' }),
  ),
  lines: Schema.Array(PurchaseOrderRequestLinesSchema).annotate({ description: '発注書の明細行' }),
})

export type PurchaseOrderRequest = Schema.Schema.Type<typeof PurchaseOrderRequestSchema>

export const PurchaseOrderResponsePurchaseOrderTemplateSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: '発注書タイトル' })),
  invoice_registration_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
    }),
  ),
  company_name: Schema.optionalKey(Schema.String.annotate({ description: '自社名' })),
  company_description: Schema.optionalKey(Schema.String.annotate({ description: '自社情報' })),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'メッセージ' })),
}).annotate({
  description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）',
})

export type PurchaseOrderResponsePurchaseOrderTemplate = Schema.Schema.Type<
  typeof PurchaseOrderResponsePurchaseOrderTemplateSchema
>

export const PurchaseOrderResponsePurchaseOrderLinesSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '明細行ID' }),
  type: Schema.Literals(['item', 'text']).annotate({
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '摘要（品名）' }),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-99999999.999),
        Schema.isLessThanOrEqualTo(99999999.999),
      ),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.NullOr(Schema.Literals([0, 8, 10])).annotate({ description: '税率（%）' }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: Schema.Boolean.annotate({ description: '源泉徴収対象' }),
  amount_excluding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '税別金額' }),
  ),
  account_item_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '勘定科目ID' }),
  ),
  tax_code: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '税区分コード' }),
  ),
  item_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '品目ID' }),
  ),
  section_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '部門ID' }),
  ),
  tag_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  segment_1_tag_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: 'セグメント１ID' }),
  ),
  segment_2_tag_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: 'セグメント２ID' }),
  ),
  segment_3_tag_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: 'セグメント３ID' }),
  ),
})

export type PurchaseOrderResponsePurchaseOrderLines = Schema.Schema.Type<
  typeof PurchaseOrderResponsePurchaseOrderLinesSchema
>

export const PurchaseOrderResponsePurchaseOrderSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '発注書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  purchase_order_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '発注書番号' }),
  branch_no: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '枝番' }),
  ),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  template_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '帳票テンプレート名' }),
  ),
  purchase_order_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '発注日' }),
  issue_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '発生日' }),
  ),
  purchase_order_note: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4000, {
      expected: 'a string of at most 4000 characters',
    }),
  ).annotate({ description: '発注書備考' }),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  deal_status: Schema.Literals(['registered', 'unregistered']).annotate({
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  }),
  deal_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' }),
  ),
  tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
  ),
  tax_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  withholding_tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    }),
  ),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  created_at: Schema.String.check(
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  ).annotate({ description: '作成日時' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  amount_including_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税込' }),
  ),
  amount_excluding_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税抜' }),
  ),
  amount_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 消費税' }),
  ),
  amount_including_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税込' }),
  ),
  amount_excluding_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税抜' }),
  ),
  amount_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 消費税' }),
  ),
  amount_including_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税込' }),
  ),
  amount_excluding_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税抜' }),
  ),
  amount_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 消費税' }),
  ),
  amount_including_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税込' }),
  ),
  amount_excluding_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税抜' }),
  ),
  amount_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 消費税' }),
  ),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: Schema.optionalKey(
    Schema.Literals(['御中', '様', '(空白)']).annotate({
      description: '敬称（御中、様、(空白)の3つから選択）',
    }),
  ),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: '郵便番号' }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先部署' }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者名' }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者名' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社名' }),
  ),
  company_description: Schema.optionalKey(Schema.String.annotate({ description: '自社情報' })),
  template: Schema.optionalKey(PurchaseOrderResponsePurchaseOrderTemplateSchema),
  lines: Schema.Array(PurchaseOrderResponsePurchaseOrderLinesSchema).annotate({
    description: '発注書の明細行',
  }),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
})

export type PurchaseOrderResponsePurchaseOrder = Schema.Schema.Type<
  typeof PurchaseOrderResponsePurchaseOrderSchema
>

export const PurchaseOrderResponseSchema = Schema.Struct({
  purchase_order: PurchaseOrderResponsePurchaseOrderSchema,
})

export type PurchaseOrderResponse = Schema.Schema.Type<typeof PurchaseOrderResponseSchema>

export const PurchaseOrderShowResponsePurchaseOrderLinesSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '明細行ID' }),
  type: Schema.Literals(['item', 'text']).annotate({
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '摘要（品名）' }),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-99999999.999),
        Schema.isLessThanOrEqualTo(99999999.999),
      ),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.NullOr(Schema.Literals([0, 8, 10])).annotate({ description: '税率（%）' }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: Schema.Boolean.annotate({ description: '源泉徴収対象' }),
  amount_excluding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '税別金額' }),
  ),
})

export type PurchaseOrderShowResponsePurchaseOrderLines = Schema.Schema.Type<
  typeof PurchaseOrderShowResponsePurchaseOrderLinesSchema
>

export const PurchaseOrderShowResponsePurchaseOrderSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '発注書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  purchase_order_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '発注書番号' }),
  branch_no: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '枝番' }),
  ),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  template_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '帳票テンプレート名' }),
  ),
  purchase_order_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '発注日' }),
  issue_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '発生日' }),
  ),
  purchase_order_note: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4000, {
      expected: 'a string of at most 4000 characters',
    }),
  ).annotate({ description: '発注書備考' }),
  order_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '発注日' }),
  ),
  delivery_deadline: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: '納品期限' }),
  ),
  delivery_location: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ description: '納品場所' }),
  ),
  payment_condition: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ description: '支払条件' }),
  ),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  deal_status: Schema.Literals(['registered', 'unregistered']).annotate({
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  }),
  deal_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' }),
  ),
  tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
  ),
  tax_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  withholding_tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    }),
  ),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  created_at: Schema.String.check(
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  ).annotate({ description: '作成日時' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  amount_including_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税込' }),
  ),
  amount_excluding_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税抜' }),
  ),
  amount_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 消費税' }),
  ),
  amount_including_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税込' }),
  ),
  amount_excluding_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税抜' }),
  ),
  amount_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 消費税' }),
  ),
  amount_including_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税込' }),
  ),
  amount_excluding_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税抜' }),
  ),
  amount_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 消費税' }),
  ),
  amount_including_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税込' }),
  ),
  amount_excluding_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税抜' }),
  ),
  amount_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 消費税' }),
  ),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: Schema.optionalKey(
    Schema.Literals(['御中', '様', '(空白)']).annotate({
      description: '敬称（御中、様、(空白)の3つから選択）',
    }),
  ),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: '郵便番号' }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先部署' }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者名' }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者名' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    }),
  ),
  company_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    }),
  ),
  template: Schema.optionalKey(PurchaseOrderResponsePurchaseOrderTemplateSchema),
  lines: Schema.Array(PurchaseOrderShowResponsePurchaseOrderLinesSchema).annotate({
    description: '発注書の明細行',
  }),
  email_url_file_downloaded_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
    ).annotate({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' }),
  ),
  email_url_file_downloaded_status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['downloaded', 'undownloaded'])).annotate({
      description: 'URL共有で送付された送付先のメールのダウンロードステータス',
    }),
  ),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
})

export type PurchaseOrderShowResponsePurchaseOrder = Schema.Schema.Type<
  typeof PurchaseOrderShowResponsePurchaseOrderSchema
>

export const PurchaseOrderShowResponseSchema = Schema.Struct({
  purchase_order: PurchaseOrderShowResponsePurchaseOrderSchema,
})

export type PurchaseOrderShowResponse = Schema.Schema.Type<typeof PurchaseOrderShowResponseSchema>

export const QuotationCancelStatusResponseSchema = Schema.Struct({
  quotation: Schema.Struct({
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '見積書ID' }),
    cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
      description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
    }),
  }),
})

export type QuotationCancelStatusResponse = Schema.Schema.Type<
  typeof QuotationCancelStatusResponseSchema
>

export const QuotationIndexResponseQuotationsSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '見積書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  quotation_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '見積書番号' }),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  quotation_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '見積日' }),
  expiration_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '有効期限' }),
  ),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
  ),
  email_url_file_downloaded_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
    ).annotate({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' }),
  ),
  email_url_file_downloaded_status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['downloaded', 'undownloaded'])).annotate({
      description: 'URL共有で送付された送付先のメールのダウンロードステータス',
    }),
  ),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
  sales_management_origin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'freee販売から作成された帳票かどうか' }),
  ),
})

export type QuotationIndexResponseQuotations = Schema.Schema.Type<
  typeof QuotationIndexResponseQuotationsSchema
>

export const QuotationIndexResponseSchema = Schema.Struct({
  quotations: Schema.Array(QuotationIndexResponseQuotationsSchema),
})

export type QuotationIndexResponse = Schema.Schema.Type<typeof QuotationIndexResponseSchema>

export const QuotationRequestLinesSchema = Schema.Struct({
  type: Schema.Literals(['item', 'text'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('item')))
    .annotate({
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '摘要（品名）' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-99999999.999),
      Schema.isLessThanOrEqualTo(99999999.999),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.Literals([0, 8, 10]).annotate({
      description: '税率（%）（帳票の税率計算に用います。）',
    }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    }),
  ),
  withholding: Schema.optionalKey(Schema.Boolean.annotate({ description: '源泉徴収対象' })),
})

export type QuotationRequestLines = Schema.Schema.Type<typeof QuotationRequestLinesSchema>

export const QuotationRequestSchema = Schema.Struct({
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      }),
  ),
  quotation_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '見積書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    }),
  ),
  branch_no: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '枝番' }),
  ),
  quotation_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '見積日' }),
  expiration_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ).annotate({ description: '有効期限' }),
  ),
  delivery_deadline: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '納品期限' }),
  ),
  delivery_location: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '納品場所' }),
  ),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '件名' }),
  ),
  tax_entry_method: Schema.Literals(['in', 'out']).annotate({
    description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  }),
  tax_fraction: Schema.Literals(['omit', 'round_up', 'round']).annotate({
    description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  }),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  withholding_tax_entry_method: Schema.Literals(['in', 'out']).annotate({
    description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  }),
  quotation_note: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({ description: '備考' }),
  ),
  memo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ description: '社内メモ' }),
  ),
  partner_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
  ),
  partner_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_title: Schema.Literals(['御中', '様', '(空白)', '（空白）']).annotate({
    description:
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
  }),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{3}-?[0-9]{4}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    }),
  ),
  partner_contact_email_cc: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    }),
  ),
  partner_contact_email_to: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
    }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    }),
  ),
  partner_sending_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['email', 'posting', 'email_and_posting'])).annotate({
      description:
        '取引先への送付方法\n- 一括送付時に取引先マスタに登録された送付方法以外を利用したい場合に指定します。\n- 入力がない場合、取引先マスタに登録された送付方法で一括送付を行います。',
    }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者(デフォルトは操作者の表示ユーザー名が補完されます)' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社名を上書きする場合に指定します。' }),
  ),
  company_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社説明を上書きする場合に指定します。。' }),
  ),
  lines: Schema.Array(QuotationRequestLinesSchema).annotate({ description: '見積書の明細行' }),
})

export type QuotationRequest = Schema.Schema.Type<typeof QuotationRequestSchema>

export const QuotationResponseQuotationTemplateSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: '見積書タイトル' })),
  company_name: Schema.optionalKey(Schema.String.annotate({ description: '自社名' })),
  company_description: Schema.optionalKey(Schema.String.annotate({ description: '自社情報' })),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'メッセージ' })),
}).annotate({
  description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）',
})

export type QuotationResponseQuotationTemplate = Schema.Schema.Type<
  typeof QuotationResponseQuotationTemplateSchema
>

export const QuotationResponseQuotationLinesSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '明細行ID' }),
  type: Schema.Literals(['item', 'text']).annotate({
    description: '明細の種類\n- item: 品目行\n- text: テキスト行',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '摘要（品名）' }),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-99999999.999),
        Schema.isLessThanOrEqualTo(99999999.999),
      ),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.NullOr(Schema.Literals([0, 8, 10])).annotate({ description: '税率（%）' }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: Schema.Boolean.annotate({ description: '源泉徴収対象' }),
  amount_excluding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '税別金額' }),
  ),
})

export type QuotationResponseQuotationLines = Schema.Schema.Type<
  typeof QuotationResponseQuotationLinesSchema
>

export const QuotationResponseQuotationSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '見積書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  quotation_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '見積書番号' }),
  branch_no: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '枝番' }),
  ),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  template_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '帳票テンプレート名' }),
  ),
  quotation_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '見積日' }),
  expiration_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '有効期限' }),
  ),
  delivery_deadline: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '納品期限' }),
  delivery_location: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '納品場所' }),
  quotation_note: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4000, {
      expected: 'a string of at most 4000 characters',
    }),
  ).annotate({ description: '備考' }),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
  ),
  tax_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  withholding_tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    }),
  ),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  created_at: Schema.String.check(
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  ).annotate({ description: '作成日時' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  amount_including_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税込' }),
  ),
  amount_excluding_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税抜' }),
  ),
  amount_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 消費税' }),
  ),
  amount_including_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税込' }),
  ),
  amount_excluding_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税抜' }),
  ),
  amount_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 消費税' }),
  ),
  amount_including_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税込' }),
  ),
  amount_excluding_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税抜' }),
  ),
  amount_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 消費税' }),
  ),
  amount_including_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税込' }),
  ),
  amount_excluding_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税抜' }),
  ),
  amount_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 消費税' }),
  ),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: Schema.optionalKey(
    Schema.Literals(['御中', '様', '(空白)']).annotate({
      description: '敬称（御中、様、(空白)の3つから選択）',
    }),
  ),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: '郵便番号' }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先部署' }),
  ),
  partner_contact_email_cc: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者メールアドレス（CC）' }),
  ),
  partner_contact_email_to: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者メールアドレス（TO）' }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者名' }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  partner_sending_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['email', 'posting', 'email_and_posting'])).annotate({
      description: '取引先への送付方法',
    }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者名' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社名' }),
  ),
  company_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社情報' }),
  ),
  template: Schema.optionalKey(QuotationResponseQuotationTemplateSchema),
  lines: Schema.Array(QuotationResponseQuotationLinesSchema).annotate({
    description: '見積書の明細行',
  }),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
})

export type QuotationResponseQuotation = Schema.Schema.Type<typeof QuotationResponseQuotationSchema>

export const QuotationResponseSchema = Schema.Struct({
  quotation: QuotationResponseQuotationSchema,
})

export type QuotationResponse = Schema.Schema.Type<typeof QuotationResponseSchema>

export const QuotationShowResponseQuotationLinesSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '明細行ID' }),
  type: Schema.Literals(['item', 'text']).annotate({
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はsales_date、quantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '摘要（品名）' }),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-99999999.999),
        Schema.isLessThanOrEqualTo(99999999.999),
      ),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.NullOr(Schema.Literals([0, 8, 10])).annotate({ description: '税率（%）' }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: Schema.Boolean.annotate({ description: '源泉徴収対象' }),
  amount_excluding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '税別金額' }),
  ),
})

export type QuotationShowResponseQuotationLines = Schema.Schema.Type<
  typeof QuotationShowResponseQuotationLinesSchema
>

export const QuotationShowResponseQuotationSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '見積書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  quotation_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '見積書番号' }),
  branch_no: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '枝番' }),
  ),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  template_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '帳票テンプレート名' }),
  ),
  quotation_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '見積日' }),
  expiration_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '有効期限' }),
  ),
  delivery_deadline: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '納品期限' }),
  delivery_location: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '納品場所' }),
  quotation_note: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4000, {
      expected: 'a string of at most 4000 characters',
    }),
  ).annotate({ description: '備考' }),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
  ),
  tax_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  withholding_tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    }),
  ),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  created_at: Schema.String.check(
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  ).annotate({ description: '作成日時' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  amount_including_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税込' }),
  ),
  amount_excluding_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税抜' }),
  ),
  amount_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 消費税' }),
  ),
  amount_including_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税込' }),
  ),
  amount_excluding_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税抜' }),
  ),
  amount_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 消費税' }),
  ),
  amount_including_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税込' }),
  ),
  amount_excluding_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税抜' }),
  ),
  amount_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 消費税' }),
  ),
  amount_including_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税込' }),
  ),
  amount_excluding_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税抜' }),
  ),
  amount_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 消費税' }),
  ),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: Schema.optionalKey(
    Schema.Literals(['御中', '様', '(空白)']).annotate({
      description: '敬称（御中、様、(空白)の3つから選択）',
    }),
  ),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: '郵便番号' }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先部署' }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者名' }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者名' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    }),
  ),
  company_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    }),
  ),
  template: Schema.optionalKey(QuotationResponseQuotationTemplateSchema),
  lines: Schema.Array(QuotationShowResponseQuotationLinesSchema).annotate({
    description: '見積書の明細行',
  }),
  email_url_file_downloaded_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
    ).annotate({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' }),
  ),
  email_url_file_downloaded_status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['downloaded', 'undownloaded'])).annotate({
      description: 'URL共有で送付された送付先のメールのダウンロードステータス',
    }),
  ),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
  sales_management_origin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'freee販売から作成された帳票かどうか' }),
  ),
})

export type QuotationShowResponseQuotation = Schema.Schema.Type<
  typeof QuotationShowResponseQuotationSchema
>

export const QuotationShowResponseSchema = Schema.Struct({
  quotation: QuotationShowResponseQuotationSchema,
})

export type QuotationShowResponse = Schema.Schema.Type<typeof QuotationShowResponseSchema>

export const ReceiptCancelStatusResponseSchema = Schema.Struct({
  receipt: Schema.Struct({
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '領収書ID' }),
    cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
      description: '取消状態（canceled: 取消済み、uncanceled: 取消されていない）',
    }),
  }),
})

export type ReceiptCancelStatusResponse = Schema.Schema.Type<
  typeof ReceiptCancelStatusResponseSchema
>

export const ReceiptIndexResponseReceiptsSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '領収書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  receipt_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '領収書番号' }),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  receipt_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '領収日' }),
  issue_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '発生日' }),
  ),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  payment_status: Schema.Literals(['settled', 'unsettled']).annotate({
    description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  deal_status: Schema.Literals(['registered', 'unregistered']).annotate({
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  }),
  deal_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' }),
  ),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者 (デフォルト: 表示ユーザー名)' }),
  ),
  email_url_file_downloaded_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
    ).annotate({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' }),
  ),
  email_url_file_downloaded_status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['downloaded', 'undownloaded'])).annotate({
      description: 'URL共有で送付された送付先のメールのダウンロードステータス',
    }),
  ),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
})

export type ReceiptIndexResponseReceipts = Schema.Schema.Type<
  typeof ReceiptIndexResponseReceiptsSchema
>

export const ReceiptIndexResponseSchema = Schema.Struct({
  receipts: Schema.Array(ReceiptIndexResponseReceiptsSchema),
})

export type ReceiptIndexResponse = Schema.Schema.Type<typeof ReceiptIndexResponseSchema>

export const ReceiptRequestLinesSchema = Schema.Struct({
  type: Schema.Literals(['item', 'text'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('item')))
    .annotate({
      description:
        '明細の種類\n- item: 品目行\n- tax_rate、quantityは必須になります。\n- text: テキスト行\n- descriptionのみ入力可能です。\n- 入力がない場合、itemが利用されます。',
    }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '摘要（品名）' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(-99999999.999),
      Schema.isLessThanOrEqualTo(99999999.999),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?[0-9]{0,13}(\.[0-9]{1,3})?$/)).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.Literals([0, 8, 10]).annotate({
      description: '税率（%）（帳票の税額計算に用います。）',
    }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '軽減税率対象（true: 対象、 false: 対象外）trueはtax_rate:8の時のみ指定可能です。',
    }),
  ),
  withholding: Schema.optionalKey(Schema.Boolean.annotate({ description: '源泉徴収対象' })),
  account_item_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '勘定科目ID（取引登録の下書き保存で利用されます。）' }),
  ),
  tax_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '税区分コード（取引登録の下書き保存で利用されます。）' }),
  ),
  item_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '品目ID（取引登録の下書き保存で利用されます。）' }),
  ),
  section_id: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        '部門ID<br>\n- 取引登録の下書き保存で利用されます。\n- 親部門は利用できません。\n- グループ管理で制限された部門は利用できません。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/215225263" target="_blank">グループ管理の設定はヘルプページを御覧ください。</a>',
    }),
  ),
  tag_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  segment_1_tag_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          'セグメント１ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け プロフェッショナルプラン以上で利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
  ),
  segment_2_tag_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          'セグメント２ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
  ),
  segment_3_tag_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          'セグメント３ID<br>\n- 取引登録の下書き保存で利用されます。\n- freee会計法人向け エンタープライズプランで利用可能です。\n<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定はヘルプページを御覧ください。</a>',
      }),
  ),
})

export type ReceiptRequestLines = Schema.Schema.Type<typeof ReceiptRequestLinesSchema>

export const ReceiptRequestSchema = Schema.Struct({
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
      }),
  ),
  receipt_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '領収書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
    }),
  ),
  branch_no: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: '枝番' }),
  ),
  receipt_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '領収日' }),
  issue_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
    ).annotate({
      description:
        '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、領収日が補完されます。',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '件名' }),
  ),
  tax_entry_method: Schema.Literals(['in', 'out']).annotate({
    description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
  }),
  tax_fraction: Schema.Literals(['omit', 'round_up', 'round']).annotate({
    description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
  }),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  withholding_tax_entry_method: Schema.Literals(['in', 'out']).annotate({
    description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
  }),
  receipt_note: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({ description: '備考' }),
  ),
  memo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ description: '社内メモ' }),
  ),
  partner_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({
        description:
          "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      }),
  ),
  partner_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
    }),
  ),
  partner_title: Schema.Literals(['御中', '様', '(空白)', '（空白）']).annotate({
    description:
      '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
  }),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{3}-?[0-9]{4}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
    }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
    }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
    }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
    }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
    }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
    }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者(デフォルトは表示ユーザー名が補完されます)' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社名を上書きする場合に指定します。' }),
  ),
  company_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社説明を上書きする場合に指定します。' }),
  ),
  lines: Schema.Array(ReceiptRequestLinesSchema).annotate({ description: '領収書の明細行' }),
})

export type ReceiptRequest = Schema.Schema.Type<typeof ReceiptRequestSchema>

export const ReceiptResponseReceiptTemplateSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: '領収書タイトル' })),
  invoice_registration_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>',
    }),
  ),
  company_name: Schema.optionalKey(Schema.String.annotate({ description: '自社名' })),
  company_description: Schema.optionalKey(Schema.String.annotate({ description: '自社情報' })),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'メッセージ' })),
}).annotate({
  description: '帳票テンプレート情報（帳票テンプレート作成の際に設定できる項目です。）',
})

export type ReceiptResponseReceiptTemplate = Schema.Schema.Type<
  typeof ReceiptResponseReceiptTemplateSchema
>

export const ReceiptResponseReceiptLinesSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '明細行ID' }),
  type: Schema.Literals(['item', 'text']).annotate({
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_tax、account_item_id、tax_code、item_id、section_id、segment_1_tag_id、segment_2_tag_id、segment_3_tag_idはnullになります。',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '摘要（品名）' }),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-99999999.999),
        Schema.isLessThanOrEqualTo(99999999.999),
      ),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.NullOr(Schema.Literals([0, 8, 10])).annotate({ description: '税率（%）' }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: Schema.Boolean.annotate({ description: '源泉徴収対象' }),
  amount_excluding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '税別金額' }),
  ),
  account_item_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '勘定科目ID' }),
  ),
  tax_code: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '税区分コード' }),
  ),
  item_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '品目ID' }),
  ),
  section_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '部門ID' }),
  ),
  tag_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  segment_1_tag_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: 'セグメント１ID' }),
  ),
  segment_2_tag_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: 'セグメント２ID' }),
  ),
  segment_3_tag_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: 'セグメント３ID' }),
  ),
})

export type ReceiptResponseReceiptLines = Schema.Schema.Type<
  typeof ReceiptResponseReceiptLinesSchema
>

export const ReceiptResponseReceiptSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '領収書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  receipt_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '領収書番号' }),
  branch_no: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '枝番' }),
  ),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  template_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '帳票テンプレート名' }),
  ),
  receipt_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '領収日' }),
  issue_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '発生日' }),
  ),
  receipt_note: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4000, {
      expected: 'a string of at most 4000 characters',
    }),
  ).annotate({ description: '備考' }),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  payment_status: Schema.Literals(['settled', 'unsettled']).annotate({
    description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  deal_status: Schema.Literals(['registered', 'unregistered']).annotate({
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  }),
  deal_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' }),
  ),
  tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
  ),
  tax_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  withholding_tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    }),
  ),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  created_at: Schema.String.check(
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  ).annotate({ description: '作成日時' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  amount_including_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税込' }),
  ),
  amount_excluding_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税抜' }),
  ),
  amount_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 消費税' }),
  ),
  amount_including_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税込' }),
  ),
  amount_excluding_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税抜' }),
  ),
  amount_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 消費税' }),
  ),
  amount_including_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税込' }),
  ),
  amount_excluding_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税抜' }),
  ),
  amount_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 消費税' }),
  ),
  amount_including_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税込' }),
  ),
  amount_excluding_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税抜' }),
  ),
  amount_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 消費税' }),
  ),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: Schema.optionalKey(
    Schema.Literals(['御中', '様', '(空白)']).annotate({
      description: '敬称（御中、様、(空白)の3つから選択）',
    }),
  ),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: '郵便番号' }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先部署' }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者名' }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者名' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社名' }),
  ),
  company_description: Schema.optionalKey(Schema.String.annotate({ description: '自社情報' })),
  template: Schema.optionalKey(ReceiptResponseReceiptTemplateSchema),
  lines: Schema.Array(ReceiptResponseReceiptLinesSchema).annotate({
    description: '領収書の明細行',
  }),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
})

export type ReceiptResponseReceipt = Schema.Schema.Type<typeof ReceiptResponseReceiptSchema>

export const ReceiptResponseSchema = Schema.Struct({ receipt: ReceiptResponseReceiptSchema })

export type ReceiptResponse = Schema.Schema.Type<typeof ReceiptResponseSchema>

export const ReceiptShowResponseReceiptLinesSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '明細行ID' }),
  type: Schema.Literals(['item', 'text']).annotate({
    description:
      '明細の種類\n- item: 品目行\n- text: テキスト行\n- textの時はquantity、unit_price、tax_rate、amount_excluding_taxはnullになります。',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '摘要（品名）' }),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '明細の単位名' }),
  ),
  quantity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(-99999999.999),
        Schema.isLessThanOrEqualTo(99999999.999),
      ),
    ).annotate({ description: '明細の数量 (整数部は8桁まで、小数部は3桁まで)' }),
  ),
  unit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '明細の単価 (整数部は13桁まで、小数部は3桁まで)',
    }),
  ),
  tax_rate: Schema.optionalKey(
    Schema.NullOr(Schema.Literals([0, 8, 10])).annotate({ description: '税率（%）' }),
  ),
  reduced_tax_rate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '軽減税率対象（true: 対象、 false: 対象外）' }),
  ),
  withholding: Schema.Boolean.annotate({ description: '源泉徴収対象' }),
  amount_excluding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '税別金額' }),
  ),
})

export type ReceiptShowResponseReceiptLines = Schema.Schema.Type<
  typeof ReceiptShowResponseReceiptLinesSchema
>

export const ReceiptShowResponseReceiptSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '領収書ID' }),
  company_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '事業所ID' }),
  receipt_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '領収書番号' }),
  branch_no: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: '枝番' }),
  ),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '件名' }),
  template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
      )
      .annotate({ description: '帳票テンプレートID' }),
  ),
  template_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '帳票テンプレート名' }),
  ),
  receipt_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
  ).annotate({ description: '領収日' }),
  issue_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      ),
    ).annotate({ description: '発生日' }),
  ),
  receipt_note: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4000, {
      expected: 'a string of at most 4000 characters',
    }),
  ).annotate({ description: '備考' }),
  memo: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: '社内メモ' }),
  sending_status: Schema.Literals(['sent', 'unsent']).annotate({
    description: '送付ステータス（sent: 送付済み、 unsent: 送付待ち）',
  }),
  payment_status: Schema.Literals(['settled', 'unsettled']).annotate({
    description: '決済ステータス（unsettled: 決済待ち, settled: 決済済み）',
  }),
  cancel_status: Schema.Literals(['canceled', 'uncanceled']).annotate({
    description: '取消済み（canceled: 該当する、 uncanceled: 該当しない）',
  }),
  deal_status: Schema.Literals(['registered', 'unregistered']).annotate({
    description: '取引ステータス（registered: 登録済み、 unregistered: 登録待ち）',
  }),
  deal_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        ),
    ).annotate({ description: '取引ID （deal_statusがunregisteredの場合、nullになります。）' }),
  ),
  tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
    }),
  ),
  tax_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  line_amount_fraction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['omit', 'round_up', 'round'])).annotate({
      description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
    }),
  ),
  withholding_tax_entry_method: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['in', 'out'])).annotate({
      description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
    }),
  ),
  total_amount: Schema.Number.annotate({ description: '合計金額' }),
  created_at: Schema.String.check(
    Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
  ).annotate({ description: '作成日時' }),
  amount_withholding_tax: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '源泉所得税' }),
  ),
  amount_including_tax: Schema.Number.annotate({ description: '税込金額' }),
  amount_excluding_tax: Schema.Number.annotate({ description: '小計（税別）' }),
  amount_tax: Schema.Number.annotate({ description: '消費税額' }),
  amount_including_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税込' }),
  ),
  amount_excluding_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 税抜' }),
  ),
  amount_tax_10: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '10%対象 消費税' }),
  ),
  amount_including_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税込' }),
  ),
  amount_excluding_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 税抜' }),
  ),
  amount_tax_8: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '8%対象 消費税' }),
  ),
  amount_including_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税込' }),
  ),
  amount_excluding_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 税抜' }),
  ),
  amount_tax_8_reduced: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '軽減税率8%対象 消費税' }),
  ),
  amount_including_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税込' }),
  ),
  amount_excluding_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 税抜' }),
  ),
  amount_tax_0: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: '0%対象 消費税' }),
  ),
  partner_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
    )
    .annotate({ description: '取引先ID' }),
  partner_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '取引先コード' }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '取引先名\n- partner_nameに空文字が戻る場合は、対象レコードをweb画面から更新するか、freee請求書APIから更新すると解消されます。',
    }),
  ),
  partner_title: Schema.optionalKey(
    Schema.Literals(['御中', '様', '(空白)']).annotate({
      description: '敬称（御中、様、(空白)の3つから選択）',
    }),
  ),
  partner_address_zipcode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: '郵便番号' }),
  ),
  partner_address_prefecture_code: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(46),
    ).annotate({
      description:
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
    }),
  ),
  partner_address_street_name1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 市区町村・番地' }),
  ),
  partner_address_street_name2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先 建物名・部屋番号など' }),
  ),
  partner_contact_department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先部署' }),
  ),
  partner_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先担当者名' }),
  ),
  partner_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '取引先宛名\n- 帳票の宛名に利用されます。' }),
  ),
  company_contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: '自社担当者名' }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '自社名 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社名になります。)',
    }),
  ),
  company_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '自社情報 (上書きした場合のみ反映されます、デフォルトがテンプレートの自社情報になります。)',
    }),
  ),
  template: Schema.optionalKey(ReceiptResponseReceiptTemplateSchema),
  lines: Schema.Array(ReceiptShowResponseReceiptLinesSchema).annotate({
    description: '領収書の明細行',
  }),
  email_url_file_downloaded_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}(:[0-9]{2})?$/),
      ),
    ).annotate({ description: 'URL共有で送付された送付先のメールのダウンロード時刻' }),
  ),
  email_url_file_downloaded_status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['downloaded', 'undownloaded'])).annotate({
      description: 'URL共有で送付された送付先のメールのダウンロードステータス',
    }),
  ),
  report_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: '帳票詳細ページのURL',
  }),
})

export type ReceiptShowResponseReceipt = Schema.Schema.Type<typeof ReceiptShowResponseReceiptSchema>

export const ReceiptShowResponseSchema = Schema.Struct({
  receipt: ReceiptShowResponseReceiptSchema,
})

export type ReceiptShowResponse = Schema.Schema.Type<typeof ReceiptShowResponseSchema>

export const TemplateIndexResponseTemplatesSchema = Schema.Struct({
  id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: '帳票テンプレートID' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: '帳票テンプレート名' }),
})

export type TemplateIndexResponseTemplates = Schema.Schema.Type<
  typeof TemplateIndexResponseTemplatesSchema
>

export const TemplateIndexResponseSchema = Schema.Struct({
  templates: Schema.Array(TemplateIndexResponseTemplatesSchema),
})

export type TemplateIndexResponse = Schema.Schema.Type<typeof TemplateIndexResponseSchema>

export const AccessDeniedErrorSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
})

export type AccessDeniedError = Schema.Schema.Type<typeof AccessDeniedErrorSchema>

export const BadRequestErrorsSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  messages: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type BadRequestErrors = Schema.Schema.Type<typeof BadRequestErrorsSchema>

export const BadRequestSchema = Schema.Struct({
  status_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  errors: Schema.optionalKey(Schema.Array(BadRequestErrorsSchema)),
})

export type BadRequest = Schema.Schema.Type<typeof BadRequestSchema>

export const ForbiddenErrorErrorsSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  messages: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ForbiddenErrorErrors = Schema.Schema.Type<typeof ForbiddenErrorErrorsSchema>

export const ForbiddenErrorSchema = Schema.Struct({
  status_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  errors: Schema.optionalKey(Schema.Array(ForbiddenErrorErrorsSchema)),
})

export type ForbiddenError = Schema.Schema.Type<typeof ForbiddenErrorSchema>

export const InternalServerErrorErrorsSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  messages: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type InternalServerErrorErrors = Schema.Schema.Type<typeof InternalServerErrorErrorsSchema>

export const InternalServerErrorSchema = Schema.Struct({
  status_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  errors: Schema.optionalKey(Schema.Array(InternalServerErrorErrorsSchema)),
})

export type InternalServerError = Schema.Schema.Type<typeof InternalServerErrorSchema>

export const NotfoundErrorErrorsSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  messages: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type NotfoundErrorErrors = Schema.Schema.Type<typeof NotfoundErrorErrorsSchema>

export const NotfoundErrorSchema = Schema.Struct({
  status_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  errors: Schema.optionalKey(Schema.Array(NotfoundErrorErrorsSchema)),
})

export type NotfoundError = Schema.Schema.Type<typeof NotfoundErrorSchema>

export const UnauthorizedErrorSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  messages: Schema.optionalKey(Schema.String),
})

export type UnauthorizedError = Schema.Schema.Type<typeof UnauthorizedErrorSchema>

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      delivery_slip_number: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      subject: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      partner_ids: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      payment_status: Schema.optionalKey(Schema.Literals(['settled', 'unsettled'])),
      deal_status: Schema.optionalKey(Schema.Literals(['registered', 'unregistered'])),
      sending_status: Schema.optionalKey(Schema.Literals(['sent', 'unsent'])),
      cancel_status: Schema.optionalKey(Schema.Literals(['canceled', 'uncanceled'])),
      start_delivery_slip_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_delivery_slip_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      sales_management_origin: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeliverySlipIndexResponseSchema),
})

export const postDeliverySlipsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeliverySlipRequestSchema),
  response: Schema.toStandardSchemaV1(DeliverySlipResponseSchema),
})

export const getDeliverySlipsTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplateIndexResponseSchema),
})

export const getDeliverySlipsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeliverySlipShowResponseSchema),
})

export const putDeliverySlipsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeliverySlipRequestSchema),
  response: Schema.toStandardSchemaV1(DeliverySlipResponseSchema),
})

export const putDeliverySlipsIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        )
        .annotate({ description: '事業所ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeliverySlipCancelStatusResponseSchema),
})

export const putDeliverySlipsIdUncancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        )
        .annotate({ description: '事業所ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeliverySlipCancelStatusResponseSchema),
})

export const getInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      invoice_number: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      subject: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      partner_ids: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      payment_status: Schema.optionalKey(
        Schema.Literals(['settled', 'unsettled', 'canceled', 'unprocessed', 'failed']),
      ),
      deal_status: Schema.optionalKey(Schema.Literals(['registered', 'unregistered'])),
      sending_status: Schema.optionalKey(Schema.Literals(['sent', 'unsent'])),
      cancel_status: Schema.optionalKey(Schema.Literals(['canceled', 'uncanceled'])),
      start_billing_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_billing_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      start_payment_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_payment_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      sales_management_origin: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceIndexResponseSchema),
})

export const postInvoicesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InvoiceRequestSchema),
  response: Schema.toStandardSchemaV1(InvoiceResponseSchema),
})

export const getInvoicesTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplateIndexResponseSchema),
})

export const getInvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceShowResponseSchema),
})

export const putInvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceRequestSchema),
  response: Schema.toStandardSchemaV1(InvoiceResponseSchema),
})

export const putInvoicesIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        )
        .annotate({ description: '事業所ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceCancelStatusResponseSchema),
})

export const putInvoicesIdUncancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        )
        .annotate({ description: '事業所ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceCancelStatusResponseSchema),
})

export const getPaymentNoticesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      payment_notice_number: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      subject: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      partner_ids: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      sending_status: Schema.optionalKey(Schema.Literals(['sent', 'unsent'])),
      cancel_status: Schema.optionalKey(Schema.Literals(['canceled', 'uncanceled'])),
      start_payment_notice_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_payment_notice_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      start_collects_on: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_collects_on: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentNoticeIndexResponseSchema),
})

export const postPaymentNoticesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PaymentNoticeRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentNoticeResponseSchema),
})

export const getPaymentNoticesTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplateIndexResponseSchema),
})

export const getPaymentNoticesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentNoticeShowResponseSchema),
})

export const putPaymentNoticesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentNoticeRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentNoticeResponseSchema),
})

export const putPaymentNoticesIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        )
        .annotate({ description: '事業所ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentNoticeCancelStatusResponseSchema),
})

export const putPaymentNoticesIdUncancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        )
        .annotate({ description: '事業所ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentNoticeCancelStatusResponseSchema),
})

export const getPurchaseOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      purchase_order_number: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      subject: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      partner_ids: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      deal_status: Schema.optionalKey(Schema.Literals(['registered', 'unregistered'])),
      sending_status: Schema.optionalKey(Schema.Literals(['sent', 'unsent'])),
      cancel_status: Schema.optionalKey(Schema.Literals(['canceled', 'uncanceled'])),
      payment_status: Schema.optionalKey(Schema.Literals(['settled', 'unsettled'])),
      start_purchase_order_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_purchase_order_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      start_collects_on: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_collects_on: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PurchaseOrderIndexResponseSchema),
})

export const postPurchaseOrdersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PurchaseOrderRequestSchema),
  response: Schema.toStandardSchemaV1(PurchaseOrderResponseSchema),
})

export const getPurchaseOrdersTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplateIndexResponseSchema),
})

export const getPurchaseOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PurchaseOrderShowResponseSchema),
})

export const putPurchaseOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PurchaseOrderRequestSchema),
  response: Schema.toStandardSchemaV1(PurchaseOrderResponseSchema),
})

export const putPurchaseOrdersIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        )
        .annotate({ description: '事業所ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PurchaseOrderCancelStatusResponseSchema),
})

export const putPurchaseOrdersIdUncancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        )
        .annotate({ description: '事業所ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PurchaseOrderCancelStatusResponseSchema),
})

export const getQuotationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      quotation_number: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      subject: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      partner_ids: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      sending_status: Schema.optionalKey(Schema.Literals(['sent', 'unsent'])),
      cancel_status: Schema.optionalKey(Schema.Literals(['canceled', 'uncanceled'])),
      start_quotation_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_quotation_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      start_expiration_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_expiration_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
      sales_management_origin: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(QuotationIndexResponseSchema),
})

export const postQuotationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(QuotationRequestSchema),
  response: Schema.toStandardSchemaV1(QuotationResponseSchema),
})

export const getQuotationsTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplateIndexResponseSchema),
})

export const getQuotationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(QuotationShowResponseSchema),
})

export const putQuotationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuotationRequestSchema),
  response: Schema.toStandardSchemaV1(QuotationResponseSchema),
})

export const putQuotationsIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        )
        .annotate({ description: '事業所ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(QuotationCancelStatusResponseSchema),
})

export const putQuotationsIdUncancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        )
        .annotate({ description: '事業所ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(QuotationCancelStatusResponseSchema),
})

export const getReceiptsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
      receipt_number: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      subject: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      partner_ids: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      deal_status: Schema.optionalKey(Schema.Literals(['registered', 'unregistered'])),
      sending_status: Schema.optionalKey(Schema.Literals(['sent', 'unsent'])),
      payment_status: Schema.optionalKey(Schema.Literals(['settled', 'unsettled'])),
      cancel_status: Schema.optionalKey(Schema.Literals(['canceled', 'uncanceled'])),
      start_receipt_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_receipt_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReceiptIndexResponseSchema),
})

export const postReceiptsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReceiptRequestSchema),
  response: Schema.toStandardSchemaV1(ReceiptResponseSchema),
})

export const getReceiptsTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplateIndexResponseSchema),
})

export const getReceiptsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReceiptShowResponseSchema),
})

export const putReceiptsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReceiptRequestSchema),
  response: Schema.toStandardSchemaV1(ReceiptResponseSchema),
})

export const putReceiptsIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        )
        .annotate({ description: '事業所ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReceiptCancelStatusResponseSchema),
})

export const putReceiptsIdUncancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_id: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
        )
        .annotate({ description: '事業所ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReceiptCancelStatusResponseSchema),
})
