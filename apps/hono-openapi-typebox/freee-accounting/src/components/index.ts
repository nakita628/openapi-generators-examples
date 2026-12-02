import { Type, type Static } from 'typebox'

export const PaymentParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    date: Type.String({ description: '支払日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    from_walletable_type: Type.Union(
      [
        Type.Literal('bank_account'),
        Type.Literal('credit_card'),
        Type.Literal('wallet'),
        Type.Literal('private_account_item'),
      ],
      {
        description:
          '口座区分 (銀行口座: bank_account, クレジットカード: credit_card, 現金: wallet, プライベート資金: private_account_item)',
        examples: ['bank_account'],
      },
    ),
    from_walletable_id: Type.Integer({
      minimum: 1,
      description: '口座ID（from_walletable_typeがprivate_account_itemの場合は勘定科目ID）',
      examples: [1],
    }),
    amount: Type.Integer({
      minimum: 1,
      maximum: 9223372036854776000,
      description: '支払金額（円）',
      examples: [10000],
    }),
  },
  { ref: 'paymentParams' },
)

export type PaymentParams = Static<typeof PaymentParamsSchema>

export const DealCreateParamsSchema = Type.Object(
  {
    issue_date: Type.String({ description: '発生日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    type: Type.Union([Type.Literal('income'), Type.Literal('expense')], {
      description: '収支区分 (収入: income, 支出: expense)',
      examples: ['income'],
    }),
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    due_date: Type.Optional(
      Type.String({ description: '支払期日(yyyy-mm-dd)', examples: ['2019-12-17'] }),
    ),
    partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: '取引先ID。partner_codeと同時に指定することはできません。',
        examples: [1],
      }),
    ),
    partner_code: Type.Optional(
      Type.String({
        description:
          '取引先コード。利用するには事業所の設定で取引先コードの利用を有効にする必要があります。partner_idと同時に指定することはできません。',
        examples: ['code001'],
      }),
    ),
    ref_number: Type.Optional(Type.String({ description: '管理番号', examples: ['1'] })),
    details: Type.Array(
      Type.Object({
        tax_code: Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: '税区分コード',
          examples: [1],
        }),
        account_item_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              '勘定科目ID。account_item_idまたはaccount_item_codeのいずれかの指定が必要です（同時に指定することはできません）。',
            examples: [1],
          }),
        ),
        account_item_code: Type.Optional(
          Type.String({
            description:
              '勘定科目コード。利用するには事業所の設定で勘定科目コードの利用を有効にする必要があります。account_item_idまたはaccount_item_codeのいずれかの指定が必要です（同時に指定することはできません）。',
            examples: ['code001'],
          }),
        ),
        amount: Type.Integer({
          minimum: -9223372036854776000,
          maximum: 9223372036854776000,
          description:
            '取引金額（円・税込で指定してください）<br>\nマイナスの値を指定した場合、控除・マイナス行として登録されます。<br>\n上記以外の値を指定した場合、通常行として登録されます。\n',
          examples: [1],
        }),
        item_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: '品目ID。item_codeと同時に指定することはできません。',
            examples: [1],
          }),
        ),
        item_code: Type.Optional(
          Type.String({
            description:
              '品目コード。利用するには事業所の設定で品目コードの利用を有効にする必要があります。item_idと同時に指定することはできません。',
            examples: ['code001'],
          }),
        ),
        section_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: '部門ID。section_codeと同時に指定することはできません。',
            examples: [1],
          }),
        ),
        section_code: Type.Optional(
          Type.String({
            description:
              '部門コード。利用するには事業所の設定で部門コードの利用を有効にする必要があります。section_idと同時に指定することはできません。',
            examples: ['code001'],
          }),
        ),
        partner_id: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 0,
              description: '取引先ID。partner_codeと同時に指定することはできません。',
              examples: [1],
            }),
            Type.Null(),
          ]),
        ),
        partner_code: Type.Optional(
          Type.Union([
            Type.String({
              description:
                '取引先コード。利用するには事業所の設定で取引先コードの利用を有効にする必要があります。partner_idと同時に指定することはできません。',
              examples: ['code001'],
            }),
            Type.Null(),
          ]),
        ),
        tag_ids: Type.Optional(
          Type.Array(Type.Integer({ minimum: 1, examples: [1] }), { description: 'メモタグID' }),
        ),
        segment_1_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'セグメント１タグID。セグメントタグが利用可能なプランでのみ指定できます。segment_1_tag_codeと同時に指定することはできません。',
            examples: [1],
          }),
        ),
        segment_1_tag_code: Type.Optional(
          Type.String({
            description:
              'セグメント１タグコード。利用するには事業所の設定でセグメントタグコードの利用を有効にする必要があります。segment_1_tag_idと同時に指定することはできません。',
            examples: ['code001'],
          }),
        ),
        segment_2_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'セグメント２タグID。セグメントタグが利用可能なプランでのみ指定できます。segment_2_tag_codeと同時に指定することはできません。',
            examples: [1],
          }),
        ),
        segment_2_tag_code: Type.Optional(
          Type.String({
            description:
              'セグメント２タグコード。利用するには事業所の設定でセグメントタグコードの利用を有効にする必要があります。segment_2_tag_idと同時に指定することはできません。',
            examples: ['code001'],
          }),
        ),
        segment_3_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'セグメント３タグID。セグメントタグが利用可能なプランでのみ指定できます。segment_3_tag_codeと同時に指定することはできません。',
            examples: [1],
          }),
        ),
        segment_3_tag_code: Type.Optional(
          Type.String({
            description:
              'セグメント３タグコード。利用するには事業所の設定でセグメントタグコードの利用を有効にする必要があります。segment_3_tag_idと同時に指定することはできません。',
            examples: ['code001'],
          }),
        ),
        description: Type.Optional(Type.String({ description: '備考', examples: ['備考'] })),
        vat: Type.Optional(
          Type.Integer({
            description:
              '消費税額（円。指定しない場合は自動で計算されます）。 tax_code で税額が不要な税区分を指定する場合は指定できません。',
            examples: [800],
          }),
        ),
      }),
      { description: '取引の明細行（最大100行）' },
    ),
    payments: Type.Optional(
      Type.Array(
        Type.Object({
          amount: Type.Integer({
            minimum: -9223372036854776000,
            maximum: 9223372036854776000,
            description: '支払金額（円）：payments指定時は必須',
            examples: [5250],
          }),
          from_walletable_id: Type.Integer({
            minimum: 1,
            description:
              '口座ID（from_walletable_typeがprivate_account_itemの場合は勘定科目ID）：payments指定時は必須',
            examples: [1],
          }),
          from_walletable_type: Type.Union(
            [
              Type.Literal('bank_account'),
              Type.Literal('credit_card'),
              Type.Literal('wallet'),
              Type.Literal('private_account_item'),
            ],
            {
              description:
                '口座区分 (銀行口座: bank_account, クレジットカード: credit_card, 現金: wallet, プライベート資金: private_account_item)：payments指定時は必須',
              examples: ['bank_account'],
            },
          ),
          date: Type.String({
            description: '支払日 (yyyy-mm-dd)：payments指定時は必須',
            examples: ['2019-12-17'],
          }),
        }),
        { description: '支払行一覧（配列）：未指定の場合、未決済の取引を作成します。' },
      ),
    ),
    receipt_ids: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1, examples: [1] }), {
        description: 'ファイルボックス（証憑ファイル）ID（配列）',
      }),
    ),
    parent_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          '作成した取引を紐付ける各種申請のID。承認済みの各種申請を元に取引を作成する場合に指定します。作成した取引は指定した各種申請に紐付き、各種申請APIのレスポンスのdeal_idで確認できます。存在しない・閲覧権限のない各種申請、承認されていない各種申請、すでに取引・振替伝票と紐付いている各種申請を指定した場合はエラーになり、取引は作成されません。指定するには、各種申請を利用できるプランであること、各種申請を閲覧する権限、アプリに read または accounting:approval_requests:read のスコープが必要です (満たさない場合は 403 になります)。',
        examples: [1],
      }),
    ),
  },
  { ref: 'dealCreateParams' },
)

export type DealCreateParams = Static<typeof DealCreateParamsSchema>

export const DealUpdateParamsSchema = Type.Object(
  {
    issue_date: Type.String({ description: '発生日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    type: Type.Union([Type.Literal('income'), Type.Literal('expense')], {
      description: '収支区分 (収入: income, 支出: expense)',
      examples: ['income'],
    }),
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    due_date: Type.Optional(
      Type.String({ description: '支払期日(yyyy-mm-dd)', examples: ['2019-12-17'] }),
    ),
    partner_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: '取引先ID。partner_codeと同時に指定することはできません。',
        examples: [1],
      }),
    ),
    partner_code: Type.Optional(
      Type.String({
        description:
          '取引先コード。利用するには事業所の設定で取引先コードの利用を有効にする必要があります。partner_idと同時に指定することはできません。',
        examples: ['code001'],
      }),
    ),
    ref_number: Type.Optional(Type.String({ description: '管理番号', examples: ['1'] })),
    details: Type.Array(
      Type.Object({
        id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              '取引行ID: 既存取引行を更新する場合に指定します。IDを指定しない取引行は、新規行として扱われ追加されます。また、detailsに含まれない既存の取引行は削除されます。更新後も残したい行は、必ず取引行IDを指定してdetailsに含めてください。',
            examples: [1],
          }),
        ),
        tax_code: Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: '税区分コード',
          examples: [1],
        }),
        account_item_id: Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
        amount: Type.Integer({
          minimum: -9223372036854776000,
          maximum: 9223372036854776000,
          description:
            '取引金額（円・税込で指定してください）<br>\nマイナスの値を指定した場合、控除・マイナス行として登録されます。<br>\n上記以外の値を指定した場合、通常行として登録されます。\n',
          examples: [1],
        }),
        item_id: Type.Optional(Type.Integer({ minimum: 1, description: '品目ID', examples: [1] })),
        section_id: Type.Optional(
          Type.Integer({ minimum: 1, description: '部門ID', examples: [1] }),
        ),
        partner_id: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: 0, description: '取引先ID', examples: [1] }),
            Type.Null(),
          ]),
        ),
        tag_ids: Type.Optional(
          Type.Array(Type.Integer({ minimum: 1, examples: [1] }), { description: 'メモタグID' }),
        ),
        segment_1_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'セグメント１タグID。セグメントタグが利用可能なプランでのみ指定できます。',
            examples: [1],
          }),
        ),
        segment_2_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'セグメント２タグID。セグメントタグが利用可能なプランでのみ指定できます。',
            examples: [1],
          }),
        ),
        segment_3_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'セグメント３タグID。セグメントタグが利用可能なプランでのみ指定できます。',
            examples: [1],
          }),
        ),
        description: Type.Optional(Type.String({ description: '備考', examples: ['備考'] })),
        vat: Type.Optional(
          Type.Integer({
            description:
              '消費税額（円。指定しない場合は自動で計算されます）。 tax_code で税額が不要な税区分を指定する場合は指定できません。',
            examples: [800],
          }),
        ),
      }),
      {
        description:
          '取引の明細行（最大100行）。detailsに含まれない既存の取引行は削除されます。更新後も残したい行は、必ず取引行ID（id）を指定してdetailsに含めてください。',
      },
    ),
    receipt_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: 1, examples: [1] }), {
          description:
            'ファイルボックス（証憑ファイル）ID（配列）。指定した場合、取引に紐づくファイルはこの配列の内容で置き換えられます。指定しない場合は変更されません。',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'dealUpdateParams' },
)

export type DealUpdateParams = Static<typeof DealUpdateParamsSchema>

export const ManualJournalCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    issue_date: Type.String({
      description: '振替伝票の発生日（yyyy-mm-dd）',
      examples: ['2019-12-17'],
    }),
    adjustment: Type.Optional(
      Type.Boolean({
        description: '決算整理仕訳フラグ（true: 決算整理仕訳、falseまたは未指定: 日常仕訳）',
        examples: [false],
      }),
    ),
    ref_number: Type.Optional(
      Type.String({
        maxLength: 20,
        description: '利用者が振替伝票を管理するための管理番号（20文字以内）',
        examples: ['123-456'],
      }),
    ),
    details: Type.Array(
      Type.Object({
        entry_side: Type.Union([Type.Literal('debit'), Type.Literal('credit')], {
          description: '貸借区分（debit: 借方、credit: 貸方）',
          examples: ['debit'],
        }),
        tax_code: Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: '貸借行に適用する税区分コード。税区分APIで取得したcodeを指定します。',
          examples: [1],
        }),
        account_item_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              '勘定科目ID。account_item_codeと同時に指定できません。どちらか一方を指定してください。',
            examples: [1],
          }),
        ),
        account_item_code: Type.Optional(
          Type.String({
            description:
              '勘定科目コード。事業所の勘定科目コード利用設定が有効な場合に、account_item_idの代わりに指定できます。',
            examples: ['code001'],
          }),
        ),
        amount: Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '取引金額（税込・円）',
          examples: [10800],
        }),
        vat: Type.Optional(
          Type.Integer({
            description: '消費税額（円）。未指定の場合はamountとtax_codeから自動計算されます。',
            examples: [800],
          }),
        ),
        partner_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: '取引先ID。partner_codeと同時に指定できません。',
            examples: [1],
          }),
        ),
        partner_code: Type.Optional(
          Type.String({
            description:
              '取引先コード。事業所の取引先コード利用設定が有効な場合に、partner_idの代わりに指定できます。',
            examples: ['code001'],
          }),
        ),
        item_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: '品目ID。item_codeと同時に指定できません。',
            examples: [1],
          }),
        ),
        item_code: Type.Optional(
          Type.String({
            description:
              '品目コード。事業所の品目コード利用設定が有効な場合に、item_idの代わりに指定できます。',
            examples: ['code001'],
          }),
        ),
        section_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              '部門ID。section_codeと同時に指定できません。操作ユーザーが利用可能な部門を指定してください。',
            examples: [1],
          }),
        ),
        section_code: Type.Optional(
          Type.String({
            description:
              '部門コード。事業所の部門コード利用設定が有効な場合に、section_idの代わりに指定できます。',
            examples: ['code001'],
          }),
        ),
        tag_ids: Type.Optional(
          Type.Array(Type.Integer({ minimum: 1, examples: [1] }), {
            description: '貸借行に付与するメモタグIDの一覧',
          }),
        ),
        segment_1_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'セグメント1タグID。segment_1_tag_codeと同時に指定できません。',
            examples: [1],
          }),
        ),
        segment_2_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'セグメント2タグID。segment_2_tag_codeと同時に指定できません。',
            examples: [1],
          }),
        ),
        segment_3_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'セグメント3タグID。segment_3_tag_codeと同時に指定できません。',
            examples: [1],
          }),
        ),
        segment_1_tag_code: Type.Optional(
          Type.String({
            description:
              'セグメント1タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_1_tag_idの代わりに指定できます。',
            examples: ['code001'],
          }),
        ),
        segment_2_tag_code: Type.Optional(
          Type.String({
            description:
              'セグメント2タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_2_tag_idの代わりに指定できます。',
            examples: ['code001'],
          }),
        ),
        segment_3_tag_code: Type.Optional(
          Type.String({
            description:
              'セグメント3タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_3_tag_idの代わりに指定できます。',
            examples: ['code001'],
          }),
        ),
        description: Type.Optional(Type.String({ description: '備考', examples: ['備考'] })),
      }),
      { description: '貸借行一覧。貸方と借方の合計金額を一致させ、合計100行以内で指定します。' },
    ),
    receipt_ids: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1, examples: [1] }), {
        description:
          '振替伝票に添付するファイルボックス（証憑ファイル）IDの一覧。操作ユーザーが参照可能なファイルを指定してください。',
      }),
    ),
    parent_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          '作成した振替伝票を紐付ける各種申請のID。承認済みの各種申請を元に振替伝票を作成する場合に指定します。作成した振替伝票は指定した各種申請に紐付き、各種申請APIのレスポンスのmanual_journal_idで確認できます。存在しない・閲覧権限のない各種申請、承認されていない各種申請、すでに取引・振替伝票と紐付いている各種申請を指定した場合はエラーになり、振替伝票は作成されません。指定するには、各種申請を利用できるプランであること、各種申請を閲覧する権限、アプリに read または accounting:approval_requests:read のスコープが必要です (満たさない場合は 403 になります)。',
        examples: [1],
      }),
    ),
  },
  { ref: 'manualJournalCreateParams' },
)

export type ManualJournalCreateParams = Static<typeof ManualJournalCreateParamsSchema>

export const ManualJournalUpdateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    issue_date: Type.String({
      description: '振替伝票の発生日（yyyy-mm-dd）',
      examples: ['2019-12-17'],
    }),
    adjustment: Type.Optional(
      Type.Boolean({
        description: '決算整理仕訳フラグ（true: 決算整理仕訳、falseまたは未指定: 日常仕訳）',
        examples: [false],
      }),
    ),
    ref_number: Type.Optional(
      Type.String({
        maxLength: 20,
        description: '利用者が振替伝票を管理するための管理番号（20文字以内）',
        examples: ['123-456'],
      }),
    ),
    details: Type.Array(
      Type.Object({
        id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              '貸借行ID。既存行を更新して残す場合に指定します。IDを指定しない行は新規行として追加されます。',
            examples: [1],
          }),
        ),
        entry_side: Type.Union([Type.Literal('debit'), Type.Literal('credit')], {
          description: '貸借区分（debit: 借方、credit: 貸方）',
          examples: ['debit'],
        }),
        tax_code: Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: '貸借行に適用する税区分コード。税区分APIで取得したcodeを指定します。',
          examples: [1],
        }),
        account_item_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              '勘定科目ID。account_item_codeと同時に指定できません。どちらか一方を指定してください。',
            examples: [1],
          }),
        ),
        account_item_code: Type.Optional(
          Type.String({
            description:
              '勘定科目コード。事業所の勘定科目コード利用設定が有効な場合に、account_item_idの代わりに指定できます。',
            examples: ['code001'],
          }),
        ),
        amount: Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '取引金額（税込・円）',
          examples: [10800],
        }),
        vat: Type.Optional(
          Type.Integer({
            description: '消費税額（円）。未指定の場合はamountとtax_codeから自動計算されます。',
            examples: [800],
          }),
        ),
        partner_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: '取引先ID。partner_codeと同時に指定できません。',
            examples: [1],
          }),
        ),
        partner_code: Type.Optional(
          Type.String({
            description:
              '取引先コード。事業所の取引先コード利用設定が有効な場合に、partner_idの代わりに指定できます。',
            examples: ['code001'],
          }),
        ),
        item_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: '品目ID。item_codeと同時に指定できません。',
            examples: [1],
          }),
        ),
        item_code: Type.Optional(
          Type.String({
            description:
              '品目コード。事業所の品目コード利用設定が有効な場合に、item_idの代わりに指定できます。',
            examples: ['code001'],
          }),
        ),
        section_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              '部門ID。section_codeと同時に指定できません。操作ユーザーが利用可能な部門を指定してください。',
            examples: [1],
          }),
        ),
        section_code: Type.Optional(
          Type.String({
            description:
              '部門コード。事業所の部門コード利用設定が有効な場合に、section_idの代わりに指定できます。',
            examples: ['code001'],
          }),
        ),
        tag_ids: Type.Optional(
          Type.Array(Type.Integer({ minimum: 1, examples: [1] }), {
            description: '貸借行に付与するメモタグIDの一覧',
          }),
        ),
        segment_1_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'セグメント1タグID。segment_1_tag_codeと同時に指定できません。',
            examples: [1],
          }),
        ),
        segment_2_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'セグメント2タグID。segment_2_tag_codeと同時に指定できません。',
            examples: [1],
          }),
        ),
        segment_3_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'セグメント3タグID。segment_3_tag_codeと同時に指定できません。',
            examples: [1],
          }),
        ),
        segment_1_tag_code: Type.Optional(
          Type.String({
            description:
              'セグメント1タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_1_tag_idの代わりに指定できます。',
            examples: ['code001'],
          }),
        ),
        segment_2_tag_code: Type.Optional(
          Type.String({
            description:
              'セグメント2タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_2_tag_idの代わりに指定できます。',
            examples: ['code001'],
          }),
        ),
        segment_3_tag_code: Type.Optional(
          Type.String({
            description:
              'セグメント3タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_3_tag_idの代わりに指定できます。',
            examples: ['code001'],
          }),
        ),
        description: Type.Optional(Type.String({ description: '備考', examples: ['備考'] })),
      }),
      {
        description:
          '貸借行一覧。貸方と借方の合計金額を一致させ、合計100行以内で指定します。ここに含めない既存の貸借行は削除されます。',
      },
    ),
    receipt_ids: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1, examples: [1] }), {
        description:
          '更新後に振替伝票へ添付するファイルボックス（証憑ファイル）IDの一覧。操作ユーザーが参照可能なファイルを指定してください。',
      }),
    ),
  },
  { ref: 'manualJournalUpdateParams' },
)

export type ManualJournalUpdateParams = Static<typeof ManualJournalUpdateParamsSchema>

export const ItemParamsSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      description: '事業所ID。品目を作成・更新する対象の事業所を指定します。',
      examples: [1],
    }),
    name: Type.String({
      maxLength: 30,
      description:
        '品目名 (30文字以内)。事業所内で重複できません。既に同名の品目が存在する場合は 400 エラーになります。',
      examples: ['新しい品目'],
    }),
    shortcut1: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          'ショートカット１ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
        examples: ['NEWITEM'],
      }),
    ),
    shortcut2: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          'ショートカット２ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
        examples: ['202'],
      }),
    ),
    code: Type.Optional(
      Type.String({
        pattern: '^[0-9a-zA-Z_-]+$',
        maxLength: 20,
        description:
          '品目コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内で重複できません。事業所の設定で品目コードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても無視されます。更新時に省略した場合は未設定（null）に更新されます。',
        examples: ['code001'],
      }),
    ),
  },
  { ref: 'itemParams' },
)

export type ItemParams = Static<typeof ItemParamsSchema>

export const WalletableCreateParamsSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 255,
      description:
        '口座名（255文字以内）。事業所内で既存の口座名と重複する場合は 400 エラーになります。',
      examples: ['ＸＸ銀行'],
    }),
    type: Type.Union(
      [Type.Literal('bank_account'), Type.Literal('credit_card'), Type.Literal('wallet')],
      {
        description:
          '口座種別。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
        examples: ['bank_account'],
      },
    ),
    company_id: Type.Integer({
      minimum: 1,
      description: '事業所ID。/api/1/companies（事業所一覧の取得）で取得できます。',
      examples: [1],
    }),
    bank_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '連携サービスID。/api/1/banks（連携サービス一覧の取得）で取得できます。type に bank_account、credit_card を指定する場合は必須です。type に wallet を指定する場合は省略できます（省略時は連携サービスに紐づかない現金口座などとして作成されます）。',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    is_asset: Type.Optional(
      Type.Boolean({
        description:
          '口座を資産口座（true、デフォルト）とするか負債口座（false）とするか。<br>\ntype に wallet を指定し、かつ bank_id を省略した場合にのみ有効です。<br>\nbank_id を指定した場合は、資産口座か負債口座かは bank_id に指定したサービスに応じて自動判定され、is_asset に指定した値は無視されます。\n',
        examples: [true],
      }),
    ),
  },
  { ref: 'walletableCreateParams' },
)

export type WalletableCreateParams = Static<typeof WalletableCreateParamsSchema>

export const WalletableUpdateParamsSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 255,
      description:
        '口座名（255文字以内）。事業所内で既存の口座名と重複する場合は 400 エラーになります。type や bank_id、資産/負債区分は更新できません（変更したい場合は口座を作り直してください）。',
      examples: ['ＸＸ銀行'],
    }),
    company_id: Type.Integer({
      minimum: 1,
      description: '事業所ID。/api/1/companies（事業所一覧の取得）で取得できます。',
      examples: [1],
    }),
  },
  { ref: 'walletableUpdateParams' },
)

export type WalletableUpdateParams = Static<typeof WalletableUpdateParamsSchema>

export const WalletableUpdateResponseSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, description: '口座ID', examples: [1] }),
    name: Type.String({
      maxLength: 255,
      description: '口座名（255文字以内）',
      examples: ['freee銀行'],
    }),
    bank_id: Type.Union([
      Type.Integer({
        minimum: 1,
        description:
          '連携サービスID。type が wallet で連携サービスに紐づかない口座の場合は null になります。',
        examples: [3],
      }),
      Type.Null(),
    ]),
    type: Type.Union(
      [Type.Literal('bank_account'), Type.Literal('credit_card'), Type.Literal('wallet')],
      {
        description:
          '口座種別。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
        examples: ['bank_account'],
      },
    ),
    last_balance: Type.Integer({
      description: '同期残高（円）。連携サービスから同期した残高です。',
      examples: [1565583],
    }),
    walletable_balance: Type.Integer({
      description: '登録残高（円）。freee会計上の取引から計算される、借方を正とする残高です。',
      examples: [1340261],
    }),
  },
  { ref: 'walletableUpdateResponse' },
)

export type WalletableUpdateResponse = Static<typeof WalletableUpdateResponseSchema>

export const TransferParamsSchema = Type.Object(
  {
    to_walletable_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          '振替先口座ID（単一振替先の場合に指定）。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesを利用してください。',
        examples: [1],
        deprecated: true,
      }),
    ),
    to_walletable_type: Type.Optional(
      Type.Union(
        [Type.Literal('bank_account'), Type.Literal('credit_card'), Type.Literal('wallet')],
        {
          description:
            '振替先口座の口座区分（単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesを利用してください。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
          examples: ['bank_account'],
          deprecated: true,
        },
      ),
    ),
    from_walletable_id: Type.Integer({
      minimum: 1,
      description:
        '振替元口座ID。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。',
      examples: [1],
    }),
    from_walletable_type: Type.Union(
      [Type.Literal('bank_account'), Type.Literal('credit_card'), Type.Literal('wallet')],
      {
        description:
          '振替元口座の口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
        examples: ['credit_card'],
      },
    ),
    amount: Type.Optional(
      Type.Integer({
        minimum: -9223372036854776000,
        maximum: 9223372036854776000,
        description:
          '振替金額（円・単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesの各行amountを利用してください。',
        examples: [5000],
        deprecated: true,
      }),
    ),
    from_partner_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            '振替元口座行の取引先ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは取引先を外す指定です。作成時にキーを省略するか、0またはnullを指定すると取引先なしになります。「口座振替（口座間移動）での取引先タグ付与ルール」が未設定の場合、既存値と同じIDの指定を除き、取引先の追加・変更・削除はできません。',
          examples: [201],
        }),
        Type.Null(),
      ]),
    ),
    from_section_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            '振替元口座行の部門ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは部門を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。部門の入力が必須（全ての科目）の事業所では、部門なしになる保存はエラーです。',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    from_item_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            '振替元口座行の品目ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは品目を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
          examples: [501],
        }),
        Type.Null(),
      ]),
    ),
    from_tag_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: 1 }), {
          description:
            '振替元口座行のメモタグID。更新時にキーを省略すると既存値を引き継ぎます。空配列またはnullはメモタグをすべて外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
          examples: [[1, 2]],
        }),
        Type.Null(),
      ]),
    ),
    from_segment_1_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            '振替元口座行のセグメント１タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    from_segment_2_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            '振替元口座行のセグメント２タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    from_segment_3_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            '振替元口座行のセグメント３タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    date: Type.String({ description: '振替日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    description: Type.Optional(
      Type.String({
        description:
          '備考（単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesの各行descriptionを利用してください。',
        examples: ['備考'],
        deprecated: true,
      }),
    ),
    to_walletables: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Union(
            [Type.Literal('bank_account'), Type.Literal('credit_card'), Type.Literal('wallet')],
            {
              description:
                '振替先口座の口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
              examples: ['bank_account'],
            },
          ),
          id: Type.Integer({
            minimum: 1,
            description:
              '振替先口座ID。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。',
            examples: [1],
          }),
          amount: Type.Integer({
            minimum: -9223372036854776000,
            maximum: 9223372036854776000,
            description: '振替先口座への振替金額（円）。0円より大きい金額を指定します。',
            examples: [3000],
          }),
          description: Type.Optional(Type.String({ description: '備考', examples: ['備考'] })),
          partner_id: Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 0,
                description:
                  '振替先口座行の取引先ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは取引先を外す指定です。作成時にキーを省略するか、0またはnullを指定すると取引先なしになります。「口座振替（口座間移動）での取引先タグ付与ルール」が未設定の場合、既存値と同じIDの指定を除き、取引先の追加・変更・削除はできません。',
                examples: [201],
              }),
              Type.Null(),
            ]),
          ),
          section_id: Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 0,
                description:
                  '振替先口座行の部門ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは部門を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。部門の入力が必須（全ての科目）の事業所では、部門なしになる保存はエラーです。',
                examples: [2],
              }),
              Type.Null(),
            ]),
          ),
          item_id: Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 0,
                description:
                  '振替先口座行の品目ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは品目を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
                examples: [501],
              }),
              Type.Null(),
            ]),
          ),
          tag_ids: Type.Optional(
            Type.Union([
              Type.Array(Type.Integer({ minimum: 1 }), {
                description:
                  '振替先口座行のメモタグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。空配列またはnullはメモタグをすべて外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
                examples: [[1, 2]],
              }),
              Type.Null(),
            ]),
          ),
          segment_1_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 0,
                description:
                  '振替先口座行のセグメント１タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                examples: [1],
              }),
              Type.Null(),
            ]),
          ),
          segment_2_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 0,
                description:
                  '振替先口座行のセグメント２タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                examples: [1],
              }),
              Type.Null(),
            ]),
          ),
          segment_3_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 0,
                description:
                  '振替先口座行のセグメント３タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
                examples: [1],
              }),
              Type.Null(),
            ]),
          ),
        }),
        {
          minItems: 1,
          maxItems: 50,
          description:
            '振替先口座行（振替先が複数の場合に指定・最大50行）。単一のto_walletable_id / to_walletable_type / amount / descriptionと同時に指定することはできません。振替元はfrom_walletable_id / from_walletable_typeで共通指定。',
        },
      ),
    ),
  },
  { ref: 'transferParams' },
)

export type TransferParams = Static<typeof TransferParamsSchema>

export const WalletTxnParamsSchema = Type.Object(
  {
    entry_side: Type.Union([Type.Literal('income'), Type.Literal('expense')], {
      description: '入金・出金の区分\n* `income` - 入金\n* `expense` - 出金',
      examples: ['income'],
    }),
    description: Type.Optional(
      Type.String({
        description: '取引内容（摘要）。未指定の場合は空文字列で登録されます。',
        examples: ['振込 カ）ABC'],
      }),
    ),
    amount: Type.Integer({
      minimum: -9223372036854776000,
      maximum: 9223372036854776000,
      description: '取引金額（単位: 円）。入金・出金の区別は entry_side で指定します。',
      examples: [5000],
    }),
    walletable_id: Type.Integer({
      minimum: 1,
      description:
        '口座ID（walletable_type で指定した口座区分の口座のID）。口座一覧の取得API（GET /api/1/walletables）で確認できます。',
      examples: [1],
    }),
    walletable_type: Type.Union(
      [Type.Literal('bank_account'), Type.Literal('credit_card'), Type.Literal('wallet')],
      {
        description:
          '口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - 現金・その他の決済口座',
        examples: ['bank_account'],
      },
    ),
    date: Type.String({ description: '取引日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    balance: Type.Optional(
      Type.Integer({
        minimum: -9223372036854776000,
        maximum: 9223372036854776000,
        description:
          '残高（単位: 円）。指定しない場合、作成された明細の balance は null になります。',
        examples: [10000],
      }),
    ),
  },
  { ref: 'walletTxnParams' },
)

export type WalletTxnParams = Static<typeof WalletTxnParamsSchema>

export const WalletTxnReconcileDealSchema = Type.Object(
  {
    deal_id: Type.Integer({ description: '取引ID', examples: [101] }),
    amount: Type.Integer({
      minimum: 1,
      description: '決済金額（単位: 円）。正の整数で指定します。',
      examples: [5000],
    }),
  },
  { ref: 'walletTxnReconcileDeal', additionalProperties: false, description: '消込対象の取引' },
)

export type WalletTxnReconcileDeal = Static<typeof WalletTxnReconcileDealSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const WalletTxnReconcileAdjustmentDealSchema = Type.Object(
  {
    issue_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          '取引発生日 (yyyy-mm-dd)。明細の取引日以前の日付を指定します。省略時は明細の取引日と同日になります。',
        examples: ['2026-08-24'],
      }),
    ),
    ref: Type.Optional(
      Type.String({ maxLength: 20, description: '管理番号', examples: ['REF-001'] }),
    ),
    partner_id: Type.Optional(Type.Integer({ description: '取引先ID', examples: [101] })),
    deal_lines: Type.Array(
      Type.Object(
        {
          amount: Type.Integer({
            description:
              '金額（税込。単位: 円）。0以外の符号付きの整数で指定します。明細の入出金区分（entry_side）と符号から借方・貸方が決まります。',
            examples: [1100],
          }),
          vat: Type.Optional(
            Type.Integer({
              description: '税額（単位: 円）。省略時は amount と tax_code から自動計算されます。',
              examples: [100],
            }),
          ),
          tag_ids: Type.Optional(
            Type.Array(Type.Integer(), { description: 'メモタグIDのリスト', examples: [[201]] }),
          ),
          segment_1_tag_id: Type.Optional(
            Type.Integer({ description: 'セグメント1タグID', examples: [601] }),
          ),
          segment_2_tag_id: Type.Optional(
            Type.Integer({ description: 'セグメント2タグID', examples: [602] }),
          ),
          segment_3_tag_id: Type.Optional(
            Type.Integer({ description: 'セグメント3タグID', examples: [603] }),
          ),
          item_id: Type.Optional(Type.Integer({ description: '品目ID', examples: [301] })),
          description: Type.Optional(
            Type.String({ maxLength: 1024, description: '摘要', examples: ['利用料'] }),
          ),
          tax_code: Type.Optional(
            Type.Integer({
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                '税区分コード。省略時は勘定科目に紐づくデフォルトの税区分が適用されます。',
              examples: [21],
            }),
          ),
          tax_entry_method: Type.Optional(
            Type.Union([Type.Literal('in'), Type.Literal('out')], {
              description: '税入力方法\n- `in` - 内税\n- `out` - 外税',
            }),
          ),
          section_id: Type.Optional(Type.Integer({ description: '部門ID', examples: [401] })),
          account_item_id: Type.Integer({ description: '勘定科目ID', examples: [501] }),
          partner_id: Type.Optional(
            Type.Integer({
              description:
                '取引先ID。「内訳行ごとの取引先個別指定」の設定が有効な事業所でのみ指定できます。設定が有効な場合、省略するとその内訳行には取引先を設定しません。',
              examples: [102],
            }),
          ),
        },
        { additionalProperties: false, description: '明細から登録する取引の内訳行' },
      ),
      { minItems: 1, description: '取引の内訳行' },
    ),
  },
  {
    ref: 'walletTxnReconcileAdjustmentDeal',
    additionalProperties: false,
    description: '消込時に差額を新規取引として登録するための取引',
  },
)

export type WalletTxnReconcileAdjustmentDeal = Static<typeof WalletTxnReconcileAdjustmentDealSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const WalletTxnDealLineSchema = Type.Object(
  {
    amount: Type.Integer({
      description:
        '金額（税込。単位: 円）。0以外の符号付きの整数で指定します。明細の入出金区分（entry_side）と符号から借方・貸方が決まります。',
      examples: [1100],
    }),
    vat: Type.Optional(
      Type.Integer({
        description: '税額（単位: 円）。省略時は amount と tax_code から自動計算されます。',
        examples: [100],
      }),
    ),
    tag_ids: Type.Optional(
      Type.Array(Type.Integer(), { description: 'メモタグIDのリスト', examples: [[201]] }),
    ),
    segment_1_tag_id: Type.Optional(
      Type.Integer({ description: 'セグメント1タグID', examples: [601] }),
    ),
    segment_2_tag_id: Type.Optional(
      Type.Integer({ description: 'セグメント2タグID', examples: [602] }),
    ),
    segment_3_tag_id: Type.Optional(
      Type.Integer({ description: 'セグメント3タグID', examples: [603] }),
    ),
    item_id: Type.Optional(Type.Integer({ description: '品目ID', examples: [301] })),
    description: Type.Optional(
      Type.String({ maxLength: 1024, description: '摘要', examples: ['利用料'] }),
    ),
    tax_code: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: '税区分コード。省略時は勘定科目に紐づくデフォルトの税区分が適用されます。',
        examples: [21],
      }),
    ),
    tax_entry_method: Type.Optional(
      Type.Union([Type.Literal('in'), Type.Literal('out')], {
        description: '税入力方法\n- `in` - 内税\n- `out` - 外税',
      }),
    ),
    section_id: Type.Optional(Type.Integer({ description: '部門ID', examples: [401] })),
    account_item_id: Type.Integer({ description: '勘定科目ID', examples: [501] }),
    partner_id: Type.Optional(
      Type.Integer({
        description:
          '取引先ID。「内訳行ごとの取引先個別指定」の設定が有効な事業所でのみ指定できます。設定が有効な場合、省略するとその内訳行には取引先を設定しません。',
        examples: [102],
      }),
    ),
  },
  {
    ref: 'walletTxnDealLine',
    additionalProperties: false,
    description: '明細から登録する取引の内訳行',
  },
)

export type WalletTxnDealLine = Static<typeof WalletTxnDealLineSchema>

export const WalletTxnTaxEntryMethodSchema = Type.Union([Type.Literal('in'), Type.Literal('out')], {
  ref: 'walletTxnTaxEntryMethod',
  description: '税入力方法\n- `in` - 内税\n- `out` - 外税',
})

export type WalletTxnTaxEntryMethod = Static<typeof WalletTxnTaxEntryMethodSchema>

export const WalletTxnWalletableTagsSchema = Type.Object(
  {
    item_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: '振替の仕訳行に付与する品目のID', examples: [301] }),
        Type.Null(),
      ]),
    ),
    section_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: '振替の仕訳行に付与する部門のID', examples: [401] }),
        Type.Null(),
      ]),
    ),
    partner_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: '振替の仕訳行に付与する取引先のID', examples: [102] }),
        Type.Null(),
      ]),
    ),
    tag_ids: Type.Optional(
      Type.Array(Type.Integer(), {
        description: '振替の仕訳行に付与するメモタグのIDのリスト',
        examples: [[201]],
      }),
    ),
    segment_1_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: '振替の仕訳行に付与するセグメント1のタグID', examples: [601] }),
        Type.Null(),
      ]),
    ),
    segment_2_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: '振替の仕訳行に付与するセグメント2のタグID', examples: [602] }),
        Type.Null(),
      ]),
    ),
    segment_3_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: '振替の仕訳行に付与するセグメント3のタグID', examples: [603] }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'walletTxnWalletableTags',
    additionalProperties: false,
    description: '口座振替の仕訳行に付与する品目・部門・取引先・メモタグ・セグメント',
  },
)

export type WalletTxnWalletableTags = Static<typeof WalletTxnWalletableTagsSchema>

export const WalletTxnTransferFromLineSchema = Type.Object(
  {
    walletable_type: Type.Union(
      [Type.Literal('bank_account'), Type.Literal('credit_card'), Type.Literal('wallet')],
      {
        description:
          '口座区分\n- `bank_account` - 銀行口座\n- `credit_card` - クレジットカード\n- `wallet` - 現金・その他の決済口座',
      },
    ),
    walletable_id: Type.Integer({
      description: 'walletable_type で指定した振替元口座のID',
      examples: [10],
    }),
    walletable_tags: Type.Optional(
      Type.Object(
        {
          item_id: Type.Optional(
            Type.Union([
              Type.Integer({ description: '振替の仕訳行に付与する品目のID', examples: [301] }),
              Type.Null(),
            ]),
          ),
          section_id: Type.Optional(
            Type.Union([
              Type.Integer({ description: '振替の仕訳行に付与する部門のID', examples: [401] }),
              Type.Null(),
            ]),
          ),
          partner_id: Type.Optional(
            Type.Union([
              Type.Integer({ description: '振替の仕訳行に付与する取引先のID', examples: [102] }),
              Type.Null(),
            ]),
          ),
          tag_ids: Type.Optional(
            Type.Array(Type.Integer(), {
              description: '振替の仕訳行に付与するメモタグのIDのリスト',
              examples: [[201]],
            }),
          ),
          segment_1_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description: '振替の仕訳行に付与するセグメント1のタグID',
                examples: [601],
              }),
              Type.Null(),
            ]),
          ),
          segment_2_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description: '振替の仕訳行に付与するセグメント2のタグID',
                examples: [602],
              }),
              Type.Null(),
            ]),
          ),
          segment_3_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description: '振替の仕訳行に付与するセグメント3のタグID',
                examples: [603],
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          additionalProperties: false,
          description: '口座振替の仕訳行に付与する品目・部門・取引先・メモタグ・セグメント',
        },
      ),
    ),
  },
  {
    ref: 'walletTxnTransferFromLine',
    additionalProperties: false,
    description: '口座振替の振替元の口座',
  },
)

export type WalletTxnTransferFromLine = Static<typeof WalletTxnTransferFromLineSchema>

export const WalletTxnTransferToLineSchema = Type.Object(
  {
    walletable_type: Type.Union(
      [Type.Literal('bank_account'), Type.Literal('credit_card'), Type.Literal('wallet')],
      {
        description:
          '口座区分\n- `bank_account` - 銀行口座\n- `credit_card` - クレジットカード\n- `wallet` - 現金・その他の決済口座',
      },
    ),
    walletable_id: Type.Integer({
      description: 'walletable_type で指定した振替先口座のID',
      examples: [20],
    }),
    amount: Type.Integer({
      minimum: 1,
      description: '振替先口座へ振り替える金額（単位: 円）。正の整数で指定します。',
      examples: [6000],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1024,
          description: '振替先の仕訳行に記録する摘要',
          examples: ['現金口座への振替'],
        }),
        Type.Null(),
      ]),
    ),
    walletable_tags: Type.Optional(
      Type.Object(
        {
          item_id: Type.Optional(
            Type.Union([
              Type.Integer({ description: '振替の仕訳行に付与する品目のID', examples: [301] }),
              Type.Null(),
            ]),
          ),
          section_id: Type.Optional(
            Type.Union([
              Type.Integer({ description: '振替の仕訳行に付与する部門のID', examples: [401] }),
              Type.Null(),
            ]),
          ),
          partner_id: Type.Optional(
            Type.Union([
              Type.Integer({ description: '振替の仕訳行に付与する取引先のID', examples: [102] }),
              Type.Null(),
            ]),
          ),
          tag_ids: Type.Optional(
            Type.Array(Type.Integer(), {
              description: '振替の仕訳行に付与するメモタグのIDのリスト',
              examples: [[201]],
            }),
          ),
          segment_1_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description: '振替の仕訳行に付与するセグメント1のタグID',
                examples: [601],
              }),
              Type.Null(),
            ]),
          ),
          segment_2_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description: '振替の仕訳行に付与するセグメント2のタグID',
                examples: [602],
              }),
              Type.Null(),
            ]),
          ),
          segment_3_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description: '振替の仕訳行に付与するセグメント3のタグID',
                examples: [603],
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          additionalProperties: false,
          description: '口座振替の仕訳行に付与する品目・部門・取引先・メモタグ・セグメント',
        },
      ),
    ),
  },
  {
    ref: 'walletTxnTransferToLine',
    additionalProperties: false,
    description: '口座振替の振替先の口座と振替金額',
  },
)

export type WalletTxnTransferToLine = Static<typeof WalletTxnTransferToLineSchema>

export const WalletTxnTransferChargeLineSchema = Type.Object(
  {
    account_item_id: Type.Integer({
      description: '手数料等の仕訳行に使用する勘定科目のID',
      examples: [40],
    }),
    amount: Type.Integer({
      minimum: 1,
      description: '手数料等の金額（単位: 円）。正の整数で指定します。',
      examples: [100],
    }),
    line_type: Type.Union([Type.Literal('paid'), Type.Literal('received')], {
      description:
        '手数料等の収支区分\n- `paid` - 支払手数料等として計上する\n- `received` - 受取利息等として計上する',
    }),
    tax_code: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: '手数料等の仕訳行に適用する税区分コード',
          examples: [21],
        }),
        Type.Null(),
      ]),
    ),
    vat: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            '手数料等の消費税額（単位: 円）。0以上の整数で指定します。省略時は amount と tax_code から自動計算されます。税込経理の事業所では指定できません。',
          examples: [0],
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1024,
          description: '手数料等の仕訳行に記録する摘要',
          examples: ['振込手数料'],
        }),
        Type.Null(),
      ]),
    ),
    item_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: '手数料等の仕訳行に付与する品目のID', examples: [301] }),
        Type.Null(),
      ]),
    ),
    section_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: '手数料等の仕訳行に付与する部門のID', examples: [401] }),
        Type.Null(),
      ]),
    ),
    partner_id: Type.Optional(
      Type.Union([
        Type.Integer({ description: '手数料等の仕訳行に付与する取引先のID', examples: [102] }),
        Type.Null(),
      ]),
    ),
    tag_ids: Type.Optional(
      Type.Array(Type.Integer(), {
        description: '手数料等の仕訳行に付与するメモタグのIDのリスト',
        examples: [[201]],
      }),
    ),
    segment_1_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description: '手数料等の仕訳行に付与するセグメント1のタグID',
          examples: [601],
        }),
        Type.Null(),
      ]),
    ),
    segment_2_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description: '手数料等の仕訳行に付与するセグメント2のタグID',
          examples: [602],
        }),
        Type.Null(),
      ]),
    ),
    segment_3_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description: '手数料等の仕訳行に付与するセグメント3のタグID',
          examples: [603],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'walletTxnTransferChargeLine',
    additionalProperties: false,
    description: '口座振替と同時に支払または受取として計上する手数料等の仕訳行',
  },
)

export type WalletTxnTransferChargeLine = Static<typeof WalletTxnTransferChargeLineSchema>

export const WalletTxnTransferChargeLineTypeSchema = Type.Union(
  [Type.Literal('paid'), Type.Literal('received')],
  {
    ref: 'walletTxnTransferChargeLineType',
    description:
      '手数料等の収支区分\n- `paid` - 支払手数料等として計上する\n- `received` - 受取利息等として計上する',
  },
)

export type WalletTxnTransferChargeLineType = Static<typeof WalletTxnTransferChargeLineTypeSchema>

export const WalletTxnWalletableTypeSchema = Type.Union(
  [Type.Literal('bank_account'), Type.Literal('credit_card'), Type.Literal('wallet')],
  {
    ref: 'walletTxnWalletableType',
    description:
      '口座区分\n- `bank_account` - 銀行口座\n- `credit_card` - クレジットカード\n- `wallet` - 現金・その他の決済口座',
  },
)

export type WalletTxnWalletableType = Static<typeof WalletTxnWalletableTypeSchema>

export const ExpenseApplicationCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    title: Type.String({
      maxLength: 250,
      description: '申請タイトル (250文字以内)',
      examples: ['大阪出張'],
    }),
    issue_date: Type.Optional(
      Type.String({
        description: '申請日 (yyyy-mm-dd)<br>\n指定しない場合は当日の日付が登録されます。\n',
        examples: ['2019-12-17'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 10000,
        description: '備考 (10000文字以内)',
        examples: ['◯◯連携先ID: cx12345'],
      }),
    ),
    section_id: Type.Optional(Type.Integer({ minimum: 1, description: '部門ID', examples: [101] })),
    tag_ids: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1, examples: [202] }), { description: 'メモタグID' }),
    ),
    purchase_lines: Type.Optional(
      Type.Array(
        Type.Object({
          receipt_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description: 'ファイルボックス（証憑ファイル）ID',
              examples: [606],
            }),
          ),
          transaction_date: Type.String({
            description: '発生日(yyyy-mm-dd)',
            examples: ['2019-12-17'],
          }),
          sub_receipt_ids: Type.Optional(
            Type.Array(Type.Integer({ minimum: 1, examples: [606] }), {
              description:
                '補足資料（配列）\n  receipt_id（証憑ファイル）を指定してください。\n  receipt_id（証憑ファイル）は5個まで指定できます',
            }),
          ),
          use_currency: Type.Optional(
            Type.Boolean({
              description:
                '外貨を利用するか<br>\ntrueを指定する場合は、expense_application_purchase_line_currencyも指定してください。事業所の外貨利用設定が無効な場合は400エラーになります。<br>',
              examples: [true],
            }),
          ),
          expense_application_purchase_line_currency: Type.Optional(
            Type.Object(
              {
                currency_id: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      '通貨ID。事業所で利用可能な通貨を指定します。存在しない通貨IDを指定すると400エラーになります。',
                    examples: [1],
                  }),
                ),
                currency_code: Type.Optional(
                  Type.String({
                    description:
                      '通貨コード（ISO 4217）。currency_idの通貨コードと一致しない場合は400エラーになります。',
                    examples: ['USD'],
                  }),
                ),
                exchange_rate: Type.Optional(
                  Type.Number({
                    description:
                      '為替レート（小数点以下4桁まで）。5桁以上を指定すると400エラーになります。',
                    examples: [150.25],
                  }),
                ),
              },
              { description: '申請行の通貨情報<br>\nuse_currencyにtrueを指定した場合に有効です。' },
            ),
          ),
          expense_application_lines: Type.Optional(
            Type.Array(
              Type.Object({
                description: Type.Optional(
                  Type.String({
                    maxLength: 250,
                    description: '内容 (250文字以内)',
                    examples: ['交通費：新幹線往復（東京〜大阪）'],
                  }),
                ),
                amount: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    description:
                      '金額（円）<br>\nuse_currency・exchange_rate・currency_amountをすべて指定した場合は省略できます。省略した場合は、外貨額と為替レートからサーバーが円換算した金額を設定します。指定した場合は、換算額と異なっていても指定した金額がそのまま保存されます（カード手数料などで換算額と実際の申請金額が異なる場合は、実際の金額を指定してください）。<br>\n上記を指定しない場合は、金額を指定してください。',
                    examples: [15200],
                  }),
                ),
                expense_application_line_template_id: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      '経費科目ID<br>\n申請時（draftにfalseを指定した時）は、経費科目の利用可能範囲（部門・申請者）により、section_idの部門と申請者で利用できない経費科目を指定すると400エラーになります。下書きでは利用可否を検証しません。<br>\n利用可能な経費科目は、経費科目一覧APIのsection_ids[]に部門IDを指定して取得してください。',
                    examples: [505],
                  }),
                ),
                expense_application_line_currency_amount: Type.Optional(
                  Type.Object(
                    {
                      currency_amount: Type.Optional(
                        Type.Number({
                          description:
                            '外貨額（小数点以下4桁まで）。5桁以上を指定すると400エラーになります。',
                          examples: [100],
                        }),
                      ),
                    },
                    {
                      description:
                        '明細行の外貨額<br>\n申請行でuse_currencyにtrueを指定した場合に有効です。<br>\n外貨額と為替レートから円換算した金額は、amountを省略した場合にamountへ設定されます。amountを指定した場合も、円換算した金額はレスポンスのsystem_calc_amountとして返ります。円換算時の端数は、事業所の経費精算設定の端数処理に従います。',
                    },
                  ),
                ),
                custom_values: Type.Optional(
                  Type.Array(
                    Type.Object({
                      key: Type.String({
                        pattern: '^[a-z][a-z0-9_]*$',
                        maxLength: 64,
                        description:
                          'カスタム申請項目のキー。経費科目APIのカスタム申請項目が返すkeyを指定します。<br>\n明細行の経費科目に存在しないキーを指定した場合は400エラーになります。',
                        examples: ['travel_days'],
                      }),
                      type: Type.Union(
                        [
                          Type.Literal('single_line_string'),
                          Type.Literal('multi_line_string'),
                          Type.Literal('date'),
                          Type.Literal('date_range'),
                          Type.Literal('datetime'),
                          Type.Literal('pulldown'),
                          Type.Literal('radio_button'),
                          Type.Literal('checkbox'),
                          Type.Literal('number'),
                        ],
                        {
                          description:
                            'カスタム申請項目の入力形式<br>\n経費科目に登録されているカスタム申請項目の入力形式と一致しない場合は400エラーになります。',
                          examples: ['number'],
                        },
                      ),
                      value: Type.Optional(
                        Type.Union([
                          Type.Any({
                            description:
                              'カスタム申請項目の値。typeによって指定できる形式が変わります。<br>\n<ul>\n  <li>single_line_string: 文字列 (255文字以内)</li>\n  <li>multi_line_string: 文字列 (10000文字以内)</li>\n  <li>date: 文字列 (yyyy-mm-dd)</li>\n  <li>date_range: start_date（開始日 yyyy-mm-dd）とend_date（終了日 yyyy-mm-dd）を持つオブジェクト</li>\n  <li>datetime: 文字列 (yyyy-mm-dd hh:mm)</li>\n  <li>pulldown: 文字列。カスタム申請項目の選択肢のいずれか</li>\n  <li>radio_button: 文字列。カスタム申請項目の選択肢のいずれか</li>\n  <li>checkbox: 文字列の配列。カスタム申請項目の選択肢のうち選択されたもの</li>\n  <li>number: 数値 (10桁以内、小数3桁まで)</li>\n</ul>\nnullまたは未指定の場合は未入力として扱います。入力設定が必須のカスタム申請項目を未入力で申請すると400エラーになります。',
                            examples: [2],
                          }),
                          Type.Null(),
                        ]),
                      ),
                    }),
                    {
                      description:
                        'カスタム申請項目の値一覧（配列）<br>\n経費科目に設定されたカスタム申請項目に対する入力値を指定します。カスタム申請項目の一覧は経費科目APIから取得してください。<br>\n金額の自動計算が設定された経費科目では、custom_valuesから計算した金額とamountが一致しない場合は400エラーになります（サーバー側の計算結果でamountを上書きすることはありません）。',
                    },
                  ),
                ),
                tag_assignment: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        '明細行の部門・メモタグ・セグメントの付与先<br>\n<ul>\n  <li>application: 申請全体に付与（画面の「申請全体に合わせる」）。申請全体のsection_id・tag_ids・segment_1〜3_tag_idを明細行に適用します。明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定しても無視します。</li>\n  <li>line: 明細に個別付与（画面の「個別付与」）。明細行のsection_id・tag_ids・segment_1〜3_tag_idを明細行に設定します。</li>\n</ul>\n未指定またはnullの場合は申請全体に付与（application）として作成します。<br>\n明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定する場合は、lineを指定してください。tag_assignmentを指定せずにこれらを指定すると400エラーになります。<br>\n上記以外の値を指定すると400エラーになります。',
                      examples: ['line'],
                    }),
                    Type.Null(),
                  ]),
                ),
                section_id: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 1,
                      description:
                        '明細行の部門ID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合は部門なしになります。<br>\n存在しない部門や、申請者が利用できない部門を指定すると400エラーになります。',
                      examples: [101],
                    }),
                    Type.Null(),
                  ]),
                ),
                tag_ids: Type.Optional(
                  Type.Array(Type.Integer({ minimum: 1, examples: [202] }), {
                    description:
                      '明細行のメモタグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定の場合はメモタグなしになります。<br>\n存在しないメモタグを指定すると400エラーになります。',
                  }),
                ),
                segment_1_tag_id: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 1,
                      description:
                        '明細行のセグメント１タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント１タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント１が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                      examples: [1],
                    }),
                    Type.Null(),
                  ]),
                ),
                segment_2_tag_id: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 1,
                      description:
                        '明細行のセグメント２タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント２タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント２が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                      examples: [2],
                    }),
                    Type.Null(),
                  ]),
                ),
                segment_3_tag_id: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 1,
                      description:
                        '明細行のセグメント３タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント３タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント３が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                      examples: [3],
                    }),
                    Type.Null(),
                  ]),
                ),
              }),
              { description: '明細行一覧（配列）' },
            ),
          ),
        }),
        { description: '経費申請の申請行一覧（配列）' },
      ),
    ),
    approval_flow_route_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          '申請経路ID<br>\n<ul>\n    <li>経費申請のステータスを申請中として作成する場合は、必ず指定してください。</li>\n    <li>指定する申請経路IDは、申請経路APIを利用して取得してください。</li>\n    <li>\n        未指定の場合は、基本経路を設定している事業所では基本経路が、基本経路を設定していない事業所では利用可能な申請経路の中から最初の申請経路が自動的に使用されます。\n        <ul>\n           <li>意図しない申請経路を持った経費申請の作成を防ぐために、使用する申請経路IDを指定することを推奨します。</li>\n        </ul>\n    </li>\n    <li>\n        法人スタータープラン、法人スタンダードプラン（および旧法人ベーシックプラン）の事業所では以下のデフォルトで用意された申請経路のみ指定できます\n        <ul>\n        <li>指定なし</li>\n        <li>承認者を指定</li>\n        </ul>\n    </li>\n</ul>\n',
        examples: [1],
      }),
    ),
    approver_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          '承認者のユーザーID<br>\n「承認者を指定」の経路を申請経路として使用する場合に指定してください。<br>\n指定する承認者のユーザーIDは、申請経路APIを利用して取得してください。\n',
        examples: [1],
      }),
    ),
    applicant_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    approval_flow_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    draft: Type.Optional(
      Type.Boolean({
        description:
          '経費申請のステータス<br>\nfalseを指定した時は申請中（in_progress）で経費申請を作成します。<br>\ntrueを指定した時は下書き（draft）で経費申請を作成します。<br>\n未指定の時は下書きとみなして経費申請を作成します。\n',
        examples: [true],
      }),
    ),
    parent_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          '親申請ID(法人アドバンスプラン（および旧法人プロフェッショナルプラン）, 法人エンタープライズプラン)<br>\n<ul>\n  <li>承認済みの既存各種申請IDのみ指定可能です。</li>\n  <li>各種申請一覧APIを利用して取得してください。</li>\n  <li>親申請の種別を購買申請にする場合は parent_type に PurchaseRequest を指定してください。</li>\n</ul>\n',
        examples: [2],
      }),
    ),
    parent_type: Type.Optional(
      Type.String({
        description:
          '親申請の種別 (parent_id を指定した場合のみ有効)<br>\n<ul>\n  <li>ApprovalRequest: 各種申請 (parent_type 未指定時のデフォルト)</li>\n  <li>PurchaseRequest: 購買申請</li>\n</ul>\n上記以外の値を指定するとバリデーションエラーになります。\n',
        examples: ['ApprovalRequest'],
      }),
    ),
    segment_1_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'セグメント１タグID<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
        examples: [1],
      }),
    ),
    segment_2_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'セグメント２タグID<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
        examples: [2],
      }),
    ),
    segment_3_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'セグメント３タグID<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
        examples: [3],
      }),
    ),
  },
  { ref: 'expenseApplicationCreateParams' },
)

export type ExpenseApplicationCreateParams = Static<typeof ExpenseApplicationCreateParamsSchema>

export const ExpenseApplicationUpdateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    title: Type.String({
      maxLength: 250,
      description: '申請タイトル (250文字以内)',
      examples: ['大阪出張'],
    }),
    issue_date: Type.Optional(
      Type.String({
        description: '申請日 (yyyy-mm-dd)<br>\n指定しない場合は当日の日付が登録されます。\n',
        examples: ['2019-12-17'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 10000,
        description: '備考 (10000文字以内)',
        examples: ['◯◯連携先ID: cx12345'],
      }),
    ),
    section_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          '部門ID<br>\n未指定の場合は部門なしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。',
        examples: [101],
      }),
    ),
    tag_ids: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1, examples: [202] }), {
        description:
          'メモタグID<br>\n未指定の場合はメモタグなしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。',
      }),
    ),
    purchase_lines: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '経費申請の申請行ID: 既存申請行を更新する場合に指定します。IDを指定しない申請行は、新規行として扱われ追加されます。また、purchase_linesに含まれない既存の申請行は削除されます。更新後も残したい行は、必ず経費申請の申請行IDを指定してpurchase_linesに含めてください。',
              examples: [1],
            }),
          ),
          transaction_date: Type.String({
            description: '発生日(yyyy-mm-dd)',
            examples: ['2019-12-17'],
          }),
          receipt_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description: 'ファイルボックス（証憑ファイル）ID',
              examples: [606],
            }),
          ),
          sub_receipt_ids: Type.Optional(
            Type.Array(Type.Integer({ minimum: 1, examples: [606] }), {
              description:
                '補足資料（配列）\n  receipt_id（証憑ファイル）を指定してください。\n  receipt_id（証憑ファイル）は5個まで指定できます',
            }),
          ),
          use_currency: Type.Optional(
            Type.Boolean({
              description:
                '外貨を利用するか<br>\ntrueを指定する場合は、expense_application_purchase_line_currencyも指定してください。事業所の外貨利用設定が無効な場合は400エラーになります。<br>\n更新時、use_currencyを省略した場合は既存の外貨情報が保持されます。falseを指定した場合のみ外貨情報が削除されます。<br>',
              examples: [true],
            }),
          ),
          expense_application_purchase_line_currency: Type.Optional(
            Type.Object(
              {
                currency_id: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      '通貨ID。事業所で利用可能な通貨を指定します。存在しない通貨IDを指定すると400エラーになります。',
                    examples: [1],
                  }),
                ),
                currency_code: Type.Optional(
                  Type.String({
                    description:
                      '通貨コード（ISO 4217）。currency_idの通貨コードと一致しない場合は400エラーになります。',
                    examples: ['USD'],
                  }),
                ),
                exchange_rate: Type.Optional(
                  Type.Number({
                    description:
                      '為替レート（小数点以下4桁まで）。5桁以上を指定すると400エラーになります。',
                    examples: [150.25],
                  }),
                ),
              },
              { description: '申請行の通貨情報<br>\nuse_currencyにtrueを指定した場合に有効です。' },
            ),
          ),
          expense_application_lines: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      '経費申請の明細行ID: 既存明細行を更新する場合に指定します。IDを指定しない明細行は、新規行として扱われ追加されます。また、expense_application_linesに含まれない既存の明細行は削除されます。更新後も残したい行は、必ず経費申請の明細行IDを指定してexpense_application_linesに含めてください。',
                    examples: [1],
                  }),
                ),
                description: Type.Optional(
                  Type.String({
                    maxLength: 250,
                    description: '内容 (250文字以内)',
                    examples: ['交通費：新幹線往復（東京〜大阪）'],
                  }),
                ),
                amount: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    description:
                      '金額（円）<br>\nuse_currency・exchange_rate・currency_amountをすべて指定した場合は省略できます。省略した場合は、外貨額と為替レートからサーバーが円換算した金額を設定します。指定した場合は、換算額と異なっていても指定した金額がそのまま保存されます（カード手数料などで換算額と実際の申請金額が異なる場合は、実際の金額を指定してください）。<br>\n上記を指定しない場合は、金額を指定してください。',
                    examples: [15200],
                  }),
                ),
                expense_application_line_template_id: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      '経費科目ID<br>\n申請時（draftにfalseを指定した時）は、経費科目の利用可能範囲（部門・申請者）により、section_idの部門と申請者で利用できない経費科目を指定すると400エラーになります。下書きでは利用可否を検証しません。<br>\n利用可能な経費科目は、経費科目一覧APIのsection_ids[]に部門IDを指定して取得してください。',
                    examples: [505],
                  }),
                ),
                expense_application_line_currency_amount: Type.Optional(
                  Type.Object(
                    {
                      currency_amount: Type.Optional(
                        Type.Number({
                          description:
                            '外貨額（小数点以下4桁まで）。5桁以上を指定すると400エラーになります。',
                          examples: [100],
                        }),
                      ),
                    },
                    {
                      description:
                        '明細行の外貨額<br>\n申請行でuse_currencyにtrueを指定した場合に有効です。<br>\n外貨額と為替レートから円換算した金額は、amountを省略した場合にamountへ設定されます。amountを指定した場合も、円換算した金額はレスポンスのsystem_calc_amountとして返ります。円換算時の端数は、事業所の経費精算設定の端数処理に従います。',
                    },
                  ),
                ),
                custom_values: Type.Optional(
                  Type.Array(
                    Type.Object({
                      key: Type.String({
                        pattern: '^[a-z][a-z0-9_]*$',
                        maxLength: 64,
                        description:
                          'カスタム申請項目のキー。経費科目APIのカスタム申請項目が返すkeyを指定します。<br>\n明細行の経費科目に存在しないキーを指定した場合は400エラーになります。',
                        examples: ['travel_days'],
                      }),
                      type: Type.Union(
                        [
                          Type.Literal('single_line_string'),
                          Type.Literal('multi_line_string'),
                          Type.Literal('date'),
                          Type.Literal('date_range'),
                          Type.Literal('datetime'),
                          Type.Literal('pulldown'),
                          Type.Literal('radio_button'),
                          Type.Literal('checkbox'),
                          Type.Literal('number'),
                        ],
                        {
                          description:
                            'カスタム申請項目の入力形式<br>\n経費科目に登録されているカスタム申請項目の入力形式と一致しない場合は400エラーになります。',
                          examples: ['number'],
                        },
                      ),
                      value: Type.Optional(
                        Type.Union([
                          Type.Any({
                            description:
                              'カスタム申請項目の値。typeによって指定できる形式が変わります。<br>\n<ul>\n  <li>single_line_string: 文字列 (255文字以内)</li>\n  <li>multi_line_string: 文字列 (10000文字以内)</li>\n  <li>date: 文字列 (yyyy-mm-dd)</li>\n  <li>date_range: start_date（開始日 yyyy-mm-dd）とend_date（終了日 yyyy-mm-dd）を持つオブジェクト</li>\n  <li>datetime: 文字列 (yyyy-mm-dd hh:mm)</li>\n  <li>pulldown: 文字列。カスタム申請項目の選択肢のいずれか</li>\n  <li>radio_button: 文字列。カスタム申請項目の選択肢のいずれか</li>\n  <li>checkbox: 文字列の配列。カスタム申請項目の選択肢のうち選択されたもの</li>\n  <li>number: 数値 (10桁以内、小数3桁まで)</li>\n</ul>\nnullまたは未指定の場合は未入力として扱います。入力設定が必須のカスタム申請項目を未入力で申請すると400エラーになります。',
                            examples: [2],
                          }),
                          Type.Null(),
                        ]),
                      ),
                    }),
                    {
                      description:
                        'カスタム申請項目の値一覧（配列）<br>\n経費科目に設定されたカスタム申請項目に対する入力値を指定します。カスタム申請項目の一覧は経費科目APIから取得してください。<br>\n明細行のカスタム申請項目の値は、指定したcustom_valuesの内容で置き換えられます。custom_valuesに含まれない既存の値は削除されるため、更新後も残したい値は必ずcustom_valuesに含めてください。<br>\n金額の自動計算が設定された経費科目では、custom_valuesから計算した金額とamountが一致しない場合は400エラーになります（サーバー側の計算結果でamountを上書きすることはありません）。',
                    },
                  ),
                ),
                tag_assignment: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        '明細行の部門・メモタグ・セグメントの付与先<br>\n<ul>\n  <li>application: 申請全体に付与（画面の「申請全体に合わせる」）。申請全体のsection_id・tag_ids・segment_1〜3_tag_idを明細行に適用します。明細に個別付与した部門・メモタグ・セグメントは削除されます。明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定しても無視します。</li>\n  <li>line: 明細に個別付与（画面の「個別付与」）。明細行の部門・メモタグ・セグメントを、明細行のsection_id・tag_ids・segment_1〜3_tag_idの内容で置き換えます。指定しなかった項目は空になるため、更新後も残したい値は必ず指定してください。</li>\n</ul>\n未指定またはnullの場合、既存の明細行の部門・メモタグ・セグメントと付与先は変更しません（申請全体のsection_id・tag_ids・segment_1〜3_tag_idと異なり、省略しても削除されません）。新規に追加する明細行は申請全体に付与（application）として作成します。<br>\nただし未指定またはnullの場合、経費科目の利用可否は明細行の部門ではなく申請全体のsection_idで判定します。個別付与した明細行で部門の利用制限がある経費科目を使っている場合に申請中（draft: false）にするときは、lineを指定し、明細行のsection_id・tag_ids・segment_1〜3_tag_idも指定してください。<br>\n個別付与した明細行を申請全体に合わせるには、applicationを指定してください。<br>\n明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定する場合は、lineを指定してください。tag_assignmentを指定せずにこれらを指定すると400エラーになります。<br>\n上記以外の値を指定すると400エラーになります。',
                      examples: ['line'],
                    }),
                    Type.Null(),
                  ]),
                ),
                section_id: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 1,
                      description:
                        '明細行の部門ID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合は部門なしになります。<br>\n存在しない部門や、申請者が利用できない部門を指定すると400エラーになります。',
                      examples: [101],
                    }),
                    Type.Null(),
                  ]),
                ),
                tag_ids: Type.Optional(
                  Type.Array(Type.Integer({ minimum: 1, examples: [202] }), {
                    description:
                      '明細行のメモタグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定の場合はメモタグなしになります。<br>\n存在しないメモタグを指定すると400エラーになります。',
                  }),
                ),
                segment_1_tag_id: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 1,
                      description:
                        '明細行のセグメント１タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント１タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント１が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                      examples: [1],
                    }),
                    Type.Null(),
                  ]),
                ),
                segment_2_tag_id: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 1,
                      description:
                        '明細行のセグメント２タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント２タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント２が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                      examples: [2],
                    }),
                    Type.Null(),
                  ]),
                ),
                segment_3_tag_id: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 1,
                      description:
                        '明細行のセグメント３タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント３タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント３が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                      examples: [3],
                    }),
                    Type.Null(),
                  ]),
                ),
              }),
              { description: '明細行一覧（配列）' },
            ),
          ),
        }),
        { description: '経費申請の申請行一覧（配列）' },
      ),
    ),
    approval_flow_route_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          '申請経路ID<br>\n<ul>\n    <li>経費申請のステータスを申請中として作成する場合は、必ず指定してください。</li>\n    <li>指定する申請経路IDは、申請経路APIを利用して取得してください。</li>\n    <li>\n        未指定の場合は、基本経路を設定している事業所では基本経路が、基本経路を設定していない事業所では利用可能な申請経路の中から最初の申請経路が自動的に使用されます。\n        <ul>\n          <li>意図しない申請経路を持った経費申請の作成を防ぐために、使用する申請経路IDを指定することを推奨します。</li>\n        </ul>\n    </li>\n    <li>\n        法人スタータープラン、法人スタンダードプラン（および旧法人ベーシックプラン）の事業所では以下のデフォルトで用意された申請経路のみ指定できます\n        <ul>\n        <li>指定なし</li>\n        <li>承認者を指定</li>\n        </ul>\n    </li>\n</ul>\n',
        examples: [1],
      }),
    ),
    approver_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          '承認者のユーザーID<br>\n指定する承認者のユーザーIDは、申請経路APIを利用して取得してください。\n',
        examples: [1],
      }),
    ),
    applicant_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    approval_flow_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    draft: Type.Optional(
      Type.Boolean({
        description:
          '経費申請のステータス<br>\nfalseを指定した時は申請中（in_progress）で経費申請を更新します。<br>\ntrueを指定した時は下書き（draft）で経費申請を更新します。<br>\n未指定の時は下書きとみなして経費申請を更新します。\n',
        examples: [true],
      }),
    ),
    parent_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '親申請ID(法人アドバンスプラン（および旧法人プロフェッショナルプラン）, 法人エンタープライズプラン)<br>\n<ul>\n  <li>承認済みの既存各種申請IDのみ指定可能です。</li>\n  <li>各種申請一覧APIを利用して取得してください。</li>\n  <li>親申請の種別を購買申請にする場合は parent_type に PurchaseRequest を指定してください。</li>\n  <li>null を指定すると、現在設定されている親申請との関連付けを解除します。</li>\n  <li>キーを指定しない場合、親申請は更新されません（他のフィールドと同じキー未指定=更新なしの挙動）。</li>\n</ul>\n',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
    parent_type: Type.Optional(
      Type.String({
        description:
          '親申請の種別 (parent_id を指定した場合のみ有効)<br>\n<ul>\n  <li>ApprovalRequest: 各種申請 (parent_type 未指定時のデフォルト)</li>\n  <li>PurchaseRequest: 購買申請</li>\n</ul>\n上記以外の値を指定するとバリデーションエラーになります。\n',
        examples: ['ApprovalRequest'],
      }),
    ),
    segment_1_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'セグメント１タグID<br>\n未指定の場合はセグメント１タグなしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
        examples: [1],
      }),
    ),
    segment_2_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'セグメント２タグID<br>\n未指定の場合はセグメント２タグなしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
        examples: [2],
      }),
    ),
    segment_3_tag_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'セグメント３タグID<br>\n未指定の場合はセグメント３タグなしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
        examples: [3],
      }),
    ),
  },
  { ref: 'expenseApplicationUpdateParams' },
)

export type ExpenseApplicationUpdateParams = Static<typeof ExpenseApplicationUpdateParamsSchema>

export const ExpenseApplicationActionCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    approval_action: Type.Union(
      [
        Type.Literal('approve'),
        Type.Literal('force_approve'),
        Type.Literal('cancel'),
        Type.Literal('reject'),
        Type.Literal('feedback'),
        Type.Literal('force_feedback'),
      ],
      {
        description:
          '操作(approve: 承認する、force_approve: 特権承認する、cancel: 申請を取り消す、reject: 却下する、feedback: 申請者へ差し戻す、force_feedback: 承認済み・却下済みを取り消す)',
        examples: ['approve'],
      },
    ),
    target_step_id: Type.Integer({
      minimum: 1,
      description:
        '対象承認ステップID 経費申請の取得APIレスポンス.current_step_idを送信してください。',
      examples: [1],
    }),
    target_round: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        '対象round。差し戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。経費申請の取得APIレスポンス.current_roundを送信してください。',
      examples: [1],
    }),
    next_approver_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: '次ステップの承認者のユーザーID', examples: [1] }),
        Type.Null(),
      ]),
    ),
    next_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '次ステップの承認部門ID<br>\n次の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'expenseApplicationActionCreateParams' },
)

export type ExpenseApplicationActionCreateParams = Static<
  typeof ExpenseApplicationActionCreateParamsSchema
>

export const ExpenseApplicationParentApprovableRequestUpdateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    parent_id: Type.Union([
      Type.Integer({
        minimum: 1,
        description:
          '各種申請ID\n- 経費申請に関連付ける各種申請IDを指定します\n- 閲覧権限のある承認済みの既存各種申請IDのみ指定ができます\n- 既に経費申請に紐付いている各種申請との関連は解除されます\n- 経費申請に紐付く各種申請を解除する場合はnullを指定してください\n',
        examples: [1],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'expenseApplicationParentApprovableRequestUpdateParams' },
)

export type ExpenseApplicationParentApprovableRequestUpdateParams = Static<
  typeof ExpenseApplicationParentApprovableRequestUpdateParamsSchema
>

export const PaymentRequestCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    title: Type.String({
      description: '申請タイトル（250文字以内）',
      examples: ['仕入代金支払い'],
    }),
    application_date: Type.Optional(
      Type.String({
        description: '申請日 (yyyy-mm-dd)\n指定しない場合は当日の日付が登録されます。',
        examples: ['2019-12-17'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: '備考。未指定の場合は空文字列になります。',
        examples: ['◯◯連携先ID: cx12345'],
      }),
    ),
    payment_request_lines: Type.Array(
      Type.Object({
        line_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('deal_line'),
              Type.Literal('negative_line'),
              Type.Literal('withholding_tax'),
            ],
            {
              description:
                '行の種類（デフォルトは `deal_line`）\n* `deal_line` - 支払依頼の通常取引行\n* `negative_line` - 支払依頼の控除・マイナス行\n* `withholding_tax` - 源泉所得税行（1件のみ指定可能）',
              examples: ['deal_line'],
            },
          ),
        ),
        description: Type.Optional(Type.String({ description: '内容', examples: ['原稿料'] })),
        amount: Type.Integer({
          minimum: 0,
          maximum: 99999999999,
          description:
            '金額（円、税込）。申請中 (draft=false) で作成する場合は0より大きい値を指定してください。',
          examples: [30000],
        }),
        account_item_id: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              description: '勘定科目ID（`/api/1/account_items` のレスポンス id で取得できます）',
              examples: [1],
            }),
            Type.Null(),
          ]),
        ),
        tax_code: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 2147483647,
            description:
              '税区分コード\n勘定科目IDを指定する場合は必須です。税区分コードは `/api/1/taxes/codes` で取得できます。',
            examples: [1],
          }),
        ),
        item_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: '品目ID（`/api/1/items` のレスポンス id で取得できます）',
            examples: [1],
          }),
        ),
        section_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: '部門ID（`/api/1/sections` のレスポンス id で取得できます）',
            examples: [1],
          }),
        ),
        tag_ids: Type.Optional(
          Type.Array(Type.Integer({ minimum: 1 }), {
            description: 'メモタグID の配列（`/api/1/tags` のレスポンス id で取得できます）',
            examples: [[1, 2, 3]],
          }),
        ),
        segment_1_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'セグメント１タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント１が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
            examples: [1],
          }),
        ),
        segment_2_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'セグメント２タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント２が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
            examples: [1],
          }),
        ),
        segment_3_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'セグメント３タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント３が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
            examples: [1],
          }),
        ),
      }),
      {
        description:
          '支払依頼の項目行一覧（配列）。最大100行までです。\n通常行 (line_type=`deal_line`) を最低1行含める必要があり、控除・マイナス行 (`negative_line`) や源泉所得税行 (`withholding_tax`) だけで構成することはできません。\n申請中 (draft=false) で作成する場合は、通常行の合計金額が控除・マイナス行と源泉所得税行の合計金額より大きい必要があります。',
      },
    ),
    approver_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          '承認者のユーザーID\n「承認者を指定」の申請経路 (resource_type: `selected_user`) を利用する場合に指定してください。\n指定する承認者のユーザーIDは、申請経路取得API (`/api/1/approval_flow_routes`) のレスポンス steps[].users_ids から取得できます。',
        examples: [1],
      }),
    ),
    approval_flow_route_id: Type.Integer({
      minimum: 1,
      description:
        '申請経路ID\n指定する申請経路IDは、申請経路一覧API (`/api/1/approval_flow_routes`) のレスポンス id から取得してください。\nusages に `PaymentRequest` を含む申請経路のみ利用可能です。',
      examples: [1],
    }),
    applicant_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    approval_flow_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    parent_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '親申請ID\n法人エンタープライズプラン、法人アドバンスプラン（および旧法人プロフェッショナルプラン）で利用できます。\n承認済みの既存各種申請IDまたは購買申請IDのみ指定可能です（各種申請一覧API `/api/1/approval_requests`、購買申請一覧API `/api/1/purchase_requests` で取得できます）。\n親申請の種別を購買申請にする場合は parent_type に `PurchaseRequest` を指定してください。',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
    parent_type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('ApprovalRequest'), Type.Literal('PurchaseRequest')], {
          description:
            '親申請の種別（parent_id を指定した場合のみ有効）\n* `ApprovalRequest` - 各種申請（parent_type 未指定時のデフォルト）\n* `PurchaseRequest` - 購買申請\n\n上記以外の値を指定するとバリデーションエラーになります。',
          examples: ['ApprovalRequest'],
        }),
        Type.Null(),
      ]),
    ),
    draft: Type.Boolean({
      description:
        '支払依頼のステータス\n* `true` - 下書き (draft) で支払依頼を作成します\n* `false` - 申請中 (in_progress) で支払依頼を作成します',
      examples: [true],
    }),
    document_code: Type.Optional(
      Type.String({ maxLength: 255, description: '請求書番号（255文字以内）', examples: ['2'] }),
    ),
    receipt_ids: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1, examples: [1] }), {
        description:
          'ファイルボックス（証憑ファイル）ID の配列（`/api/1/receipts` で取得できます）',
      }),
    ),
    issue_date: Type.String({ description: '発生日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    payment_date: Type.Optional(
      Type.Union([
        Type.String({
          description: '支払期限 (yyyy-mm-dd)。指定しない場合は null で登録されます。',
          examples: ['2019-12-17'],
        }),
        Type.Null(),
      ]),
    ),
    payment_method: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('domestic_bank_transfer'),
          Type.Literal('abroad_bank_transfer'),
          Type.Literal('account_transfer'),
          Type.Literal('credit_card'),
        ],
        {
          description:
            '支払方法（デフォルトは `none`）\n* `none` - 指定なし\n* `domestic_bank_transfer` - 国内振込\n* `abroad_bank_transfer` - 国外振込\n* `account_transfer` - 口座振替\n* `credit_card` - クレジットカード',
          examples: ['none'],
        },
      ),
    ),
    partner_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: '支払先の取引先ID（`/api/1/partners` のレスポンス id で取得できます）',
          examples: [201],
        }),
        Type.Null(),
      ]),
    ),
    partner_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '支払先の取引先コード\npartner_id と同時指定した場合は partner_id が優先され、partner_code は無視されます。\n取引先コードを利用するには事業所側で「取引先コードを利用する」設定が有効になっている必要があります。',
          examples: ['code001'],
        }),
        Type.Null(),
      ]),
    ),
    bank_code: Type.Optional(
      Type.String({
        maxLength: 4,
        description:
          '銀行コード（半角数字1桁〜4桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        examples: ['0001'],
      }),
    ),
    bank_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '銀行名（255文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        examples: ['freee銀行'],
      }),
    ),
    bank_name_kana: Type.Optional(
      Type.String({
        maxLength: 15,
        description:
          '銀行名（カナ）（15文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        examples: ['フリーギンコウ'],
      }),
    ),
    branch_code: Type.Optional(
      Type.String({
        maxLength: 3,
        description:
          '支店番号（半角数字1桁〜3桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        examples: ['101'],
      }),
    ),
    branch_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '支店名（255文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        examples: ['銀座支店'],
      }),
    ),
    branch_kana: Type.Optional(
      Type.String({
        maxLength: 15,
        description:
          '支店名（カナ）（15文字以内）\n指定可能な文字は、英数・カナ・丸括弧・ハイフン・スペースのみです。\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        examples: ['ギンザシテン'],
      }),
    ),
    account_name: Type.Optional(
      Type.String({
        maxLength: 48,
        description:
          '受取人名（カナ）（48文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        examples: ['フリータロウ'],
      }),
    ),
    account_number: Type.Optional(
      Type.String({
        maxLength: 7,
        description:
          '口座番号（半角数字1桁〜7桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        examples: ['1010101'],
      }),
    ),
    account_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ordinary'),
          Type.Literal('checking'),
          Type.Literal('earmarked'),
          Type.Literal('savings'),
          Type.Literal('other'),
        ],
        {
          description:
            '口座種別（デフォルトは `ordinary`）\n* `ordinary` - 普通\n* `checking` - 当座\n* `earmarked` - 納税準備預金\n* `savings` - 貯蓄\n* `other` - その他\n\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          examples: ['ordinary'],
        },
      ),
    ),
    qualified_invoice_status: Type.Optional(
      Type.Union(
        [Type.Literal('qualified'), Type.Literal('not_qualified'), Type.Literal('unspecified')],
        {
          description:
            '適格請求書発行事業者の区分（キーを省略した場合は `unspecified` が適用されます）\n* `qualified` - 該当する\n* `not_qualified` - 該当しない\n* `unspecified` - 未選択\n\n支払依頼をインボイス要件をみたす申請として扱うかどうかを表します。\n以下の場合は `unspecified` 以外を指定できません:\n- issue_date が 2023年9月30日以前の場合\n- 事業所側のインボイス経過措置の税区分の設定が「使用する」になっていない場合',
          examples: ['qualified'],
        },
      ),
    ),
  },
  { ref: 'paymentRequestCreateParams' },
)

export type PaymentRequestCreateParams = Static<typeof PaymentRequestCreateParamsSchema>

export const PaymentRequestUpdateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ description: '事業所ID', examples: [1] }),
    title: Type.String({
      description:
        '申請タイトル（250文字以内）\n申請中 (in_progress) の支払依頼に対しては更新できません。下書き状態もしくは差戻し状態の場合のみ有効です。',
      examples: ['仕入代金支払い'],
    }),
    application_date: Type.Optional(
      Type.String({
        description:
          '申請日 (yyyy-mm-dd)\n指定しない場合は当日の日付が登録されます。\n申請中 (in_progress) の支払依頼に対しては更新できません。下書き状態もしくは差戻し状態の場合のみ有効です。',
        examples: ['2019-12-17'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: '備考。未指定の場合は空文字列で登録されます。',
        examples: ['◯◯連携先ID: cx12345'],
      }),
    ),
    payment_request_lines: Type.Array(
      Type.Object({
        id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              '支払依頼の項目行ID\n既存項目行を更新する場合に指定します。ID を指定しない項目行は新規行として追加されます。\npayment_request_lines に含まれない既存の項目行は削除されます。更新後も残したい行は、必ず支払依頼の項目行 ID を指定して payment_request_lines に含めてください。',
            examples: [1],
          }),
        ),
        line_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('deal_line'),
              Type.Literal('negative_line'),
              Type.Literal('withholding_tax'),
            ],
            {
              description:
                '行の種類（デフォルトは `deal_line`）\n* `deal_line` - 支払依頼の通常取引行\n* `negative_line` - 支払依頼の控除・マイナス行\n* `withholding_tax` - 源泉所得税行（1件のみ指定可能）',
              examples: ['deal_line'],
            },
          ),
        ),
        description: Type.Optional(Type.String({ description: '内容', examples: ['原稿料'] })),
        amount: Type.Integer({
          minimum: 0,
          maximum: 99999999999,
          description:
            '金額（円、税込）。申請中 (draft=false) で更新する場合は0より大きい値を指定してください。',
          examples: [30000],
        }),
        account_item_id: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              description: '勘定科目ID（`/api/1/account_items` のレスポンス id で取得できます）',
              examples: [1],
            }),
            Type.Null(),
          ]),
        ),
        tax_code: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 2147483647,
            description:
              '税区分コード\n勘定科目IDを指定する場合は必須です。税区分コードは `/api/1/taxes/codes` で取得できます。',
            examples: [1],
          }),
        ),
        item_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: '品目ID（`/api/1/items` のレスポンス id で取得できます）',
            examples: [1],
          }),
        ),
        section_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: '部門ID（`/api/1/sections` のレスポンス id で取得できます）',
            examples: [1],
          }),
        ),
        tag_ids: Type.Optional(
          Type.Array(Type.Integer({ minimum: 1 }), {
            description: 'メモタグID の配列（`/api/1/tags` のレスポンス id で取得できます）',
            examples: [[1, 2, 3]],
          }),
        ),
        segment_1_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'セグメント１タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント１が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
            examples: [1],
          }),
        ),
        segment_2_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'セグメント２タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント２が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
            examples: [1],
          }),
        ),
        segment_3_tag_id: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'セグメント３タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント３が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
            examples: [1],
          }),
        ),
      }),
      {
        description:
          '支払依頼の項目行一覧（配列）。最大100行までです。\n通常行 (line_type=`deal_line`) を最低1行含める必要があり、控除・マイナス行 (`negative_line`) や源泉所得税行 (`withholding_tax`) だけで構成することはできません。\n申請中 (draft=false) で更新する場合は、通常行の合計金額が控除・マイナス行と源泉所得税行の合計金額より大きい必要があります。',
      },
    ),
    approver_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          '承認者のユーザーID\n「承認者を指定」の申請経路 (resource_type: `selected_user`) を利用する場合に指定してください。\n指定する承認者のユーザーIDは、申請経路取得API (`/api/1/approval_flow_routes`) のレスポンス steps[].users_ids から取得できます。\n申請中 (in_progress) の支払依頼に対しては更新できません。下書き状態もしくは差戻し状態の場合のみ有効です。',
        examples: [1],
      }),
    ),
    approval_flow_route_id: Type.Integer({
      minimum: 1,
      description:
        '申請経路ID\n指定する申請経路IDは、申請経路一覧API (`/api/1/approval_flow_routes`) のレスポンス id から取得してください。\nusages に `PaymentRequest` を含む申請経路のみ利用可能です。\n申請中 (in_progress) の支払依頼に対しては更新できません。下書き状態もしくは差戻し状態の場合のみ有効です。',
      examples: [1],
    }),
    applicant_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    approval_flow_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    parent_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '親申請ID\n法人エンタープライズプラン、法人アドバンスプラン（および旧法人プロフェッショナルプラン）で利用できます。\n承認済みの既存各種申請IDまたは購買申請IDのみ指定可能です（各種申請一覧API `/api/1/approval_requests`、購買申請一覧API `/api/1/purchase_requests` で取得できます）。\n* 親申請の種別を購買申請にする場合は parent_type に `PurchaseRequest` を指定してください。\n* `null` を指定すると、現在設定されている親申請との関連付けを解除します。\n* キーを指定しない場合、親申請は更新されません。\n* 親申請の更新には、申請フォームの設定で申請者（申請中の場合は承認者）による親申請の変更が許可されている必要があります。',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
    parent_type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('ApprovalRequest'), Type.Literal('PurchaseRequest')], {
          description:
            '親申請の種別（parent_id を指定した場合のみ有効）\n* `ApprovalRequest` - 各種申請（parent_type 未指定時のデフォルト）\n* `PurchaseRequest` - 購買申請\n\n上記以外の値を指定するとバリデーションエラーになります。',
          examples: ['ApprovalRequest'],
        }),
        Type.Null(),
      ]),
    ),
    draft: Type.Boolean({
      description:
        '支払依頼のステータス\n* `true` - 下書き (draft) で支払依頼を更新します\n* `false` - 申請中 (in_progress) で支払依頼を更新します',
      examples: [true],
    }),
    document_code: Type.Optional(
      Type.String({ maxLength: 255, description: '請求書番号（255文字以内）', examples: ['2'] }),
    ),
    receipt_ids: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1, examples: [1] }), {
        description:
          'ファイルボックス（証憑ファイル）ID の配列（`/api/1/receipts` で取得できます）',
      }),
    ),
    issue_date: Type.String({ description: '発生日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    payment_date: Type.Optional(
      Type.Union([
        Type.String({
          description: '支払期限 (yyyy-mm-dd)。指定しない場合は null で登録されます。',
          examples: ['2019-12-17'],
        }),
        Type.Null(),
      ]),
    ),
    payment_method: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('domestic_bank_transfer'),
          Type.Literal('abroad_bank_transfer'),
          Type.Literal('account_transfer'),
          Type.Literal('credit_card'),
        ],
        {
          description:
            '支払方法（デフォルトは `none`）\n* `none` - 指定なし\n* `domestic_bank_transfer` - 国内振込\n* `abroad_bank_transfer` - 国外振込\n* `account_transfer` - 口座振替\n* `credit_card` - クレジットカード',
          examples: ['none'],
        },
      ),
    ),
    partner_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: '支払先の取引先ID（`/api/1/partners` のレスポンス id で取得できます）',
          examples: [201],
        }),
        Type.Null(),
      ]),
    ),
    partner_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '支払先の取引先コード\npartner_id と同時指定した場合は partner_id が優先され、partner_code は無視されます。\n取引先コードを利用するには事業所側で「取引先コードを利用する」設定が有効になっている必要があります。',
          examples: ['code001'],
        }),
        Type.Null(),
      ]),
    ),
    bank_code: Type.Optional(
      Type.String({
        maxLength: 4,
        description:
          '銀行コード（半角数字1桁〜4桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        examples: ['0001'],
      }),
    ),
    bank_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '銀行名（255文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        examples: ['freee銀行'],
      }),
    ),
    bank_name_kana: Type.Optional(
      Type.String({
        maxLength: 15,
        description:
          '銀行名（カナ）（15文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        examples: ['フリーギンコウ'],
      }),
    ),
    branch_code: Type.Optional(
      Type.String({
        maxLength: 3,
        description:
          '支店番号（半角数字1桁〜3桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        examples: ['101'],
      }),
    ),
    branch_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '支店名（255文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        examples: ['銀座支店'],
      }),
    ),
    branch_kana: Type.Optional(
      Type.String({
        maxLength: 15,
        description:
          '支店名（カナ）（15文字以内）\n指定可能な文字は、英数・カナ・丸括弧・ハイフン・スペースのみです。\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        examples: ['ギンザシテン'],
      }),
    ),
    account_name: Type.Optional(
      Type.String({
        maxLength: 48,
        description:
          '受取人名（カナ）（48文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        examples: ['フリータロウ'],
      }),
    ),
    account_number: Type.Optional(
      Type.String({
        maxLength: 7,
        description:
          '口座番号（半角数字1桁〜7桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
        examples: ['1010101'],
      }),
    ),
    account_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ordinary'),
          Type.Literal('checking'),
          Type.Literal('earmarked'),
          Type.Literal('savings'),
          Type.Literal('other'),
        ],
        {
          description:
            '口座種別（デフォルトは `ordinary`）\n* `ordinary` - 普通\n* `checking` - 当座\n* `earmarked` - 納税準備預金\n* `savings` - 貯蓄\n* `other` - その他\n\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
          examples: ['ordinary'],
        },
      ),
    ),
    qualified_invoice_status: Type.Optional(
      Type.Union(
        [Type.Literal('qualified'), Type.Literal('not_qualified'), Type.Literal('unspecified')],
        {
          description:
            '適格請求書発行事業者の区分（キーを省略した場合は `unspecified` が適用されます）\n* `qualified` - 該当する\n* `not_qualified` - 該当しない\n* `unspecified` - 未選択\n\n支払依頼をインボイス要件をみたす申請として扱うかどうかを表します。\n以下の場合は `unspecified` 以外を指定できません:\n- issue_date が 2023年9月30日以前の場合\n- 事業所側のインボイス経過措置の税区分の設定が「使用する」になっていない場合',
          examples: ['qualified'],
        },
      ),
    ),
  },
  { ref: 'paymentRequestUpdateParams' },
)

export type PaymentRequestUpdateParams = Static<typeof PaymentRequestUpdateParamsSchema>

export const PartnerCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      description: '事業所ID。作成先の事業所を指定します。',
      examples: [1],
    }),
    name: Type.String({
      maxLength: 255,
      description: '取引先名 (255 文字以内、事業所内で重複不可)。取引・請求書で参照される表示名。',
      examples: ['新しい取引先'],
    }),
    code: Type.Optional(
      Type.String({
        description:
          '取引先コード。事業所設定で「取引先コードの利用」を有効にしている場合は必須で、事業所内で重複不可。無効な事業所では指定するとエラーになります。',
        examples: ['code001'],
      }),
    ),
    shortcut1: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'ショートカット1 (255 文字以内)。取引先検索用の任意キーワード。',
        examples: ['NEWPARTNER'],
      }),
    ),
    shortcut2: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'ショートカット2 (255 文字以内)。shortcut1 と併用可能な補助キーワード。',
        examples: ['502'],
      }),
    ),
    org_code: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(1), Type.Literal(2)], {
          description:
            '事業所種別。\n<ul>\n  <li>null: 未設定（デフォルト）</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    country_code: Type.Optional(
      Type.Union([Type.Literal('JP'), Type.Literal('ZZ')], {
        description:
          '地域。指定しない場合は JP になります。\n<ul>\n  <li>JP: 国内</li>\n  <li>ZZ: 国外</li>\n</ul>\n',
        examples: ['JP'],
      }),
    ),
    long_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          '正式名称（255 文字以内）。取引先の正式な法人・屋号名称。請求書などの帳票に印字される名称。',
        examples: ['株式会社ABC商店'],
      }),
    ),
    name_kana: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          'カナ名称（255 文字以内）。取引先名の全角カナ表記。Web 画面のカナ検索で利用されます。',
        examples: ['エービーシーショウテン'],
      }),
    ),
    default_title: Type.Optional(
      Type.String({
        description:
          '敬称。請求書などで取引先名の後ろに付与される敬称。御中、様、(空白) の 3 つから選択します。',
        examples: ['御中'],
      }),
    ),
    phone: Type.Optional(
      Type.String({
        description: '電話番号。取引先の連絡先電話番号。フォーマット制約はありません。',
        examples: ['03-1234-5678'],
      }),
    ),
    contact_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description: '担当者 氏名 (255 文字以内)。取引先窓口の担当者名。',
        examples: ['freee太郎'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        maxLength: 255,
        description: '担当者 メールアドレス (255 文字以内)。取引先窓口の担当者メールアドレス。',
        examples: ['contact@example.com'],
      }),
    ),
    payer_walletable_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            "振込元口座ID（一括振込ファイル用）。walletable の type が 'bank_account' の口座 ID のみ指定できます。未設定にする場合は null を指定してください。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能で、それ未満の事業所では指定しても無視されます。",
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    transfer_fee_handling_side: Type.Optional(
      Type.Union([Type.Literal('payer'), Type.Literal('payee')], {
        description:
          '振込手数料負担（一括振込ファイル用）。指定しない場合は payer になります。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能で、それ未満の事業所では指定しても無視されます。\n<ul>\n  <li>payer: 振込元（当方）負担</li>\n  <li>payee: 振込先（先方）負担</li>\n</ul>\n',
        examples: ['payer'],
      }),
    ),
    qualified_invoice_issuer: Type.Optional(
      Type.Boolean({
        description:
          'インボイス制度適格請求書発行事業者フラグ。デフォルトは false。\n<ul>\n  <li>true: 適格請求書発行事業者</li>\n  <li>false: 非対象事業者</li>\n</ul>\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
        examples: [false],
        default: false,
      }),
    ),
    invoice_registration_number: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^T?[1-9][0-9]{12}$',
          minLength: 13,
          maxLength: 14,
          description:
            'インボイス制度適格請求書発行事業者登録番号。先頭 T + 数字 13 桁の固定 14 文字（先頭 T なしの数字 13 桁も許容）。\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
          examples: ['T1000000000001'],
        }),
        Type.Null(),
      ]),
    ),
    address_attributes: Type.Optional(
      Type.Object(
        {
          zipcode: Type.Optional(
            Type.String({
              maxLength: 8,
              description: '郵便番号（ハイフン含む可、8 文字以内）。',
              examples: ['000-0000'],
            }),
          ),
          prefecture_code: Type.Optional(
            Type.Integer({
              minimum: -1,
              maximum: 46,
              description:
                '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
              examples: [4],
            }),
          ),
          street_name1: Type.Optional(
            Type.String({
              maxLength: 255,
              description: '市区町村・番地（255 文字以内）。',
              examples: ['千代田区丸の内1-1-1'],
            }),
          ),
          street_name2: Type.Optional(
            Type.String({
              maxLength: 255,
              description: '建物名・部屋番号など（255 文字以内）。',
              examples: ['freeeビル 10F'],
            }),
          ),
        },
        {
          description:
            '住所情報。省略した場合、address_attributes 自体が未設定になります。country_code を指定していれば address_attributes を省略しても地域は反映されます。',
        },
      ),
    ),
    partner_doc_setting_attributes: Type.Optional(
      Type.Object(
        {
          sending_method: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('email'),
                  Type.Literal('posting'),
                  Type.Literal('email_and_posting'),
                  Type.Literal('pdf_delivery'),
                  Type.Literal('pdf_delivery_and_posting'),
                ],
                {
                  description:
                    '請求書送付方法。null を指定すると未設定になります。\n<ul>\n  <li>email: メール</li>\n  <li>posting: 郵送</li>\n  <li>email_and_posting: メールと郵送</li>\n  <li>pdf_delivery: メール（PDFファイル添付）</li>\n  <li>pdf_delivery_and_posting: メール（PDFファイル添付）と郵送</li>\n</ul>\n',
                  examples: ['posting'],
                },
              ),
              Type.Null(),
            ]),
          ),
        },
        { description: '請求書送付方法の設定。' },
      ),
    ),
    partner_bank_account_attributes: Type.Optional(
      Type.Object(
        {
          bank_name: Type.Optional(
            Type.String({ description: '銀行名。', examples: ['freee銀行'] }),
          ),
          bank_name_kana: Type.Optional(
            Type.String({ description: '銀行名（カナ）。', examples: ['フリーギンコウ'] }),
          ),
          bank_code: Type.Optional(
            Type.String({
              description: '銀行コード（4 桁の統一金融機関コード）。',
              examples: ['0001'],
            }),
          ),
          branch_name: Type.Optional(
            Type.String({ description: '支店名。', examples: ['銀座支店'] }),
          ),
          branch_kana: Type.Optional(
            Type.String({ description: '支店名（カナ）。', examples: ['ギンザシテン'] }),
          ),
          branch_code: Type.Optional(
            Type.String({ description: '支店番号（3 桁）。', examples: ['101'] }),
          ),
          account_type: Type.Optional(
            Type.String({
              description:
                '口座種別。指定しない場合は ordinary になります。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
              examples: ['ordinary'],
            }),
          ),
          account_number: Type.Optional(
            Type.String({ description: '口座番号。', examples: ['1010101'] }),
          ),
          long_account_name: Type.Optional(
            Type.String({ description: '受取人名。', examples: ['freee太郎'] }),
          ),
          account_name: Type.Optional(
            Type.String({
              description: '受取人名（カナ）。全銀フォーマットで送信する際に使用されます。',
              examples: ['フリータロウ'],
            }),
          ),
        },
        { description: '銀行口座情報（この取引先の受取口座）。' },
      ),
    ),
    payment_term_attributes: Type.Optional(
      Type.Object(
        {
          cutoff_day: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 32,
              description:
                '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
              examples: [15],
            }),
          ),
          additional_months: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 6,
              description:
                '支払月。締め日から数えて何ヶ月後に支払うか。当月を指定する場合は 0 を指定してください。',
              examples: [1],
            }),
          ),
          fixed_day: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 32,
              description:
                '支払日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
              examples: [32],
            }),
          ),
        },
        {
          description:
            '支払期日設定。この取引先への支払日を締め日基準で計算するための設定。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day を組み合わせて指定します。',
        },
      ),
    ),
    invoice_payment_term_attributes: Type.Optional(
      Type.Object(
        {
          cutoff_day: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 32,
              description:
                '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
              examples: [15],
            }),
          ),
          additional_months: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 6,
              description:
                '入金月。締め日から数えて何ヶ月後に入金されるか。当月を指定する場合は 0 を指定してください。',
              examples: [1],
            }),
          ),
          fixed_day: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 32,
              description:
                '入金日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
              examples: [32],
            }),
          ),
        },
        {
          description:
            '請求の入金期日設定。この取引先からの入金日を締め日基準で計算するための設定。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。',
        },
      ),
    ),
  },
  {
    ref: 'partnerCreateParams',
    description: '取引先作成のリクエストパラメータ。POST /api/1/partners のリクエストボディ。',
  },
)

export type PartnerCreateParams = Static<typeof PartnerCreateParamsSchema>

export const PartnerUpdateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      description: '事業所ID。取引先が属する事業所を指定します。',
      examples: [1],
    }),
    name: Type.String({
      maxLength: 255,
      description: '取引先名 (255 文字以内、事業所内で重複不可)。',
      examples: ['新しい取引先'],
    }),
    available: Type.Optional(
      Type.Boolean({
        description:
          '使用可能フラグ。false を指定すると Web 画面の入力候補として表示されなくなります（取引先自体は削除されません）。\n<ul>\n  <li>true: 使用可能</li>\n  <li>false: 使用停止</li>\n</ul>\n',
        examples: [false],
      }),
    ),
    shortcut1: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'ショートカット1 (255 文字以内)。取引先検索用の任意キーワード。',
        examples: ['NEWPARTNER'],
      }),
    ),
    shortcut2: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'ショートカット2 (255 文字以内)。shortcut1 と併用可能な補助キーワード。',
        examples: ['502'],
      }),
    ),
    org_code: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(1), Type.Literal(2)], {
          description:
            '事業所種別。null を指定すると未設定に戻ります。\n<ul>\n  <li>null: 未設定</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    country_code: Type.Optional(
      Type.Union([Type.Literal('JP'), Type.Literal('ZZ')], {
        description:
          '地域。指定しない場合は JP になります。\n<ul>\n  <li>JP: 国内</li>\n  <li>ZZ: 国外</li>\n</ul>\n',
        examples: ['JP'],
      }),
    ),
    long_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description: '正式名称（255 文字以内）。取引先の正式な法人・屋号名称。',
        examples: ['株式会社ABC商店'],
      }),
    ),
    name_kana: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'カナ名称（255 文字以内）。取引先名の全角カナ表記。',
        examples: ['エービーシーショウテン'],
      }),
    ),
    default_title: Type.Optional(
      Type.String({
        description: '敬称。御中、様、(空白) の 3 つから選択します。',
        examples: ['御中'],
      }),
    ),
    phone: Type.Optional(
      Type.String({
        description: '電話番号。フォーマット制約はありません。',
        examples: ['03-1234-5678'],
      }),
    ),
    contact_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description: '担当者 氏名 (255 文字以内)。',
        examples: ['freee太郎'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        maxLength: 255,
        description: '担当者 メールアドレス (255 文字以内)。',
        examples: ['contact@example.com'],
      }),
    ),
    payer_walletable_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            "振込元口座ID（一括振込ファイル用）。walletable の type が 'bank_account' の口座 ID のみ指定できます。未設定にする場合は null。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。",
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    transfer_fee_handling_side: Type.Optional(
      Type.Union([Type.Literal('payer'), Type.Literal('payee')], {
        description:
          '振込手数料負担（一括振込ファイル用）。指定しない場合は payer になります。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。\n<ul>\n  <li>payer: 振込元（当方）負担</li>\n  <li>payee: 振込先（先方）負担</li>\n</ul>\n',
        examples: ['payer'],
      }),
    ),
    qualified_invoice_issuer: Type.Optional(
      Type.Boolean({
        description:
          'インボイス制度適格請求書発行事業者フラグ。\n<ul>\n  <li>true: 適格請求書発行事業者</li>\n  <li>false: 非対象事業者</li>\n</ul>\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
        examples: [false],
      }),
    ),
    invoice_registration_number: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^T?[1-9][0-9]{12}$',
          minLength: 13,
          maxLength: 14,
          description:
            'インボイス制度適格請求書発行事業者登録番号。先頭 T + 数字 13 桁の固定 14 文字（先頭 T なしの数字 13 桁も許容）。\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
          examples: ['T1000000000001'],
        }),
        Type.Null(),
      ]),
    ),
    address_attributes: Type.Optional(
      Type.Object(
        {
          zipcode: Type.Optional(
            Type.String({
              maxLength: 8,
              description: '郵便番号（ハイフン含む可、8 文字以内）。',
              examples: ['000-0000'],
            }),
          ),
          prefecture_code: Type.Optional(
            Type.Integer({
              minimum: -1,
              maximum: 46,
              description:
                '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
              examples: [4],
            }),
          ),
          street_name1: Type.Optional(
            Type.String({
              maxLength: 255,
              description: '市区町村・番地（255 文字以内）。',
              examples: ['千代田区丸の内1-1-1'],
            }),
          ),
          street_name2: Type.Optional(
            Type.String({
              maxLength: 255,
              description: '建物名・部屋番号など（255 文字以内）。',
              examples: ['freeeビル 10F'],
            }),
          ),
        },
        { description: '住所情報。指定した属性のみ更新されます（省略した属性は既存値を維持）。' },
      ),
    ),
    partner_doc_setting_attributes: Type.Optional(
      Type.Object(
        {
          sending_method: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('email'),
                  Type.Literal('posting'),
                  Type.Literal('email_and_posting'),
                  Type.Literal('pdf_delivery'),
                  Type.Literal('pdf_delivery_and_posting'),
                ],
                {
                  description:
                    '請求書送付方法。null を指定すると未設定になります。\n<ul>\n  <li>email: メール</li>\n  <li>posting: 郵送</li>\n  <li>email_and_posting: メールと郵送</li>\n  <li>pdf_delivery: メール（PDFファイル添付）</li>\n  <li>pdf_delivery_and_posting: メール（PDFファイル添付）と郵送</li>\n</ul>\n',
                  examples: ['posting'],
                },
              ),
              Type.Null(),
            ]),
          ),
        },
        { description: '請求書送付方法の設定。' },
      ),
    ),
    partner_bank_account_attributes: Type.Optional(
      Type.Object(
        {
          bank_name: Type.Optional(
            Type.String({ description: '銀行名。', examples: ['freee銀行'] }),
          ),
          bank_name_kana: Type.Optional(
            Type.String({ description: '銀行名（カナ）。', examples: ['フリーギンコウ'] }),
          ),
          bank_code: Type.Optional(
            Type.String({
              description: '銀行コード（4 桁の統一金融機関コード）。',
              examples: ['0001'],
            }),
          ),
          branch_name: Type.Optional(
            Type.String({ description: '支店名。', examples: ['銀座支店'] }),
          ),
          branch_kana: Type.Optional(
            Type.String({ description: '支店名（カナ）。', examples: ['ギンザシテン'] }),
          ),
          branch_code: Type.Optional(
            Type.String({ description: '支店番号（3 桁）。', examples: ['101'] }),
          ),
          account_type: Type.Optional(
            Type.String({
              description:
                '口座種別。指定しない場合は既存値を維持します（空文字は ordinary で置き換わります）。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
              examples: ['ordinary'],
            }),
          ),
          account_number: Type.Optional(
            Type.String({ description: '口座番号。', examples: ['1010101'] }),
          ),
          long_account_name: Type.Optional(
            Type.String({ description: '受取人名。', examples: ['freee太郎'] }),
          ),
          account_name: Type.Optional(
            Type.String({
              description: '受取人名（カナ）。全銀フォーマットで送信する際に使用されます。',
              examples: ['フリータロウ'],
            }),
          ),
        },
        {
          description:
            '銀行口座情報（この取引先の受取口座）。指定した属性のみ更新されます。account_type に空文字を指定した場合は ordinary で置き換わる点に注意してください。',
        },
      ),
    ),
    payment_term_attributes: Type.Optional(
      Type.Union([
        Type.Object(
          {
            cutoff_day: Type.Optional(
              Type.Integer({
                minimum: 1,
                maximum: 32,
                description:
                  '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                examples: [15],
              }),
            ),
            additional_months: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 6,
                description:
                  '支払月。締め日から数えて何ヶ月後に支払うか。当月を指定する場合は 0 を指定してください。',
                examples: [1],
              }),
            ),
            fixed_day: Type.Optional(
              Type.Integer({
                minimum: 1,
                maximum: 32,
                description:
                  '支払日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                examples: [32],
              }),
            ),
          },
          {
            description:
              '支払期日設定。null を指定すると期日設定を未設定に戻します。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります（一部だけの更新はできません）。',
          },
        ),
        Type.Null(),
      ]),
    ),
    invoice_payment_term_attributes: Type.Optional(
      Type.Union([
        Type.Object(
          {
            cutoff_day: Type.Optional(
              Type.Integer({
                minimum: 1,
                maximum: 32,
                description:
                  '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                examples: [15],
              }),
            ),
            additional_months: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 6,
                description:
                  '入金月。締め日から数えて何ヶ月後に入金されるか。当月を指定する場合は 0 を指定してください。',
                examples: [1],
              }),
            ),
            fixed_day: Type.Optional(
              Type.Integer({
                minimum: 1,
                maximum: 32,
                description:
                  '入金日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
                examples: [32],
              }),
            ),
          },
          {
            description:
              '請求の入金期日設定。null を指定すると期日設定を未設定に戻します。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります。',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'partnerUpdateParams',
    description:
      '取引先更新のリクエストパラメータ。PUT /api/1/partners/{id} および PUT /api/1/partners/code/{code} のリクエストボディ。PATCH 相当の挙動をするため、リクエストに含まれていない属性は既存値が維持されます（payment_term_attributes / invoice_payment_term_attributes のみ null 指定で未設定に戻せます）。',
  },
)

export type PartnerUpdateParams = Static<typeof PartnerUpdateParamsSchema>

export const ReceiptCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'メモ (255文字以内)',
        examples: ['タクシー利用'],
      }),
    ),
    receipt: Type.String({
      description: '証憑ファイル（multipart/form-dataのファイルパートとして送信します）',
    }),
    receipt_metadatum_partner_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            '発行元。本APIではmultipart/form-dataで送信するため、更新APIと異なりreceipt_metadatum_のプレフィックスが付いたフラットなキー名で指定します。',
          examples: ['freeeパートナー'],
        }),
        Type.Null(),
      ]),
    ),
    receipt_metadatum_issue_date: Type.Optional(
      Type.Union([
        Type.String({ description: '発行日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        Type.Null(),
      ]),
    ),
    receipt_metadatum_amount: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -999999999999,
          maximum: 999999999999,
          description: '金額（円）',
          examples: [5250],
        }),
        Type.Null(),
      ]),
    ),
    qualified_invoice: Type.Optional(
      Type.Union(
        [Type.Literal('qualified'), Type.Literal('not_qualified'), Type.Literal('unselected')],
        {
          description:
            '適格請求書等（qualified: 該当する、not_qualified: 該当しない、unselected: 未選択）。未指定の場合はOCR解析結果が採用されます。',
          examples: ['qualified'],
        },
      ),
    ),
    document_type: Type.Optional(
      Type.Union([Type.Literal('receipt'), Type.Literal('invoice'), Type.Literal('other')], {
        description:
          '書類の種類（receipt: 領収書、invoice: 請求書、other: その他）。未指定の場合はOCR解析結果が採用されます。',
        examples: ['receipt'],
      }),
    ),
  },
  { ref: 'receiptCreateParams' },
)

export type ReceiptCreateParams = Static<typeof ReceiptCreateParamsSchema>

export const ReceiptUpdateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'メモ (255文字以内)',
        examples: ['タクシー利用'],
      }),
    ),
    receipt_metadatum: Type.Optional(
      Type.Object(
        {
          partner_name: Type.Optional(
            Type.Union([
              Type.String({ maxLength: 255, description: '発行元', examples: ['freeeパートナー'] }),
              Type.Null(),
            ]),
          ),
          issue_date: Type.Optional(
            Type.Union([
              Type.String({ description: '発行日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
              Type.Null(),
            ]),
          ),
          amount: Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: -999999999999,
                maximum: 999999999999,
                description: '金額（円）',
                examples: [5250],
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: '電子帳簿保存法の検索要件に対応するメタデータ（発行元・発行日・金額）' },
      ),
    ),
    qualified_invoice: Type.Optional(
      Type.Union(
        [Type.Literal('qualified'), Type.Literal('not_qualified'), Type.Literal('unselected')],
        {
          description:
            '適格請求書等（qualified: 該当する、not_qualified: 該当しない、unselected: 未選択）',
          examples: ['qualified'],
        },
      ),
    ),
    invoice_registration_number: Type.Optional(
      Type.String({
        pattern: '^T?[1-9][0-9]{12}$',
        minLength: 13,
        maxLength: 14,
        description:
          'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の14桁の文字列。先頭のTは省略可能です（省略した場合もT付きの登録番号として登録され、レスポンスではT付きの14桁で返ります）\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
        examples: ['T1000000000001'],
      }),
    ),
    document_type: Type.Optional(
      Type.Union([Type.Literal('receipt'), Type.Literal('invoice'), Type.Literal('other')], {
        description: '書類の種類（receipt: 領収書、invoice: 請求書、other: その他）',
        examples: ['receipt'],
      }),
    ),
  },
  { ref: 'receiptUpdateParams' },
)

export type ReceiptUpdateParams = Static<typeof ReceiptUpdateParamsSchema>

export const AccountItemCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    account_item: Type.Object({
      name: Type.String({
        maxLength: 30,
        description: '勘定科目名 (30文字以内)',
        examples: ['新しい勘定科目'],
      }),
      shortcut: Type.Optional(
        Type.String({
          maxLength: 20,
          description: 'ショートカット1 (20文字以内)',
          examples: ['NEWACCOUNTITEM'],
        }),
      ),
      shortcut_num: Type.Optional(
        Type.String({
          maxLength: 20,
          description: 'ショートカット2 (20文字以内)',
          examples: ['999'],
        }),
      ),
      code: Type.Optional(
        Type.String({
          pattern: '^[0-9a-zA-Z_-]+$',
          maxLength: 20,
          description:
            '勘定科目コード (20文字以内)。半角英数字・ハイフン・アンダースコアのみ利用できます。事業所の設定で勘定科目コードを使用する設定にしている場合のみ有効で、設定が無効の場合は指定しても無視されます。',
          examples: ['999'],
        }),
      ),
      tax_code: Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: '税区分コード 指定できるコードは本APIの注意点をご確認ください。',
        examples: [1],
      }),
      group_name: Type.String({
        description:
          '決算書表示名（小カテゴリー） Selectablesフォーム用選択項目情報エンドポイント(account_groups.name)で取得可能です',
        examples: ['その他預金'],
      }),
      account_category_id: Type.Integer({
        minimum: 1,
        description:
          '勘定科目カテゴリーID Selectablesフォーム用選択項目情報エンドポイント(account_groups.account_category_id)で取得可能です',
        examples: [1],
      }),
      corresponding_income_id: Type.Integer({
        minimum: 1,
        description: '収入取引相手勘定科目ID',
        examples: [1],
      }),
      corresponding_expense_id: Type.Integer({
        minimum: 1,
        description: '支出取引相手勘定科目ID',
        examples: [1],
      }),
      accumulated_dep_account_item_id: Type.Optional(
        Type.Integer({
          minimum: 1,
          description: '減価償却累計額勘定科目ID（法人のみ利用可能）',
          examples: [1],
        }),
      ),
      searchable: Type.Optional(
        Type.Integer({
          minimum: 2,
          maximum: 3,
          description:
            '検索可能:2, 検索不可：3(登録時未指定の場合は2で登録されます。更新時未指定の場合はsearchableは変更されません。)',
          examples: [2],
        }),
      ),
      items: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Optional(Type.Integer({ minimum: 1, description: '品目ID', examples: [1] })),
          }),
          { description: '勘定科目に紐付ける品目の一覧' },
        ),
      ),
      partners: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Optional(Type.Integer({ minimum: 1, description: '取引先ID', examples: [1] })),
          }),
          { description: '勘定科目に紐付ける取引先の一覧' },
        ),
      ),
    }),
  },
  { ref: 'accountItemCreateParams' },
)

export type AccountItemCreateParams = Static<typeof AccountItemCreateParamsSchema>

export const AccountItemsResponseSchema = Type.Object(
  {
    account_items: Type.Array(
      Type.Object({
        id: Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
        name: Type.String({ description: '勘定科目名 (30文字以内)', examples: ['ソフトウェア'] }),
        tax_code: Type.Integer({ description: '税区分コード', examples: [1] }),
        shortcut: Type.Union([
          Type.String({
            maxLength: 255,
            description: 'ショートカット1 (20文字以内)。未設定の場合はnullが返ります。',
            examples: ['SOFUTO'],
          }),
          Type.Null(),
        ]),
        shortcut_num: Type.Union([
          Type.String({
            maxLength: 255,
            description: 'ショートカット2 (20文字以内)。未設定の場合はnullが返ります。',
            examples: ['123'],
          }),
          Type.Null(),
        ]),
        code: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 20,
              description:
                '勘定科目コード。事業所の設定で勘定科目コードを使用する設定にしている場合のみ返ります。',
              examples: ['123'],
            }),
            Type.Null(),
          ]),
        ),
        default_tax_code: Type.Integer({
          description:
            'デフォルト設定がされている税区分コード。base_date（未指定の場合はリクエスト日）を基準とした税率に基づく値が返ります。',
          examples: [34],
        }),
        account_category: Type.String({
          description: '勘定科目カテゴリー',
          examples: ['現金・預金'],
        }),
        account_category_id: Type.Integer({
          minimum: 1,
          description: '勘定科目のカテゴリーID',
          examples: [1],
        }),
        categories: Type.Array(
          Type.String({ description: '勘定科目カテゴリー', examples: ['資産'] }),
          { description: '勘定科目カテゴリーの階層（大分類から順）' },
        ),
        available: Type.Boolean({
          description: '勘定科目の使用設定（true: 使用する、false: 使用しない）',
          examples: [true],
        }),
        walletable_id: Type.Union([
          Type.Integer({ minimum: 1, description: '口座ID', examples: [1] }),
          Type.Null(),
        ]),
        group_name: Type.Union([
          Type.String({ description: '決算書表示名（小カテゴリー）', examples: ['売掛金'] }),
          Type.Null(),
        ]),
        group_id: Type.Union([
          Type.Integer({
            minimum: 1,
            description: '決算書表示名ID（小カテゴリー）',
            examples: [1],
          }),
          Type.Null(),
        ]),
        corresponding_income_name: Type.Union([
          Type.String({ description: '収入取引相手勘定科目名', examples: ['売掛金'] }),
          Type.Null(),
        ]),
        corresponding_income_id: Type.Union([
          Type.Integer({ minimum: 1, description: '収入取引相手勘定科目ID', examples: [1] }),
          Type.Null(),
        ]),
        corresponding_expense_name: Type.Union([
          Type.String({ description: '支出取引相手勘定科目名', examples: ['買掛金'] }),
          Type.Null(),
        ]),
        corresponding_expense_id: Type.Union([
          Type.Integer({ minimum: 1, description: '支出取引相手勘定科目ID', examples: [1] }),
          Type.Null(),
        ]),
        update_date: Type.String({ description: '更新日(yyyy-mm-dd)', examples: ['2020-06-15'] }),
      }),
    ),
  },
  { ref: 'accountItemsResponse' },
)

export type AccountItemsResponse = Static<typeof AccountItemsResponseSchema>

export const AccountItemResponseSchema = Type.Object(
  {
    account_item: Type.Object({
      id: Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
      name: Type.String({
        maxLength: 255,
        description: '勘定科目名 (30文字以内)',
        examples: ['ソフトウェア'],
      }),
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      tax_code: Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: '税区分コード',
        examples: [1],
      }),
      account_category: Type.String({
        description: '勘定科目カテゴリー',
        examples: ['現金・預金'],
      }),
      account_category_id: Type.Integer({
        minimum: 1,
        description: '勘定科目のカテゴリーID',
        examples: [1],
      }),
      shortcut: Type.Union([
        Type.String({
          maxLength: 255,
          description: 'ショートカット1 (20文字以内)。未設定の場合はnullが返ります。',
          examples: ['SOFUTO'],
        }),
        Type.Null(),
      ]),
      shortcut_num: Type.Union([
        Type.String({
          maxLength: 255,
          description: 'ショートカット2 (20文字以内)。未設定の場合はnullが返ります。',
          examples: ['123'],
        }),
        Type.Null(),
      ]),
      code: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 20,
            description:
              '勘定科目コード。事業所の設定で勘定科目コードを使用する設定にしている場合のみ返ります。',
            examples: ['123'],
          }),
          Type.Null(),
        ]),
      ),
      searchable: Type.Integer({
        minimum: 2,
        maximum: 3,
        description: '検索可能の設定（2: 検索可能, 3: 検索不可）',
        examples: [2],
      }),
      accumulated_dep_account_item_name: Type.String({
        description:
          '減価償却累計額勘定科目名（法人のみ利用可能）。未設定の場合は空文字が返ります。',
        examples: ['減価償却累計額'],
      }),
      accumulated_dep_account_item_id: Type.Union([
        Type.Integer({
          minimum: 1,
          description: '減価償却累計額勘定科目ID（法人のみ利用可能）',
          examples: [1],
        }),
        Type.Null(),
      ]),
      items: Type.Array(
        Type.Object({
          id: Type.Integer({ minimum: 1, description: '品目ID', examples: [1] }),
          name: Type.String({ description: '品目名', examples: ['住民税'] }),
        }),
        { description: '勘定科目に紐付く品目の一覧。紐付く品目がない場合は空配列が返ります。' },
      ),
      partners: Type.Array(
        Type.Object({
          id: Type.Integer({ minimum: 1, description: '取引先ID', examples: [1] }),
          name: Type.String({ description: '取引先名', examples: ['test'] }),
        }),
        { description: '勘定科目に紐付く取引先の一覧。紐付く取引先がない場合は空配列が返ります。' },
      ),
      available: Type.Boolean({
        description: '勘定科目の使用設定（true: 使用する、false: 使用しない）',
        examples: [true],
      }),
      walletable_id: Type.Union([
        Type.Integer({ minimum: 1, description: '口座ID', examples: [1] }),
        Type.Null(),
      ]),
      group_name: Type.Union([
        Type.String({ description: '決算書表示名（小カテゴリー）', examples: ['売掛金'] }),
        Type.Null(),
      ]),
      group_id: Type.Union([
        Type.Integer({ minimum: 1, description: '決算書表示名ID（小カテゴリー）', examples: [1] }),
        Type.Null(),
      ]),
      corresponding_income_name: Type.Optional(
        Type.Union([
          Type.String({ description: '収入取引相手勘定科目名', examples: ['売掛金'] }),
          Type.Null(),
        ]),
      ),
      corresponding_income_id: Type.Union([
        Type.Integer({ minimum: 1, description: '収入取引相手勘定科目ID', examples: [1] }),
        Type.Null(),
      ]),
      corresponding_expense_name: Type.Optional(
        Type.Union([
          Type.String({ description: '支出取引相手勘定科目名', examples: ['買掛金'] }),
          Type.Null(),
        ]),
      ),
      corresponding_expense_id: Type.Union([
        Type.Integer({ minimum: 1, description: '支出取引相手勘定科目ID', examples: [1] }),
        Type.Null(),
      ]),
      default_tax_code: Type.Optional(
        Type.Integer({
          description:
            'リクエストした日時を基準とした税区分コード。勘定科目の取得API（GET /api/1/account_items/{id}）でのみ返ります。勘定科目の作成・更新時に利用するものではありません。',
          examples: [34],
        }),
      ),
      categories: Type.Optional(
        Type.Array(Type.String({ description: '勘定科目カテゴリー', examples: ['資産'] }), {
          description:
            '勘定科目カテゴリーの階層（大分類から順）。勘定科目の取得API（GET /api/1/account_items/{id}）でのみ返ります。',
        }),
      ),
    }),
  },
  { ref: 'accountItemResponse' },
)

export type AccountItemResponse = Static<typeof AccountItemResponseSchema>

export const AccountItemUpdateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    account_item: Type.Object({
      name: Type.Optional(
        Type.String({
          maxLength: 30,
          description:
            '勘定科目名 (30文字以内)\n口座に紐付かない勘定科目の更新時は必須です。\n口座に紐付く勘定科目の更新時は指定することができません。\n',
          examples: ['新しい勘定科目'],
        }),
      ),
      shortcut: Type.Optional(
        Type.String({
          maxLength: 20,
          description: 'ショートカット1 (20文字以内)',
          examples: ['NEWACCOUNTITEM'],
        }),
      ),
      shortcut_num: Type.Optional(
        Type.String({
          maxLength: 20,
          description: 'ショートカット2 (20文字以内)',
          examples: ['999'],
        }),
      ),
      code: Type.Optional(
        Type.String({
          pattern: '^[0-9a-zA-Z_-]+$',
          maxLength: 20,
          description:
            '勘定科目コード (20文字以内)。半角英数字・ハイフン・アンダースコアのみ利用できます。事業所の設定で勘定科目コードを使用する設定にしている場合のみ有効で、設定が無効の場合は指定しても無視されます。',
          examples: ['999'],
        }),
      ),
      tax_code: Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: '税区分コード 指定できるコードは本APIの注意点をご確認ください。',
        examples: [1],
      }),
      group_name: Type.String({
        description:
          '決算書表示名（小カテゴリー） Selectablesフォーム用選択項目情報エンドポイント(account_groups.name)で取得可能です',
        examples: ['その他預金'],
      }),
      account_category_id: Type.Integer({
        minimum: 1,
        description:
          '勘定科目カテゴリーID Selectablesフォーム用選択項目情報エンドポイント(account_groups.account_category_id)で取得可能です',
        examples: [1],
      }),
      corresponding_income_id: Type.Integer({
        description: '収入取引相手勘定科目ID',
        examples: [1],
      }),
      corresponding_expense_id: Type.Integer({
        minimum: 1,
        description: '支出取引相手勘定科目ID',
        examples: [1],
      }),
      accumulated_dep_account_item_id: Type.Optional(
        Type.Integer({
          minimum: 1,
          description: '減価償却累計額勘定科目ID（法人のみ利用可能）',
          examples: [1],
        }),
      ),
      searchable: Type.Optional(
        Type.Integer({
          minimum: 2,
          maximum: 3,
          description:
            '検索可能:2, 検索不可：3(登録時未指定の場合は2で登録されます。更新時未指定の場合はsearchableは変更されません。)',
          examples: [2],
        }),
      ),
      items: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Optional(Type.Integer({ minimum: 1, description: '品目ID', examples: [1] })),
          }),
          { description: '勘定科目に紐付ける品目の一覧' },
        ),
      ),
      partners: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Optional(Type.Integer({ minimum: 1, description: '取引先ID', examples: [1] })),
          }),
          { description: '勘定科目に紐付ける取引先の一覧' },
        ),
      ),
    }),
  },
  { ref: 'accountItemUpdateParams' },
)

export type AccountItemUpdateParams = Static<typeof AccountItemUpdateParamsSchema>

export const BankSchema = Type.Object(
  {
    id: Type.Integer({
      minimum: 1,
      description:
        '連携サービスID。口座の作成（POST /api/1/walletables）のbank_idパラメータに指定して利用します。',
      examples: [1],
    }),
    name: Type.String({ description: '連携サービス名', examples: ['フリー銀行'] }),
    type: Type.Union(
      [Type.Literal('bank_account'), Type.Literal('credit_card'), Type.Literal('wallet')],
      {
        description:
          '連携サービス種別\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座',
        examples: ['bank_account'],
      },
    ),
    name_kana: Type.Union([
      Type.String({
        description:
          '連携サービス名(カナ)。連携サービス一覧の取得（GET /api/1/banks）の取得結果はこの値の昇順で返ります。カナ名が未登録の場合はnullになります。',
        examples: ['フリーギンコウ'],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'bank' },
)

export type Bank = Static<typeof BankSchema>

export const BankResponseSchema = Type.Object({ bank: BankSchema }, { ref: 'bankResponse' })

export type BankResponse = Static<typeof BankResponseSchema>

export const JournalsResponseSchema = Type.Object(
  {
    journals: Type.Object({
      id: Type.Integer({
        minimum: 1,
        description:
          '受け付けID。仕訳帳のステータスの取得（GET /api/1/journals/reports/{id}/status）・仕訳帳のダウンロード（GET /api/1/journals/reports/{id}/download）の id として使用します。',
        examples: [1],
      }),
      messages: Type.Array(Type.String({ examples: ['ID:1 でリクエストを受け付けました。'] }), {
        description: '受け付けメッセージ',
      }),
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      download_type: Type.Union(
        [
          Type.Literal('generic'),
          Type.Literal('generic_v2'),
          Type.Literal('csv'),
          Type.Literal('pdf'),
        ],
        {
          description:
            'ダウンロード形式\n* `generic` - 旧CSV形式\n* `generic_v2` - 新CSV形式（freee汎用形式）\n* `csv` - 弥生会計形式のCSV\n* `pdf` - PDF形式',
          examples: ['csv'],
        },
      ),
      encoding: Type.Union([
        Type.Union([Type.Literal('sjis'), Type.Literal('utf-8')], {
          description:
            '出力ファイルの文字コード。download_type が csv の場合は常に sjis、pdf の場合は null になります。',
          examples: ['sjis'],
        }),
        Type.Null(),
      ]),
      start_date: Type.String({
        description:
          '取得開始日（yyyy-mm-dd）。リクエストで未指定の場合は当期の会計年度の開始日が設定されます。',
        examples: ['2019-12-17'],
      }),
      end_date: Type.String({
        description:
          '取得終了日（yyyy-mm-dd）。リクエストで未指定の場合は当期の会計年度の終了日が設定されます。',
        examples: ['2019-12-17'],
      }),
      visible_tags: Type.Optional(
        Type.Array(
          Type.Union(
            [
              Type.Literal('partner'),
              Type.Literal('item'),
              Type.Literal('tag'),
              Type.Literal('section'),
              Type.Literal('description'),
              Type.Literal('wallet_txn_description'),
              Type.Literal('all'),
              Type.Literal('segment_1_tag'),
              Type.Literal('segment_2_tag'),
              Type.Literal('segment_3_tag'),
            ],
            {
              description:
                '出力する項目\n* `partner` - 取引先タグ\n* `item` - 品目タグ\n* `tag` - メモタグ\n* `section` - 部門タグ\n* `description` - 備考欄\n* `wallet_txn_description` - 明細の備考欄\n* `segment_1_tag` - セグメント１タグ\n* `segment_2_tag` - セグメント２タグ\n* `segment_3_tag` - セグメント３タグ\n* `all` - すべて',
              examples: ['partner'],
            },
          ),
          {
            description:
              '補助科目やコメントとして出力する項目。リクエストで visible_tags を指定した場合のみ返ります。all を指定した場合は展開された個別の項目が返ります。',
          },
        ),
      ),
      visible_ids: Type.Optional(
        Type.Array(
          Type.Union(
            [
              Type.Literal('deal_id'),
              Type.Literal('transfer_id'),
              Type.Literal('manual_journal_id'),
            ],
            {
              description:
                '追加出力するID項目\n* `deal_id` - 取引ID\n* `transfer_id` - 取引（振替）ID\n* `manual_journal_id` - 振替伝票ID',
              examples: ['deal_id'],
            },
          ),
          {
            description:
              '追加出力するID項目。リクエストで visible_ids を指定した場合のみ返ります。',
          },
        ),
      ),
      status_url: Type.String({
        description:
          '仕訳帳のステータスの取得（GET /api/1/journals/reports/{id}/status）用URL。作成の進捗はこのURLで確認します。',
        examples: ['https://api.freee.co.jp/api/1/journals/reports/4/status'],
      }),
      up_to_date: Type.Boolean({
        description: '集計結果が最新かどうか。false の場合は up_to_date_reasons に要因が入ります。',
        examples: [true],
      }),
      up_to_date_reasons: Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '集計が最新でない要因のコード\n* `depreciation_creating` - 当期の固定資産の償却作成が実行中\n* `depreciation_create_error` - 当期の固定資産の償却作成がエラー終了',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。up_to_date が true の場合は空配列になります。',
        },
      ),
    }),
  },
  { ref: 'journalsResponse' },
)

export type JournalsResponse = Static<typeof JournalsResponseSchema>

export const ReportJournalsJournalSchema = Type.Object(
  {
    id: Type.Integer({ description: '仕訳ID。' }),
    deal_id: Type.Union([
      Type.Integer({ description: '取引ID。取引に紐づかない仕訳 (振替伝票のみ等) では null。' }),
      Type.Null(),
    ]),
    txn_date: Type.String({ format: 'date', description: '発生日 (YYYY-MM-DD)。' }),
    txn_number: Type.Union([
      Type.String({
        description:
          '仕訳番号。仕訳番号を使用しない設定の事業所では常に null。英数字形式があるため文字列。',
      }),
      Type.Null(),
    ]),
    adjustment: Type.Boolean({ description: '決算整理仕訳フラグ。' }),
    approval_status: Type.Union(
      [Type.Literal('none'), Type.Literal('in_progress'), Type.Literal('approved')],
      { description: '仕訳の承認ステータス' },
    ),
    create_user_id: Type.Integer({ description: '作成者ユーザーID。' }),
    last_approver_user_id: Type.Union([
      Type.Integer({ description: '最終承認者ユーザーID。未承認は null。' }),
      Type.Null(),
    ]),
    current_approver_user_ids: Type.Array(Type.Integer(), {
      description:
        '現在の承認待ちユーザーIDのリスト。承認済み・フローなしは空配列。会計のロールを持たないユーザーは含まない。',
    }),
    ref_number: Type.Union([Type.String({ description: '管理番号 (ref_number)。' }), Type.Null()]),
    deal_origin_name: Type.Union([
      Type.String({
        description: '取引の登録元表示ラベル (「手動」「自動で経理」「freee請求書」など)。',
      }),
      Type.Null(),
    ]),
    created_at: Type.String({ format: 'date-time', description: '仕訳の作成日時。' }),
    updated_at: Type.String({ format: 'date-time', description: '仕訳の最終更新日時。' }),
    receipt_ids: Type.Array(Type.Integer(), {
      description: '紐づく証憑IDのリスト。閲覧権限がない場合は空配列。',
    }),
    debit: Type.Array(
      Type.Object(
        {
          id: Type.Union([
            Type.Integer({ description: '明細行ID。消費税行では null。' }),
            Type.Null(),
          ]),
          line_type: Type.Union([Type.Literal('detail'), Type.Literal('tax')], {
            description: '仕訳明細行の種別。detail は通常明細、tax は税抜経理事業所の消費税行。',
          }),
          account_item_id: Type.Integer({
            description: '勘定科目ID。消費税行では仮払/仮受消費税勘定を指す。',
          }),
          amount: Type.Integer({
            description:
              '表示金額。税込経理では税込金額、税抜経理では税抜金額。消費税行では集約された税額そのものが入る。',
          }),
          net_amount: Type.Union([
            Type.Integer({
              description:
                '税抜金額。経理方式によらず、その明細の税込金額から消費税額を引いた値。消費税行では null。',
            }),
            Type.Null(),
          ]),
          vat: Type.Union([
            Type.Integer({
              description: '消費税額。通常明細ではその明細の税額、消費税行では null。',
            }),
            Type.Null(),
          ]),
          tax_code: Type.Union([
            Type.Integer({
              minimum: -2147483648,
              maximum: 2147483647,
              description: '税区分コード。',
            }),
            Type.Null(),
          ]),
          partner_id: Type.Union([Type.Integer({ description: '取引先ID。' }), Type.Null()]),
          item_id: Type.Union([
            Type.Integer({ description: '品目ID。消費税行では null。' }),
            Type.Null(),
          ]),
          section_id: Type.Union([
            Type.Integer({
              description:
                '部門ID。消費税行では、部門必須設定が「全科目」の事業所のときのみ集約キーとして設定される。',
            }),
            Type.Null(),
          ]),
          segment_tag_1_id: Type.Union([
            Type.Integer({ description: 'セグメント1タグID。消費税行では null。' }),
            Type.Null(),
          ]),
          segment_tag_2_id: Type.Union([
            Type.Integer({ description: 'セグメント2タグID。消費税行では null。' }),
            Type.Null(),
          ]),
          segment_tag_3_id: Type.Union([
            Type.Integer({ description: 'セグメント3タグID。消費税行では null。' }),
            Type.Null(),
          ]),
          memo_tag_ids: Type.Array(Type.Integer(), {
            description:
              'メモタグIDのリスト。常に配列を返し、null は返さない。消費税行では空配列。',
          }),
          description: Type.Union([
            Type.String({ description: '行の備考。逆仕訳の確認等で利用可能。消費税行では null。' }),
            Type.Null(),
          ]),
        },
        {
          additionalProperties: false,
          description:
            '仕訳の借方または貸方の 1 行。通常明細 (detail) と消費税行 (tax) が同じスキーマで返る。',
        },
      ),
      {
        description:
          '借方行のリスト。配列順が表示順。税抜経理事業所では消費税行 (line_type: tax) が末尾に付与されることがある。',
      },
    ),
    credit: Type.Array(Type.Unknown(), {
      description:
        '貸方行のリスト。配列順が表示順。税抜経理事業所では消費税行 (line_type: tax) が末尾に付与されることがある。',
    }),
  },
  {
    ref: 'reportJournalsJournal',
    additionalProperties: false,
    description: '仕訳 (Transaction) 単位のレスポンス。',
  },
)

export type ReportJournalsJournal = Static<typeof ReportJournalsJournalSchema>

export const ReportJournalsJournalLineSchema = Type.Object(
  {
    id: Type.Union([Type.Integer({ description: '明細行ID。消費税行では null。' }), Type.Null()]),
    line_type: Type.Union([Type.Literal('detail'), Type.Literal('tax')], {
      description: '仕訳明細行の種別。detail は通常明細、tax は税抜経理事業所の消費税行。',
    }),
    account_item_id: Type.Integer({
      description: '勘定科目ID。消費税行では仮払/仮受消費税勘定を指す。',
    }),
    amount: Type.Integer({
      description:
        '表示金額。税込経理では税込金額、税抜経理では税抜金額。消費税行では集約された税額そのものが入る。',
    }),
    net_amount: Type.Union([
      Type.Integer({
        description:
          '税抜金額。経理方式によらず、その明細の税込金額から消費税額を引いた値。消費税行では null。',
      }),
      Type.Null(),
    ]),
    vat: Type.Union([
      Type.Integer({ description: '消費税額。通常明細ではその明細の税額、消費税行では null。' }),
      Type.Null(),
    ]),
    tax_code: Type.Union([
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, description: '税区分コード。' }),
      Type.Null(),
    ]),
    partner_id: Type.Union([Type.Integer({ description: '取引先ID。' }), Type.Null()]),
    item_id: Type.Union([
      Type.Integer({ description: '品目ID。消費税行では null。' }),
      Type.Null(),
    ]),
    section_id: Type.Union([
      Type.Integer({
        description:
          '部門ID。消費税行では、部門必須設定が「全科目」の事業所のときのみ集約キーとして設定される。',
      }),
      Type.Null(),
    ]),
    segment_tag_1_id: Type.Union([
      Type.Integer({ description: 'セグメント1タグID。消費税行では null。' }),
      Type.Null(),
    ]),
    segment_tag_2_id: Type.Union([
      Type.Integer({ description: 'セグメント2タグID。消費税行では null。' }),
      Type.Null(),
    ]),
    segment_tag_3_id: Type.Union([
      Type.Integer({ description: 'セグメント3タグID。消費税行では null。' }),
      Type.Null(),
    ]),
    memo_tag_ids: Type.Array(Type.Integer(), {
      description: 'メモタグIDのリスト。常に配列を返し、null は返さない。消費税行では空配列。',
    }),
    description: Type.Union([
      Type.String({ description: '行の備考。逆仕訳の確認等で利用可能。消費税行では null。' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'reportJournalsJournalLine',
    additionalProperties: false,
    description:
      '仕訳の借方または貸方の 1 行。通常明細 (detail) と消費税行 (tax) が同じスキーマで返る。',
  },
)

export type ReportJournalsJournalLine = Static<typeof ReportJournalsJournalLineSchema>

export const ReportJournalsLineTypeSchema = Type.Union(
  [Type.Literal('detail'), Type.Literal('tax')],
  {
    ref: 'reportJournalsLineType',
    description: '仕訳明細行の種別。detail は通常明細、tax は税抜経理事業所の消費税行。',
  },
)

export type ReportJournalsLineType = Static<typeof ReportJournalsLineTypeSchema>

export const ReportJournalsApprovalStatusSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('in_progress'), Type.Literal('approved')],
  { ref: 'reportJournalsApprovalStatus', description: '仕訳の承認ステータス' },
)

export type ReportJournalsApprovalStatus = Static<typeof ReportJournalsApprovalStatusSchema>

export const ReportJournalsDetailAmountBasisSchema = Type.Union(
  [Type.Literal('auto'), Type.Literal('tax_included')],
  {
    ref: 'reportJournalsDetailAmountBasis',
    description:
      '明細金額絞り込みの基準。auto は検索期間に重なる全会計年度が税込経理のときのみ税込基準、それ以外は税抜基準。',
  },
)

export type ReportJournalsDetailAmountBasis = Static<typeof ReportJournalsDetailAmountBasisSchema>

export const ReportJournalsAdjustmentOptionSchema = Type.Union(
  [Type.Literal('only'), Type.Literal('without')],
  { ref: 'reportJournalsAdjustmentOption', description: '決算整理仕訳による絞り込み' },
)

export type ReportJournalsAdjustmentOption = Static<typeof ReportJournalsAdjustmentOptionSchema>

export const ReportJournalsReceiptsOptionSchema = Type.Union(
  [Type.Literal('only'), Type.Literal('without')],
  { ref: 'reportJournalsReceiptsOption', description: '証憑 (レシート) 添付有無による絞り込み' },
)

export type ReportJournalsReceiptsOption = Static<typeof ReportJournalsReceiptsOptionSchema>

export const ReportJournalsCostAllocationOptionSchema = Type.Union(
  [Type.Literal('only'), Type.Literal('without')],
  {
    ref: 'reportJournalsCostAllocationOption',
    description: '配賦仕訳による絞り込み。事業所で配賦機能が無効な場合に指定すると 400。',
  },
)

export type ReportJournalsCostAllocationOption = Static<
  typeof ReportJournalsCostAllocationOptionSchema
>

export const ReportJournalsReverseJournalOptionSchema = Type.Union(
  [
    Type.Literal('reverse'),
    Type.Literal('not_reverse'),
    Type.Literal('base'),
    Type.Literal('not_base'),
    Type.Literal('both'),
    Type.Literal('neither'),
  ],
  {
    ref: 'reportJournalsReverseJournalOption',
    description: '逆仕訳・元仕訳による絞り込み。事業所で逆仕訳機能が無効な場合に指定すると 400。',
  },
)

export type ReportJournalsReverseJournalOption = Static<
  typeof ReportJournalsReverseJournalOptionSchema
>

export const ReportJournalsCommentStatusOptionSchema = Type.Union(
  [Type.Literal('posted'), Type.Literal('raised'), Type.Literal('resolved')],
  { ref: 'reportJournalsCommentStatusOption', description: 'コメントステータスによる絞り込み' },
)

export type ReportJournalsCommentStatusOption = Static<
  typeof ReportJournalsCommentStatusOptionSchema
>

export const ReportJournalsOrderByOptionSchema = Type.Union(
  [Type.Literal('txn_date'), Type.Literal('created_at')],
  {
    ref: 'reportJournalsOrderByOption',
    description: '並び順のキー。値はレスポンスのフィールド名と揃えている。',
  },
)

export type ReportJournalsOrderByOption = Static<typeof ReportJournalsOrderByOptionSchema>

export const ReportJournalsDirectionOptionSchema = Type.Union(
  [Type.Literal('asc'), Type.Literal('desc')],
  { ref: 'reportJournalsDirectionOption', description: '並び順の方向' },
)

export type ReportJournalsDirectionOption = Static<typeof ReportJournalsDirectionOptionSchema>

export const JournalStatusResponseSchema = Type.Object(
  {
    journals: Type.Object({
      id: Type.Integer({
        minimum: 1,
        description:
          '受け付けID。仕訳帳のダウンロード要求（GET /api/1/journals）のレスポンスで返る id です。',
        examples: [1],
      }),
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      download_type: Type.Union(
        [
          Type.Literal('generic'),
          Type.Literal('generic_v2'),
          Type.Literal('csv'),
          Type.Literal('pdf'),
        ],
        {
          description:
            'ダウンロード形式\n* `generic` - 旧CSV形式\n* `generic_v2` - 新CSV形式（freee汎用形式）\n* `csv` - 弥生会計形式のCSV\n* `pdf` - PDF形式',
          examples: ['csv'],
        },
      ),
      encoding: Type.Union([
        Type.Union([Type.Literal('sjis'), Type.Literal('utf-8')], {
          description:
            '出力ファイルの文字コード。download_type が csv の場合は常に sjis、pdf の場合は null になります。',
          examples: ['sjis'],
        }),
        Type.Null(),
      ]),
      status: Type.Union(
        [
          Type.Literal('enqueued'),
          Type.Literal('working'),
          Type.Literal('uploaded'),
          Type.Literal('failed'),
        ],
        {
          description:
            'ダウンロードリクエストのステータス\n* `enqueued` - 実行待ち\n* `working` - 実行中\n* `uploaded` - 準備完了（仕訳帳のダウンロード（GET /api/1/journals/reports/{id}/download）でダウンロードできます）\n* `failed` - ファイルの作成に失敗（仕訳帳のダウンロード要求（GET /api/1/journals）から再度やり直してください）',
          examples: ['enqueued'],
        },
      ),
      start_date: Type.String({
        description: '取得開始日（yyyy-mm-dd）',
        examples: ['2019-12-17'],
      }),
      end_date: Type.String({ description: '取得終了日（yyyy-mm-dd）', examples: ['2019-12-17'] }),
      visible_tags: Type.Optional(
        Type.Array(
          Type.Union(
            [
              Type.Literal('partner'),
              Type.Literal('item'),
              Type.Literal('tag'),
              Type.Literal('section'),
              Type.Literal('description'),
              Type.Literal('wallet_txn_description'),
              Type.Literal('all'),
              Type.Literal('segment_1_tag'),
              Type.Literal('segment_2_tag'),
              Type.Literal('segment_3_tag'),
            ],
            {
              description:
                '出力する項目\n* `partner` - 取引先タグ\n* `item` - 品目タグ\n* `tag` - メモタグ\n* `section` - 部門タグ\n* `description` - 備考欄\n* `wallet_txn_description` - 明細の備考欄\n* `segment_1_tag` - セグメント１タグ\n* `segment_2_tag` - セグメント２タグ\n* `segment_3_tag` - セグメント３タグ\n* `all` - すべて',
              examples: ['partner'],
            },
          ),
          {
            description:
              '補助科目やコメントとして出力する項目。ダウンロード要求時に visible_tags を指定した場合のみ返ります。all を指定した場合は展開された個別の項目が返ります。',
          },
        ),
      ),
      visible_ids: Type.Optional(
        Type.Array(
          Type.Union(
            [
              Type.Literal('deal_id'),
              Type.Literal('transfer_id'),
              Type.Literal('manual_journal_id'),
            ],
            {
              description:
                '追加出力するID項目\n* `deal_id` - 取引ID\n* `transfer_id` - 取引（振替）ID\n* `manual_journal_id` - 振替伝票ID',
              examples: ['deal_id'],
            },
          ),
          {
            description:
              '追加出力するID項目。ダウンロード要求時に visible_ids を指定した場合のみ返ります。',
          },
        ),
      ),
      download_url: Type.Optional(
        Type.String({
          description:
            '仕訳帳のダウンロード（GET /api/1/journals/reports/{id}/download）用URL。status が uploaded の場合のみ返ります。',
          examples: ['https://api.freee.co.jp/api/1/journals/reports/1/download'],
        }),
      ),
    }),
  },
  { ref: 'journalStatusResponse' },
)

export type JournalStatusResponse = Static<typeof JournalStatusResponseSchema>

export const TrialBsResponseSchema = Type.Object(
  {
    trial_bs: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('section'),
            Type.Literal('account_item'),
            Type.Literal('segment_1_tag'),
            Type.Literal('segment_2_tag'),
            Type.Literal('segment_3_tag'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      section_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['現金'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['現金及び預金'],
            }),
          ),
          partners: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [22],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '取引先名（未選択の合計行では「未選択」が入る）',
                    examples: ['freee'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [-25920] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。BSの区分合計（資産の部合計、または負債及び純資産の部合計）に対する当該行の残高割合を 100 換算した値。相殺科目などで基準額を超える場合は 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          items: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '品目名（未選択の合計行では「未選択」が入る）',
                    examples: ['源泉所得税'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [-25920] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。BSの区分合計（資産の部合計、または負債及び純資産の部合計）に対する当該行の残高割合を 100 換算した値。相殺科目などで基準額を超える場合は 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          sections: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '部門名（未選択の合計行では「未選択」が入る）',
                    examples: ['開発部門'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [-25920] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。BSの区分合計（資産の部合計、または負債及び純資産の部合計）に対する当該行の残高割合を 100 換算した値。相殺科目などで基準額を超える場合は 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_1_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [-25920] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。BSの区分合計（資産の部合計、または負債及び純資産の部合計）に対する当該行の残高割合を 100 換算した値。相殺科目などで基準額を超える場合は 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_2_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [-25920] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。BSの区分合計（資産の部合計、または負債及び純資産の部合計）に対する当該行の残高割合を 100 換算した値。相殺科目などで基準額を超える場合は 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_3_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [-25920] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。BSの区分合計（資産の部合計、または負債及び純資産の部合計）に対する当該行の残高割合を 100 換算した値。相殺科目などで基準額を超える場合は 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 流動資産、固定負債など）',
              examples: ['販売管理費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['流動資産'],
            }),
          ),
          opening_balance: Type.Optional(
            Type.Integer({ description: '期首残高（円）', examples: [0] }),
          ),
          debit_amount: Type.Optional(
            Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
          ),
          credit_amount: Type.Optional(
            Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({ description: '期末残高（円）', examples: [-25920] }),
          ),
          composition_ratio: Type.Optional(
            Type.Number({
              description:
                '構成比（百分率、%）。BSの区分合計（資産の部合計、または負債及び純資産の部合計）に対する当該行の残高割合を 100 換算した値。相殺科目などで基準額を超える場合は 100 を超え得る。',
              examples: [85],
            }),
          ),
        }),
        {
          description:
            '残高一覧。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 現金、売掛金）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialBsResponse' },
)

export type TrialBsResponse = Static<typeof TrialBsResponseSchema>

export const TrialBsTwoYearsResponseSchema = Type.Object(
  {
    trial_bs_two_years: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('section'),
            Type.Literal('account_item'),
            Type.Literal('segment_1_tag'),
            Type.Literal('segment_2_tag'),
            Type.Literal('segment_3_tag'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      section_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['現金'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['現金及び預金'],
            }),
          ),
          partners: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [22],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '取引先名（未選択の合計行では「未選択」が入る）',
                    examples: ['freee'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [-25920] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          items: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '品目名（未選択の合計行では「未選択」が入る）',
                    examples: ['源泉所得税'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [-25920] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          sections: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '部門名（未選択の合計行では「未選択」が入る）',
                    examples: ['開発部門'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [-25920] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_1_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [-25920] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_2_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [-25920] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_3_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [-25920] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 流動資産、固定負債など）',
              examples: ['販売管理費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['流動資産'],
            }),
          ),
          last_year_closing_balance: Type.Optional(
            Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({ description: '当年度期末残高（円）', examples: [-25920] }),
          ),
          year_on_year: Type.Optional(
            Type.Number({
              description:
                '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
              examples: [200],
            }),
          ),
        }),
        {
          description:
            '残高一覧。当年度期末残高と前年度期末残高、および前年比を返す。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 現金、売掛金）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialBsTwoYearsResponse' },
)

export type TrialBsTwoYearsResponse = Static<typeof TrialBsTwoYearsResponseSchema>

export const TrialBsThreeYearsResponseSchema = Type.Object(
  {
    trial_bs_three_years: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('section'),
            Type.Literal('account_item'),
            Type.Literal('segment_1_tag'),
            Type.Literal('segment_2_tag'),
            Type.Literal('segment_3_tag'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      section_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['現金'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['現金及び預金'],
            }),
          ),
          partners: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [22],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '取引先名（未選択の合計行では「未選択」が入る）',
                    examples: ['freee'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [-25920] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          items: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '品目名(未選択の合計行では「未選択」が入る)',
                    examples: ['源泉所得税'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [-25920] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          sections: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '部門名（未選択の合計行では「未選択」が入る）',
                    examples: ['開発部門'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [-25920] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_1_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [-25920] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_2_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [-25920] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_3_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [-25920] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 流動資産、固定負債など）',
              examples: ['販売管理費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['流動資産'],
            }),
          ),
          two_years_before_closing_balance: Type.Optional(
            Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
          ),
          last_year_closing_balance: Type.Optional(
            Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({ description: '当年度期末残高（円）', examples: [-25920] }),
          ),
          year_on_year: Type.Optional(
            Type.Number({
              description:
                '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
              examples: [200],
            }),
          ),
        }),
        {
          description:
            '残高一覧。当年度・前年度・前々年度の期末残高と前年比を返す。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 現金、売掛金）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialBsThreeYearsResponse' },
)

export type TrialBsThreeYearsResponse = Static<typeof TrialBsThreeYearsResponseSchema>

export const TrialPlResponseSchema = Type.Object(
  {
    trial_pl: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('section'),
            Type.Literal('account_item'),
            Type.Literal('segment_1_tag'),
            Type.Literal('segment_2_tag'),
            Type.Literal('segment_3_tag'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      section_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      cost_allocation: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['売上高'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['売上高'],
            }),
          ),
          partners: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [22],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '取引先名（未選択の合計行では「未選択」が入る）',
                    examples: ['freee'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [2592] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。PLの基準額（法人の場合は売上高の合計、個人の場合は収入金額の合計）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          items: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '品目名（未選択の合計行では「未選択」が入る）',
                    examples: ['源泉所得税'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [2592] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。PLの基準額（法人の場合は売上高の合計、個人の場合は収入金額の合計）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          sections: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '部門名（未選択の合計行では「未選択」が入る）',
                    examples: ['開発部門'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [2592] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。PLの基準額（法人の場合は売上高の合計、個人の場合は収入金額の合計）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_1_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [2592] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。PLの基準額（法人の場合は売上高の合計、個人の場合は収入金額の合計）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_2_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [2592] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。PLの基準額（法人の場合は売上高の合計、個人の場合は収入金額の合計）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_3_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [2592] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。PLの基準額（法人の場合は売上高の合計、個人の場合は収入金額の合計）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 売上高、販売管理費など）',
              examples: ['販売管理費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['営業損益'],
            }),
          ),
          opening_balance: Type.Optional(
            Type.Integer({ description: '期首残高（円）', examples: [0] }),
          ),
          debit_amount: Type.Optional(
            Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
          ),
          credit_amount: Type.Optional(
            Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({ description: '期末残高（円）', examples: [2592] }),
          ),
          composition_ratio: Type.Optional(
            Type.Number({
              description:
                '構成比（百分率、%）。PLの基準額（法人の場合は売上高の合計、個人の場合は収入金額の合計）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
              examples: [85],
            }),
          ),
        }),
        {
          description:
            '残高一覧。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 売上高、地代家賃）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialPlResponse' },
)

export type TrialPlResponse = Static<typeof TrialPlResponseSchema>

export const TrialPlTwoYearsResponseSchema = Type.Object(
  {
    trial_pl_two_years: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('section'),
            Type.Literal('account_item'),
            Type.Literal('segment_1_tag'),
            Type.Literal('segment_2_tag'),
            Type.Literal('segment_3_tag'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      section_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      cost_allocation: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['売上高'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['売上高'],
            }),
          ),
          partners: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [22],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '取引先名（未選択の合計行では「未選択」が入る）',
                    examples: ['freee'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          items: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '品目名（未選択の合計行では「未選択」が入る）',
                    examples: ['源泉所得税'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          sections: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '部門名（未選択の合計行では「未選択」が入る）',
                    examples: ['開発部門'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_1_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_2_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_3_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 売上高、販売管理費など）',
              examples: ['販売管理費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['営業損益'],
            }),
          ),
          last_year_closing_balance: Type.Optional(
            Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
          ),
          year_on_year: Type.Optional(
            Type.Number({
              description:
                '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
              examples: [200],
            }),
          ),
        }),
        {
          description:
            '残高一覧。当年度期末残高と前年度期末残高、および前年比を返す。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 売上高、地代家賃）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialPlTwoYearsResponse' },
)

export type TrialPlTwoYearsResponse = Static<typeof TrialPlTwoYearsResponseSchema>

export const TrialPlThreeYearsResponseSchema = Type.Object(
  {
    trial_pl_three_years: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('section'),
            Type.Literal('account_item'),
            Type.Literal('segment_1_tag'),
            Type.Literal('segment_2_tag'),
            Type.Literal('segment_3_tag'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      section_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      cost_allocation: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['売上高'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['売上高'],
            }),
          ),
          partners: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [22],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '取引先名（未選択の合計行では「未選択」が入る）',
                    examples: ['freee'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          items: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '品目名（未選択の合計行では「未選択」が入る）',
                    examples: ['源泉所得税'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          sections: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '部門名（未選択の合計行では「未選択」が入る）',
                    examples: ['開発部門'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_1_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_2_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_3_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 売上高、販売管理費など）',
              examples: ['販売管理費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['営業損益'],
            }),
          ),
          two_years_before_closing_balance: Type.Optional(
            Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
          ),
          last_year_closing_balance: Type.Optional(
            Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
          ),
          year_on_year: Type.Optional(
            Type.Number({
              description:
                '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
              examples: [200],
            }),
          ),
        }),
        {
          description:
            '残高一覧。当年度・前年度・前々年度の期末残高と前年比を返す。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 売上高、地代家賃）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialPlThreeYearsResponse' },
)

export type TrialPlThreeYearsResponse = Static<typeof TrialPlThreeYearsResponseSchema>

export const TrialPlSectionsResponseSchema = Type.Object(
  {
    trial_pl_sections: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      section_ids: Type.String({
        description:
          '比較対象に指定された部門IDの一覧（リクエストで指定したカンマ区切りの文字列がそのまま返る。0 は「部門が未選択の取引」を意味する）',
        examples: [123],
      }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('account_item'),
            Type.Literal('segment_1_tag'),
            Type.Literal('segment_2_tag'),
            Type.Literal('segment_3_tag'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。`balances[].sections[]` の各部門要素配下の `partners` / `items` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n* 部門比較では `section` は指定できない\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      cost_allocation: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['売上高'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['売上高'],
            }),
          ),
          sections: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '部門名（未選択の合計行では「未選択」が入る）',
                    examples: ['開発部門'],
                  }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当該部門の期末残高（円）', examples: [2592] }),
                ),
                partners: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [22],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '取引先名（未選択の合計行では「未選択」が入る）',
                          examples: ['freee'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該部門・取引先の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                items: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '品目名（未選択の合計行では「未選択」が入る）',
                          examples: ['源泉所得税'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該部門・品目の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                segment_1_tags: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                          examples: ['プロジェクトA'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該部門・セグメント1タグの期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                segment_2_tags: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                          examples: ['プロジェクトA'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該部門・セグメント2タグの期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                segment_3_tags: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                          examples: ['プロジェクトA'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該部門・セグメント3タグの期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
              }),
              {
                description:
                  '比較対象に指定した部門ごとの期末残高。`breakdown_display_type` を指定した場合は、各部門要素の配下に内訳配列（`partners` / `items` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags`）が含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 売上高、販売管理費など）',
              examples: ['販売管理費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['営業損益'],
            }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({
              description: '期末残高（円）。比較対象に指定した部門の合計値。',
              examples: [2592],
            }),
          ),
        }),
        {
          description:
            '残高一覧。指定した部門ごとの期末残高を `sections` に並べて比較する。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 売上高、地代家賃）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialPlSectionsResponse' },
)

export type TrialPlSectionsResponse = Static<typeof TrialPlSectionsResponseSchema>

export const TrialPlSegment1TagsResponseSchema = Type.Object(
  {
    trial_pl_segment_1_tags: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      segment_1_tag_ids: Type.String({
        description:
          '比較対象に指定されたセグメント1タグIDの一覧（リクエストで指定したカンマ区切りの文字列がそのまま返る。0 は「セグメント1タグが未選択の取引」を意味する）',
        examples: [123],
      }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('section'),
            Type.Literal('account_item'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。`balances[].segment_1_tags[]` の各セグメント1タグ要素配下の `partners` / `items` / `sections` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      section_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      cost_allocation: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['売上高'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['売上高'],
            }),
          ),
          segment_1_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({
                    description: '当該セグメント1タグの期末残高（円）',
                    examples: [2592],
                  }),
                ),
                partners: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [22],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '取引先名（未選択の合計行では「未選択」が入る）',
                          examples: ['freee'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント1タグ・取引先の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                items: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '品目名（未選択の合計行では「未選択」が入る）',
                          examples: ['源泉所得税'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント1タグ・品目の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                sections: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '部門名（未選択の合計行では「未選択」が入る）',
                          examples: ['開発部門'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント1タグ・部門の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
              }),
              {
                description:
                  '比較対象に指定したセグメント1タグごとの期末残高。`breakdown_display_type` を指定した場合は、各セグメント1タグ要素の配下に内訳配列（`partners` / `items` / `sections`）が含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 売上高、販売管理費など）',
              examples: ['販売管理費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['営業損益'],
            }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({
              description: '期末残高（円）。比較対象に指定したセグメント1タグの合計値。',
              examples: [2592],
            }),
          ),
        }),
        {
          description:
            '残高一覧。指定したセグメント1タグごとの期末残高を `segment_1_tags` に並べて比較する。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 売上高、地代家賃）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialPlSegment_1TagsResponse' },
)

export type TrialPlSegment1TagsResponse = Static<typeof TrialPlSegment1TagsResponseSchema>

export const TrialPlSegment2TagsResponseSchema = Type.Object(
  {
    trial_pl_segment_2_tags: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      segment_2_tag_ids: Type.String({
        description:
          '比較対象に指定されたセグメント2タグIDの一覧（リクエストで指定したカンマ区切りの文字列がそのまま返る。0 は「セグメント2タグが未選択の取引」を意味する）',
        examples: [123],
      }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('section'),
            Type.Literal('account_item'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。`balances[].segment_2_tags[]` の各セグメント2タグ要素配下の `partners` / `items` / `sections` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      section_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      cost_allocation: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['売上高'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['売上高'],
            }),
          ),
          segment_2_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({
                    description: '当該セグメント2タグの期末残高（円）',
                    examples: [2592],
                  }),
                ),
                partners: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [22],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '取引先名（未選択の合計行では「未選択」が入る）',
                          examples: ['freee'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント2タグ・取引先の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                items: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '品目名（未選択の合計行では「未選択」が入る）',
                          examples: ['源泉所得税'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント2タグ・品目の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                sections: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '部門名（未選択の合計行では「未選択」が入る）',
                          examples: ['開発部門'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント2タグ・部門の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
              }),
              {
                description:
                  '比較対象に指定したセグメント2タグごとの期末残高。`breakdown_display_type` を指定した場合は、各セグメント2タグ要素の配下に内訳配列（`partners` / `items` / `sections`）が含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 売上高、販売管理費など）',
              examples: ['販売管理費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['営業損益'],
            }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({
              description: '期末残高（円）。比較対象に指定したセグメント2タグの合計値。',
              examples: [2592],
            }),
          ),
        }),
        {
          description:
            '残高一覧。指定したセグメント2タグごとの期末残高を `segment_2_tags` に並べて比較する。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 売上高、地代家賃）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialPlSegment_2TagsResponse' },
)

export type TrialPlSegment2TagsResponse = Static<typeof TrialPlSegment2TagsResponseSchema>

export const TrialPlSegment3TagsResponseSchema = Type.Object(
  {
    trial_pl_segment_3_tags: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      segment_3_tag_ids: Type.String({
        description:
          '比較対象に指定されたセグメント3タグIDの一覧（リクエストで指定したカンマ区切りの文字列がそのまま返る。0 は「セグメント3タグが未選択の取引」を意味する）',
        examples: [123],
      }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('section'),
            Type.Literal('account_item'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。`balances[].segment_3_tags[]` の各セグメント3タグ要素配下の `partners` / `items` / `sections` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      section_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      cost_allocation: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['売上高'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['売上高'],
            }),
          ),
          segment_3_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({
                    description: '当該セグメント3タグの期末残高（円）',
                    examples: [2592],
                  }),
                ),
                partners: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [22],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '取引先名（未選択の合計行では「未選択」が入る）',
                          examples: ['freee'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント3タグ・取引先の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                items: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '品目名（未選択の合計行では「未選択」が入る）',
                          examples: ['源泉所得税'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント3タグ・品目の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                sections: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '部門名（未選択の合計行では「未選択」が入る）',
                          examples: ['開発部門'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント3タグ・部門の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
              }),
              {
                description:
                  '比較対象に指定したセグメント3タグごとの期末残高。`breakdown_display_type` を指定した場合は、各セグメント3タグ要素の配下に内訳配列（`partners` / `items` / `sections`）が含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 売上高、販売管理費など）',
              examples: ['販売管理費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['営業損益'],
            }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({
              description: '期末残高（円）。比較対象に指定したセグメント3タグの合計値。',
              examples: [2592],
            }),
          ),
        }),
        {
          description:
            '残高一覧。指定したセグメント3タグごとの期末残高を `segment_3_tags` に並べて比較する。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 売上高、地代家賃）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialPlSegment_3TagsResponse' },
)

export type TrialPlSegment3TagsResponse = Static<typeof TrialPlSegment3TagsResponseSchema>

export const TrialCrResponseSchema = Type.Object(
  {
    trial_cr: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('section'),
            Type.Literal('account_item'),
            Type.Literal('segment_1_tag'),
            Type.Literal('segment_2_tag'),
            Type.Literal('segment_3_tag'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      section_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      cost_allocation: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['[製]期首材料棚卸高'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['期首材料棚卸高'],
            }),
          ),
          partners: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [22],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '取引先名（未選択の合計行では「未選択」が入る）',
                    examples: ['freee'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [2592] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。製造原価報告書の基準額（勘定科目カテゴリー「製造原価」の金額。法人・個人共通）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          items: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '品目名（未選択の合計行では「未選択」が入る）',
                    examples: ['源泉所得税'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [2592] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。製造原価報告書の基準額（勘定科目カテゴリー「製造原価」の金額。法人・個人共通）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          sections: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '部門名（未選択の合計行では「未選択」が入る）',
                    examples: ['開発部門'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [2592] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。製造原価報告書の基準額（勘定科目カテゴリー「製造原価」の金額。法人・個人共通）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_1_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [2592] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。製造原価報告書の基準額（勘定科目カテゴリー「製造原価」の金額。法人・個人共通）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_2_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [2592] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。製造原価報告書の基準額（勘定科目カテゴリー「製造原価」の金額。法人・個人共通）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_3_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                opening_balance: Type.Optional(
                  Type.Integer({ description: '期首残高（円）', examples: [0] }),
                ),
                debit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
                ),
                credit_amount: Type.Optional(
                  Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '期末残高（円）', examples: [2592] }),
                ),
                composition_ratio: Type.Optional(
                  Type.Number({
                    description:
                      '構成比（百分率、%）。製造原価報告書の基準額（勘定科目カテゴリー「製造原価」の金額。法人・個人共通）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                    examples: [85],
                  }),
                ),
              }),
              {
                description:
                  'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 材料費、労務費、総製造費用 など）',
              examples: ['材料費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['材料費'],
            }),
          ),
          opening_balance: Type.Optional(
            Type.Integer({ description: '期首残高（円）', examples: [0] }),
          ),
          debit_amount: Type.Optional(
            Type.Integer({ description: '期間中の借方金額（円）', examples: [0] }),
          ),
          credit_amount: Type.Optional(
            Type.Integer({ description: '期間中の貸方金額（円）', examples: [2592] }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({ description: '期末残高（円）', examples: [2592] }),
          ),
          composition_ratio: Type.Optional(
            Type.Number({
              description:
                '構成比（百分率、%）。製造原価報告書の基準額（勘定科目カテゴリー「製造原価」の金額。法人・個人共通）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
              examples: [85],
            }),
          ),
        }),
        {
          description:
            '残高一覧。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: [製]期首材料棚卸高、[製]給料手当）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialCrResponse' },
)

export type TrialCrResponse = Static<typeof TrialCrResponseSchema>

export const TrialCrTwoYearsResponseSchema = Type.Object(
  {
    trial_cr_two_years: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('section'),
            Type.Literal('account_item'),
            Type.Literal('segment_1_tag'),
            Type.Literal('segment_2_tag'),
            Type.Literal('segment_3_tag'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      section_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      cost_allocation: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['[製]期首材料棚卸高'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['期首材料棚卸高'],
            }),
          ),
          partners: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [22],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '取引先名（未選択の合計行では「未選択」が入る）',
                    examples: ['freee'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          items: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '品目名（未選択の合計行では「未選択」が入る）',
                    examples: ['源泉所得税'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          sections: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '部門名（未選択の合計行では「未選択」が入る）',
                    examples: ['開発部門'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_1_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_2_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_3_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 材料費、労務費、総製造費用 など）',
              examples: ['材料費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['材料費'],
            }),
          ),
          last_year_closing_balance: Type.Optional(
            Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
          ),
          year_on_year: Type.Optional(
            Type.Number({
              description:
                '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
              examples: [200],
            }),
          ),
        }),
        {
          description:
            '残高一覧。当年度期末残高と前年度期末残高、および前年比を返す。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: [製]期首材料棚卸高、[製]給料手当）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialCrTwoYearsResponse' },
)

export type TrialCrTwoYearsResponse = Static<typeof TrialCrTwoYearsResponseSchema>

export const TrialCrThreeYearsResponseSchema = Type.Object(
  {
    trial_cr_three_years: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('section'),
            Type.Literal('account_item'),
            Type.Literal('segment_1_tag'),
            Type.Literal('segment_2_tag'),
            Type.Literal('segment_3_tag'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      section_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      cost_allocation: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['[製]期首材料棚卸高'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['期首材料棚卸高'],
            }),
          ),
          partners: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [22],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '取引先名（未選択の合計行では「未選択」が入る）',
                    examples: ['freee'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          items: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '品目名（未選択の合計行では「未選択」が入る）',
                    examples: ['源泉所得税'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          sections: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '部門名（未選択の合計行では「未選択」が入る）',
                    examples: ['開発部門'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_1_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_2_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          segment_3_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                two_years_before_closing_balance: Type.Optional(
                  Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
                ),
                last_year_closing_balance: Type.Optional(
                  Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
                ),
                year_on_year: Type.Optional(
                  Type.Number({
                    description:
                      '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                    examples: [200],
                  }),
                ),
              }),
              {
                description:
                  'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 材料費、労務費、総製造費用 など）',
              examples: ['材料費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['材料費'],
            }),
          ),
          two_years_before_closing_balance: Type.Optional(
            Type.Integer({ description: '前々年度期末残高（円）', examples: [0] }),
          ),
          last_year_closing_balance: Type.Optional(
            Type.Integer({ description: '前年度期末残高（円）', examples: [0] }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({ description: '当年度期末残高（円）', examples: [2592] }),
          ),
          year_on_year: Type.Optional(
            Type.Number({
              description:
                '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
              examples: [200],
            }),
          ),
        }),
        {
          description:
            '残高一覧。当年度・前年度・前々年度の期末残高と前年比を返す。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: [製]期首材料棚卸高、[製]給料手当）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialCrThreeYearsResponse' },
)

export type TrialCrThreeYearsResponse = Static<typeof TrialCrThreeYearsResponseSchema>

export const TrialCrSectionsResponseSchema = Type.Object(
  {
    trial_cr_sections: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      section_ids: Type.String({
        description:
          '比較対象に指定された部門IDの一覧（リクエストで指定したカンマ区切りの文字列がそのまま返る。0 は「部門が未選択の取引」を意味する）',
        examples: [123],
      }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('account_item'),
            Type.Literal('segment_1_tag'),
            Type.Literal('segment_2_tag'),
            Type.Literal('segment_3_tag'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。`balances[].sections[]` の各部門要素配下の `partners` / `items` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n* 部門比較では `section` は指定できない\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      cost_allocation: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['[製]期首材料棚卸高'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['期首材料棚卸高'],
            }),
          ),
          sections: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: '部門名（未選択の合計行では「未選択」が入る）',
                    examples: ['開発部門'],
                  }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({ description: '当該部門の期末残高（円）', examples: [2592] }),
                ),
                partners: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [22],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '取引先名（未選択の合計行では「未選択」が入る）',
                          examples: ['freee'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該部門・取引先の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                items: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '品目名（未選択の合計行では「未選択」が入る）',
                          examples: ['源泉所得税'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該部門・品目の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                segment_1_tags: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                          examples: ['プロジェクトA'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該部門・セグメント1タグの期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                segment_2_tags: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                          examples: ['プロジェクトA'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該部門・セグメント2タグの期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                segment_3_tags: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                          examples: ['プロジェクトA'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該部門・セグメント3タグの期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
              }),
              {
                description:
                  '比較対象に指定した部門ごとの期末残高。`breakdown_display_type` を指定した場合は、各部門要素の配下に内訳配列（`partners` / `items` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags`）が含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 材料費、労務費、総製造費用 など）',
              examples: ['材料費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['材料費'],
            }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({
              description: '期末残高（円）。比較対象に指定した部門の合計値。',
              examples: [2592],
            }),
          ),
        }),
        {
          description:
            '残高一覧。指定した部門ごとの期末残高を `sections` に並べて比較する。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: [製]期首材料棚卸高、[製]給料手当）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialCrSectionsResponse' },
)

export type TrialCrSectionsResponse = Static<typeof TrialCrSectionsResponseSchema>

export const TrialCrSegment1TagsResponseSchema = Type.Object(
  {
    trial_cr_segment_1_tags: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      segment_1_tag_ids: Type.String({
        description:
          '比較対象に指定されたセグメント1タグIDの一覧（リクエストで指定したカンマ区切りの文字列がそのまま返る。0 は「セグメント1タグが未選択の取引」を意味する）',
        examples: [123],
      }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('section'),
            Type.Literal('account_item'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。`balances[].segment_1_tags[]` の各セグメント1タグ要素配下の `partners` / `items` / `sections` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      section_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      cost_allocation: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['[製]期首材料棚卸高'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['期首材料棚卸高'],
            }),
          ),
          segment_1_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({
                    description: '当該セグメント1タグの期末残高（円）',
                    examples: [2592],
                  }),
                ),
                partners: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [22],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '取引先名（未選択の合計行では「未選択」が入る）',
                          examples: ['freee'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント1タグ・取引先の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                items: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '品目名（未選択の合計行では「未選択」が入る）',
                          examples: ['源泉所得税'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント1タグ・品目の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                sections: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '部門名（未選択の合計行では「未選択」が入る）',
                          examples: ['開発部門'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント1タグ・部門の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
              }),
              {
                description:
                  '比較対象に指定したセグメント1タグごとの期末残高。`breakdown_display_type` を指定した場合は、各セグメント1タグ要素の配下に内訳配列（`partners` / `items` / `sections`）が含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 材料費、労務費、総製造費用 など）',
              examples: ['材料費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['材料費'],
            }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({
              description: '期末残高（円）。比較対象に指定したセグメント1タグの合計値。',
              examples: [2592],
            }),
          ),
        }),
        {
          description:
            '残高一覧。指定したセグメント1タグごとの期末残高を `segment_1_tags` に並べて比較する。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: [製]期首材料棚卸高、[製]給料手当）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialCrSegment_1TagsResponse' },
)

export type TrialCrSegment1TagsResponse = Static<typeof TrialCrSegment1TagsResponseSchema>

export const TrialCrSegment2TagsResponseSchema = Type.Object(
  {
    trial_cr_segment_2_tags: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      segment_2_tag_ids: Type.String({
        description:
          '比較対象に指定されたセグメント2タグIDの一覧（リクエストで指定したカンマ区切りの文字列がそのまま返る。0 は「セグメント2タグが未選択の取引」を意味する）',
        examples: [123],
      }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('section'),
            Type.Literal('account_item'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。`balances[].segment_2_tags[]` の各セグメント2タグ要素配下の `partners` / `items` / `sections` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      section_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      cost_allocation: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['[製]期首材料棚卸高'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['期首材料棚卸高'],
            }),
          ),
          segment_2_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({
                    description: '当該セグメント2タグの期末残高（円）',
                    examples: [2592],
                  }),
                ),
                partners: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [22],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '取引先名（未選択の合計行では「未選択」が入る）',
                          examples: ['freee'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント2タグ・取引先の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                items: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '品目名（未選択の合計行では「未選択」が入る）',
                          examples: ['源泉所得税'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント2タグ・品目の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                sections: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '部門名（未選択の合計行では「未選択」が入る）',
                          examples: ['開発部門'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント2タグ・部門の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
              }),
              {
                description:
                  '比較対象に指定したセグメント2タグごとの期末残高。`breakdown_display_type` を指定した場合は、各セグメント2タグ要素の配下に内訳配列（`partners` / `items` / `sections`）が含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 材料費、労務費、総製造費用 など）',
              examples: ['材料費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['材料費'],
            }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({
              description: '期末残高（円）。比較対象に指定したセグメント2タグの合計値。',
              examples: [2592],
            }),
          ),
        }),
        {
          description:
            '残高一覧。指定したセグメント2タグごとの期末残高を `segment_2_tags` に並べて比較する。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: [製]期首材料棚卸高、[製]給料手当）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialCrSegment_2TagsResponse' },
)

export type TrialCrSegment2TagsResponse = Static<typeof TrialCrSegment2TagsResponseSchema>

export const TrialCrSegment3TagsResponseSchema = Type.Object(
  {
    trial_cr_segment_3_tags: Type.Object({
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      segment_3_tag_ids: Type.String({
        description:
          '比較対象に指定されたセグメント3タグIDの一覧（リクエストで指定したカンマ区切りの文字列がそのまま返る。0 は「セグメント3タグが未選択の取引」を意味する）',
        examples: [123],
      }),
      fiscal_year: Type.Optional(
        Type.Integer({
          description:
            '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
          examples: [2019],
        }),
      ),
      start_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [1],
        }),
      ),
      end_month: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 12,
          description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
          examples: [12],
        }),
      ),
      start_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-01-01'],
        }),
      ),
      end_date: Type.Optional(
        Type.String({
          description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
          examples: ['2019-12-31'],
        }),
      ),
      account_item_display_type: Type.Optional(
        Type.Union([Type.Literal('account_item'), Type.Literal('group')], {
          description:
            '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
          examples: ['account_item'],
        }),
      ),
      breakdown_display_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('partner'),
            Type.Literal('item'),
            Type.Literal('section'),
            Type.Literal('account_item'),
          ],
          {
            description:
              '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。`balances[].segment_3_tags[]` の各セグメント3タグ要素配下の `partners` / `items` / `sections` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
            examples: ['partner'],
          },
        ),
      ),
      partner_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
          examples: [1],
        }),
      ),
      partner_code: Type.Optional(
        Type.String({
          description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
          examples: ['code001'],
        }),
      ),
      item_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      section_id: Type.Optional(
        Type.Integer({
          minimum: 0,
          description:
            '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
          examples: [1],
        }),
      ),
      adjustment: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      cost_allocation: Type.Optional(
        Type.Union([Type.Literal('only'), Type.Literal('without')], {
          description:
            '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
          examples: ['only'],
        }),
      ),
      approval_flow_status: Type.Optional(
        Type.Union([Type.Literal('without_in_progress'), Type.Literal('all')], {
          description:
            '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
          examples: ['without_in_progress'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          description: 'レスポンスを生成した日時(ISO 8601, JST)',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
      ),
      balances: Type.Array(
        Type.Object({
          account_item_id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
              examples: [192],
            }),
          ),
          account_item_name: Type.Optional(
            Type.String({
              description: '勘定科目名。勘定科目行の場合のみ含まれる。',
              examples: ['[製]期首材料棚卸高'],
            }),
          ),
          account_group_name: Type.Optional(
            Type.String({
              description:
                '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
              examples: ['期首材料棚卸高'],
            }),
          ),
          segment_3_tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({
                  minimum: 0,
                  description:
                    'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                  examples: [1],
                }),
                name: Type.Optional(
                  Type.String({
                    description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                    examples: ['プロジェクトA'],
                  }),
                ),
                closing_balance: Type.Optional(
                  Type.Integer({
                    description: '当該セグメント3タグの期末残高（円）',
                    examples: [2592],
                  }),
                ),
                partners: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [22],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '取引先名（未選択の合計行では「未選択」が入る）',
                          examples: ['freee'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント3タグ・取引先の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                items: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '品目名（未選択の合計行では「未選択」が入る）',
                          examples: ['源泉所得税'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント3タグ・品目の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
                sections: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer({
                        minimum: 0,
                        description:
                          '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                        examples: [1],
                      }),
                      name: Type.Optional(
                        Type.String({
                          description: '部門名（未選択の合計行では「未選択」が入る）',
                          examples: ['開発部門'],
                        }),
                      ),
                      closing_balance: Type.Optional(
                        Type.Integer({
                          description: '当該セグメント3タグ・部門の期末残高（円）',
                          examples: [2592],
                        }),
                      ),
                    }),
                    {
                      description:
                        '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                    },
                  ),
                ),
              }),
              {
                description:
                  '比較対象に指定したセグメント3タグごとの期末残高。`breakdown_display_type` を指定した場合は、各セグメント3タグ要素の配下に内訳配列（`partners` / `items` / `sections`）が含まれる。',
              },
            ),
          ),
          account_category_name: Type.Optional(
            Type.String({
              description: '勘定科目カテゴリー名（例: 材料費、労務費、総製造費用 など）',
              examples: ['材料費'],
            }),
          ),
          total_line: Type.Optional(
            Type.Boolean({
              description:
                '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
              examples: [true],
            }),
          ),
          hierarchy_level: Type.Optional(
            Type.Integer({
              description: '階層レベル（1が最上位。値が大きいほど深い階層）',
              examples: [3],
            }),
          ),
          parent_account_category_name: Type.Optional(
            Type.String({
              description:
                '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
              examples: ['材料費'],
            }),
          ),
          closing_balance: Type.Optional(
            Type.Integer({
              description: '期末残高（円）。比較対象に指定したセグメント3タグの合計値。',
              examples: [2592],
            }),
          ),
        }),
        {
          description:
            '残高一覧。指定したセグメント3タグごとの期末残高を `segment_3_tags` に並べて比較する。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: [製]期首材料棚卸高、[製]給料手当）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
        },
      ),
    }),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
      examples: [true],
    }),
    up_to_date_reasons: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Union(
            [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
            {
              description:
                '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
              examples: ['depreciation_creating'],
            },
          ),
          message: Type.String({
            description: '集計が最新でない理由',
            examples: [
              '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
            ],
          }),
        }),
        {
          description:
            '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
        },
      ),
    ),
  },
  { ref: 'trialCrSegment_3TagsResponse' },
)

export type TrialCrSegment3TagsResponse = Static<typeof TrialCrSegment3TagsResponseSchema>

export const SectionParamsSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      description: '事業所ID。部門を作成・更新する対象の事業所を指定します。',
      examples: [1],
    }),
    name: Type.String({
      maxLength: 30,
      description:
        '部門名 (30文字以内)。事業所内で重複できません。既に同名の部門が存在する場合は 400 エラーになります。',
      examples: ['開発部門'],
    }),
    long_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            '部門の正式名称 (255文字以内)。作成時に省略した場合は未設定（null）になります。更新時に省略した場合は現在の値を維持し、null を指定した場合は未設定に更新します。',
          examples: ['開発本部'],
        }),
        Type.Null(),
      ]),
    ),
    shortcut1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 20,
          description:
            'ショートカット1 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
          examples: ['DEVELOPER'],
        }),
        Type.Null(),
      ]),
    ),
    shortcut2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 20,
          description:
            'ショートカット2 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
          examples: ['123'],
        }),
        Type.Null(),
      ]),
    ),
    code: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9a-zA-Z_-]+$',
          maxLength: 20,
          description:
            '部門コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内で重複できません。事業所の設定で部門コードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても無視されます。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
          examples: ['code001'],
        }),
        Type.Null(),
      ]),
    ),
    parent_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '親部門ID。部門階層を利用できるプランでのみ反映されます。更新時に省略した場合は現在の親子関係を維持し、null を指定した場合は親部門との関係を解除します。',
          examples: [101],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'sectionParams' },
)

export type SectionParams = Static<typeof SectionParamsSchema>

export const SectionSchema = Type.Object(
  {
    id: Type.Integer({
      minimum: 1,
      description:
        '部門ID。部門の取得・更新・削除APIのパスパラメータや、取引作成時の明細（details）の section_id に指定します。',
      examples: [101],
    }),
    name: Type.String({
      maxLength: 30,
      description: '部門名 (30文字以内)。事業所内で重複しません。',
      examples: ['開発部門'],
    }),
    available: Type.Boolean({
      description:
        '部門の使用設定（true: 使用する、false: 使用しない）。\n<br>\n<ul>\n  <li>\n    本APIで部門を作成した場合は true になります。\n  </li>\n  <li>\n    false にする場合はWeb画面から変更できます。\n  </li>\n  <li>\n    true の場合、Web画面での取引登録時などに入力候補として表示されます。\n  </li>\n  <li>\n    false の場合、部門自体は削除せず、Web画面での取引登録時などに入力候補として表示されません。ただし取引（収入・支出）の作成APIなどでは、false の部門もパラメータに指定できます。\n  </li>\n</ul>',
      examples: [true],
    }),
    long_name: Type.Union([
      Type.String({
        maxLength: 255,
        description: '部門の正式名称 (255文字以内)。未設定の場合は null が返ります。',
        examples: ['開発部門'],
      }),
      Type.Null(),
    ]),
    company_id: Type.Integer({ minimum: 1, description: '部門が属する事業所ID', examples: [1] }),
    shortcut1: Type.Union([
      Type.String({
        maxLength: 20,
        description:
          'ショートカット1 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。未設定の場合は null が返ります。',
        examples: ['DEVELOPER'],
      }),
      Type.Null(),
    ]),
    shortcut2: Type.Union([
      Type.String({
        maxLength: 20,
        description:
          'ショートカット2 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。未設定の場合は null が返ります。',
        examples: ['123'],
      }),
      Type.Null(),
    ]),
    code: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9a-zA-Z_-]+$',
          maxLength: 20,
          description:
            '部門コード (20文字以内)。事業所の設定で部門コードを使用する設定にしている場合のみレスポンスに含まれます（設定が無効の場合は code キー自体が返りません）。部門コードが未設定の場合は null が返ります。',
          examples: ['code001'],
        }),
        Type.Null(),
      ]),
    ),
    indent_count: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          '<a target="_blank" href="https://support.freee.co.jp/hc/ja/articles/209093566">部門階層</a>の深さ。最上位の部門は 0 です。部門階層を利用できるプランの場合のみレスポンスに含まれます。',
        examples: [0],
      }),
    ),
    parent_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '<a target="_blank" href="https://support.freee.co.jp/hc/ja/articles/209093566">親部門ID</a>。最上位の部門では null が返ります。部門階層を利用できるプランの場合のみレスポンスに含まれます。',
          examples: [100],
        }),
        Type.Null(),
      ]),
    ),
    update_date: Type.Optional(
      Type.String({
        description:
          '部門の最終更新日 (yyyy-mm-dd, JST)。部門一覧の取得APIでのみレスポンスに含まれ、start_update_date / end_update_date による絞り込みの対象です。',
        examples: ['2024-01-15'],
      }),
    ),
  },
  { ref: 'section' },
)

export type Section = Static<typeof SectionSchema>

export const SectionResponseSchema = Type.Object(
  { section: SectionSchema },
  { ref: 'sectionResponse', description: '部門の取得・作成・更新結果' },
)

export type SectionResponse = Static<typeof SectionResponseSchema>

export const DealCreateResponseSchema = Type.Object(
  {
    deal: Type.Object({
      id: Type.Integer({ minimum: 1, description: '取引ID', examples: [101] }),
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      issue_date: Type.String({ description: '発生日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
      due_date: Type.Optional(
        Type.Union([
          Type.String({
            description: '支払期日 (yyyy-mm-dd)。支払期日が設定されていない場合はnullを返します。',
            examples: ['2019-12-17'],
          }),
          Type.Null(),
        ]),
      ),
      amount: Type.Integer({
        minimum: -9223372036854776000,
        maximum: 9223372036854776000,
        description: '金額（円・税込）',
        examples: [5250],
      }),
      due_amount: Type.Optional(
        Type.Integer({
          description: '支払残額（円）。決済が完了している場合は0を返します。',
          examples: [0],
        }),
      ),
      type: Type.Optional(
        Type.Union([Type.Literal('income'), Type.Literal('expense')], {
          description: '収支区分 (収入: income, 支出: expense)',
          examples: ['expense'],
        }),
      ),
      partner_id: Type.Union([
        Type.Integer({
          minimum: 1,
          description: '取引先ID。取引先が設定されていない場合はnullを返します。',
          examples: [201],
        }),
        Type.Null(),
      ]),
      partner_code: Type.Optional(
        Type.Union([
          Type.String({
            description:
              '取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
            examples: ['code001'],
          }),
          Type.Null(),
        ]),
      ),
      ref_number: Type.Optional(
        Type.Union([
          Type.String({
            description: '管理番号。設定されていない場合はnullを返します。',
            examples: ['123-456'],
          }),
          Type.Null(),
        ]),
      ),
      status: Type.Union([Type.Literal('unsettled'), Type.Literal('settled')], {
        description: '決済状況 (未決済: unsettled, 完了: settled)',
        examples: ['settled'],
      }),
      deal_origin_name: Type.Optional(
        Type.String({
          description:
            '取引の登録元の表示名（例: 手動, freee請求書, 自動で経理, 経費精算）。登録元の機能・連携アプリによって値が異なります。',
          examples: ['手動'],
        }),
      ),
      details: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Integer({
              minimum: 1,
              description:
                '取引行ID。取引の更新（PUT /api/1/deals/{id}）で既存の明細行を指定する際に使用します。',
              examples: [11],
            }),
            account_item_id: Type.Integer({
              minimum: 1,
              description: '勘定科目ID',
              examples: [803],
            }),
            account_item_code: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    '勘定科目コード。事業所の設定で勘定科目コードの利用が無効の場合はnullを返します。',
                  examples: ['code001'],
                }),
                Type.Null(),
              ]),
            ),
            tax_code: Type.Integer({
              minimum: 0,
              maximum: 2147483647,
              description: '税区分コード',
              examples: [2],
            }),
            partner_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  description: '取引先ID。取引先が設定されていない場合はnullを返します。',
                  examples: [201],
                }),
                Type.Null(),
              ]),
            ),
            partner_code: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    '取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
                  examples: ['code001'],
                }),
                Type.Null(),
              ]),
            ),
            item_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  description: '品目ID。品目が設定されていない場合はnullを返します。',
                  examples: [501],
                }),
                Type.Null(),
              ]),
            ),
            item_code: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    '品目コード。事業所の設定で品目コードの利用が無効の場合、または品目が設定されていない場合はnullを返します。',
                  examples: ['code001'],
                }),
                Type.Null(),
              ]),
            ),
            section_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  description: '部門ID。部門が設定されていない場合はnullを返します。',
                  examples: [1],
                }),
                Type.Null(),
              ]),
            ),
            section_code: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    '部門コード。事業所の設定で部門コードの利用が無効の場合、または部門が設定されていない場合はnullを返します。',
                  examples: ['code001'],
                }),
                Type.Null(),
              ]),
            ),
            tag_ids: Type.Optional(
              Type.Array(Type.Integer({ minimum: 1 }), {
                description: 'メモタグID',
                examples: [[1, 2, 3]],
              }),
            ),
            segment_1_tag_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  description:
                    'セグメント１タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント１タグが設定されていない場合はnullを返します。',
                  examples: [1],
                }),
                Type.Null(),
              ]),
            ),
            segment_1_tag_code: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'セグメント１タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント１タグが設定されていない場合はnullを返します。',
                  examples: ['code001'],
                }),
                Type.Null(),
              ]),
            ),
            segment_2_tag_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  description:
                    'セグメント２タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント２タグが設定されていない場合はnullを返します。',
                  examples: [1],
                }),
                Type.Null(),
              ]),
            ),
            segment_2_tag_code: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'セグメント２タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント２タグが設定されていない場合はnullを返します。',
                  examples: ['code001'],
                }),
                Type.Null(),
              ]),
            ),
            segment_3_tag_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  description:
                    'セグメント３タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント３タグが設定されていない場合はnullを返します。',
                  examples: [1],
                }),
                Type.Null(),
              ]),
            ),
            segment_3_tag_code: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'セグメント３タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント３タグが設定されていない場合はnullを返します。',
                  examples: ['code001'],
                }),
                Type.Null(),
              ]),
            ),
            amount: Type.Integer({
              minimum: -9223372036854776000,
              maximum: 9223372036854776000,
              description: '取引金額（円・税込）',
              examples: [5250],
            }),
            vat: Type.Integer({ description: '消費税額（円）', examples: [250] }),
            description: Type.Optional(
              Type.Union([Type.String({ description: '備考', examples: ['備考'] }), Type.Null()]),
            ),
            entry_side: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
              description: '貸借（貸方: credit, 借方: debit）',
              examples: ['debit'],
            }),
          }),
          { description: '取引の明細行' },
        ),
      ),
      payments: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Integer({
              minimum: 1,
              description:
                '支払行ID。支払行の更新（PUT /api/1/deals/{id}/payments/{payment_id}）・削除（DELETE /api/1/deals/{id}/payments/{payment_id}）のpayment_idに指定します。支払行の更新後は決済行が再集計されるため、IDやタグが変わることがあります。',
              examples: [202],
            }),
            date: Type.String({ description: '支払日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
            from_walletable_type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('bank_account'),
                  Type.Literal('credit_card'),
                  Type.Literal('wallet'),
                  Type.Literal('private_account_item'),
                ],
                {
                  description:
                    '口座区分 (銀行口座: bank_account, クレジットカード: credit_card, 現金: wallet, プライベート資金: private_account_item)。後から決済した場合の支払手数料行はprivate_account_itemで出力されます。',
                  examples: ['bank_account'],
                },
              ),
            ),
            from_walletable_id: Type.Optional(
              Type.Integer({
                minimum: 1,
                description:
                  '口座ID（from_walletable_typeがprivate_account_itemの場合は勘定科目ID）',
                examples: [103],
              }),
            ),
            amount: Type.Integer({
              minimum: -9223372036854776000,
              maximum: 9223372036854776000,
              description: '支払金額（円）',
              examples: [5250],
            }),
            partner_id: Type.Integer({
              description: '取引先ID。取引先が設定されていない場合は0を返します。',
              examples: [201],
            }),
            partner_code: Type.Union([
              Type.String({
                description:
                  '取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
                examples: ['code001'],
              }),
              Type.Null(),
            ]),
            item_id: Type.Union([
              Type.Integer({
                minimum: 1,
                description: '品目ID。品目が設定されていない場合はnullを返します。',
                examples: [501],
              }),
              Type.Null(),
            ]),
            item_code: Type.Union([
              Type.String({
                description:
                  '品目コード。事業所の設定で品目コードの利用が無効の場合、または品目が設定されていない場合はnullを返します。',
                examples: ['code001'],
              }),
              Type.Null(),
            ]),
            section_id: Type.Union([
              Type.Integer({
                minimum: 1,
                description: '部門ID。部門が設定されていない場合はnullを返します。',
                examples: [1],
              }),
              Type.Null(),
            ]),
            section_code: Type.Union([
              Type.String({
                description:
                  '部門コード。事業所の設定で部門コードの利用が無効の場合、または部門が設定されていない場合はnullを返します。',
                examples: ['code001'],
              }),
              Type.Null(),
            ]),
            tag_ids: Type.Array(Type.Integer({ minimum: 1 }), {
              description: 'メモタグID',
              examples: [[1, 2, 3]],
            }),
            segment_1_tag_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  description:
                    'セグメント１タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント１タグが設定されていない場合はnullを返します。',
                  examples: [1],
                }),
                Type.Null(),
              ]),
            ),
            segment_1_tag_code: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'セグメント１タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント１タグが設定されていない場合はnullを返します。',
                  examples: ['code001'],
                }),
                Type.Null(),
              ]),
            ),
            segment_2_tag_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  description:
                    'セグメント２タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント２タグが設定されていない場合はnullを返します。',
                  examples: [1],
                }),
                Type.Null(),
              ]),
            ),
            segment_2_tag_code: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'セグメント２タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント２タグが設定されていない場合はnullを返します。',
                  examples: ['code001'],
                }),
                Type.Null(),
              ]),
            ),
            segment_3_tag_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  description:
                    'セグメント３タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント３タグが設定されていない場合はnullを返します。',
                  examples: [1],
                }),
                Type.Null(),
              ]),
            ),
            segment_3_tag_code: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'セグメント３タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント３タグが設定されていない場合はnullを返します。',
                  examples: ['code001'],
                }),
                Type.Null(),
              ]),
            ),
          }),
          {
            description:
              '取引の支払行。支払行が存在しない場合、キー自体がレスポンスに含まれません。決済行単位の配列のため、1回の決済でも口座タグの組合せによって複数の要素に分かれることがあります。各行のタグは口座タグ設定に基づくサーバー決定値のため、detailsのタグと一致しないことがあります。+更新による決済行は含まれず、renewsに出力されます。',
          },
        ),
      ),
      receipts: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Integer({
              minimum: 1,
              description: 'ファイルボックス（証憑ファイル）ID',
              examples: [1],
            }),
            status: Type.Union(
              [Type.Literal('confirmed'), Type.Literal('deleted'), Type.Literal('ignored')],
              {
                description: 'ステータス（confirmed: 確認済み, deleted: 削除済み, ignored: 無視）',
                examples: ['confirmed'],
              },
            ),
            description: Type.Optional(
              Type.Union([
                Type.String({ description: 'メモ', examples: ['タクシー利用'] }),
                Type.Null(),
              ]),
            ),
            mime_type: Type.String({
              description: 'ファイルのMIMEタイプ（例：image/png, image/jpeg, application/pdf）',
              examples: ['image/png'],
            }),
            issue_date: Type.Optional(
              Type.Union([
                Type.String({
                  description: '発生日 (yyyy-mm-dd)。設定されていない場合はnullを返します。',
                  examples: ['2019-12-17'],
                }),
                Type.Null(),
              ]),
            ),
            origin: Type.Union(
              [
                Type.Literal('unknown'),
                Type.Literal('web'),
                Type.Literal('mobile_camera'),
                Type.Literal('mobile_album'),
                Type.Literal('scansnap'),
                Type.Literal('scannable'),
                Type.Literal('dropbox'),
                Type.Literal('mail'),
                Type.Literal('safety_contact_file'),
                Type.Literal('public_api'),
              ],
              { description: 'アップロード元種別', examples: ['public_api'] },
            ),
            qualified_invoice: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('qualified'),
                    Type.Literal('not_qualified'),
                    Type.Literal('unselected'),
                  ],
                  {
                    description:
                      '適格請求書等（qualified: 該当する、not_qualified: 該当しない、unselected: 未選択、null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）',
                    examples: ['qualified'],
                  },
                ),
                Type.Null(),
              ]),
            ),
            invoice_registration_number: Type.Optional(
              Type.Union([
                Type.String({
                  pattern: '^T[1-9][0-9]{12}$',
                  minLength: 14,
                  maxLength: 14,
                  description:
                    'インボイス制度適格請求書発行事業者登録番号（null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
                  examples: ['T1000000000001'],
                }),
                Type.Null(),
              ]),
            ),
            document_type: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('receipt'),
                    Type.Literal('invoice'),
                    Type.Literal('other'),
                    Type.Literal('receipt_and_invoice'),
                    Type.Literal('contract'),
                  ],
                  {
                    description:
                      '書類の種類（receipt: 領収書、invoice: 請求書、other: その他、receipt_and_invoice: 領収書・請求書（旧区分）、contract: 契約書（旧区分）、null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）。receipt_and_invoiceとcontractは2023年6月に廃止された旧区分で、旧区分のまま保存されている既存ファイルでのみ返ります。',
                    examples: ['receipt'],
                  },
                ),
                Type.Null(),
              ]),
            ),
            created_at: Type.String({
              description: 'アップロード日時（ISO8601形式）',
              examples: ['2019-12-17T18:30:24+09:00'],
            }),
            file_src: Type.String({
              description:
                'ファイルのダウンロードURL（freeeにログインした状態でのみ閲覧可能です。）\n<br>\n<br>\nfile_srcは廃止予定の属性になります。<br>\nfile_srcに替わり、ファイルボックス（証憑ファイル）のダウンロード APIをご利用ください。<br>\nファイルボックス（証憑ファイル）のダウンロードAPIを利用することで、以下のようになります。\n<ul>\n  <li>アプリケーション利用者はfreee APIアプリケーションにログインしていれば、証憑ダウンロード毎にfreeeに改めてログインすることなくファイルが参照できるようになります。</li>\n</ul>',
              examples: ['https://www.freee.co.jp/api/p/receipts/revisions/1234xxxxx/download'],
              deprecated: true,
            }),
            user: Type.Union([
              Type.Object(
                {
                  id: Type.Integer({ minimum: 1, description: 'ユーザーID', examples: [1] }),
                  email: Type.String({
                    description: 'メールアドレス',
                    examples: ['contact@example.com'],
                  }),
                  display_name: Type.Optional(
                    Type.Union([
                      Type.String({ description: '表示名', examples: ['フリー太郎'] }),
                      Type.Null(),
                    ]),
                  ),
                },
                { description: 'ファイルをアップロードしたユーザー' },
              ),
              Type.Null(),
            ]),
            receipt_metadatum: Type.Optional(
              Type.Object(
                {
                  partner_name: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 255,
                        description: '発行元',
                        examples: ['freeeパートナー'],
                      }),
                      Type.Null(),
                    ]),
                  ),
                  issue_date: Type.Optional(
                    Type.Union([
                      Type.String({ description: '発行日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
                      Type.Null(),
                    ]),
                  ),
                  amount: Type.Optional(
                    Type.Union([
                      Type.Integer({
                        minimum: -9223372036854776000,
                        maximum: 9223372036854776000,
                        description: '金額（円）',
                        examples: [5250],
                      }),
                      Type.Null(),
                    ]),
                  ),
                },
                {
                  description:
                    '電子帳簿保存法の検索要件に対応するメタデータ（発行元・発行日・金額）。電子帳簿保存法対応ファイルボックスの対象ファイルでメタデータが存在する場合のみレスポンスに含まれます。',
                },
              ),
            ),
          }),
          { description: '取引に添付されたファイルボックス（証憑ファイル）' },
        ),
      ),
    }),
  },
  { ref: 'dealCreateResponse' },
)

export type DealCreateResponse = Static<typeof DealCreateResponseSchema>

export const DealSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, description: '取引ID', examples: [101] }),
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    issue_date: Type.String({ description: '発生日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    due_date: Type.Optional(
      Type.Union([
        Type.String({
          description: '支払期日 (yyyy-mm-dd)。支払期日が設定されていない場合はnullを返します。',
          examples: ['2019-12-17'],
        }),
        Type.Null(),
      ]),
    ),
    amount: Type.Integer({
      minimum: -9223372036854776000,
      maximum: 9223372036854776000,
      description: '金額（円・税込）',
      examples: [5250],
    }),
    due_amount: Type.Optional(
      Type.Integer({
        description: '支払残額（円）。決済が完了している場合は0を返します。',
        examples: [0],
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('income'), Type.Literal('expense')], {
        description: '収支区分 (収入: income, 支出: expense)',
        examples: ['expense'],
      }),
    ),
    partner_id: Type.Union([
      Type.Integer({
        description: '取引先ID。取引先が設定されていない場合はnullを返します。',
        examples: [201],
      }),
      Type.Null(),
    ]),
    partner_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
          examples: ['code001'],
        }),
        Type.Null(),
      ]),
    ),
    ref_number: Type.Optional(
      Type.Union([
        Type.String({
          description: '管理番号。設定されていない場合はnullを返します。',
          examples: ['123-456'],
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Union([Type.Literal('unsettled'), Type.Literal('settled')], {
      description: '決済状況 (未決済: unsettled, 完了: settled)',
      examples: ['settled'],
    }),
    deal_origin_name: Type.Optional(
      Type.String({
        description:
          '取引の登録元の表示名（例: 手動, freee請求書, 自動で経理, 経費精算）。登録元の機能・連携アプリによって値が異なります。',
        examples: ['手動'],
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Integer({
            description:
              '取引行ID。取引の更新（PUT /api/1/deals/{id}）で既存の明細行を指定する際に使用します。',
            examples: [11],
          }),
          account_item_id: Type.Integer({ description: '勘定科目ID', examples: [803] }),
          account_item_code: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  '勘定科目コード。事業所の設定で勘定科目コードの利用が無効の場合はnullを返します。一覧の取得（GET /api/1/deals）のレスポンスには含まれません。',
                examples: ['code001'],
              }),
              Type.Null(),
            ]),
          ),
          tax_code: Type.Integer({
            minimum: 0,
            maximum: 2147483647,
            description: '税区分コード',
            examples: [2],
          }),
          partner_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description: '取引先ID。取引先が設定されていない場合はnullを返します。',
                examples: [201],
              }),
              Type.Null(),
            ]),
          ),
          partner_code: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  '取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
                examples: ['code001'],
              }),
              Type.Null(),
            ]),
          ),
          item_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description: '品目ID。品目が設定されていない場合はnullを返します。',
                examples: [501],
              }),
              Type.Null(),
            ]),
          ),
          item_code: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  '品目コード。事業所の設定で品目コードの利用が無効の場合、または品目が設定されていない場合はnullを返します。一覧の取得（GET /api/1/deals）のレスポンスには含まれません。',
                examples: ['code001'],
              }),
              Type.Null(),
            ]),
          ),
          section_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description: '部門ID。部門が設定されていない場合はnullを返します。',
                examples: [1],
              }),
              Type.Null(),
            ]),
          ),
          section_code: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  '部門コード。事業所の設定で部門コードの利用が無効の場合、または部門が設定されていない場合はnullを返します。一覧の取得（GET /api/1/deals）のレスポンスには含まれません。',
                examples: ['code001'],
              }),
              Type.Null(),
            ]),
          ),
          tag_ids: Type.Optional(
            Type.Array(Type.Integer(), { description: 'メモタグID', examples: [[1, 2, 3]] }),
          ),
          segment_1_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'セグメント１タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント１タグが設定されていない場合はnullを返します。',
                examples: [1],
              }),
              Type.Null(),
            ]),
          ),
          segment_1_tag_code: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'セグメント１タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント１タグが設定されていない場合はnullを返します。一覧の取得（GET /api/1/deals）のレスポンスには含まれません。',
                examples: ['code001'],
              }),
              Type.Null(),
            ]),
          ),
          segment_2_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'セグメント２タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント２タグが設定されていない場合はnullを返します。',
                examples: [1],
              }),
              Type.Null(),
            ]),
          ),
          segment_2_tag_code: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'セグメント２タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント２タグが設定されていない場合はnullを返します。一覧の取得（GET /api/1/deals）のレスポンスには含まれません。',
                examples: ['code001'],
              }),
              Type.Null(),
            ]),
          ),
          segment_3_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'セグメント３タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント３タグが設定されていない場合はnullを返します。',
                examples: [1],
              }),
              Type.Null(),
            ]),
          ),
          segment_3_tag_code: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'セグメント３タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント３タグが設定されていない場合はnullを返します。一覧の取得（GET /api/1/deals）のレスポンスには含まれません。',
                examples: ['code001'],
              }),
              Type.Null(),
            ]),
          ),
          amount: Type.Integer({
            minimum: -9223372036854776000,
            maximum: 9223372036854776000,
            description: '取引金額（円・税込）',
            examples: [5250],
          }),
          vat: Type.Integer({ description: '消費税額（円）', examples: [250] }),
          description: Type.Optional(
            Type.Union([Type.String({ description: '備考', examples: ['備考'] }), Type.Null()]),
          ),
          entry_side: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
            description: '貸借（貸方: credit, 借方: debit）',
            examples: ['debit'],
          }),
        }),
        { description: '取引の明細行' },
      ),
    ),
    accruals: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Integer({
            description:
              '債権債務行ID。+更新の作成（POST /api/1/deals/{id}/renews）のrenew_target_idに指定できます。',
            examples: [21],
          }),
          account_item_id: Type.Integer({ description: '勘定科目ID', examples: [803] }),
          tax_code: Type.Integer({
            minimum: 0,
            maximum: 2147483647,
            description: '税区分コード',
            examples: [2],
          }),
          partner_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description: '取引先ID。取引先が設定されていない場合はnullを返します。',
                examples: [201],
              }),
              Type.Null(),
            ]),
          ),
          partner_code: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  '取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
                examples: ['code001'],
              }),
              Type.Null(),
            ]),
          ),
          item_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description: '品目ID。品目が設定されていない場合はnullを返します。',
                examples: [501],
              }),
              Type.Null(),
            ]),
          ),
          section_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description: '部門ID。部門が設定されていない場合はnullを返します。',
                examples: [1],
              }),
              Type.Null(),
            ]),
          ),
          tag_ids: Type.Optional(
            Type.Array(Type.Integer(), { description: 'メモタグID', examples: [[1, 2, 3]] }),
          ),
          amount: Type.Integer({
            minimum: -9223372036854776000,
            maximum: 9223372036854776000,
            description: '金額（円・税込）',
            examples: [5250],
          }),
          vat: Type.Integer({ description: '消費税額（円）', examples: [250] }),
          description: Type.Optional(
            Type.String({
              description: '備考。設定されていない場合は空文字を返します。',
              examples: ['備考'],
            }),
          ),
          entry_side: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
            description: '貸借（貸方: credit, 借方: debit）',
            examples: ['debit'],
          }),
          segment_1_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'セグメント１タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント１タグが設定されていない場合はnullを返します。',
                examples: [1],
              }),
              Type.Null(),
            ]),
          ),
          segment_2_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'セグメント２タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント２タグが設定されていない場合はnullを返します。',
                examples: [1],
              }),
              Type.Null(),
            ]),
          ),
          segment_3_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'セグメント３タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント３タグが設定されていない場合はnullを返します。',
                examples: [1],
              }),
              Type.Null(),
            ]),
          ),
        }),
        {
          description:
            '取引の債権債務行。一覧の取得（GET /api/1/deals）または取引の取得（GET /api/1/deals/{id}）でクエリパラメータaccruals=withを指定し、かつ債権債務行が存在する場合のみレスポンスに含まれます。',
        },
      ),
    ),
    renews: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Integer({
            description:
              '+更新行ID。+更新の更新（PUT /api/1/deals/{id}/renews/{renew_id}）・削除（DELETE /api/1/deals/{id}/renews/{renew_id}）のrenew_idに指定します。',
            examples: [11],
          }),
          update_date: Type.String({
            description: '更新日 (yyyy-mm-dd)',
            examples: ['2019-12-17'],
          }),
          renew_target_id: Type.Integer({ description: '+更新の対象行ID', examples: [12] }),
          renew_target_type: Type.Union(
            [Type.Literal('detail'), Type.Literal('accrual'), Type.Literal('renew')],
            {
              description:
                '+更新の対象行タイプ（detail: 取引の明細行, accrual: 債権債務行, renew: +更新の明細行）',
              examples: ['detail'],
            },
          ),
          details: Type.Array(
            Type.Object({
              id: Type.Integer({ description: '+更新の明細行ID', examples: [1] }),
              entry_side: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
                description: '貸借(貸方: credit, 借方: debit)',
                examples: ['debit'],
              }),
              account_item_id: Type.Integer({ description: '勘定科目ID', examples: [1] }),
              tax_code: Type.Integer({
                minimum: 0,
                maximum: 2147483647,
                description: '税区分コード',
                examples: [1],
              }),
              partner_id: Type.Optional(
                Type.Union([
                  Type.Integer({ description: '取引先ID', examples: [201] }),
                  Type.Null(),
                ]),
              ),
              partner_code: Type.Optional(
                Type.Union([
                  Type.String({ description: '取引先コード', examples: ['code001'] }),
                  Type.Null(),
                ]),
              ),
              item_id: Type.Optional(
                Type.Union([Type.Integer({ description: '品目ID', examples: [1] }), Type.Null()]),
              ),
              section_id: Type.Optional(
                Type.Union([Type.Integer({ description: '部門ID', examples: [1] }), Type.Null()]),
              ),
              tag_ids: Type.Array(Type.Integer(), {
                description: 'メモタグID',
                examples: [[1, 2, 3]],
              }),
              segment_1_tag_id: Type.Optional(
                Type.Union([
                  Type.Integer({
                    description:
                      'セグメント１タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント１タグが設定されていない場合はnullを返します。',
                    examples: [1],
                  }),
                  Type.Null(),
                ]),
              ),
              segment_2_tag_id: Type.Optional(
                Type.Union([
                  Type.Integer({
                    description:
                      'セグメント２タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント２タグが設定されていない場合はnullを返します。',
                    examples: [1],
                  }),
                  Type.Null(),
                ]),
              ),
              segment_3_tag_id: Type.Optional(
                Type.Union([
                  Type.Integer({
                    description:
                      'セグメント３タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント３タグが設定されていない場合はnullを返します。',
                    examples: [1],
                  }),
                  Type.Null(),
                ]),
              ),
              amount: Type.Integer({
                minimum: -9223372036854776000,
                maximum: 9223372036854776000,
                description: '金額（円・税込）',
                examples: [108000],
              }),
              vat: Type.Integer({ description: '消費税額（円）', examples: [8000] }),
              description: Type.Optional(
                Type.Union([Type.String({ description: '備考', examples: ['備考'] }), Type.Null()]),
              ),
            }),
            { description: '+更新の明細行一覧（配列）' },
          ),
        }),
        {
          description:
            '取引の+更新行。+更新行が存在しない場合、キー自体がレスポンスに含まれません。',
        },
      ),
    ),
    payments: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Integer({
            description:
              '支払行ID。支払行の更新（PUT /api/1/deals/{id}/payments/{payment_id}）・削除（DELETE /api/1/deals/{id}/payments/{payment_id}）のpayment_idに指定します。支払行の更新後は決済行が再集計されるため、IDやタグが変わることがあります。',
            examples: [202],
          }),
          date: Type.String({ description: '支払日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
          from_walletable_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('bank_account'),
                Type.Literal('credit_card'),
                Type.Literal('wallet'),
                Type.Literal('private_account_item'),
              ],
              {
                description:
                  '口座区分 (銀行口座: bank_account, クレジットカード: credit_card, 現金: wallet, プライベート資金: private_account_item)。後から決済した場合の支払手数料行はprivate_account_itemで出力されます。',
                examples: ['bank_account'],
              },
            ),
          ),
          from_walletable_id: Type.Optional(
            Type.Integer({
              description: '口座ID（from_walletable_typeがprivate_account_itemの場合は勘定科目ID）',
              examples: [103],
            }),
          ),
          amount: Type.Integer({
            minimum: -9223372036854776000,
            maximum: 9223372036854776000,
            description: '支払金額（円）',
            examples: [5250],
          }),
          partner_id: Type.Integer({
            description: '取引先ID。取引先が設定されていない場合は0を返します。',
            examples: [201],
          }),
          partner_code: Type.Union([
            Type.String({
              description:
                '取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
              examples: ['code001'],
            }),
            Type.Null(),
          ]),
          item_id: Type.Union([
            Type.Integer({
              description: '品目ID。品目が設定されていない場合はnullを返します。',
              examples: [501],
            }),
            Type.Null(),
          ]),
          item_code: Type.Union([
            Type.String({
              description:
                '品目コード。事業所の設定で品目コードの利用が無効の場合、または品目が設定されていない場合はnullを返します。',
              examples: ['code001'],
            }),
            Type.Null(),
          ]),
          section_id: Type.Union([
            Type.Integer({
              description: '部門ID。部門が設定されていない場合はnullを返します。',
              examples: [1],
            }),
            Type.Null(),
          ]),
          section_code: Type.Union([
            Type.String({
              description:
                '部門コード。事業所の設定で部門コードの利用が無効の場合、または部門が設定されていない場合はnullを返します。',
              examples: ['code001'],
            }),
            Type.Null(),
          ]),
          tag_ids: Type.Array(Type.Integer(), { description: 'メモタグID', examples: [[1, 2, 3]] }),
          segment_1_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'セグメント１タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント１タグが設定されていない場合はnullを返します。',
                examples: [1],
              }),
              Type.Null(),
            ]),
          ),
          segment_1_tag_code: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'セグメント１タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント１タグが設定されていない場合はnullを返します。',
                examples: ['code001'],
              }),
              Type.Null(),
            ]),
          ),
          segment_2_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'セグメント２タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント２タグが設定されていない場合はnullを返します。',
                examples: [1],
              }),
              Type.Null(),
            ]),
          ),
          segment_2_tag_code: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'セグメント２タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント２タグが設定されていない場合はnullを返します。',
                examples: ['code001'],
              }),
              Type.Null(),
            ]),
          ),
          segment_3_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'セグメント３タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント３タグが設定されていない場合はnullを返します。',
                examples: [1],
              }),
              Type.Null(),
            ]),
          ),
          segment_3_tag_code: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'セグメント３タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント３タグが設定されていない場合はnullを返します。',
                examples: ['code001'],
              }),
              Type.Null(),
            ]),
          ),
        }),
        {
          description:
            '取引の支払行。支払行が存在しない場合、キー自体がレスポンスに含まれません。決済行単位の配列のため、1回の決済でも口座タグの組合せによって複数の要素に分かれることがあります。各行のタグは口座タグ設定に基づくサーバー決定値のため、detailsのタグと一致しないことがあります。+更新による決済行は含まれず、renewsに出力されます。',
        },
      ),
    ),
    receipts: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Integer({ description: 'ファイルボックス（証憑ファイル）ID', examples: [1] }),
          status: Type.Union(
            [Type.Literal('confirmed'), Type.Literal('deleted'), Type.Literal('ignored')],
            {
              description: 'ステータス（confirmed: 確認済み, deleted: 削除済み, ignored: 無視）',
              examples: ['confirmed'],
            },
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({ description: 'メモ', examples: ['タクシー利用'] }),
              Type.Null(),
            ]),
          ),
          mime_type: Type.String({
            description: 'ファイルのMIMEタイプ（例：image/png, image/jpeg, application/pdf）',
            examples: ['image/png'],
          }),
          issue_date: Type.Optional(
            Type.Union([
              Type.String({
                description: '発生日 (yyyy-mm-dd)。設定されていない場合はnullを返します。',
                examples: ['2019-12-17'],
              }),
              Type.Null(),
            ]),
          ),
          origin: Type.Union(
            [
              Type.Literal('unknown'),
              Type.Literal('web'),
              Type.Literal('mobile_camera'),
              Type.Literal('mobile_album'),
              Type.Literal('scansnap'),
              Type.Literal('scannable'),
              Type.Literal('dropbox'),
              Type.Literal('mail'),
              Type.Literal('safety_contact_file'),
              Type.Literal('public_api'),
            ],
            { description: 'アップロード元種別', examples: ['public_api'] },
          ),
          qualified_invoice: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('qualified'),
                  Type.Literal('not_qualified'),
                  Type.Literal('unselected'),
                ],
                {
                  description:
                    '適格請求書等（qualified: 該当する、not_qualified: 該当しない、unselected: 未選択、null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）',
                  examples: ['qualified'],
                },
              ),
              Type.Null(),
            ]),
          ),
          invoice_registration_number: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^T[1-9][0-9]{12}$',
                minLength: 14,
                maxLength: 14,
                description:
                  'インボイス制度適格請求書発行事業者登録番号（null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
                examples: ['T1000000000001'],
              }),
              Type.Null(),
            ]),
          ),
          document_type: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('receipt'),
                  Type.Literal('invoice'),
                  Type.Literal('other'),
                  Type.Literal('receipt_and_invoice'),
                  Type.Literal('contract'),
                ],
                {
                  description:
                    '書類の種類（receipt: 領収書、invoice: 請求書、other: その他、receipt_and_invoice: 領収書・請求書（旧区分）、contract: 契約書（旧区分）、null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）。receipt_and_invoiceとcontractは2023年6月に廃止された旧区分で、旧区分のまま保存されている既存ファイルでのみ返ります。',
                  examples: ['receipt'],
                },
              ),
              Type.Null(),
            ]),
          ),
          created_at: Type.String({
            description: 'アップロード日時（ISO8601形式）',
            examples: ['2019-12-17T18:30:24+09:00'],
          }),
          file_src: Type.String({
            description:
              'ファイルのダウンロードURL（freeeにログインした状態でのみ閲覧可能です。）\n<br>\n<br>\nfile_srcは廃止予定の属性になります。<br>\nfile_srcに替わり、ファイルボックス（証憑ファイル）のダウンロード APIをご利用ください。<br>\nファイルボックス（証憑ファイル）のダウンロードAPIを利用することで、以下のようになります。\n<ul>\n  <li>アプリケーション利用者はfreee APIアプリケーションにログインしていれば、証憑ダウンロード毎にfreeeに改めてログインすることなくファイルが参照できるようになります。</li>\n</ul>',
            examples: ['https://www.freee.co.jp/api/p/receipts/revisions/1234xxxxx/download'],
            deprecated: true,
          }),
          user: Type.Union([
            Type.Object(
              {
                id: Type.Integer({ description: 'ユーザーID', examples: [1] }),
                email: Type.String({
                  description: 'メールアドレス',
                  examples: ['contact@example.com'],
                }),
                display_name: Type.Optional(
                  Type.Union([
                    Type.String({ description: '表示名', examples: ['フリー太郎'] }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'ファイルをアップロードしたユーザー' },
            ),
            Type.Null(),
          ]),
          receipt_metadatum: Type.Optional(
            Type.Object(
              {
                partner_name: Type.Optional(
                  Type.Union([
                    Type.String({
                      maxLength: 255,
                      description: '発行元',
                      examples: ['freeeパートナー'],
                    }),
                    Type.Null(),
                  ]),
                ),
                issue_date: Type.Optional(
                  Type.Union([
                    Type.String({ description: '発行日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
                    Type.Null(),
                  ]),
                ),
                amount: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: -9223372036854776000,
                      maximum: 9223372036854776000,
                      description: '金額（円）',
                      examples: [5250],
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  '電子帳簿保存法の検索要件に対応するメタデータ（発行元・発行日・金額）。電子帳簿保存法対応ファイルボックスの対象ファイルでメタデータが存在する場合のみレスポンスに含まれます。',
              },
            ),
          ),
        }),
        { description: '取引に添付されたファイルボックス（証憑ファイル）' },
      ),
    ),
  },
  { ref: 'deal' },
)

export type Deal = Static<typeof DealSchema>

export const DealResponseSchema = Type.Object({ deal: DealSchema }, { ref: 'dealResponse' })

export type DealResponse = Static<typeof DealResponseSchema>

export const SelectablesIndexResponseSchema = Type.Object(
  {
    account_categories: Type.Optional(
      Type.Array(
        Type.Object({
          balance: Type.Union([Type.Literal('expense'), Type.Literal('income')], {
            description: '収支区分（expense: 支出、income: 収入）',
            examples: ['expense'],
          }),
          org_code: Type.Union([Type.Literal('personal'), Type.Literal('corporate')], {
            description: '事業形態（personal: 個人事業主、corporate: 法人）',
            examples: ['personal'],
          }),
          role: Type.String({
            description: '勘定科目カテゴリーを識別するコード',
            examples: ['ex_food'],
          }),
          title: Type.String({
            description: 'フォームに表示する勘定科目カテゴリー名',
            examples: ['飲食費'],
          }),
          desc: Type.String({
            description: '勘定科目カテゴリーの用途。説明がない場合は空文字列になります。',
            examples: ['飲食に使用した経費'],
          }),
          account_items: Type.Array(
            Type.Object({
              id: Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
              name: Type.String({ description: '勘定科目名', examples: ['交際費'] }),
              desc: Type.String({
                description: '勘定科目の用途。説明がない場合は空文字列になります。',
                examples: ['福利厚生以外の飲食費'],
              }),
              help: Type.String({
                description: '勘定科目の詳細な用途。説明がない場合は空文字列になります。',
                examples: [''],
              }),
              shortcut: Type.Union([
                Type.String({
                  description:
                    '勘定科目を検索するためのショートカット。設定されていない場合は null になります。',
                  examples: ['KOUSAI'],
                }),
                Type.Null(),
              ]),
              default_tax: Type.Object(
                {
                  tax_rate_5: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Union([
                          Type.Integer({
                            minimum: 0,
                            maximum: 2147483647,
                            description: '税区分コード',
                            examples: [1],
                          }),
                          Type.Null(),
                        ]),
                        name: Type.Union([
                          Type.String({ description: '税区分', examples: ['課対仕入'] }),
                          Type.Null(),
                        ]),
                      },
                      {
                        description:
                          '税率5%に適用するデフォルト税区分。事業所で税率5%を利用しない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_8: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Union([
                          Type.Integer({
                            minimum: 0,
                            maximum: 2147483647,
                            description: '税区分コード',
                            examples: [1],
                          }),
                          Type.Null(),
                        ]),
                        name: Type.Union([
                          Type.String({ description: '税区分', examples: ['課対仕入8%'] }),
                          Type.Null(),
                        ]),
                      },
                      {
                        description:
                          '税率8%に適用するデフォルト税区分。事業所で税率8%を利用しない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_10: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Union([
                          Type.Integer({
                            minimum: 0,
                            maximum: 2147483647,
                            description: '税区分コード',
                            examples: [1],
                          }),
                          Type.Null(),
                        ]),
                        name: Type.Union([
                          Type.String({ description: '税区分', examples: ['課対仕入10%'] }),
                          Type.Null(),
                        ]),
                      },
                      {
                        description:
                          '税率10%に適用するデフォルト税区分。事業所で税率10%を利用しない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_r8: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Union([
                          Type.Integer({
                            minimum: 0,
                            maximum: 2147483647,
                            description: '税区分コード',
                            examples: [1],
                          }),
                          Type.Null(),
                        ]),
                        name: Type.Union([
                          Type.String({ description: '税区分', examples: ['課対仕入8%（軽）'] }),
                          Type.Null(),
                        ]),
                      },
                      {
                        description:
                          '軽減税率8%に適用するデフォルト税区分。事業所で軽減税率8%を利用しない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_5_exempt_80: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: '税区分コード',
                          examples: [1],
                        }),
                        name: Type.String({
                          description: '税区分',
                          examples: ['課対仕入（控80）'],
                        }),
                      },
                      {
                        description:
                          '税率5%・仕入税額控除80%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_5_exempt_50: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: '税区分コード',
                          examples: [1],
                        }),
                        name: Type.String({
                          description: '税区分',
                          examples: ['課対仕入（控50）'],
                        }),
                      },
                      {
                        description:
                          '税率5%・仕入税額控除50%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_8_exempt_80: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: '税区分コード',
                          examples: [1],
                        }),
                        name: Type.String({
                          description: '税区分',
                          examples: ['課対仕入（控80）8%'],
                        }),
                      },
                      {
                        description:
                          '税率8%・仕入税額控除80%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_8_exempt_50: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: '税区分コード',
                          examples: [1],
                        }),
                        name: Type.String({
                          description: '税区分',
                          examples: ['課対仕入（控50）8%'],
                        }),
                      },
                      {
                        description:
                          '税率8%・仕入税額控除50%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_10_exempt_80: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: '税区分コード',
                          examples: [1],
                        }),
                        name: Type.String({
                          description: '税区分',
                          examples: ['課対仕入（控80）10%'],
                        }),
                      },
                      {
                        description:
                          '税率10%・仕入税額控除80%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_10_exempt_50: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: '税区分コード',
                          examples: [1],
                        }),
                        name: Type.String({
                          description: '税区分',
                          examples: ['課対仕入（控50）10%'],
                        }),
                      },
                      {
                        description:
                          '税率10%・仕入税額控除50%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_r8_exempt_80: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: '税区分コード',
                          examples: [1],
                        }),
                        name: Type.String({
                          description: '税区分',
                          examples: ['課対仕入（控80）8%（軽）'],
                        }),
                      },
                      {
                        description:
                          '軽減税率8%・仕入税額控除80%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_r8_exempt_50: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: '税区分コード',
                          examples: [1],
                        }),
                        name: Type.String({
                          description: '税区分',
                          examples: ['課対仕入（控50）8%（軽）'],
                        }),
                      },
                      {
                        description:
                          '軽減税率8%・仕入税額控除50%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_5_exempt_70: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: '税区分コード',
                          examples: [1],
                        }),
                        name: Type.String({
                          description: '税区分',
                          examples: ['課対仕入（控70）'],
                        }),
                      },
                      {
                        description:
                          '税率5%・仕入税額控除70%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_5_exempt_30: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: '税区分コード',
                          examples: [1],
                        }),
                        name: Type.String({
                          description: '税区分',
                          examples: ['課対仕入（控30）'],
                        }),
                      },
                      {
                        description:
                          '税率5%・仕入税額控除30%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_8_exempt_70: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: '税区分コード',
                          examples: [1],
                        }),
                        name: Type.String({
                          description: '税区分',
                          examples: ['課対仕入（控70）8%'],
                        }),
                      },
                      {
                        description:
                          '税率8%・仕入税額控除70%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_8_exempt_30: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: '税区分コード',
                          examples: [1],
                        }),
                        name: Type.String({
                          description: '税区分',
                          examples: ['課対仕入（控30）8%'],
                        }),
                      },
                      {
                        description:
                          '税率8%・仕入税額控除30%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_10_exempt_70: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: '税区分コード',
                          examples: [1],
                        }),
                        name: Type.String({
                          description: '税区分',
                          examples: ['課対仕入（控70）10%'],
                        }),
                      },
                      {
                        description:
                          '税率10%・仕入税額控除70%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_10_exempt_30: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: '税区分コード',
                          examples: [1],
                        }),
                        name: Type.String({
                          description: '税区分',
                          examples: ['課対仕入（控30）10%'],
                        }),
                      },
                      {
                        description:
                          '税率10%・仕入税額控除30%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_r8_exempt_70: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: '税区分コード',
                          examples: [1],
                        }),
                        name: Type.String({
                          description: '税区分',
                          examples: ['課対仕入（控70）8%（軽）'],
                        }),
                      },
                      {
                        description:
                          '軽減税率8%・仕入税額控除70%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_r8_exempt_30: Type.Optional(
                    Type.Object(
                      {
                        code: Type.Integer({
                          minimum: 0,
                          maximum: 2147483647,
                          description: '税区分コード',
                          examples: [1],
                        }),
                        name: Type.String({
                          description: '税区分',
                          examples: ['課対仕入（控30）8%（軽）'],
                        }),
                      },
                      {
                        description:
                          '軽減税率8%・仕入税額控除30%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                },
                {
                  description:
                    '事業所で有効な税率ごとのデフォルト税区分。利用できない税率・控除割合のキーは返りません。',
                },
              ),
              account_item: Type.Optional(
                Type.Object(
                  {
                    a_chart_template_id: Type.Union([
                      Type.Integer({ description: '勘定科目テンプレートID', examples: [126] }),
                      Type.Null(),
                    ]),
                    cf_category_id: Type.Union([
                      Type.Integer({
                        description: '内部管理用のID。設定されていない場合は null になります。',
                      }),
                      Type.Null(),
                    ]),
                    company_id: Type.Integer({
                      minimum: 1,
                      description: '事業所ID',
                      examples: [1],
                    }),
                    corresponding_type_expense: Type.Union([
                      Type.Integer({
                        description:
                          '支出取引相手勘定科目の種別。設定されていない場合は null になります。',
                        examples: [3],
                      }),
                      Type.Null(),
                    ]),
                    corresponding_type_income: Type.Union([
                      Type.Integer({
                        description:
                          '収入取引相手勘定科目の種別。設定されていない場合は null になります。',
                        examples: [2],
                      }),
                      Type.Null(),
                    ]),
                    created_at: Type.String({
                      format: 'date-time',
                      description: '作成日時（ISO 8601）',
                      examples: ['2023-10-06T11:58:12+09:00'],
                    }),
                    entry_side: Type.Union([
                      Type.Integer({
                        description: '勘定科目の貸借（0: 未定義、1: 貸方、-1: 借方）',
                        examples: [-1],
                      }),
                      Type.Null(),
                    ]),
                    id: Type.Integer({
                      minimum: 1,
                      description: '勘定科目ID（親の id と同じ値）',
                      examples: [1],
                    }),
                    master_code: Type.Union([
                      Type.String({
                        description:
                          '勘定科目コード。事業所の設定によらず返ります。設定されていない場合は null になります。',
                      }),
                      Type.Null(),
                    ]),
                    name: Type.String({
                      description: '勘定科目名（親の name と同じ値）',
                      examples: ['会議費'],
                    }),
                    origin_code: Type.Integer({
                      description:
                        '勘定科目の作成元（0: 未定義、1: 初期登録、2: 口座、3: 事業所独自）',
                      examples: [1],
                    }),
                    report_order: Type.Union([
                      Type.Integer({ description: '内部管理用の並び順', examples: [229] }),
                      Type.Null(),
                    ]),
                    searchable: Type.Integer({
                      description: '検索可能の設定（2: 検索可能。0, 1 は旧区分）',
                      examples: [2],
                    }),
                    shortcut: Type.Union([
                      Type.String({
                        description:
                          '勘定科目を検索するためのショートカット（親の shortcut と同じ値）。設定されていない場合は null になります。',
                        examples: ['KAIGI'],
                      }),
                      Type.Null(),
                    ]),
                    shortcut_num: Type.Union([
                      Type.String({
                        description:
                          '勘定科目を検索するためのショートカット番号。設定されていない場合は null になります。',
                        examples: ['754'],
                      }),
                      Type.Null(),
                    ]),
                    status: Type.Union([
                      Type.Integer({
                        description: '勘定科目のステータス（0: 有効）',
                        examples: [0],
                      }),
                      Type.Null(),
                    ]),
                    sys_locked: Type.Boolean({
                      description: 'システムによる編集制限の有無',
                      examples: [false],
                    }),
                    tax_business_code: Type.Union([
                      Type.Integer({ description: '内部管理用のコード' }),
                      Type.Null(),
                    ]),
                    tax_calc_type_code: Type.Union([
                      Type.Integer({ description: '内部管理用のコード' }),
                      Type.Null(),
                    ]),
                    tax_code: Type.Union([
                      Type.Integer({ description: '税区分コード', examples: [34] }),
                      Type.Null(),
                    ]),
                    tax_truncate_code: Type.Union([
                      Type.Integer({ description: '内部管理用のコード' }),
                      Type.Null(),
                    ]),
                    template_code: Type.Union([
                      Type.Integer({ description: '内部管理用のコード' }),
                      Type.Null(),
                    ]),
                    updated_at: Type.String({
                      format: 'date-time',
                      description: '更新日時（ISO 8601）',
                      examples: ['2023-10-06T11:58:12+09:00'],
                    }),
                    walletable_id: Type.Union([
                      Type.Integer({
                        description:
                          '勘定科目に紐づく口座ID。口座に紐づかない場合は null になります。',
                      }),
                      Type.Null(),
                    ]),
                    walletable_type: Type.Union([
                      Type.String({
                        description:
                          '勘定科目に紐づく口座の種別。口座に紐づかない場合は null になります。',
                      }),
                      Type.Null(),
                    ]),
                    group_id: Type.Integer({
                      description: '決算書表示名（小カテゴリー）ID',
                      examples: [643667300],
                    }),
                    group_name: Type.String({
                      description: '決算書表示名（小カテゴリー）',
                      examples: ['会議費'],
                    }),
                    group_index: Type.Integer({
                      description: '決算書表示名の並び順',
                      examples: [15],
                    }),
                    account_category_id: Type.Integer({
                      description: '決算書表示名が属する勘定科目カテゴリーのID',
                      examples: [93],
                    }),
                    account_item_index: Type.Integer({
                      description: '決算書表示名内での勘定科目の並び順',
                      examples: [126],
                    }),
                    a_report_code: Type.Union([
                      Type.Integer({
                        description:
                          '勘定科目カテゴリーのレポート区分（0: 貸借対照表、1: 損益計算書、2: 製造原価報告書、3: 不動産所得）',
                        examples: [1],
                      }),
                      Type.Null(),
                    ]),
                    a_order: Type.Union([
                      Type.Integer({ description: '勘定科目カテゴリーの表示順', examples: [740] }),
                      Type.Null(),
                    ]),
                    category_entry_side: Type.Union([
                      Type.Integer({
                        description: '勘定科目カテゴリーの貸借（0: 未定義、1: 貸方、-1: 借方）',
                        examples: [-1],
                      }),
                      Type.Null(),
                    ]),
                  },
                  { description: '勘定科目の詳細情報' },
                ),
              ),
            }),
            { description: '勘定科目の一覧' },
          ),
        }),
        { description: '勘定科目を用途別に分類したカテゴリーの一覧' },
      ),
    ),
    account_groups: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Integer({
            minimum: 1,
            description: '決算書表示名（小カテゴリー）を識別するID',
            examples: [1],
          }),
          name: Type.String({
            description: '決算書に表示する小カテゴリー名',
            examples: ['預託金'],
          }),
          account_structure_id: Type.Integer({
            minimum: 1,
            description: '決算書表示名が属する勘定科目体系のID',
            examples: [1],
          }),
          account_category_id: Type.Integer({
            minimum: 1,
            description: '決算書表示名が属する勘定科目カテゴリーのID',
            examples: [1],
          }),
          company_id: Type.Integer({ description: '事業所ID', examples: [1] }),
          detail_type: Type.Union(
            [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
            {
              description: '補助項目種別（現状は常に `0`（補助項目なし）が返ります）',
              examples: [0],
            },
          ),
          index: Type.Integer({
            minimum: 0,
            maximum: 2147483647,
            description: '決算書表示名の並び順。小さい値ほど先に表示されます。',
            examples: [1],
          }),
          created_at: Type.Union([
            Type.String({
              format: 'date-time',
              description: '作成日時（ISO 8601）。記録されていない場合は null になります。',
              examples: ['2019-12-17T13:47:24+09:00'],
            }),
            Type.Null(),
          ]),
          updated_at: Type.Union([
            Type.String({
              format: 'date-time',
              description: '更新日時（ISO 8601）。記録されていない場合は null になります。',
              examples: ['2019-12-17T13:47:24+09:00'],
            }),
            Type.Null(),
          ]),
        }),
        { description: '勘定科目を決算書上で集約するための決算書表示名（小カテゴリー）の一覧' },
      ),
    ),
  },
  {
    ref: 'selectablesIndexResponse',
    description:
      'フォーム用選択項目情報。includes に account_item を指定しない場合は空のオブジェクトになります。',
  },
)

export type SelectablesIndexResponse = Static<typeof SelectablesIndexResponseSchema>

export const ItemSchema = Type.Object(
  {
    id: Type.Integer({
      minimum: 1,
      description:
        '品目ID。品目の取得・更新・削除APIのパスパラメータや、取引作成時の明細（details）の item_id に指定します。',
      examples: [101],
    }),
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    name: Type.String({
      maxLength: 255,
      description: '品目名 (255文字以内)。事業所内で重複しません。',
      examples: ['タクシー代'],
    }),
    update_date: Type.String({
      description:
        '品目の最終更新日 (yyyy-mm-dd, JST)。品目一覧の取得APIの start_update_date / end_update_date による絞り込みの対象です。',
      examples: ['2019-12-17'],
    }),
    available: Type.Boolean({
      description:
        '品目の使用設定（true: 使用する、false: 使用しない）\n<br>\n<ul>\n  <li>\n    本APIでitemを作成した場合はtrueになります。\n  </li>\n  <li>\n    falseにする場合はWeb画面から変更できます。\n  </li>\n  <li>\n    trueの場合、Web画面での取引登録時などに入力候補として表示されます。\n  </li>\n  <li>\n    falseの場合、品目自体は削除せず、Web画面での取引登録時などに入力候補として表示されません。ただし取引（収入・支出）の作成APIなどでfalseの品目をパラメータに指定すれば、取引などにfalseの品目を設定できます。\n  </li>\n</ul>',
      examples: [true],
    }),
    shortcut1: Type.Union([
      Type.String({
        description:
          'ショートカット１ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。未設定の場合は null が返ります。',
        examples: ['TAXI'],
      }),
      Type.Null(),
    ]),
    shortcut2: Type.Union([
      Type.String({
        description:
          'ショートカット２ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。未設定の場合は null が返ります。',
        examples: ['201'],
      }),
      Type.Null(),
    ]),
    code: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9a-zA-Z_-]+$',
          maxLength: 20,
          description:
            '品目コード (20文字以内)。事業所の設定で品目コードを使用する設定にしている場合のみレスポンスに含まれます（設定が無効の場合は code キー自体が返りません）。品目コードが未設定の品目では null が返ります。',
          examples: ['code001'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'item' },
)

export type Item = Static<typeof ItemSchema>

export const ItemResponseSchema = Type.Object({ item: ItemSchema }, { ref: 'itemResponse' })

export type ItemResponse = Static<typeof ItemResponseSchema>

export const ManualJournalSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, description: '振替伝票ID', examples: [1] }),
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    issue_date: Type.String({
      description: '振替伝票の発生日（yyyy-mm-dd）',
      examples: ['2019-12-17'],
    }),
    adjustment: Type.Boolean({
      description: '決算整理仕訳フラグ（true: 決算整理仕訳、false: 日常仕訳）',
      examples: [false],
    }),
    txn_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '仕訳番号。事業所の仕訳番号形式が無効の場合はnullです。作成時のレスポンスには含まれません。',
          examples: ['2CX05'],
        }),
        Type.Null(),
      ]),
    ),
    ref_number: Type.Union([
      Type.String({
        description: '利用者が振替伝票を管理するための管理番号。未設定の場合はnullです。',
        examples: ['123-456'],
      }),
      Type.Null(),
    ]),
    details: Type.Array(
      Type.Object({
        id: Type.Integer({ minimum: 1, description: '貸借行ID', examples: [1] }),
        entry_side: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
          description: '貸借区分（credit: 貸方、debit: 借方）',
          examples: ['credit'],
        }),
        account_item_id: Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
        tax_code: Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: '貸借行に適用されている税区分コード',
          examples: [1],
        }),
        partner_id: Type.Union([
          Type.Integer({
            minimum: 1,
            description: '取引先ID。取引先が未選択の場合はnullです。',
            examples: [1],
          }),
          Type.Null(),
        ]),
        partner_name: Type.Union([
          Type.String({
            description: '取引先名。取引先が未選択の場合はnullです。',
            examples: ['freee'],
          }),
          Type.Null(),
        ]),
        partner_code: Type.Union([
          Type.String({
            description:
              '取引先コード。事業所の取引先コード利用設定が無効、または取引先が未選択の場合はnullです。',
            examples: ['code001'],
          }),
          Type.Null(),
        ]),
        partner_long_name: Type.Union([
          Type.String({
            maxLength: 255,
            description:
              '取引先の正式名称（255文字以内）。取引先が未選択、または正式名称が未設定の場合はnullです。',
            examples: ['freee株式会社'],
          }),
          Type.Null(),
        ]),
        item_id: Type.Union([
          Type.Integer({
            minimum: 1,
            description: '品目ID。品目が未選択の場合はnullです。',
            examples: [1],
          }),
          Type.Null(),
        ]),
        item_name: Type.Union([
          Type.String({
            description: '品目名。品目が未選択の場合はnullです。',
            examples: ['freee会計'],
          }),
          Type.Null(),
        ]),
        section_id: Type.Union([
          Type.Integer({
            minimum: 1,
            description: '部門ID。部門が未選択の場合はnullです。',
            examples: [1],
          }),
          Type.Null(),
        ]),
        section_name: Type.Union([
          Type.String({
            description: '部門名。部門が未選択の場合はnullです。',
            examples: ['開発部'],
          }),
          Type.Null(),
        ]),
        tag_ids: Type.Array(
          Type.Integer({ minimum: 1, description: 'メモタグID', examples: [1] }),
          { description: '貸借行に付与されているメモタグIDの一覧。未設定の場合は空配列です。' },
        ),
        tag_names: Type.Array(Type.String({ description: 'メモタグ', examples: ['メモタグ'] }), {
          description: '貸借行に付与されているメモタグ名の一覧。未設定の場合は空配列です。',
        }),
        segment_1_tag_id: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              description:
                'セグメント1タグID。契約プランでセグメント1が利用できる場合のみ含まれ、未選択の場合はnullです。',
              examples: [1],
            }),
            Type.Null(),
          ]),
        ),
        segment_1_tag_name: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'セグメント1タグ名。契約プランでセグメント1が利用できる場合のみ含まれ、未選択の場合はnullです。',
              examples: ['セグメント１'],
            }),
            Type.Null(),
          ]),
        ),
        segment_2_tag_id: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              description:
                'セグメント2タグID。契約プランでセグメント2が利用できる場合のみ含まれ、未選択の場合はnullです。',
              examples: [1],
            }),
            Type.Null(),
          ]),
        ),
        segment_2_tag_name: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'セグメント2タグ名。契約プランでセグメント2が利用できる場合のみ含まれ、未選択の場合はnullです。',
              examples: ['セグメント２'],
            }),
            Type.Null(),
          ]),
        ),
        segment_3_tag_id: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              description:
                'セグメント3タグID。契約プランでセグメント3が利用できる場合のみ含まれ、未選択の場合はnullです。',
              examples: [1],
            }),
            Type.Null(),
          ]),
        ),
        segment_3_tag_name: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'セグメント3タグ名。契約プランでセグメント3が利用できる場合のみ含まれ、未選択の場合はnullです。',
              examples: ['セグメント３'],
            }),
            Type.Null(),
          ]),
        ),
        account_item_code: Type.Optional(
          Type.Union([
            Type.String({
              description:
                '勘定科目コード。事業所の勘定科目コード利用設定が有効な場合のみ含まれ、コードが未設定の場合はnullです。',
              examples: ['code001'],
            }),
            Type.Null(),
          ]),
        ),
        item_code: Type.Optional(
          Type.Union([
            Type.String({
              description:
                '品目コード。事業所の品目コード利用設定が有効な場合のみ含まれ、品目が未選択またはコードが未設定の場合はnullです。',
              examples: ['code001'],
            }),
            Type.Null(),
          ]),
        ),
        section_code: Type.Optional(
          Type.Union([
            Type.String({
              description:
                '部門コード。事業所の部門コード利用設定が有効な場合のみ含まれ、部門が未選択またはコードが未設定の場合はnullです。',
              examples: ['code001'],
            }),
            Type.Null(),
          ]),
        ),
        segment_1_tag_code: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'セグメント1タグコード。セグメント1と事業所のセグメントタグコード利用設定が有効な場合のみ含まれ、未選択の場合はnullです。',
              examples: ['code001'],
            }),
            Type.Null(),
          ]),
        ),
        segment_2_tag_code: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'セグメント2タグコード。セグメント2と事業所のセグメントタグコード利用設定が有効な場合のみ含まれ、未選択の場合はnullです。',
              examples: ['code001'],
            }),
            Type.Null(),
          ]),
        ),
        segment_3_tag_code: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'セグメント3タグコード。セグメント3と事業所のセグメントタグコード利用設定が有効な場合のみ含まれ、未選択の場合はnullです。',
              examples: ['code001'],
            }),
            Type.Null(),
          ]),
        ),
        amount: Type.Integer({
          minimum: 1,
          maximum: 9223372036854776000,
          description: '取引金額（税込・円）',
          examples: [108000],
        }),
        vat: Type.Integer({ description: '消費税額（円）', examples: [8000] }),
        description: Type.Union([
          Type.String({ description: '備考', examples: ['備考'] }),
          Type.Null(),
        ]),
      }),
      { description: '振替伝票の貸借行一覧' },
    ),
    receipt_ids: Type.Array(Type.Integer({ minimum: 1 }), {
      description:
        '振替伝票に添付されているファイルボックス（証憑ファイル）IDの一覧。未添付の場合は空配列です。',
      examples: [[1, 2, 3]],
    }),
  },
  { ref: 'manual_journal' },
)

export type ManualJournal = Static<typeof ManualJournalSchema>

export const ManualJournalResponseSchema = Type.Object(
  { manual_journal: ManualJournalSchema },
  { ref: 'manualJournalResponse' },
)

export type ManualJournalResponse = Static<typeof ManualJournalResponseSchema>

export const TagParamsSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      description: '事業所ID。メモタグを作成・更新する対象の事業所を指定します。',
      examples: [1],
    }),
    name: Type.String({
      maxLength: 30,
      description:
        'メモタグ名 (30文字以内)。事業所内で重複できません。既に同名のメモタグが存在する場合は 400 エラーになります。',
      examples: ['プロジェクトA'],
    }),
    shortcut1: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          'ショートカット１ (20文字以内)。Web画面などでメモタグを検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
        examples: ['PROJECTA'],
      }),
    ),
    shortcut2: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          'ショートカット２ (20文字以内)。Web画面などでメモタグを検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
        examples: ['101'],
      }),
    ),
  },
  { ref: 'tagParams' },
)

export type TagParams = Static<typeof TagParamsSchema>

export const TagSchema = Type.Object(
  {
    id: Type.Integer({
      minimum: 1,
      description:
        'メモタグID。メモタグの取得・更新・削除 API のパスパラメータや、取引作成時の明細に指定します。',
      examples: [101],
    }),
    company_id: Type.Integer({
      minimum: 1,
      description: 'メモタグが属する事業所のID',
      examples: [1],
    }),
    name: Type.String({
      maxLength: 30,
      description: 'メモタグ名 (30文字以内)。事業所内で重複しません。',
      examples: ['プロジェクトA'],
    }),
    update_date: Type.String({
      format: 'date',
      description:
        'メモタグの最終更新日 (yyyy-mm-dd, JST)。メモタグ一覧の取得 API の start_update_date / end_update_date による絞り込みの対象です。',
      examples: ['2019-12-17'],
    }),
    shortcut1: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'ショートカット１。Web画面などでメモタグを検索する際のキーワードとして使用します。未設定の場合は null が返ります。',
        examples: ['PROJECTA'],
      }),
      Type.Null(),
    ]),
    shortcut2: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'ショートカット２。Web画面などでメモタグを検索する際のキーワードとして使用します。未設定の場合は null が返ります。',
        examples: ['101'],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'tag' },
)

export type Tag = Static<typeof TagSchema>

export const TagResponseSchema = Type.Object({ tag: TagSchema }, { ref: 'tagResponse' })

export type TagResponse = Static<typeof TagResponseSchema>

export const CompanyIndexResponseSchema = Type.Object(
  {
    companies: Type.Array(
      Type.Object({
        id: Type.Integer({
          minimum: 1,
          description:
            '事業所ID。他のAPIで事業所を指定するパラメータ（company_id）にはこの値を使用する',
          examples: [1],
        }),
        name: Type.Union([
          Type.String({
            description: '事業所の正式名称 (100文字以内)。未設定の場合は null',
            examples: ['freee事務所'],
          }),
          Type.Null(),
        ]),
        name_kana: Type.Union([
          Type.String({
            description: '事業所の正式名称フリガナ (100文字以内)。未設定の場合は null',
            examples: ['フリージムショ'],
          }),
          Type.Null(),
        ]),
        display_name: Type.Union([
          Type.String({
            description: '事業所の表示名。freee上の画面表示に使用される名称',
            examples: ['freee事務所'],
          }),
          Type.Null(),
        ]),
        company_number: Type.String({
          description: '事業所番号（ハイフン無し・半角英数字10桁）',
          examples: ['97e576421b'],
        }),
        role: Type.Union(
          [
            Type.Literal('admin'),
            Type.Literal('simple_accounting'),
            Type.Literal('self_only'),
            Type.Literal('read_only'),
            Type.Literal('workflow'),
            Type.Literal('product_linkage'),
            Type.Literal('bookkeeping'),
            Type.Literal('bookkeeping_report'),
            Type.Literal('bookkeeping_simple'),
            Type.Literal('bookkeeping_simple_report'),
            Type.Literal('bookkeeping_prime'),
            Type.Literal('bookkeeping_prime_report'),
            Type.Literal('voucher_mgt'),
            Type.Literal('voucher_mgt_report'),
            Type.Literal('bank_accountant'),
            Type.Literal('bank_accountant_report'),
          ],
          {
            description:
              'アクセストークンのユーザーがこの事業所で持つ権限\n\n* admin - 管理者\n* simple_accounting - 一般（経理）\n* self_only - 取引登録のみ\n* read_only - 閲覧のみ\n* workflow - 申請・承認',
            examples: ['admin'],
          },
        ),
      }),
      { description: 'アクセストークンのユーザーが所属する事業所の一覧' },
    ),
  },
  { ref: 'companyIndexResponse' },
)

export type CompanyIndexResponse = Static<typeof CompanyIndexResponseSchema>

export const FiscalYearsSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, description: '会計年度ID', examples: [1] }),
    use_industry_template: Type.Boolean({
      description: '製造業向け機能（true: 使用する、false: 使用しない）',
      examples: [false],
    }),
    indirect_write_off_method: Type.Boolean({
      description: '固定資産の控除法（true: 間接控除法、false: 直接控除法）',
      examples: [true],
    }),
    start_date: Type.String({ description: '期首日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    end_date: Type.String({ description: '期末日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    depreciation_record_method: Type.Integer({
      minimum: 0,
      maximum: 1,
      description: '月次償却（0: しない、1: する）',
      examples: [0],
    }),
    tax_method: Type.Integer({
      minimum: 0,
      maximum: 4,
      description:
        '課税区分（0: 免税、1: 簡易課税、2: 本則課税（個別対応方式）、3: 本則課税（一括比例配分方式）、4: 本則課税（全額控除））',
      examples: [0],
    }),
    sales_tax_business_code: Type.Integer({
      minimum: 0,
      maximum: 5,
      description:
        '簡易課税用事業区分（0: 第一種：卸売業、1: 第二種：小売業、2: 第三種：農林水産業、工業、建設業、製造業など、3: 第四種：飲食店業など、4: 第五種：金融・保険業、運輸通信業、サービス業など、5: 第六種：不動産業など',
      examples: [0],
    }),
    tax_fraction: Type.Integer({
      minimum: 0,
      maximum: 2,
      description: '消費税端数処理方法（0: 切り捨て、1: 切り上げ、2: 四捨五入）',
      examples: [0],
    }),
    tax_account_method: Type.Integer({
      minimum: 0,
      maximum: 2,
      description: '消費税経理処理方法（0: 税込経理、1: 旧税抜経理、2: 税抜経理）',
      examples: [0],
    }),
    return_code: Type.Integer({
      minimum: 0,
      maximum: 3,
      description: '不動産所得使用区分（0: 一般、3: 一般/不動産） ※個人事業主のみ設定可能',
      examples: [0],
    }),
    is_closed: Type.Boolean({
      description: '年度締め済みか（true: 年度締め済み、false: 未締め）',
      examples: [false],
    }),
    month_end_date: Type.Union([
      Type.String({
        description: '本締め日 (yyyy-mm-dd)。締めが未設定の場合は null',
        examples: ['2020-03-20'],
      }),
      Type.Null(),
    ]),
    temp_month_end_date: Type.Union([
      Type.String({
        description: '仮締め日 (yyyy-mm-dd)。仮締めが未設定の場合は null',
        examples: ['2020-03-25'],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'fiscal_years' },
)

export type FiscalYears = Static<typeof FiscalYearsSchema>

export const CompanyResponseSchema = Type.Object(
  {
    company: Type.Object({
      id: Type.Integer({
        minimum: 1,
        description:
          '事業所ID。他のAPIで事業所を指定するパラメータ（company_id）にはこの値を使用する',
        examples: [1],
      }),
      name: Type.Union([
        Type.String({
          maxLength: 100,
          description: '事業所の正式名称 (100文字以内)。未設定の場合は null',
          examples: ['freee事務所'],
        }),
        Type.Null(),
      ]),
      name_kana: Type.Union([
        Type.String({
          maxLength: 100,
          description: '事業所の正式名称フリガナ (100文字以内)。未設定の場合は null',
          examples: ['フリージムショ'],
        }),
        Type.Null(),
      ]),
      display_name: Type.Union([
        Type.String({
          description: '事業所の表示名。freee上の画面表示に使用される名称',
          examples: ['freee事務所'],
        }),
        Type.Null(),
      ]),
      tax_at_source_calc_type: Type.Integer({
        minimum: 0,
        maximum: 1,
        description: '源泉徴収税計算（0: 消費税を含める、1: 消費税を含めない）',
        examples: [0],
      }),
      contact_name: Type.Union([
        Type.String({
          maxLength: 50,
          description: '担当者名 (50文字以内)。未設定の場合は null',
          examples: ['user1'],
        }),
        Type.Null(),
      ]),
      head_count: Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 99,
          description:
            '従業員数（0: 経営者のみ、1: 2〜5人、2: 6〜10人、3: 11〜20人、4: 21〜30人、5: 31〜40人、6: 41〜100人、7: 100人以上、13: 21〜50人、14: 51〜100人、15: 101〜300人、16: 501〜1000人、17: 1001人以上、18: 301〜500人）。未設定の場合は null',
          examples: [1],
        }),
        Type.Null(),
      ]),
      corporate_number: Type.String({
        description:
          '法人番号 (半角数字13桁、法人のみ)。未設定の場合および個人事業主の場合は空文字',
        examples: ['1234567890123'],
      }),
      txn_number_format: Type.Union(
        [Type.Literal('not_used'), Type.Literal('digits'), Type.Literal('alnum')],
        {
          description:
            '仕訳番号形式（not_used: 使用しない、digits: 数字（例：5091824）、alnum: 英数字（例：59J0P））',
          examples: ['not_used'],
        },
      ),
      default_wallet_account_id: Type.Union([
        Type.Integer({
          minimum: 1,
          description: 'デフォルトの決済口座が紐づく勘定科目ID。未設定の場合は null',
          examples: [1],
        }),
        Type.Null(),
      ]),
      private_settlement: Type.Boolean({
        description: 'プライベート資金/役員資金（false: 使用しない、true: 使用する）',
        examples: [true],
      }),
      minus_format: Type.Integer({
        minimum: 0,
        maximum: 1,
        description: 'マイナスの表示方法（0: -、 1: △）',
        examples: [0],
      }),
      org_code: Type.Integer({
        minimum: 1,
        maximum: 2,
        description: '事業所種別コード（1: 法人、 2: 個人事業主）',
        examples: [1],
      }),
      company_number: Type.String({
        description: '事業所番号（ハイフン無し・半角英数字10桁）',
        examples: ['97e576421b'],
      }),
      role: Type.Union(
        [
          Type.Literal('admin'),
          Type.Literal('simple_accounting'),
          Type.Literal('self_only'),
          Type.Literal('read_only'),
          Type.Literal('workflow'),
          Type.Literal('product_linkage'),
          Type.Literal('bookkeeping'),
          Type.Literal('bookkeeping_report'),
          Type.Literal('bookkeeping_simple'),
          Type.Literal('bookkeeping_simple_report'),
          Type.Literal('bookkeeping_prime'),
          Type.Literal('bookkeeping_prime_report'),
          Type.Literal('voucher_mgt'),
          Type.Literal('voucher_mgt_report'),
          Type.Literal('bank_accountant'),
          Type.Literal('bank_accountant_report'),
        ],
        {
          description:
            'アクセストークンのユーザーがこの事業所で持つ権限\n\n* admin - 管理者\n* simple_accounting - 一般（経理）\n* self_only - 取引登録のみ\n* read_only - 閲覧のみ\n* workflow - 申請・承認',
          examples: ['admin'],
        },
      ),
      phone1: Type.Union([
        Type.String({ description: '電話番号１。未設定の場合は null', examples: ['03-1234-xxxx'] }),
        Type.Null(),
      ]),
      phone2: Type.Union([
        Type.String({
          description: '電話番号２。未設定の場合は null',
          examples: ['090-1234-xxxx'],
        }),
        Type.Null(),
      ]),
      fax: Type.Union([
        Type.String({ description: 'FAX番号。未設定の場合は null', examples: ['03-1234-xxxx'] }),
        Type.Null(),
      ]),
      zipcode: Type.Union([
        Type.String({ description: '郵便番号。未設定の場合は null', examples: ['000-0000'] }),
        Type.Null(),
      ]),
      prefecture_code: Type.Union([
        Type.Integer({
          minimum: -1,
          maximum: 46,
          description:
            '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
          examples: [4],
        }),
        Type.Null(),
      ]),
      street_name1: Type.Union([
        Type.String({
          description: '市区町村・番地。未設定の場合は null',
          examples: ['ＸＸ区ＹＹ１−１−１'],
        }),
        Type.Null(),
      ]),
      street_name2: Type.Union([
        Type.String({
          description: '建物名・部屋番号など。未設定の場合は null',
          examples: ['ビル１Ｆ'],
        }),
        Type.Null(),
      ]),
      invoice_layout: Type.Union(
        [
          Type.Literal('default_classic'),
          Type.Literal('standard_classic'),
          Type.Literal('envelope_classic'),
          Type.Literal('carried_forward_standard_classic'),
          Type.Literal('carried_forward_envelope_classic'),
          Type.Literal('default_modern'),
          Type.Literal('standard_modern'),
          Type.Literal('envelope_modern'),
        ],
        {
          description:
            '請求書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `carried_forward_standard_classic` - レイアウト３（繰越金額欄あり）/クラシック\n\n* `carried_forward_envelope_classic` - 封筒２（繰越金額欄あり）/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
          examples: ['default_classic'],
        },
      ),
      amount_fraction: Type.Integer({
        minimum: 0,
        maximum: 2,
        description: '金額端数処理方法（0: 切り捨て、1: 切り上げ、2: 四捨五入）',
        examples: [0],
      }),
      use_partner_code: Type.Boolean({
        description: '取引先コードの利用設定（true: 有効、 false: 無効）',
        examples: [true],
      }),
      industry_class: Type.Union([
        Type.Union(
          [
            Type.Literal('agriculture_forestry_fisheries_ore'),
            Type.Literal('construction'),
            Type.Literal('manufacturing_processing'),
            Type.Literal('it'),
            Type.Literal('transportation_logistics'),
            Type.Literal('retail_wholesale'),
            Type.Literal('finance_insurance'),
            Type.Literal('real_estate_rental'),
            Type.Literal('profession'),
            Type.Literal('design_production'),
            Type.Literal('food'),
            Type.Literal('leisure_entertainment'),
            Type.Literal('lifestyle'),
            Type.Literal('education'),
            Type.Literal('medical_welfare'),
            Type.Literal('other_services'),
            Type.Literal('other_association'),
            Type.Literal('other'),
            Type.Literal(''),
          ],
          {
            description:
              '種別（agriculture_forestry_fisheries_ore: 農林水産業/鉱業,construction: 建設,manufacturing_processing: 製造/加工,it: IT,transportation_logistics: 運輸/物流,retail_wholesale: 小売/卸売,finance_insurance: 金融/保険,real_estate_rental: 不動産/レンタル,profession: 士業/学術/専門技術サービス,design_production: デザイン/制作,food: 飲食,leisure_entertainment: レジャー/娯楽,lifestyle: 生活関連サービス,education: 教育/学習支援,medical_welfare: 医療/福祉,other_services: その他サービス,other_association: NPO、一般社団法人等,other: その他, "": 未選択）',
            examples: ['agriculture_forestry_fisheries_ore'],
          },
        ),
        Type.Null(),
      ]),
      industry_code: Type.Union([
        Type.Union(
          [
            Type.Literal(''),
            Type.Literal('agriculture'),
            Type.Literal('forestry'),
            Type.Literal('fishing_industry'),
            Type.Literal('mining'),
            Type.Literal('civil_contractors'),
            Type.Literal('pavement'),
            Type.Literal('carpenter'),
            Type.Literal('renovation'),
            Type.Literal('electrical_plumbing'),
            Type.Literal('grocery'),
            Type.Literal('machinery_manufacturing'),
            Type.Literal('printing'),
            Type.Literal('other_manufacturing'),
            Type.Literal('software_development'),
            Type.Literal('system_development'),
            Type.Literal('survey_analysis'),
            Type.Literal('server_management'),
            Type.Literal('website_production'),
            Type.Literal('online_service_management'),
            Type.Literal('online_advertising_agency'),
            Type.Literal('online_advertising_planning_production'),
            Type.Literal('online_media_management'),
            Type.Literal('portal_site_management'),
            Type.Literal('other_it_services'),
            Type.Literal('transport_delivery'),
            Type.Literal('delivery'),
            Type.Literal('other_transportation_logistics'),
            Type.Literal('other_wholesale'),
            Type.Literal('clothing_wholesale_fiber'),
            Type.Literal('food_wholesale'),
            Type.Literal('entrusted_development_wholesale'),
            Type.Literal('online_shop'),
            Type.Literal('fashion_grocery_store'),
            Type.Literal('food_store'),
            Type.Literal('entrusted_store'),
            Type.Literal('other_store'),
            Type.Literal('financial_instruments_exchange'),
            Type.Literal('commodity_futures_investment_advisor'),
            Type.Literal('other_financial'),
            Type.Literal('brokerage_insurance'),
            Type.Literal('other_insurance'),
            Type.Literal('real_estate_developer'),
            Type.Literal('real_estate_brokerage'),
            Type.Literal('rent_coin_parking_management'),
            Type.Literal('rental_office_co_working_space'),
            Type.Literal('rental_lease'),
            Type.Literal('cpa_tax_accountant'),
            Type.Literal('law_office'),
            Type.Literal('judicial_and_administrative_scrivener'),
            Type.Literal('labor_consultant'),
            Type.Literal('other_profession'),
            Type.Literal('business_consultant'),
            Type.Literal('academic_research_development'),
            Type.Literal('advertising_agency'),
            Type.Literal('advertising_planning_production'),
            Type.Literal('design_development'),
            Type.Literal('apparel_industry_design'),
            Type.Literal('website_design'),
            Type.Literal('advertising_planning_design'),
            Type.Literal('other_design'),
            Type.Literal('restaurants_coffee_shops'),
            Type.Literal('sale_of_lunch'),
            Type.Literal('bread_confectionery_manufacture_sale'),
            Type.Literal('delivery_catering_mobile_catering'),
            Type.Literal('hotel_inn'),
            Type.Literal('homestay'),
            Type.Literal('travel_agency'),
            Type.Literal('leisure_sports_facility_management'),
            Type.Literal('show_event_management'),
            Type.Literal('barber'),
            Type.Literal('beauty_salon'),
            Type.Literal('spa_sand_bath_sauna'),
            Type.Literal('este_ail_salon'),
            Type.Literal('bridal_planning_introduce_wedding'),
            Type.Literal('memorial_ceremony_funeral'),
            Type.Literal('moving'),
            Type.Literal('courier_industry'),
            Type.Literal('house_maid_cleaning_agency'),
            Type.Literal('re_tailoring_clothes'),
            Type.Literal('training_institute_management'),
            Type.Literal('tutoring_school'),
            Type.Literal('music_calligraphy_abacus_classroom'),
            Type.Literal('english_school'),
            Type.Literal('tennis_yoga_judo_school'),
            Type.Literal('culture_school'),
            Type.Literal('seminar_planning_management'),
            Type.Literal('hospital_clinic'),
            Type.Literal('dental_clinic'),
            Type.Literal('other_medical_services'),
            Type.Literal('nursery'),
            Type.Literal('nursing_home'),
            Type.Literal('rehabilitation_support_services'),
            Type.Literal('other_welfare'),
            Type.Literal('visit_welfare_service'),
            Type.Literal('recruitment_temporary_staffing'),
            Type.Literal('life_related_recruitment_temporary_staffing'),
            Type.Literal('car_maintenance_car_repair'),
            Type.Literal('machinery_equipment_maintenance_repair'),
            Type.Literal('cleaning_maintenance_building_management'),
            Type.Literal('security'),
            Type.Literal('other_services'),
            Type.Literal('npo'),
            Type.Literal('general_incorporated_association'),
            Type.Literal('general_incorporated_foundation'),
            Type.Literal('other_association'),
            Type.Literal('manufacturing'),
            Type.Literal('education'),
            Type.Literal('medical'),
            Type.Literal('ict'),
            Type.Literal('food'),
            Type.Literal('construction'),
            Type.Literal('transportation'),
            Type.Literal('trading'),
            Type.Literal('retail'),
            Type.Literal('finance'),
            Type.Literal('real_estate'),
            Type.Literal('travel'),
            Type.Literal('accountant'),
            Type.Literal('lawer'),
            Type.Literal('consultant'),
            Type.Literal('recruit'),
            Type.Literal('publication'),
            Type.Literal('design'),
            Type.Literal('others'),
            Type.Literal('company_employee'),
            Type.Literal('others_side_business'),
            Type.Literal('others_deduction'),
            Type.Literal('default'),
          ],
          {
            description:
              "### 業種 法人<br>\n  - '': 未選択\n  - agriculture: 農業\n  - forestry: 林業\n  - fishing_industry: 漁業、水産養殖業\n  - mining: 鉱業、採石業、砂利採取業\n  - civil_contractors: 土木工事業\n  - pavement: 舗装工事業\n  - carpenter: とび、大工、左官等の建設工事業\n  - renovation: リフォーム工事業\n  - electrical_plumbing: 電気、管工事等の設備工事業\n  - grocery: 食料品の製造加工業\n  - machinery_manufacturing: 機械器具の製造加工業\n  - printing: 印刷業\n  - other_manufacturing: その他の製造加工業\n  - software_development: 受託：ソフトウェア、アプリ開発業\n  - system_development: 受託：システム開発業\n  - survey_analysis: 受託：調査、分析等の情報処理業\n  - server_management: 受託：サーバー運営管理\n  - website_production: 受託：ウェブサイト制作\n  - online_service_management: オンラインサービス運営業\n  - online_advertising_agency: オンライン広告代理店業\n  - online_advertising_planning_production: オンライン広告企画・制作業\n  - online_media_management: オンラインメディア運営業\n  - portal_site_management: ポータルサイト運営業\n  - other_it_services: その他、IT サービス業\n  - transport_delivery: 輸送業、配送業\n  - delivery: バイク便等の配達業\n  - other_transportation_logistics: その他の運輸業、物流業\n  - other_wholesale: 卸売業：その他\n  - clothing_wholesale_fiber: 卸売業：衣類卸売／繊維\n  - food_wholesale: 卸売業：飲食料品\n  - entrusted_development_wholesale: 卸売業：機械器具\n  - online_shop: 小売業：無店舗　オンラインショップ\n  - fashion_grocery_store: 小売業：店舗あり　ファッション、雑貨\n  - food_store: 小売業：店舗あり　生鮮食品、飲食料品\n  - entrusted_store: 小売業：店舗あり　機械、器具\n  - other_store: 小売業：店舗あり　その他\n  - financial_instruments_exchange: 金融業：金融商品取引\n  - commodity_futures_investment_advisor: 金融業：商品先物取引、商品投資顧問\n  - other_financial: 金融業：その他\n  - brokerage_insurance: 保険業：仲介、代理\n  - other_insurance: 保険業：その他\n  - real_estate_developer: 不動産業：ディベロッパー\n  - real_estate_brokerage: 不動産業：売買、仲介\n  - rent_coin_parking_management: 不動産業：賃貸、コインパーキング、管理\n  - rental_office_co_working_space: 不動産業：レンタルオフィス、コワーキングスペース\n  - rental_lease: レンタル業、リース業\n  - cpa_tax_accountant: 士業：公認会計士事務所、税理士事務所\n  - law_office: 士業：法律事務所\n  - judicial_and_administrative_scrivener: 士業：司法書士事務所／行政書士事務所\n  - labor_consultant: 士業：社会保険労務士事務所\n  - other_profession: 士業：その他\n  - business_consultant: 経営コンサルタント\n  - academic_research_development: 学術・開発研究機関\n  - advertising_agency: 広告代理店\n  - advertising_planning_production: 広告企画／制作\n  - design_development: ソフトウェア、アプリ開発業（受託）\n  - apparel_industry_design: 服飾デザイン業、工業デザイン業\n  - website_design: ウェブサイト制作（受託）\n  - advertising_planning_design: 広告企画／制作業\n  - other_design: その他、デザイン／制作\n  - restaurants_coffee_shops: レストラン、喫茶店等の飲食店業\n  - sale_of_lunch: 弁当の販売業\n  - bread_confectionery_manufacture_sale: パン、菓子等の製造販売業\n  - delivery_catering_mobile_catering: デリバリー業、ケータリング業、移動販売業\n  - hotel_inn: 宿泊業：ホテル、旅館\n  - homestay: 宿泊業：民泊\n  - travel_agency: 旅行代理店業\n  - leisure_sports_facility_management: レジャー、スポーツ等の施設運営業\n  - show_event_management: ショー、イベント等の興行、イベント運営業\n  - barber: ビューティ、ヘルスケア業：床屋、理容室\n  - beauty_salon: ビューティ、ヘルスケア業：美容室\n  - spa_sand_bath_sauna: ビューティ、ヘルスケア業：スパ、砂風呂、サウナ等\n  - este_ail_salon: ビューティ、ヘルスケア業：その他、エステサロン、ネイルサロン等\n  - bridal_planning_introduce_wedding: 冠婚葬祭業：ブライダルプランニング、結婚式場紹介等\n  - memorial_ceremony_funeral: 冠婚葬祭業：メモリアルセレモニー、葬儀等\n  - moving: 引っ越し業\n  - courier_industry: 宅配業\n  - house_maid_cleaning_agency: 家事代行サービス業：無店舗　ハウスメイド、掃除代行等\n  - re_tailoring_clothes: 家事代行サービス業：店舗あり　衣類修理、衣類仕立て直し等\n  - training_institute_management: 研修所等の施設運営業\n  - tutoring_school: 学習塾、進学塾等の教育・学習支援業\n  - music_calligraphy_abacus_classroom: 音楽教室、書道教室、そろばん教室等の教育・学習支援業\n  - english_school: 英会話スクール等の語学学習支援業\n  - tennis_yoga_judo_school: テニススクール、ヨガ教室、柔道場等のスポーツ指導、支援業\n  - culture_school: その他、カルチャースクール等の教育・学習支援業\n  - seminar_planning_management: セミナー等の企画、運営業\n  - hospital_clinic: 医療業：病院、一般診療所、クリニック等\n  - dental_clinic: 医療業：歯科診療所\n  - other_medical_services: 医療業：その他、医療サービス等\n  - nursery: 福祉業：保育所等、児童向け施設型サービス\n  - nursing_home: 福祉業：老人ホーム等、老人向け施設型サービス\n  - rehabilitation_support_services: 福祉業：療育支援サービス等、障害者等向け施設型サービス\n  - other_welfare: 福祉業：その他、施設型福祉サービス\n  - visit_welfare_service: 福祉業：訪問型福祉サービス\n  - recruitment_temporary_staffing: 人材紹介業、人材派遣業\n  - life_related_recruitment_temporary_staffing: 生活関連サービスの人材紹介業、人材派遣業\n  - car_maintenance_car_repair: 自動車整備業、自動車修理業\n  - machinery_equipment_maintenance_repair: 機械機器類の整備業、修理業\n  - cleaning_maintenance_building_management: 清掃業、メンテナンス業、建物管理業\n  - security: 警備業\n  - other_services: その他のサービス業\n  - npo: 'NPO'\n  - general_incorporated_association: '一般社団法人'\n  - general_incorporated_foundation: '一般財団法人'\n  - other_association: 'その他組織'\n<br>\n<br>\n### 業種 個人<br>\n  - '': 未選択\n  - manufacturing: 製造業\n  - education: 教育\n  - medical: 医療/福祉\n  - ict: ソフトウェア・情報サービス業\n  - food: 飲食業\n  - construction: 建設業\n  - transportation: 運送業\n  - trading: 卸売業\n  - retail: 小売業\n  - finance: 金融/保険業\n  - real_estate: 不動産業\n  - agriculture: 農業\n  - travel: 旅行・宿泊業\n  - accountant: 専門業（税理士・会計士）\n  - lawer: その他専門業（法律など）\n  - consultant: サービス業（コンサルティング）\n  - recruit: サービス業（人材）\n  - publication: サービス業（出版）\n  - design: サービス業（デザイン）\n  - barber: サービス業（理容・美容）\n  - others: その他サービス業\n  - company_employee: 会社員\n  - others_side_business: その他(副業や株取引のみなど)\n  - others_deduction: その他(医療費などの控除のみ)\n  - default: 未定",
          },
        ),
        Type.Null(),
      ]),
      workflow_setting: Type.Union([Type.Literal('enable'), Type.Literal('disable')], {
        description: '仕訳承認フロー（enable: 有効、 disable: 無効）',
        examples: ['disable'],
      }),
      fiscal_years: Type.Array(FiscalYearsSchema, {
        description: '会計年度の一覧（現在および過去の有効な会計年度）',
      }),
      account_items: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
            name: Type.String({
              description: '勘定科目名 (30文字以内)',
              examples: ['ソフトウェア'],
            }),
            shortcut: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 255,
                  description: 'ショートカット1 (20文字以内)',
                  examples: ['SOFUTO'],
                }),
                Type.Null(),
              ]),
            ),
            categories: Type.Array(
              Type.String({ description: '勘定科目カテゴリー', examples: ['資産'] }),
            ),
          }),
          {
            description:
              '勘定科目の一覧。クエリパラメータ account_items または details に true を指定した場合のみ返る',
          },
        ),
      ),
      tax_codes: Type.Optional(
        Type.Array(
          Type.Object({
            code: Type.Integer({
              minimum: 1,
              maximum: 2147483647,
              description: '税区分コード',
              examples: [21],
            }),
            name: Type.String({ description: '税区分名', examples: ['sales_with_tax'] }),
            name_ja: Type.String({
              description: '税区分名（日本語表示用）',
              examples: ['課税売上'],
            }),
          }),
          {
            description:
              '税区分コードの一覧。クエリパラメータ taxes または details に true を指定した場合のみ返る',
          },
        ),
      ),
      items: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Integer({ minimum: 1, description: '品目ID', examples: [101] }),
            name: Type.String({
              maxLength: 255,
              description: '品目名 (255文字以内)',
              examples: ['タクシー代'],
            }),
            shortcut1: Type.Optional(
              Type.Union([
                Type.String({ description: 'ショートカット１ (20文字以内)', examples: ['TAXI'] }),
                Type.Null(),
              ]),
            ),
            shortcut2: Type.Optional(
              Type.Union([
                Type.String({ description: 'ショートカット２ (20文字以内)', examples: [201] }),
                Type.Null(),
              ]),
            ),
          }),
          {
            description:
              '品目の一覧。クエリパラメータ items または details に true を指定した場合のみ返る',
          },
        ),
      ),
      partners: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Integer({ minimum: 1, description: '取引先ID', examples: [1] }),
            code: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    '取引先コード。取引先コードの利用設定（use_partner_code）が有効な事業所でのみ返る。未設定の場合は null',
                  examples: ['code001'],
                }),
                Type.Null(),
              ]),
            ),
            name: Type.String({ description: '取引先名', examples: ['ABC商店'] }),
            shortcut1: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 255,
                  description: 'ショートカット1 (255文字以内)',
                  examples: ['ABC'],
                }),
                Type.Null(),
              ]),
            ),
            shortcut2: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 255,
                  description: 'ショートカット2 (255文字以内)',
                  examples: ['501'],
                }),
                Type.Null(),
              ]),
            ),
          }),
          {
            description:
              '取引先の一覧。クエリパラメータ partners または details に true を指定した場合のみ返る',
          },
        ),
      ),
      sections: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Integer({ minimum: 1, description: '部門ID', examples: [1] }),
            name: Type.String({
              maxLength: 30,
              description: '部門名 (30文字以内)',
              examples: ['開発部門'],
            }),
            shortcut1: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 20,
                  description: 'ショートカット１ (20文字以内)',
                  examples: ['DEVELOPER'],
                }),
                Type.Null(),
              ]),
            ),
            shortcut2: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 20,
                  description: 'ショートカット２ (20文字以内)',
                  examples: ['123'],
                }),
                Type.Null(),
              ]),
            ),
            indent_count: Type.Optional(
              Type.Integer({
                minimum: 0,
                description:
                  '<a target="_blank" href="https://support.freee.co.jp/hc/ja/articles/209093566">部門階層</a>\n<br>\n※ indent_count が 0 のときは第一階層の親部門です。\n<br>\n※ 部門階層機能が利用できるプラン（法人: ベーシックプラン以上、個人: プレミアムプラン）の場合のみ返ります。\n',
                examples: [0],
              }),
            ),
            parent_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  description:
                    '<a target="_blank" href="https://support.freee.co.jp/hc/ja/articles/209093566">親部門ID</a>\n<br>\n※ parent_id が null のときは第一階層の親部門です。\n<br>\n※ 部門階層機能が利用できるプラン（法人: ベーシックプラン以上、個人: プレミアムプラン）の場合のみ返ります。\n',
                  examples: [1],
                }),
                Type.Null(),
              ]),
            ),
          }),
          {
            description:
              '部門の一覧。クエリパラメータ sections または details に true を指定した場合のみ返る',
          },
        ),
      ),
      tags: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Integer({ minimum: 1, description: 'タグID', examples: [1] }),
            name: Type.String({
              maxLength: 30,
              description: '名前(30文字以内)',
              examples: ['メモタグ'],
            }),
            shortcut1: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 255,
                  description: 'ショートカット1 (255文字以内)',
                  examples: ['MEMOTAG'],
                }),
                Type.Null(),
              ]),
            ),
            shortcut2: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 255,
                  description: 'ショートカット2 (255文字以内)',
                  examples: ['123'],
                }),
                Type.Null(),
              ]),
            ),
          }),
          {
            description:
              'メモタグの一覧。クエリパラメータ tags または details に true を指定した場合のみ返る',
          },
        ),
      ),
      walletables: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Integer({ minimum: 1, description: '口座ID', examples: [1] }),
            name: Type.String({
              maxLength: 255,
              description: '口座名 (255文字以内)',
              examples: ['freee銀行'],
            }),
            type: Type.Union(
              [Type.Literal('bank_account'), Type.Literal('credit_card'), Type.Literal('wallet')],
              {
                description:
                  '口座区分\n\n* bank_account - 銀行口座\n* credit_card - クレジットカード\n* wallet - 現金',
                examples: ['bank_account'],
              },
            ),
          }),
          {
            description:
              '口座の一覧（操作ユーザーが利用可能な口座のみ）。クエリパラメータ walletables または details に true を指定した場合のみ返る',
          },
        ),
      ),
    }),
  },
  { ref: 'companyResponse' },
)

export type CompanyResponse = Static<typeof CompanyResponseSchema>

export const UnauthorizedErrorSchema = Type.Union(
  [
    Type.Object(
      {
        message: Type.Optional(Type.String()),
        messages: Type.Optional(Type.String()),
        code: Type.Optional(Type.String({ examples: ['not_available_plan_limited_app'] })),
      },
      { description: 'アクセストークンやプラン限定アプリの判定で返るエラー' },
    ),
    Type.Object(
      {
        status_code: Type.Integer({ examples: [401] }),
        errors: Type.Array(
          Type.Object({
            messages: Type.Array(
              Type.String({ examples: ['ログインしたユーザーに権限がありません。'] }),
            ),
            type: Type.Union(
              [Type.Literal('status'), Type.Literal('validation'), Type.Literal('error')],
              { examples: ['status'] },
            ),
            codes: Type.Optional(Type.Array(Type.String({ examples: ['company_not_found'] }))),
          }),
        ),
      },
      { description: '事業所・ユーザー・IP アドレスの判定で返るエラー' },
    ),
  ],
  { ref: 'unauthorizedError' },
)

export type UnauthorizedError = Static<typeof UnauthorizedErrorSchema>

export const ForbiddenErrorSchema = Type.Union(
  [
    Type.Object({ message: Type.Optional(Type.String()), messages: Type.Optional(Type.String()) }),
    Type.Object(
      {
        status_code: Type.Integer({ examples: [403] }),
        errors: Type.Array(
          Type.Object({
            messages: Type.Array(Type.String({ examples: ['アクセス権限がありません。'] })),
            type: Type.Union(
              [Type.Literal('status'), Type.Literal('validation'), Type.Literal('error')],
              { examples: ['status'] },
            ),
            codes: Type.Optional(
              Type.Array(Type.String({ examples: ['user_do_not_have_permission'] })),
            ),
          }),
        ),
      },
      { description: '事業所ロック等の判定で返るエラー' },
    ),
    Type.Object(
      { error: Type.String({ examples: ['access_denied'] }), message: Type.String() },
      { description: 'アクセストークンのスコープ不足で返るエラー' },
    ),
    Type.Object(
      { message: Type.String(), error_code: Type.String({ examples: ['not_activated'] }) },
      { description: '事業所の利用準備が完了していない場合に返るエラー' },
    ),
    Type.Object(
      {
        result: Type.String({ examples: ['error'] }),
        message: Type.String(),
        info: Type.Object({ result: Type.String({ examples: ['error'] }), message: Type.String() }),
      },
      { description: '管理者による代理ログイン中の操作制限で返るエラー' },
    ),
  ],
  { ref: 'forbiddenError' },
)

export type ForbiddenError = Static<typeof ForbiddenErrorSchema>

export const BadRequestErrorSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer({ examples: [400] })),
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          messages: Type.Array(Type.String({ examples: ['不正なリクエストです。'] })),
          type: Type.Union(
            [Type.Literal('status'), Type.Literal('validation'), Type.Literal('error')],
            { examples: ['validation'] },
          ),
        }),
      ),
    ),
  },
  { ref: 'badRequestError' },
)

export type BadRequestError = Static<typeof BadRequestErrorSchema>

export const BadRequestNotFoundErrorSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer({ examples: [404] })),
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          messages: Type.Array(Type.String({ examples: ['リソースが見つかりません。'] })),
          type: Type.Union(
            [Type.Literal('status'), Type.Literal('validation'), Type.Literal('error')],
            { examples: ['validation'] },
          ),
        }),
      ),
    ),
  },
  { ref: 'badRequestNotFoundError' },
)

export type BadRequestNotFoundError = Static<typeof BadRequestNotFoundErrorSchema>

export const ConflictErrorSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer({ examples: [409] })),
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          messages: Type.Array(Type.String({ examples: ['リクエストが競合しました。'] })),
          type: Type.Union(
            [Type.Literal('status'), Type.Literal('validation'), Type.Literal('error')],
            { examples: ['validation'] },
          ),
        }),
      ),
    ),
  },
  { ref: 'conflictError' },
)

export type ConflictError = Static<typeof ConflictErrorSchema>

export const TooManyRequestsErrorSchema = Type.Object(
  {
    status_code: Type.Integer({ examples: [429] }),
    meta: Type.Object({
      limit: Type.Integer({ description: '設定されている上限値', examples: [100] }),
      period: Type.Optional(
        Type.Integer({ description: '使用回数をカウントする期間 (秒)', examples: [5] }),
      ),
      remaining: Type.Integer({ description: '上限に達するまでの使用可能回数', examples: [0] }),
      reset: Type.String({
        description: '（上限値に達した場合）使用回数がリセットされる時刻',
        examples: ['2019-12-17T18:30:24+09:00'],
      }),
    }),
  },
  { ref: 'tooManyRequestsError' },
)

export type TooManyRequestsError = Static<typeof TooManyRequestsErrorSchema>

export const InternalServerErrorSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer({ examples: [500] })),
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          messages: Type.Array(Type.String({ examples: ['エラーが発生しました。'] })),
          type: Type.Union(
            [Type.Literal('status'), Type.Literal('validation'), Type.Literal('error')],
            { examples: ['status'] },
          ),
        }),
      ),
    ),
  },
  { ref: 'internalServerError' },
)

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const ServiceUnavailableErrorSchema = Type.Union(
  [
    Type.Object({
      status_code: Type.Integer({ examples: [503] }),
      errors: Type.Array(
        Type.Object({
          messages: Type.Array(Type.String({ examples: ['このAPIは現在ご利用いただけません。'] })),
          type: Type.Union([Type.Literal('status'), Type.Literal('error')], {
            examples: ['error'],
          }),
        }),
      ),
    }),
    Type.Object(
      {
        message: Type.String(),
        code: Type.Optional(Type.String({ examples: ['temporarily_unavailable'] })),
      },
      { description: '一時的な利用停止や年度締めの処理中に返るエラー' },
    ),
  ],
  { ref: 'serviceUnavailableError' },
)

export type ServiceUnavailableError = Static<typeof ServiceUnavailableErrorSchema>

export const MessagesErrorSchema = Type.Object(
  { messages: Type.Array(Type.String({ examples: ['存在しないか既に削除された部門です。'] })) },
  { ref: 'messagesError' },
)

export type MessagesError = Static<typeof MessagesErrorSchema>

export const PartnersResponseSchema = Type.Object(
  {
    partners: Type.Array(
      Type.Object({
        id: Type.Integer({
          minimum: 1,
          description:
            '取引先ID。事業所内でユニークな取引先の識別子。取引・請求書などで参照するためのキーになります。',
          examples: [1],
        }),
        code: Type.Union([
          Type.String({
            description:
              '取引先コード。事業所設定で「取引先コードの利用」が有効な場合のみ実際の値が返り、無効な場合は null が返ります。取引先マスタを外部システムのコードと突合する用途で利用します。',
            examples: ['code001'],
          }),
          Type.Null(),
        ]),
        company_id: Type.Integer({
          minimum: 1,
          description: '事業所ID。取引先が属する事業所の識別子。',
          examples: [1],
        }),
        name: Type.String({
          description:
            '取引先名。事業所内で重複しない一意の名称。取引・請求書などで表示・検索に使われます。',
          examples: ['ABC商店'],
        }),
        update_date: Type.String({
          description:
            '更新日 (yyyy-mm-dd, JST)。取引先情報が最後に更新された日付。start_update_date / end_update_date による絞り込みキーになります。',
          examples: ['2024-12-17'],
        }),
        available: Type.Boolean({
          description:
            '使用可能フラグ。取引先が入力候補として表示可能かを示します。\n<ul>\n  <li>true: 使用可能。Web 画面の取引登録時などに入力候補として表示されます。本 API で新規作成した取引先は常に true になります。</li>\n  <li>false: 使用停止。入力候補として表示されません（取引先自体は削除されず、取引作成 API で false の取引先を指定すれば利用可能）。</li>\n</ul>',
        }),
        shortcut1: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 255,
              description:
                'ショートカット1 (255 文字以内)。取引先検索用の任意キーワード。Web 画面のショートカット入力で利用されます。',
              examples: ['ABC'],
            }),
            Type.Null(),
          ]),
        ),
        shortcut2: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 255,
              description:
                'ショートカット2 (255 文字以内)。shortcut1 に加えて指定できる補助的な検索キーワード。',
              examples: ['501'],
            }),
            Type.Null(),
          ]),
        ),
        org_code: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              maximum: 2,
              description:
                '事業所種別。\n<ul>\n  <li>null: 未設定</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
              examples: [1],
            }),
            Type.Null(),
          ]),
        ),
        country_code: Type.Optional(
          Type.String({
            description: '地域。\n<ul>\n  <li>JP: 国内</li>\n  <li>ZZ: 国外</li>\n</ul>\n',
            examples: ['JP'],
          }),
        ),
        long_name: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 255,
              description:
                '正式名称（255 文字以内）。取引先の正式な法人・屋号名称。請求書などの帳票に印字される名称。',
              examples: ['株式会社ABC商店'],
            }),
            Type.Null(),
          ]),
        ),
        name_kana: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 255,
              description:
                'カナ名称（255 文字以内）。取引先名の全角カナ表記。Web 画面のカナ検索で利用されます。',
              examples: ['エービーシーショウテン'],
            }),
            Type.Null(),
          ]),
        ),
        default_title: Type.Optional(
          Type.Union([
            Type.String({
              description:
                '敬称。請求書などで取引先名の後ろに付与される敬称。御中、様、(空白) の 3 つから選択します。',
              examples: ['御中'],
            }),
            Type.Null(),
          ]),
        ),
        phone: Type.Optional(
          Type.Union([
            Type.String({
              description: '電話番号。取引先の連絡先電話番号。フォーマットの制約はありません。',
              examples: ['03-1234-5678'],
            }),
            Type.Null(),
          ]),
        ),
        contact_name: Type.Optional(
          Type.Union([
            Type.String({
              description: '担当者 氏名。取引先窓口の担当者名。',
              examples: ['freee太郎'],
            }),
            Type.Null(),
          ]),
        ),
        email: Type.Optional(
          Type.Union([
            Type.String({
              description: '担当者 メールアドレス。取引先窓口の担当者メールアドレス。',
              examples: ['contact@example.com'],
            }),
            Type.Null(),
          ]),
        ),
        payer_walletable_id: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              description:
                '振込元口座ID（一括振込ファイル用）。この取引先への振込元として設定されている口座 ID。未設定の場合は null。法人スタータープラン（および旧法人プロフェッショナルプラン）未満の事業所ではキー自体が返却されません。',
              examples: [1],
            }),
            Type.Null(),
          ]),
        ),
        transfer_fee_handling_side: Type.Optional(
          Type.Union([Type.Literal('payer'), Type.Literal('payee')], {
            description:
              '振込手数料負担（一括振込ファイル用）。振込手数料をどちらが負担するかを示します。法人スタータープラン（および旧法人プロフェッショナルプラン）未満の事業所ではキー自体が返却されません。\n<ul>\n  <li>payer: 振込元（当方）負担</li>\n  <li>payee: 振込先（先方）負担</li>\n</ul>\n',
            examples: ['payer'],
          }),
        ),
        qualified_invoice_issuer: Type.Optional(
          Type.Boolean({
            description:
              'インボイス制度適格請求書発行事業者フラグ。\n<ul>\n  <li>true: 適格請求書発行事業者</li>\n  <li>false: 非対象事業者</li>\n</ul>\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
            examples: [false],
          }),
        ),
        invoice_registration_number: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'インボイス制度適格請求書発行事業者登録番号。先頭 T + 数字 13 桁の固定 14 文字。未登録の場合は null。\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
              examples: ['T1000000000001'],
            }),
            Type.Null(),
          ]),
        ),
        address_attributes: Type.Optional(
          Type.Object(
            {
              zipcode: Type.Optional(
                Type.Union([
                  Type.String({
                    description: '郵便番号（ハイフン含む可）。',
                    examples: ['000-0000'],
                  }),
                  Type.Null(),
                ]),
              ),
              prefecture_code: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: -1,
                    maximum: 46,
                    description:
                      '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
                    examples: [4],
                  }),
                  Type.Null(),
                ]),
              ),
              street_name1: Type.Optional(
                Type.Union([
                  Type.String({
                    description: '市区町村・番地。',
                    examples: ['千代田区丸の内1-1-1'],
                  }),
                  Type.Null(),
                ]),
              ),
              street_name2: Type.Optional(
                Type.Union([
                  Type.String({
                    description: '建物名・部屋番号など。',
                    examples: ['freeeビル 10F'],
                  }),
                  Type.Null(),
                ]),
              ),
            },
            {
              description:
                '住所情報。取引先に住所が登録されていない場合はキー自体が返却されません。',
            },
          ),
        ),
        partner_doc_setting_attributes: Type.Optional(
          Type.Object(
            {
              sending_method: Type.Optional(
                Type.Union([
                  Type.Union(
                    [
                      Type.Literal('email'),
                      Type.Literal('posting'),
                      Type.Literal('email_and_posting'),
                      Type.Literal('pdf_delivery'),
                      Type.Literal('pdf_delivery_and_posting'),
                    ],
                    {
                      description:
                        '請求書送付方法。null の場合は未設定。\n<ul>\n  <li>email: メール</li>\n  <li>posting: 郵送</li>\n  <li>email_and_posting: メールと郵送</li>\n  <li>pdf_delivery: メール（PDFファイル添付）</li>\n  <li>pdf_delivery_and_posting: メール（PDFファイル添付）と郵送</li>\n</ul>\n',
                      examples: ['posting'],
                    },
                  ),
                  Type.Null(),
                ]),
              ),
            },
            { description: '請求書送付設定。設定されていない場合はキー自体が返却されません。' },
          ),
        ),
        partner_bank_account_attributes: Type.Optional(
          Type.Object(
            {
              bank_name: Type.Optional(
                Type.Union([
                  Type.String({ description: '銀行名。', examples: ['freee銀行'] }),
                  Type.Null(),
                ]),
              ),
              bank_name_kana: Type.Optional(
                Type.Union([
                  Type.String({ description: '銀行名（カナ）。', examples: ['フリーギンコウ'] }),
                  Type.Null(),
                ]),
              ),
              bank_code: Type.Optional(
                Type.Union([
                  Type.String({
                    description: '銀行コード（4 桁の統一金融機関コード）。',
                    examples: ['0001'],
                  }),
                  Type.Null(),
                ]),
              ),
              branch_name: Type.Optional(
                Type.Union([
                  Type.String({ description: '支店名。', examples: ['銀座支店'] }),
                  Type.Null(),
                ]),
              ),
              branch_kana: Type.Optional(
                Type.Union([
                  Type.String({ description: '支店名（カナ）。', examples: ['ギンザシテン'] }),
                  Type.Null(),
                ]),
              ),
              branch_code: Type.Optional(
                Type.Union([
                  Type.String({ description: '支店番号（3 桁）。', examples: ['999'] }),
                  Type.Null(),
                ]),
              ),
              account_type: Type.Optional(
                Type.Union([
                  Type.Union(
                    [
                      Type.Literal('ordinary'),
                      Type.Literal('checking'),
                      Type.Literal('earmarked'),
                      Type.Literal('savings'),
                      Type.Literal('other'),
                    ],
                    {
                      description:
                        '口座種別。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
                      examples: ['ordinary'],
                    },
                  ),
                  Type.Null(),
                ]),
              ),
              account_number: Type.Optional(
                Type.Union([
                  Type.String({ description: '口座番号。', examples: ['1010101'] }),
                  Type.Null(),
                ]),
              ),
              account_name: Type.Optional(
                Type.Union([
                  Type.String({
                    description: '受取人名（カナ）。全銀フォーマットで送信する際に使用されます。',
                    examples: ['フリータロウ'],
                  }),
                  Type.Null(),
                ]),
              ),
              long_account_name: Type.Optional(
                Type.Union([
                  Type.String({
                    description: '受取人名。振込先の受取人名。',
                    examples: ['freee太郎'],
                  }),
                  Type.Null(),
                ]),
              ),
            },
            {
              description:
                '銀行口座情報（この取引先の受取口座）。口座が登録されていない場合はキー自体が返却されません。',
            },
          ),
        ),
      }),
      {
        description:
          '取引先の配列。offset / limit / keyword / start_update_date / end_update_date の条件で絞り込まれた結果が id 昇順で返ります。件数がない場合は空配列。',
      },
    ),
  },
  {
    ref: 'partnersResponse',
    description:
      '取引先一覧のレスポンス。GET /api/1/partners で返される、取引先の配列を包むオブジェクト。',
  },
)

export type PartnersResponse = Static<typeof PartnersResponseSchema>

export const PartnerResponseSchema = Type.Object(
  {
    partner: Type.Object({
      id: Type.Integer({
        minimum: 1,
        description:
          '取引先ID。事業所内でユニークな取引先の識別子。取引・請求書などで参照するためのキーになります。',
        examples: [1],
      }),
      code: Type.Union([
        Type.String({
          description:
            '取引先コード。事業所設定で「取引先コードの利用」が有効な場合のみ実際の値が返り、無効な場合は null が返ります。取引先マスタを外部システムのコードと突合する用途で利用します。',
          examples: ['code001'],
        }),
        Type.Null(),
      ]),
      company_id: Type.Integer({
        minimum: 1,
        description: '事業所ID。取引先が属する事業所の識別子。',
        examples: [1],
      }),
      name: Type.String({
        description:
          '取引先名。事業所内で重複しない一意の名称。取引・請求書などで表示・検索に使われます。',
        examples: ['ABC商店'],
      }),
      update_date: Type.String({
        description:
          '更新日 (yyyy-mm-dd, JST)。取引先情報が最後に更新された日付。start_update_date / end_update_date による絞り込みキーになります。',
        examples: ['2024-12-17'],
      }),
      available: Type.Boolean({
        description:
          '使用可能フラグ。取引先が入力候補として表示可能かを示します。\n<ul>\n  <li>true: 使用可能。Web 画面の取引登録時などに入力候補として表示されます。本 API で新規作成した取引先は常に true になります。</li>\n  <li>false: 使用停止。入力候補として表示されません（取引先自体は削除されず、取引作成 API で false の取引先を指定すれば利用可能）。</li>\n</ul>',
      }),
      shortcut1: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 255,
            description:
              'ショートカット1 (255 文字以内)。取引先検索用の任意キーワード。Web 画面のショートカット入力で利用されます。',
            examples: ['ABC'],
          }),
          Type.Null(),
        ]),
      ),
      shortcut2: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 255,
            description:
              'ショートカット2 (255 文字以内)。shortcut1 に加えて指定できる補助的な検索キーワード。',
            examples: ['501'],
          }),
          Type.Null(),
        ]),
      ),
      org_code: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 1,
            maximum: 2,
            description:
              '事業所種別。\n<ul>\n  <li>null: 未設定</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
            examples: [1],
          }),
          Type.Null(),
        ]),
      ),
      country_code: Type.Optional(
        Type.String({
          description: '地域。\n<ul>\n  <li>JP: 国内</li>\n  <li>ZZ: 国外</li>\n</ul>\n',
          examples: ['JP'],
        }),
      ),
      long_name: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 255,
            description:
              '正式名称（255 文字以内）。取引先の正式な法人・屋号名称。請求書などの帳票に印字される名称。',
            examples: ['株式会社ABC商店'],
          }),
          Type.Null(),
        ]),
      ),
      name_kana: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 255,
            description:
              'カナ名称（255 文字以内）。取引先名の全角カナ表記。Web 画面のカナ検索で利用されます。',
            examples: ['エービーシーショウテン'],
          }),
          Type.Null(),
        ]),
      ),
      default_title: Type.Optional(
        Type.Union([
          Type.String({
            description:
              '敬称。請求書などで取引先名の後ろに付与される敬称。御中、様、(空白) の 3 つから選択します。',
            examples: ['御中'],
          }),
          Type.Null(),
        ]),
      ),
      phone: Type.Optional(
        Type.Union([
          Type.String({
            description: '電話番号。取引先の連絡先電話番号。フォーマットの制約はありません。',
            examples: ['03-1234-5678'],
          }),
          Type.Null(),
        ]),
      ),
      contact_name: Type.Optional(
        Type.Union([
          Type.String({
            description: '担当者 氏名。取引先窓口の担当者名。',
            examples: ['freee太郎'],
          }),
          Type.Null(),
        ]),
      ),
      email: Type.Optional(
        Type.Union([
          Type.String({
            description: '担当者 メールアドレス。取引先窓口の担当者メールアドレス。',
            examples: ['contact@example.com'],
          }),
          Type.Null(),
        ]),
      ),
      payer_walletable_id: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 1,
            description:
              '振込元口座ID（一括振込ファイル用）。この取引先への振込元として設定されている口座 ID。未設定の場合は null。法人スタータープラン（および旧法人プロフェッショナルプラン）未満の事業所ではキー自体が返却されません。',
            examples: [1],
          }),
          Type.Null(),
        ]),
      ),
      transfer_fee_handling_side: Type.Optional(
        Type.Union([Type.Literal('payer'), Type.Literal('payee')], {
          description:
            '振込手数料負担（一括振込ファイル用）。振込手数料をどちらが負担するかを示します。法人スタータープラン（および旧法人プロフェッショナルプラン）未満の事業所ではキー自体が返却されません。\n<ul>\n  <li>payer: 振込元（当方）負担</li>\n  <li>payee: 振込先（先方）負担</li>\n</ul>\n',
          examples: ['payer'],
        }),
      ),
      qualified_invoice_issuer: Type.Optional(
        Type.Boolean({
          description:
            'インボイス制度適格請求書発行事業者フラグ。\n<ul>\n  <li>true: 適格請求書発行事業者</li>\n  <li>false: 非対象事業者</li>\n</ul>\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
          examples: [false],
        }),
      ),
      invoice_registration_number: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'インボイス制度適格請求書発行事業者登録番号。先頭 T + 数字 13 桁の固定 14 文字。未登録の場合は null。\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
            examples: ['T1000000000001'],
          }),
          Type.Null(),
        ]),
      ),
      address_attributes: Type.Optional(
        Type.Object(
          {
            zipcode: Type.Optional(
              Type.Union([
                Type.String({
                  description: '郵便番号（ハイフン含む可）。',
                  examples: ['000-0000'],
                }),
                Type.Null(),
              ]),
            ),
            prefecture_code: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: -1,
                  maximum: 46,
                  description:
                    '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
                  examples: [4],
                }),
                Type.Null(),
              ]),
            ),
            street_name1: Type.Optional(
              Type.Union([
                Type.String({ description: '市区町村・番地。', examples: ['千代田区丸の内1-1-1'] }),
                Type.Null(),
              ]),
            ),
            street_name2: Type.Optional(
              Type.Union([
                Type.String({ description: '建物名・部屋番号など。', examples: ['freeeビル 10F'] }),
                Type.Null(),
              ]),
            ),
          },
          {
            description: '住所情報。取引先に住所が登録されていない場合はキー自体が返却されません。',
          },
        ),
      ),
      partner_doc_setting_attributes: Type.Optional(
        Type.Object(
          {
            sending_method: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('email'),
                    Type.Literal('posting'),
                    Type.Literal('email_and_posting'),
                    Type.Literal('pdf_delivery'),
                    Type.Literal('pdf_delivery_and_posting'),
                  ],
                  {
                    description:
                      '請求書送付方法。null の場合は未設定。\n<ul>\n  <li>email: メール</li>\n  <li>posting: 郵送</li>\n  <li>email_and_posting: メールと郵送</li>\n  <li>pdf_delivery: メール（PDFファイル添付）</li>\n  <li>pdf_delivery_and_posting: メール（PDFファイル添付）と郵送</li>\n</ul>\n',
                    examples: ['posting'],
                  },
                ),
                Type.Null(),
              ]),
            ),
          },
          { description: '請求書送付設定。設定されていない場合はキー自体が返却されません。' },
        ),
      ),
      partner_bank_account_attributes: Type.Optional(
        Type.Object(
          {
            bank_name: Type.Optional(
              Type.Union([
                Type.String({ description: '銀行名。', examples: ['freee銀行'] }),
                Type.Null(),
              ]),
            ),
            bank_name_kana: Type.Optional(
              Type.Union([
                Type.String({ description: '銀行名（カナ）。', examples: ['フリーギンコウ'] }),
                Type.Null(),
              ]),
            ),
            bank_code: Type.Optional(
              Type.Union([
                Type.String({
                  description: '銀行コード（4 桁の統一金融機関コード）。',
                  examples: ['0001'],
                }),
                Type.Null(),
              ]),
            ),
            branch_name: Type.Optional(
              Type.Union([
                Type.String({ description: '支店名。', examples: ['銀座支店'] }),
                Type.Null(),
              ]),
            ),
            branch_kana: Type.Optional(
              Type.Union([
                Type.String({ description: '支店名（カナ）。', examples: ['ギンザシテン'] }),
                Type.Null(),
              ]),
            ),
            branch_code: Type.Optional(
              Type.Union([
                Type.String({ description: '支店番号（3 桁）。', examples: ['999'] }),
                Type.Null(),
              ]),
            ),
            account_type: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('ordinary'),
                    Type.Literal('checking'),
                    Type.Literal('earmarked'),
                    Type.Literal('savings'),
                    Type.Literal('other'),
                  ],
                  {
                    description:
                      '口座種別。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
                    examples: ['ordinary'],
                  },
                ),
                Type.Null(),
              ]),
            ),
            account_number: Type.Optional(
              Type.Union([
                Type.String({ description: '口座番号。', examples: ['1010101'] }),
                Type.Null(),
              ]),
            ),
            account_name: Type.Optional(
              Type.Union([
                Type.String({
                  description: '受取人名（カナ）。全銀フォーマットで送信する際に使用されます。',
                  examples: ['フリータロウ'],
                }),
                Type.Null(),
              ]),
            ),
            long_account_name: Type.Optional(
              Type.Union([
                Type.String({
                  description: '受取人名。振込先の受取人名。',
                  examples: ['freee太郎'],
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              '銀行口座情報（この取引先の受取口座）。口座が登録されていない場合はキー自体が返却されません。',
          },
        ),
      ),
      payment_term_attributes: Type.Optional(
        Type.Object(
          {
            cutoff_day: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 32,
                  description:
                    '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を使います。',
                  examples: [15],
                }),
                Type.Null(),
              ]),
            ),
            additional_months: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 0,
                  maximum: 6,
                  description:
                    '支払月。締め日から数えて何ヶ月後に支払うか。当月を指定する場合は 0。',
                  examples: [1],
                }),
                Type.Null(),
              ]),
            ),
            fixed_day: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 32,
                  description:
                    '支払日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を使います。',
                  examples: [32],
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              '支払期日設定。取引先への支払日を締め日基準で計算するための設定。法人スタータープラン（および旧法人プロフェッショナルプラン）未満、または期日設定が登録されていない場合はキー自体が返却されません。',
          },
        ),
      ),
      invoice_payment_term_attributes: Type.Optional(
        Type.Object(
          {
            cutoff_day: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 32,
                  description:
                    '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を使います。',
                  examples: [15],
                }),
                Type.Null(),
              ]),
            ),
            additional_months: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 0,
                  maximum: 6,
                  description:
                    '入金月。締め日から数えて何ヶ月後に入金されるか。当月を指定する場合は 0。',
                  examples: [1],
                }),
                Type.Null(),
              ]),
            ),
            fixed_day: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  maximum: 32,
                  description:
                    '入金日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を使います。',
                  examples: [32],
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              '請求の入金期日設定。取引先からの入金日を締め日基準で計算するための設定。法人スタータープラン（および旧法人プロフェッショナルプラン）未満、または期日設定が登録されていない場合はキー自体が返却されません。',
          },
        ),
      ),
    }),
  },
  {
    ref: 'partnerResponse',
    description: '単一の取引先を包むレスポンス。取得・作成・更新 API で共通に返されます。',
  },
)

export type PartnerResponse = Static<typeof PartnerResponseSchema>

export const TaxSchema = Type.Object(
  {
    code: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description:
        '税区分コード。取引の作成（POST /api/1/deals）や振替伝票の作成（POST /api/1/manual_journals）などで税区分を指定する際に tax_code として利用します。',
      examples: [21],
    }),
    name: Type.String({ description: '税区分名（システム識別名）', examples: ['sales_with_tax'] }),
    name_ja: Type.String({
      description: '税区分名（日本語表示用）。freee会計の画面上で表示される名称です。',
      examples: ['課税売上'],
    }),
  },
  { ref: 'tax' },
)

export type Tax = Static<typeof TaxSchema>

export const TaxResponseSchema = Type.Object({ tax: TaxSchema }, { ref: 'taxResponse' })

export type TaxResponse = Static<typeof TaxResponseSchema>

export const WalletableSchema = Type.Object(
  {
    id: Type.Integer({
      minimum: 1,
      description:
        '口座ID。取引の作成（POST /api/1/deals）や口座振替（POST /api/1/transfers）などで from_walletable_type / to_walletable_type と併せて指定します。',
      examples: [1],
    }),
    name: Type.String({
      maxLength: 255,
      description: '口座名（255文字以内）',
      examples: ['freee銀行'],
    }),
    bank_id: Type.Union([
      Type.Integer({
        minimum: 1,
        description:
          '連携サービスID。銀行やクレジットカード等のサービス種別を表します。/api/1/banks（連携サービス一覧の取得）で取得できます。type が wallet で連携サービスに紐づかない口座（現金など）の場合は null になります。',
        examples: [3],
      }),
      Type.Null(),
    ]),
    type: Type.Union(
      [Type.Literal('bank_account'), Type.Literal('credit_card'), Type.Literal('wallet')],
      {
        description:
          '口座種別。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
        examples: ['bank_account'],
      },
    ),
    last_synced_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '最終同期成功日時（ISO 8601 形式）。リクエスト時に with_last_synced_at=true を指定した場合のみ返却されます。同期成功実績がない場合や、同期に対応しない口座の場合は null になります。',
          examples: ['2019-01-01T00:00:00+09:00'],
        }),
        Type.Null(),
      ]),
    ),
    sync_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('success'),
          Type.Literal('disabled'),
          Type.Literal('syncing'),
          Type.Literal('token_refresh_error'),
          Type.Literal('unsupported'),
          Type.Literal('other_error'),
        ],
        {
          description:
            '口座の同期ステータス。リクエスト時に with_sync_status=true を指定した場合のみ返却されます。\n* `success` - 同期成功\n* `disabled` - 同期設定なし\n* `syncing` - 同期中\n* `token_refresh_error` - トークンリフレッシュエラー\n* `unsupported` - 同期非対応\n* `other_error` - その他のエラー（詳細はfreee会計画面上でご確認ください）',
          examples: ['success'],
        },
      ),
    ),
    last_balance: Type.Optional(
      Type.Integer({
        description:
          '同期残高（円）。連携サービスから同期した残高です。リクエスト時に with_balance=true を指定した場合のみ返却されます。',
        examples: [1565583],
      }),
    ),
    walletable_balance: Type.Optional(
      Type.Integer({
        description:
          '登録残高（円）。freee会計上の取引から計算される、借方を正とする残高です。リクエスト時に with_balance=true を指定した場合のみ返却されます。',
        examples: [1340261],
      }),
    ),
    update_date: Type.String({
      description: '口座設定の最終更新日（yyyy-mm-dd、JST）',
      examples: ['2020-06-15'],
    }),
  },
  { ref: 'walletable' },
)

export type Walletable = Static<typeof WalletableSchema>

export const WalletableCreateResponseSchema = Type.Object(
  {
    walletable: Type.Object(
      {
        id: Type.Integer({ minimum: 1, description: '口座ID', examples: [1] }),
        name: Type.String({
          maxLength: 255,
          description: '口座名（255文字以内）',
          examples: ['〇〇銀行'],
        }),
        bank_id: Type.Union([
          Type.Integer({
            minimum: 1,
            description:
              '連携サービスID。type が wallet で bank_id を省略して作成した場合は null になります。',
            examples: [1],
          }),
          Type.Null(),
        ]),
        type: Type.Union(
          [Type.Literal('bank_account'), Type.Literal('credit_card'), Type.Literal('wallet')],
          {
            description:
              '口座種別。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
            examples: ['bank_account'],
          },
        ),
      },
      { description: '作成された口座' },
    ),
  },
  { ref: 'walletableCreateResponse' },
)

export type WalletableCreateResponse = Static<typeof WalletableCreateResponseSchema>

export const WalletTxnSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, description: '明細ID', examples: [1] }),
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    date: Type.String({ description: '取引日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    amount: Type.Integer({
      minimum: -9223372036854776000,
      maximum: 9223372036854776000,
      description: '取引金額（単位: 円）。入金・出金の区別は entry_side で表されます。',
      examples: [5000],
    }),
    due_amount: Type.Integer({
      description:
        '取引登録待ち金額（単位: 円）。明細に対してまだ取引が登録されていない金額を表します。取引が未登録（status が 1）の場合は取引金額と同額になり、取引登録が完了する（status が 2 になる）と 0 になります。',
      examples: [0],
    }),
    balance: Type.Union([
      Type.Integer({
        description:
          '残高（単位: 円）。銀行口座等の残高が入ります。Webで残高未設定で登録した場合や、口座明細の作成APIで balance を指定せずに登録した場合などは null になります。',
        examples: [10000],
      }),
      Type.Null(),
    ]),
    entry_side: Type.Union([Type.Literal('income'), Type.Literal('expense')], {
      description: '入金・出金の区分\n* `income` - 入金\n* `expense` - 出金',
      examples: ['income'],
    }),
    walletable_type: Type.Union(
      [Type.Literal('bank_account'), Type.Literal('credit_card'), Type.Literal('wallet')],
      {
        description:
          '口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - 現金・その他の決済口座',
        examples: ['bank_account'],
      },
    ),
    walletable_id: Type.Integer({
      minimum: 1,
      description:
        '口座ID（walletable_type で示される口座のID）。口座の詳細は口座一覧の取得API（GET /api/1/walletables）で確認できます。',
      examples: [1],
    }),
    description: Type.String({
      description:
        '取引内容（銀行やクレジットカードの明細に記載された摘要等）。未設定の場合は空文字列になります。',
      examples: ['振込 カ）ABC'],
    }),
    status: Type.Integer({
      minimum: 1,
      maximum: 6,
      description:
        '明細のステータス\n* `1` - 消込待ち（明細に対する取引が未登録の状態）\n* `2` - 消込済み（明細に対する取引の登録が完了した状態）\n* `3` - 無視（取引を登録せず明細を無視した状態）\n* `4` - 消込中（明細の一部の金額のみ取引登録された状態）\n* `6` - 対象外（取引登録の対象外の明細）',
      examples: [1],
    }),
    rule_matched: Type.Boolean({
      description:
        '登録時に<a href="https://support.freee.co.jp/hc/ja/articles/202848350-明細の自動登録ルールを設定する" target="_blank">自動登録ルールの設定</a>が適用され、登録処理が実行された場合、\ntrueになります。〜を推測する、〜の消込をするの条件の場合は一致してもfalseになります。\n',
      examples: [true],
    }),
  },
  { ref: 'wallet_txn' },
)

export type WalletTxn = Static<typeof WalletTxnSchema>

export const WalletTxnResponseSchema = Type.Object(
  { wallet_txn: WalletTxnSchema },
  { ref: 'walletTxnResponse' },
)

export type WalletTxnResponse = Static<typeof WalletTxnResponseSchema>

export const TransferSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, description: '取引(振替)ID', examples: [1] }),
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    amount: Type.Integer({
      minimum: -9223372036854776000,
      maximum: 9223372036854776000,
      description:
        '振替金額（円）。振替先が複数ある場合は全行の合計金額を返します。支払手数料が設定されている場合は、支払手数料分を加算した金額を返します。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesの各行amountを利用してください。',
      examples: [5000],
      deprecated: true,
    }),
    date: Type.String({ description: '振替日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    from_walletable_type: Type.Union([
      Type.Union(
        [Type.Literal('bank_account'), Type.Literal('wallet'), Type.Literal('credit_card')],
        {
          description:
            '振替元口座の口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
          examples: ['credit_card'],
        },
      ),
      Type.Null(),
    ]),
    from_walletable_id: Type.Integer({
      minimum: 1,
      description: '振替元口座ID。口座一覧の取得（GET /api/1/walletables）で取得できるIDです。',
      examples: [101],
    }),
    from_partner_id: Type.Integer({
      description: '振替元口座行の取引先ID。取引先が設定されていない場合は0を返します。',
      examples: [201],
    }),
    from_partner_code: Type.Union([
      Type.String({
        description:
          '振替元口座行の取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
        examples: ['code001'],
      }),
      Type.Null(),
    ]),
    from_section_id: Type.Union([
      Type.Integer({
        description: '振替元口座行の部門ID。部門が設定されていない場合はnullを返します。',
        examples: [1],
      }),
      Type.Null(),
    ]),
    from_section_code: Type.Union([
      Type.String({
        description:
          '振替元口座行の部門コード。事業所の設定で部門コードの利用が無効の場合、または部門が設定されていない場合はnullを返します。',
        examples: ['code001'],
      }),
      Type.Null(),
    ]),
    from_item_id: Type.Union([
      Type.Integer({
        description: '振替元口座行の品目ID。品目が設定されていない場合はnullを返します。',
        examples: [501],
      }),
      Type.Null(),
    ]),
    from_item_code: Type.Union([
      Type.String({
        description:
          '振替元口座行の品目コード。事業所の設定で品目コードの利用が無効の場合、または品目が設定されていない場合はnullを返します。',
        examples: ['code001'],
      }),
      Type.Null(),
    ]),
    from_tag_ids: Type.Array(Type.Integer(), {
      description: '振替元口座行のメモタグID',
      examples: [[1, 2, 3]],
    }),
    from_segment_1_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '振替元口座行のセグメント１タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント１タグが設定されていない場合はnullを返します。',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    from_segment_1_tag_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '振替元口座行のセグメント１タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント１タグが設定されていない場合はnullを返します。',
          examples: ['code001'],
        }),
        Type.Null(),
      ]),
    ),
    from_segment_2_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '振替元口座行のセグメント２タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント２タグが設定されていない場合はnullを返します。',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    from_segment_2_tag_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '振替元口座行のセグメント２タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント２タグが設定されていない場合はnullを返します。',
          examples: ['code001'],
        }),
        Type.Null(),
      ]),
    ),
    from_segment_3_tag_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '振替元口座行のセグメント３タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント３タグが設定されていない場合はnullを返します。',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    from_segment_3_tag_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '振替元口座行のセグメント３タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント３タグが設定されていない場合はnullを返します。',
          examples: ['code001'],
        }),
        Type.Null(),
      ]),
    ),
    to_walletable_type: Type.Union([
      Type.Union(
        [Type.Literal('bank_account'), Type.Literal('wallet'), Type.Literal('credit_card')],
        {
          description:
            '振替先口座の口座区分。振替先が複数ある場合は金額が最大の行の値を返します。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesを利用してください。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
          examples: ['bank_account'],
          deprecated: true,
        },
      ),
      Type.Null(),
    ]),
    to_walletable_id: Type.Integer({
      minimum: 1,
      description:
        '振替先口座ID。振替先が複数ある場合は金額が最大の行の値を返します。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesを利用してください。',
      examples: [201],
      deprecated: true,
    }),
    description: Type.Union([
      Type.String({
        description:
          '備考。振替先が複数ある場合は各行の備考を「, 」（カンマと半角スペース）で結合した文字列を返します。備考が未設定の場合はnullを返します。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesの各行descriptionを利用してください。',
        examples: ['備考'],
        deprecated: true,
      }),
      Type.Null(),
    ]),
    to_walletables: Type.Array(
      Type.Object({
        type: Type.Union(
          [Type.Literal('bank_account'), Type.Literal('wallet'), Type.Literal('credit_card')],
          {
            description:
              '振替先口座の口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
            examples: ['bank_account'],
          },
        ),
        id: Type.Integer({
          minimum: 1,
          description: '振替先口座ID。口座一覧の取得（GET /api/1/walletables）で取得できるIDです。',
          examples: [201],
        }),
        amount: Type.Integer({
          minimum: -9223372036854776000,
          maximum: 9223372036854776000,
          description: '振替先口座への振替金額（円）',
          examples: [5000],
        }),
        description: Type.Union([
          Type.String({
            description:
              '備考。振替先の複数指定に対応する以前に作成された取引（振替）では、行の備考が未設定の場合に取引（振替）全体の備考を返します。備考が未設定の場合はnullを返します。',
            examples: ['備考'],
          }),
          Type.Null(),
        ]),
        partner_id: Type.Integer({
          description: '振替先口座行の取引先ID。取引先が設定されていない場合は0を返します。',
          examples: [201],
        }),
        partner_code: Type.Union([
          Type.String({
            description:
              '振替先口座行の取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
            examples: ['code001'],
          }),
          Type.Null(),
        ]),
        section_id: Type.Union([
          Type.Integer({
            description: '振替先口座行の部門ID。部門が設定されていない場合はnullを返します。',
            examples: [1],
          }),
          Type.Null(),
        ]),
        section_code: Type.Union([
          Type.String({
            description:
              '振替先口座行の部門コード。事業所の設定で部門コードの利用が無効の場合、または部門が設定されていない場合はnullを返します。',
            examples: ['code001'],
          }),
          Type.Null(),
        ]),
        item_id: Type.Union([
          Type.Integer({
            description: '振替先口座行の品目ID。品目が設定されていない場合はnullを返します。',
            examples: [501],
          }),
          Type.Null(),
        ]),
        item_code: Type.Union([
          Type.String({
            description:
              '振替先口座行の品目コード。事業所の設定で品目コードの利用が無効の場合、または品目が設定されていない場合はnullを返します。',
            examples: ['code001'],
          }),
          Type.Null(),
        ]),
        tag_ids: Type.Array(Type.Integer(), {
          description: '振替先口座行のメモタグID',
          examples: [[1, 2, 3]],
        }),
        segment_1_tag_id: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                '振替先口座行のセグメント１タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント１タグが設定されていない場合はnullを返します。',
              examples: [1],
            }),
            Type.Null(),
          ]),
        ),
        segment_1_tag_code: Type.Optional(
          Type.Union([
            Type.String({
              description:
                '振替先口座行のセグメント１タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント１タグが設定されていない場合はnullを返します。',
              examples: ['code001'],
            }),
            Type.Null(),
          ]),
        ),
        segment_2_tag_id: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                '振替先口座行のセグメント２タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント２タグが設定されていない場合はnullを返します。',
              examples: [1],
            }),
            Type.Null(),
          ]),
        ),
        segment_2_tag_code: Type.Optional(
          Type.Union([
            Type.String({
              description:
                '振替先口座行のセグメント２タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント２タグが設定されていない場合はnullを返します。',
              examples: ['code001'],
            }),
            Type.Null(),
          ]),
        ),
        segment_3_tag_id: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                '振替先口座行のセグメント３タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント３タグが設定されていない場合はnullを返します。',
              examples: [1],
            }),
            Type.Null(),
          ]),
        ),
        segment_3_tag_code: Type.Optional(
          Type.Union([
            Type.String({
              description:
                '振替先口座行のセグメント３タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント３タグが設定されていない場合はnullを返します。',
              examples: ['code001'],
            }),
            Type.Null(),
          ]),
        ),
      }),
      { description: '振替先口座行（複数）。各行に振替先口座・金額・備考を持つ。' },
    ),
  },
  { ref: 'transfer' },
)

export type Transfer = Static<typeof TransferSchema>

export const TransferResponseSchema = Type.Object(
  { transfer: TransferSchema },
  { ref: 'transferResponse' },
)

export type TransferResponse = Static<typeof TransferResponseSchema>

export const UserParamsSchema = Type.Object(
  {
    display_name: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          '表示名 (20文字以内)。キーを省略した場合は更新されません。空文字を指定すると未設定になります。',
        examples: ['山田太郎'],
      }),
    ),
    first_name: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          '氏名（名） (20文字以内)。キーを省略した場合は更新されません。空文字を指定すると未設定になります。',
        examples: ['太郎'],
      }),
    ),
    last_name: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          '氏名（姓） (20文字以内)。キーを省略した場合は更新されません。空文字を指定すると未設定になります。',
        examples: ['山田'],
      }),
    ),
    first_name_kana: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          '氏名（カナ・名） (20文字以内)。キーを省略した場合は更新されません。空文字を指定すると未設定になります。',
        examples: ['タロウ'],
      }),
    ),
    last_name_kana: Type.Optional(
      Type.String({
        maxLength: 20,
        description:
          '氏名（カナ・姓） (20文字以内)。キーを省略した場合は更新されません。空文字を指定すると未設定になります。',
        examples: ['ヤマダ'],
      }),
    ),
  },
  { ref: 'userParams' },
)

export type UserParams = Static<typeof UserParamsSchema>

export const UserSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, description: 'ユーザーID', examples: [1] }),
    email: Type.String({ description: 'メールアドレス', examples: ['user@example.com'] }),
    display_name: Type.Union([
      Type.String({
        description: '表示名。未設定の場合はnullになります。',
        examples: ['山田太郎'],
      }),
      Type.Null(),
    ]),
    first_name: Type.Union([
      Type.String({
        description: '氏名（名）。未設定の場合はnullになります。',
        examples: ['太郎'],
      }),
      Type.Null(),
    ]),
    last_name: Type.Union([
      Type.String({
        description: '氏名（姓）。未設定の場合はnullになります。',
        examples: ['山田'],
      }),
      Type.Null(),
    ]),
    first_name_kana: Type.Union([
      Type.String({
        description: '氏名（カナ・名）。未設定の場合はnullになります。',
        examples: ['タロウ'],
      }),
      Type.Null(),
    ]),
    last_name_kana: Type.Union([
      Type.String({
        description: '氏名（カナ・姓）。未設定の場合はnullになります。',
        examples: ['ヤマダ'],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'user' },
)

export type User = Static<typeof UserSchema>

export const UserResponseSchema = Type.Object({ user: UserSchema }, { ref: 'userResponse' })

export type UserResponse = Static<typeof UserResponseSchema>

export const MeResponseSchema = Type.Object(
  {
    user: Type.Object({
      id: Type.Integer({ minimum: 1, description: 'ユーザーID', examples: [1] }),
      email: Type.String({ description: 'メールアドレス', examples: ['user@example.com'] }),
      display_name: Type.Union([
        Type.String({
          description: '表示名。未設定の場合はnullになります。',
          examples: ['フリー太郎'],
        }),
        Type.Null(),
      ]),
      first_name: Type.Union([
        Type.String({
          description: '氏名（名）。未設定の場合はnullになります。',
          examples: ['太郎'],
        }),
        Type.Null(),
      ]),
      last_name: Type.Union([
        Type.String({
          description: '氏名（姓）。未設定の場合はnullになります。',
          examples: ['フリー'],
        }),
        Type.Null(),
      ]),
      first_name_kana: Type.Union([
        Type.String({
          description: '氏名（カナ・名）。未設定の場合はnullになります。',
          examples: ['タロウ'],
        }),
        Type.Null(),
      ]),
      last_name_kana: Type.Union([
        Type.String({
          description: '氏名（カナ・姓）。未設定の場合はnullになります。',
          examples: ['フリー'],
        }),
        Type.Null(),
      ]),
      companies: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
            display_name: Type.String({
              description: '事業所の表示名',
              examples: ['freee株式会社'],
            }),
            role: Type.Union(
              [
                Type.Literal('admin'),
                Type.Literal('simple_accounting'),
                Type.Literal('self_only'),
                Type.Literal('read_only'),
                Type.Literal('workflow'),
                Type.Literal('product_linkage'),
                Type.Literal('bookkeeping'),
                Type.Literal('bookkeeping_report'),
                Type.Literal('bookkeeping_simple'),
                Type.Literal('bookkeeping_simple_report'),
                Type.Literal('bookkeeping_prime'),
                Type.Literal('bookkeeping_prime_report'),
                Type.Literal('voucher_mgt'),
                Type.Literal('voucher_mgt_report'),
                Type.Literal('bank_accountant'),
                Type.Literal('bank_accountant_report'),
              ],
              {
                description:
                  'ユーザーの権限\n<ul>\n<li>admin: 管理者</li>\n<li>simple_accounting: 一般（経理）</li>\n<li>self_only: 取引登録のみ</li>\n<li>read_only: 閲覧のみ</li>\n<li>workflow: 申請・承認</li>\n<li>product_linkage: 一般（経理以外）</li>\n</ul>\nカスタム権限を使用している場合は、複製元となったプリセット権限の値が返ります。カスタム権限かどうかはuse_custom_roleで判定できます。',
                examples: ['admin'],
              },
            ),
            use_custom_role: Type.Boolean({
              description: 'カスタム権限（true: 使用する、false: 使用しない）',
              examples: [false],
            }),
            advisor_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  description:
                    'アドバイザープロファイルID。リクエストでcompanies=trueとadvisor=trueを両方指定した場合のみ返ります。アドバイザー事業所でない場合はnullになります。',
                  examples: [1234],
                }),
                Type.Null(),
              ]),
            ),
          }),
          {
            description:
              'ユーザーが所属する事業所の一覧。リクエストでcompanies=trueを指定した場合のみ返ります。',
          },
        ),
      ),
    }),
  },
  { ref: 'meResponse' },
)

export type MeResponse = Static<typeof MeResponseSchema>

export const UserCapabilitySchema = Type.Object(
  {
    read: Type.Optional(Type.Boolean({ description: '閲覧', examples: [true] })),
    create: Type.Optional(Type.Boolean({ description: '作成', examples: [true] })),
    update: Type.Optional(Type.Boolean({ description: '更新', examples: [true] })),
    destroy: Type.Optional(Type.Boolean({ description: '削除', examples: [true] })),
  },
  { ref: 'userCapability' },
)

export type UserCapability = Static<typeof UserCapabilitySchema>

export const UserCapabilityJustConfirmSchema = Type.Object(
  { confirm: Type.Optional(Type.Boolean({ description: '操作', examples: [true] })) },
  { ref: 'userCapabilityJustConfirm' },
)

export type UserCapabilityJustConfirm = Static<typeof UserCapabilityJustConfirmSchema>

export const UserCapabilityJustCreateSchema = Type.Object(
  { create: Type.Optional(Type.Boolean({ description: '作成', examples: [true] })) },
  { ref: 'userCapabilityJustCreate' },
)

export type UserCapabilityJustCreate = Static<typeof UserCapabilityJustCreateSchema>

export const UserCapabilityJustCreateReadSchema = Type.Object(
  {
    create: Type.Optional(Type.Boolean({ description: '作成', examples: [true] })),
    read: Type.Optional(Type.Boolean({ description: '閲覧', examples: [true] })),
  },
  { ref: 'userCapabilityJustCreateRead' },
)

export type UserCapabilityJustCreateRead = Static<typeof UserCapabilityJustCreateReadSchema>

export const UserCapabilityJustReadSchema = Type.Object(
  { read: Type.Optional(Type.Boolean({ description: '閲覧', examples: [true] })) },
  { ref: 'userCapabilityJustRead' },
)

export type UserCapabilityJustRead = Static<typeof UserCapabilityJustReadSchema>

export const UserCapabilityJustReadUpdateSchema = Type.Object(
  {
    read: Type.Optional(Type.Boolean({ description: '閲覧', examples: [true] })),
    update: Type.Optional(Type.Boolean({ description: '更新', examples: [true] })),
  },
  { ref: 'userCapabilityJustReadUpdate' },
)

export type UserCapabilityJustReadUpdate = Static<typeof UserCapabilityJustReadUpdateSchema>

export const UserCapabilityJustReadUpdateDestroySchema = Type.Object(
  {
    read: Type.Optional(Type.Boolean({ description: '閲覧', examples: [true] })),
    update: Type.Optional(Type.Boolean({ description: '更新', examples: [true] })),
    destroy: Type.Optional(Type.Boolean({ description: '削除', examples: [true] })),
  },
  { ref: 'userCapabilityJustReadUpdateDestroy' },
)

export type UserCapabilityJustReadUpdateDestroy = Static<
  typeof UserCapabilityJustReadUpdateDestroySchema
>

export const UserCapabilityJustReadWriteSchema = Type.Object(
  {
    read: Type.Optional(Type.Boolean({ description: '閲覧', examples: [true] })),
    write: Type.Optional(Type.Boolean({ description: '操作', examples: [true] })),
  },
  { ref: 'userCapabilityJustReadWrite' },
)

export type UserCapabilityJustReadWrite = Static<typeof UserCapabilityJustReadWriteSchema>

export const UserCapabilityJustUpdateSchema = Type.Object(
  { update: Type.Optional(Type.Boolean({ description: '更新', examples: [true] })) },
  { ref: 'userCapabilityJustUpdate' },
)

export type UserCapabilityJustUpdate = Static<typeof UserCapabilityJustUpdateSchema>

export const UserCapabilityJustWriteSchema = Type.Object(
  { write: Type.Optional(Type.Boolean({ description: '操作', examples: [true] })) },
  { ref: 'userCapabilityJustWrite' },
)

export type UserCapabilityJustWrite = Static<typeof UserCapabilityJustWriteSchema>

export const UserCapabilityWithSelfOnlySchema = Type.Object(
  {
    read: Type.Optional(Type.Boolean({ description: '閲覧', examples: [true] })),
    create: Type.Optional(Type.Boolean({ description: '作成', examples: [true] })),
    update: Type.Optional(Type.Boolean({ description: '更新', examples: [true] })),
    destroy: Type.Optional(Type.Boolean({ description: '削除', examples: [true] })),
    allowed_target: Type.Optional(
      Type.Union([Type.Literal('self_only'), Type.Literal('all')], {
        description:
          '「自分のみ」がonになっている場合はself_only、offになっている場合はallになります。',
      }),
    ),
  },
  { ref: 'userCapabilityWithSelfOnly' },
)

export type UserCapabilityWithSelfOnly = Static<typeof UserCapabilityWithSelfOnlySchema>

export const UserCapabilityWithConfirmSchema = Type.Object(
  {
    confirm: Type.Optional(Type.Boolean({ description: '「自動で経理」の操作', examples: [true] })),
    read: Type.Optional(Type.Boolean({ description: '「取得した明細」の閲覧', examples: [true] })),
    create: Type.Optional(
      Type.Boolean({ description: '「取得した明細」の作成', examples: [true] }),
    ),
    update: Type.Optional(
      Type.Boolean({ description: '「取得した明細」の更新', examples: [true] }),
    ),
    destroy: Type.Optional(
      Type.Boolean({ description: '「取得した明細」の削除', examples: [true] }),
    ),
  },
  { ref: 'userCapabilityWithConfirm' },
)

export type UserCapabilityWithConfirm = Static<typeof UserCapabilityWithConfirmSchema>

export const UserCapabilityWithSyncSchema = Type.Object(
  {
    read: Type.Optional(Type.Boolean({ description: '「口座」の閲覧', examples: [true] })),
    create: Type.Optional(Type.Boolean({ description: '「口座」の作成', examples: [true] })),
    update: Type.Optional(Type.Boolean({ description: '「口座」の更新', examples: [true] })),
    destroy: Type.Optional(Type.Boolean({ description: '「口座」の削除', examples: [true] })),
    sync: Type.Optional(
      Type.Boolean({
        description: '「口座の同期」の実行（廃止予定）',
        examples: [true],
        deprecated: true,
      }),
    ),
  },
  { ref: 'userCapabilityWithSync' },
)

export type UserCapabilityWithSync = Static<typeof UserCapabilityWithSyncSchema>

export const UserCapabilityWithWriteSchema = Type.Object(
  {
    read: Type.Optional(Type.Boolean({ description: '閲覧', examples: [true] })),
    create: Type.Optional(Type.Boolean({ description: '作成', examples: [true] })),
    update: Type.Optional(Type.Boolean({ description: '更新', examples: [true] })),
    destroy: Type.Optional(Type.Boolean({ description: '削除', examples: [true] })),
    write: Type.Optional(Type.Boolean({ description: '操作', examples: [true] })),
  },
  { ref: 'userCapabilityWithWrite' },
)

export type UserCapabilityWithWrite = Static<typeof UserCapabilityWithWriteSchema>

export const ReceiptSchema = Type.Object(
  {
    id: Type.Integer({
      minimum: 1,
      description: 'ファイルボックス（証憑ファイル）ID',
      examples: [1],
    }),
    status: Type.Union(
      [Type.Literal('confirmed'), Type.Literal('deleted'), Type.Literal('ignored')],
      {
        description: 'ステータス（confirmed:確認済み, deleted:削除済み, ignored:無視）',
        examples: ['confirmed'],
      },
    ),
    description: Type.Optional(
      Type.String({
        description: 'メモ。未設定の場合は空文字を返します。',
        examples: ['タクシー利用'],
      }),
    ),
    mime_type: Type.String({
      description:
        'ファイルのMIMEタイプ（例：image/png, image/jpeg, application/pdf）。ダウンロードAPIのレスポンスのContent-Typeもこの値になります。',
      examples: ['image/png'],
    }),
    origin: Type.Union(
      [
        Type.Literal('unknown'),
        Type.Literal('web'),
        Type.Literal('mobile_camera'),
        Type.Literal('mobile_album'),
        Type.Literal('scansnap'),
        Type.Literal('scannable'),
        Type.Literal('dropbox'),
        Type.Literal('mail'),
        Type.Literal('safety_contact_file'),
        Type.Literal('public_api'),
      ],
      { description: 'アップロード元種別', examples: ['public_api'] },
    ),
    created_at: Type.String({
      description: 'アップロード日時（ISO8601形式）',
      examples: ['2019-12-17T18:30:24+09:00'],
    }),
    user: Type.Union([
      Type.Object(
        {
          id: Type.Integer({ description: 'ユーザーID', examples: [1] }),
          email: Type.String({ description: 'メールアドレス', examples: ['contact@example.com'] }),
          display_name: Type.Optional(
            Type.Union([
              Type.String({ description: '表示名', examples: ['フリー太郎'] }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'ファイルをアップロードしたユーザー' },
      ),
      Type.Null(),
    ]),
    receipt_metadatum: Type.Optional(
      Type.Union([
        Type.Object(
          {
            partner_name: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 255,
                  description: '発行元',
                  examples: ['freeeパートナー'],
                }),
                Type.Null(),
              ]),
            ),
            issue_date: Type.Optional(
              Type.Union([
                Type.String({ description: '発行日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
                Type.Null(),
              ]),
            ),
            amount: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: -9223372036854776000,
                  maximum: 9223372036854776000,
                  description: '金額（円）',
                  examples: [5250],
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: '電子帳簿保存法の検索要件に対応するメタデータ（発行元・発行日・金額）' },
        ),
        Type.Null(),
      ]),
    ),
    qualified_invoice: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('qualified'), Type.Literal('not_qualified'), Type.Literal('unselected')],
          {
            description:
              '適格請求書等（qualified: 該当する、not_qualified: 該当しない、unselected: 未選択、null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）',
            examples: ['qualified'],
          },
        ),
        Type.Null(),
      ]),
    ),
    invoice_registration_number: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^T[1-9][0-9]{12}$',
          minLength: 14,
          maxLength: 14,
          description:
            'インボイス制度適格請求書発行事業者登録番号（null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
          examples: ['T1000000000001'],
        }),
        Type.Null(),
      ]),
    ),
    document_type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('receipt'), Type.Literal('invoice'), Type.Literal('other')], {
          description:
            '書類の種類（receipt: 領収書、invoice: 請求書、other: その他、null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）',
          examples: ['receipt'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'receipt' },
)

export type Receipt = Static<typeof ReceiptSchema>

export const ReceiptResponseSchema = Type.Object(
  { receipt: ReceiptSchema },
  { ref: 'receiptResponse' },
)

export type ReceiptResponse = Static<typeof ReceiptResponseSchema>

export const ExpenseApplicationsIndexResponseSchema = Type.Object(
  {
    expense_applications: Type.Array(
      Type.Object({
        id: Type.Integer({ minimum: 1, description: '経費申請ID', examples: [1] }),
        company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
        title: Type.String({ description: '申請タイトル', examples: ['大阪出張'] }),
        issue_date: Type.Union([
          Type.String({ description: '申請日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
          Type.Null(),
        ]),
        description: Type.Optional(
          Type.String({ description: '備考', examples: ['◯◯連携先ID: cx12345'] }),
        ),
        total_amount: Type.Optional(Type.Integer({ description: '合計金額', examples: [15200] })),
        status: Type.Union(
          [
            Type.Literal('draft'),
            Type.Literal('in_progress'),
            Type.Literal('approved'),
            Type.Literal('rejected'),
            Type.Literal('feedback'),
          ],
          {
            description:
              '申請ステータス(draft:下書き, in_progress:申請中, approved:承認済, rejected:却下, feedback:差戻し)',
            examples: ['draft'],
          },
        ),
        section_id: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: 1, description: '部門ID', examples: [101] }),
            Type.Null(),
          ]),
        ),
        tag_ids: Type.Optional(
          Type.Array(Type.Integer({ minimum: 1, examples: [202] }), { description: 'メモタグID' }),
        ),
        purchase_lines: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Integer({ minimum: 1, description: '経費申請の申請行ID', examples: [1] }),
              transaction_date: Type.Optional(
                Type.Union([
                  Type.String({ description: '発生日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
                  Type.Null(),
                ]),
              ),
              receipt_id: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 1,
                    description: 'ファイルボックス（証憑ファイル）ID',
                    examples: [606],
                  }),
                  Type.Null(),
                ]),
              ),
              sub_receipt_ids: Type.Optional(
                Type.Array(Type.Integer({ minimum: 1, examples: [606] }), {
                  description: '補足資料（配列）\n  receipt_id（証憑ファイル）を指定してください。',
                }),
              ),
              use_currency: Type.Optional(
                Type.Boolean({ description: '外貨を利用しているか', examples: [true] }),
              ),
              expense_application_purchase_line_currency: Type.Optional(
                Type.Union([
                  Type.Object(
                    {
                      currency_id: Type.Optional(
                        Type.Integer({ minimum: 1, description: '通貨ID', examples: [1] }),
                      ),
                      currency_code: Type.Optional(
                        Type.String({ description: '通貨コード（ISO 4217）', examples: ['USD'] }),
                      ),
                      exchange_rate: Type.Optional(
                        Type.Union([
                          Type.String({
                            description: '為替レート（小数文字列）。未設定の場合はnullになります。',
                            examples: ['150.25'],
                          }),
                          Type.Null(),
                        ]),
                      ),
                    },
                    { description: '申請行の通貨情報。外貨を利用していない場合はnullになります。' },
                  ),
                  Type.Null(),
                ]),
              ),
              expense_application_lines: Type.Optional(
                Type.Array(
                  Type.Object({
                    id: Type.Integer({ minimum: 1, description: '明細行ID', examples: [1] }),
                    description: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: '内容',
                          examples: ['交通費：新幹線往復（東京〜大阪）'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    amount: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        maximum: 2147483647,
                        description: '金額',
                        examples: [15200],
                      }),
                    ),
                    expense_application_line_template_id: Type.Optional(
                      Type.Union([
                        Type.Integer({ minimum: 1, description: '経費科目ID', examples: [505] }),
                        Type.Null(),
                      ]),
                    ),
                    expense_application_line_currency_amount: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            currency_amount: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    '外貨額（小数文字列）。未設定の場合はnullになります。',
                                  examples: ['100.0'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            system_calc_amount: Type.Optional(
                              Type.Integer({
                                description:
                                  '外貨額と為替レートからシステムが計算した円換算額（参考値）。amountとは別に保存され、amountを指定した場合でもamountとは連動しません。',
                                examples: [15025],
                              }),
                            ),
                          },
                          {
                            description:
                              '明細行の外貨額。外貨を利用していない場合はnullになります。',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    tag_assignment: Type.Optional(
                      Type.Union([Type.Literal('application'), Type.Literal('line')], {
                        description:
                          '明細行の部門・メモタグ・セグメントの付与先\n* `application` - 申請全体に付与（画面の「申請全体に合わせる」）\n* `line` - 明細に個別付与（画面の「個別付与」）',
                        examples: ['line'],
                      }),
                    ),
                    section_id: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          minimum: 1,
                          description:
                            '明細行の部門ID\ntag_assignmentがapplicationの場合は申請全体のsection_idと同じ値を返します。部門が設定されていない場合はnullになります。',
                          examples: [101],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    tag_ids: Type.Optional(
                      Type.Array(Type.Integer({ minimum: 1, examples: [202] }), {
                        description:
                          '明細行のメモタグID\ntag_assignmentがapplicationの場合は申請全体のtag_idsと同じ値を返します。',
                      }),
                    ),
                    segment_1_tag_id: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          minimum: 1,
                          description:
                            '明細行のセグメント１タグID\ntag_assignmentがapplicationの場合は申請全体のsegment_1_tag_idと同じ値を返します。タグが設定されていない場合はnullになります。',
                          examples: [1],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    segment_2_tag_id: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          minimum: 1,
                          description:
                            '明細行のセグメント２タグID\ntag_assignmentがapplicationの場合は申請全体のsegment_2_tag_idと同じ値を返します。タグが設定されていない場合はnullになります。',
                          examples: [2],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    segment_3_tag_id: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          minimum: 1,
                          description:
                            '明細行のセグメント３タグID\ntag_assignmentがapplicationの場合は申請全体のsegment_3_tag_idと同じ値を返します。タグが設定されていない場合はnullになります。',
                          examples: [3],
                        }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                  { description: '明細行一覧（配列）' },
                ),
              ),
            }),
            { description: '経費申請の申請行一覧（配列）' },
          ),
        ),
        deal_id: Type.Union([
          Type.Integer({
            minimum: 1,
            description:
              '取引ID (申請ステータス:statusがapprovedで、取引が存在する時のみdeal_idが表示されます)',
            examples: [1],
          }),
          Type.Null(),
        ]),
        deal_status: Type.Union([
          Type.Union([Type.Literal('settled'), Type.Literal('unsettled')], {
            description:
              '取引ステータス (申請ステータス:statusがapprovedで、取引が存在する時のみdeal_statusが表示されます settled:精算済み, unsettled:清算待ち)',
            examples: ['settled'],
          }),
          Type.Null(),
        ]),
        applicant_id: Type.Integer({
          minimum: 1,
          description: '申請者のユーザーID',
          examples: [1],
        }),
        proxy_applicant_id: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              description:
                '代理申請者のユーザーID。\n他のユーザーが申請者に代わって申請した場合に、その代理申請者のユーザーIDが入る。\n代理申請ではない場合は null。',
              examples: [2],
            }),
            Type.Null(),
          ]),
        ),
        application_number: Type.String({ description: '申請No.', examples: ['2'] }),
        current_step_id: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: 1, description: '現在承認ステップID', examples: [1] }),
            Type.Null(),
          ]),
        ),
        current_round: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 2147483647,
            description:
              '現在のround。差し戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
            examples: [1],
          }),
        ),
        segment_1_tag_id: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: 1, description: 'セグメント１タグID', examples: [1] }),
            Type.Null(),
          ]),
        ),
        segment_2_tag_id: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: 1, description: 'セグメント２タグID', examples: [2] }),
            Type.Null(),
          ]),
        ),
        segment_3_tag_id: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: 1, description: 'セグメント３タグID', examples: [3] }),
            Type.Null(),
          ]),
        ),
      }),
    ),
  },
  { ref: 'expenseApplicationsIndexResponse' },
)

export type ExpenseApplicationsIndexResponse = Static<typeof ExpenseApplicationsIndexResponseSchema>

export const ExpenseApplicationLineTemplateAmountCalculationConditionSchema = Type.Union(
  [
    Type.Object(
      {
        type: Type.Literal('applicant_position', {
          description: '条件の種類 (applicant_position: 申請者の役職による条件)',
          examples: ['applicant_position'],
        }),
        match: Type.Union([Type.Literal('any_of'), Type.Literal('none_of')], {
          description: '役職の比較方法 (any_of: いずれかに一致, none_of: いずれにも一致しない)',
          examples: ['any_of'],
        }),
        position_ids: Type.Array(Type.Integer({ minimum: 1 }), {
          minItems: 1,
          description: '条件に使用する役職IDの配列 (1件以上)。役職IDは人事労務の役職から取得します',
          examples: [[3, 7]],
        }),
      },
      { additionalProperties: false, description: '申請者の役職による条件' },
    ),
    Type.Object(
      {
        type: Type.Literal('unsupported', {
          description: '条件の種類 (unsupported: 本APIで表現できない条件)',
          examples: ['unsupported'],
        }),
      },
      {
        additionalProperties: false,
        description: '本APIで表現できない条件。レスポンス専用で、リクエストには指定できません',
      },
    ),
  ],
  {
    ref: 'expenseApplicationLineTemplateAmountCalculationCondition',
    description:
      'ルールの適用条件。typeで条件の種類を表します。\n- applicant_position: 申請者の役職による条件。match と position_ids を持ちます\n- unsupported: 本APIで表現できない条件 (Web版freee会計の旧設定で作成された条件式)。レスポンス専用で、リクエストには指定できません。条件を変更する場合は applicant_position の条件で送り直してください',
  },
)

export type ExpenseApplicationLineTemplateAmountCalculationCondition = Static<
  typeof ExpenseApplicationLineTemplateAmountCalculationConditionSchema
>

export const ExpenseApplicationResponseSchema = Type.Object(
  {
    expense_application: Type.Object({
      id: Type.Integer({ minimum: 1, description: '経費申請ID', examples: [1] }),
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      title: Type.String({ description: '申請タイトル', examples: ['大阪出張'] }),
      issue_date: Type.Union([
        Type.String({ description: '申請日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        Type.Null(),
      ]),
      description: Type.Optional(
        Type.Union([
          Type.String({ description: '備考', examples: ['◯◯連携先ID: cx12345'] }),
          Type.Null(),
        ]),
      ),
      total_amount: Type.Optional(Type.Integer({ description: '合計金額', examples: [15200] })),
      status: Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('in_progress'),
          Type.Literal('approved'),
          Type.Literal('rejected'),
          Type.Literal('feedback'),
        ],
        {
          description:
            '申請ステータス(draft:下書き, in_progress:申請中, approved:承認済, rejected:却下, feedback:差戻し)',
          examples: ['draft'],
        },
      ),
      section_id: Type.Optional(
        Type.Union([
          Type.Integer({ minimum: 1, description: '部門ID', examples: [101] }),
          Type.Null(),
        ]),
      ),
      tag_ids: Type.Optional(
        Type.Array(Type.Integer({ minimum: 1, examples: [202] }), { description: 'メモタグID' }),
      ),
      purchase_lines: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Integer({ minimum: 1, description: '経費申請の申請行ID', examples: [1] }),
            transaction_date: Type.Optional(
              Type.Union([
                Type.String({ description: '発生日(yyyy-mm-dd)', examples: ['2019-12-17'] }),
                Type.Null(),
              ]),
            ),
            receipt_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 1,
                  description: 'ファイルボックス（証憑ファイル）ID',
                  examples: [606],
                }),
                Type.Null(),
              ]),
            ),
            sub_receipt_ids: Type.Optional(
              Type.Array(Type.Integer({ minimum: 1, examples: [606] }), {
                description: '補足資料（配列）\n  receipt_id（証憑ファイル）を指定してください。',
              }),
            ),
            use_currency: Type.Optional(
              Type.Boolean({ description: '外貨を利用しているか', examples: [true] }),
            ),
            expense_application_purchase_line_currency: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    currency_id: Type.Optional(
                      Type.Integer({ minimum: 1, description: '通貨ID', examples: [1] }),
                    ),
                    currency_code: Type.Optional(
                      Type.String({ description: '通貨コード（ISO 4217）', examples: ['USD'] }),
                    ),
                    exchange_rate: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: '為替レート（小数文字列）。未設定の場合はnullになります。',
                          examples: ['150.25'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  { description: '申請行の通貨情報。外貨を利用していない場合はnullになります。' },
                ),
                Type.Null(),
              ]),
            ),
            expense_application_lines: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.Integer({ minimum: 1, description: '明細行ID', examples: [1] }),
                  description: Type.Optional(
                    Type.Union([
                      Type.String({
                        description: '内容',
                        examples: ['交通費：新幹線往復（東京〜大阪）'],
                      }),
                      Type.Null(),
                    ]),
                  ),
                  amount: Type.Optional(
                    Type.Integer({
                      minimum: 0,
                      maximum: 2147483647,
                      description: '金額',
                      examples: [15200],
                    }),
                  ),
                  expense_application_line_template_id: Type.Optional(
                    Type.Union([
                      Type.Integer({ minimum: 1, description: '経費科目ID', examples: [505] }),
                      Type.Null(),
                    ]),
                  ),
                  expense_application_line_currency_amount: Type.Optional(
                    Type.Union([
                      Type.Object(
                        {
                          currency_amount: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: '外貨額（小数文字列）。未設定の場合はnullになります。',
                                examples: ['100.0'],
                              }),
                              Type.Null(),
                            ]),
                          ),
                          system_calc_amount: Type.Optional(
                            Type.Integer({
                              description:
                                '外貨額と為替レートからシステムが計算した円換算額（参考値）。amountとは別に保存され、amountを指定した場合でもamountとは連動しません。',
                              examples: [15025],
                            }),
                          ),
                        },
                        {
                          description: '明細行の外貨額。外貨を利用していない場合はnullになります。',
                        },
                      ),
                      Type.Null(),
                    ]),
                  ),
                  custom_values: Type.Optional(
                    Type.Array(
                      Type.Object({
                        key: Type.String({
                          maxLength: 64,
                          description:
                            'カスタム申請項目のキー。経費科目API のカスタム申請項目が返すkeyと同じ値です。\n経費科目の中で一意で、経費申請の作成時にも同じキーで指定します。',
                          examples: ['travel_days'],
                        }),
                        type: Type.Union(
                          [
                            Type.Literal('single_line_string'),
                            Type.Literal('multi_line_string'),
                            Type.Literal('date'),
                            Type.Literal('date_range'),
                            Type.Literal('datetime'),
                            Type.Literal('pulldown'),
                            Type.Literal('radio_button'),
                            Type.Literal('checkbox'),
                            Type.Literal('number'),
                          ],
                          {
                            description:
                              'カスタム申請項目の入力形式\n(single_line_string: 一行文字列, multi_line_string: 複数行文字列, date: 日付,\ndate_range: 期間, datetime: 日時, pulldown: プルダウン, radio_button: ラジオボタン,\ncheckbox: チェックボックス, number: 数値)',
                            examples: ['number'],
                          },
                        ),
                        value: Type.Union([
                          Type.Any({
                            description:
                              '入力値。形式はtypeによって決まります。\nsingle_line_string, multi_line_string, pulldown, radio_button: 文字列\ndate: 日付の文字列 (yyyy-mm-dd)\ndatetime: 日時の文字列 (yyyy-mm-dd hh:mm)\ndate_range: start_date（開始日, yyyy-mm-dd）とend_date（終了日, yyyy-mm-dd）を持つオブジェクト\ncheckbox: 選択された選択肢の文字列（配列）\nnumber: 数値\n未入力の場合はnullになります。',
                            examples: [3],
                          }),
                          Type.Null(),
                        ]),
                      }),
                      {
                        description:
                          'カスタム申請項目の入力値（配列）\n経費科目に設定されたカスタム申請項目のうち、値が登録されているものを返します。',
                      },
                    ),
                  ),
                  amount_calculate_result: Type.Optional(
                    Type.Union([
                      Type.Object(
                        {
                          calculated_amount: Type.Integer({
                            description: '計算式によって算出された金額',
                            examples: [15000],
                          }),
                          applied_rule: Type.Object(
                            {
                              condition:
                                ExpenseApplicationLineTemplateAmountCalculationConditionSchema,
                              formula: Type.String({
                                description:
                                  '適用された金額計算式。カスタム申請項目の参照は{key}で表します。\n経費科目APIのamount_calculation_setting.rules[].formulaと同じ公開文法です。',
                                examples: ['{travel_days}*5000'],
                              }),
                            },
                            {
                              description:
                                '適用された金額計算ルール。\n経費科目APIのamount_calculation_setting.rulesと同じ構造なので、\nどのルールが適用されたかを突き合わせられます。',
                            },
                          ),
                          evaluated_as: Type.Object(
                            {
                              group_id: Type.Union([
                                Type.Integer({
                                  minimum: 1,
                                  description: '申請者の所属部門ID。未設定の場合はnull',
                                  examples: [10],
                                }),
                                Type.Null(),
                              ]),
                              position_id: Type.Union([
                                Type.Integer({
                                  minimum: 1,
                                  description: '申請者の役職ID。未設定の場合はnull',
                                  examples: [3],
                                }),
                                Type.Null(),
                              ]),
                            },
                            { description: '金額計算の条件判定に用いた申請者の所属情報' },
                          ),
                        },
                        {
                          description:
                            '金額計算方法による計算結果\n経費科目に金額計算方法が設定されている明細行のみ値が入ります。設定されていない場合はnullになります。',
                        },
                      ),
                      Type.Null(),
                    ]),
                  ),
                  tag_assignment: Type.Optional(
                    Type.Union([Type.Literal('application'), Type.Literal('line')], {
                      description:
                        '明細行の部門・メモタグ・セグメントの付与先\n* `application` - 申請全体に付与（画面の「申請全体に合わせる」）\n* `line` - 明細に個別付与（画面の「個別付与」）',
                      examples: ['line'],
                    }),
                  ),
                  section_id: Type.Optional(
                    Type.Union([
                      Type.Integer({
                        minimum: 1,
                        description:
                          '明細行の部門ID\ntag_assignmentがapplicationの場合は申請全体のsection_idと同じ値を返します。部門が設定されていない場合はnullになります。',
                        examples: [101],
                      }),
                      Type.Null(),
                    ]),
                  ),
                  tag_ids: Type.Optional(
                    Type.Array(Type.Integer({ minimum: 1, examples: [202] }), {
                      description:
                        '明細行のメモタグID\ntag_assignmentがapplicationの場合は申請全体のtag_idsと同じ値を返します。',
                    }),
                  ),
                  segment_1_tag_id: Type.Optional(
                    Type.Union([
                      Type.Integer({
                        minimum: 1,
                        description:
                          '明細行のセグメント１タグID\ntag_assignmentがapplicationの場合は申請全体のsegment_1_tag_idと同じ値を返します。タグが設定されていない場合はnullになります。',
                        examples: [1],
                      }),
                      Type.Null(),
                    ]),
                  ),
                  segment_2_tag_id: Type.Optional(
                    Type.Union([
                      Type.Integer({
                        minimum: 1,
                        description:
                          '明細行のセグメント２タグID\ntag_assignmentがapplicationの場合は申請全体のsegment_2_tag_idと同じ値を返します。タグが設定されていない場合はnullになります。',
                        examples: [2],
                      }),
                      Type.Null(),
                    ]),
                  ),
                  segment_3_tag_id: Type.Optional(
                    Type.Union([
                      Type.Integer({
                        minimum: 1,
                        description:
                          '明細行のセグメント３タグID\ntag_assignmentがapplicationの場合は申請全体のsegment_3_tag_idと同じ値を返します。タグが設定されていない場合はnullになります。',
                        examples: [3],
                      }),
                      Type.Null(),
                    ]),
                  ),
                }),
                { description: '明細行一覧（配列）' },
              ),
            ),
          }),
          { description: '経費申請の申請行一覧（配列）' },
        ),
      ),
      deal_id: Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '取引ID (申請ステータス:statusがapprovedで、取引が存在する時のみdeal_idが表示されます)',
          examples: [1],
        }),
        Type.Null(),
      ]),
      deal_status: Type.Union([
        Type.Union([Type.Literal('settled'), Type.Literal('unsettled')], {
          description:
            '取引ステータス (申請ステータス:statusがapprovedで、取引が存在する時のみdeal_statusが表示されます settled:精算済み, unsettled:清算待ち)',
          examples: ['settled'],
        }),
        Type.Null(),
      ]),
      applicant_id: Type.Integer({ minimum: 1, description: '申請者のユーザーID', examples: [1] }),
      proxy_applicant_id: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 1,
            description:
              '代理申請者のユーザーID。\n他のユーザーが申請者に代わって申請した場合に、その代理申請者のユーザーIDが入る。\n代理申請ではない場合は null。',
            examples: [2],
          }),
          Type.Null(),
        ]),
      ),
      approvers: Type.Array(
        Type.Object({
          step_id: Type.Integer({ minimum: 1, description: '承認ステップID', examples: [1] }),
          user_id: Type.Union([
            Type.Integer({
              minimum: 1,
              description:
                '承認者のユーザーID\n下記の場合はnullになります。\n<ul>\n  <li>resource_type:selected_userの場合で承認者未指定時</li>\n  <li>resource_type:or_positionで前stepで部門未指定の場合</li>\n</ul>',
              examples: [1],
            }),
            Type.Null(),
          ]),
          status: Type.Union(
            [
              Type.Literal('initial'),
              Type.Literal('approved'),
              Type.Literal('rejected'),
              Type.Literal('feedback'),
            ],
            {
              description:
                '承認者の承認状態\n* `initial` - 初期状態\n* `approved` - 承認済\n* `rejected` - 却下\n* `feedback` - 差戻し',
              examples: ['initial'],
            },
          ),
          is_force_action: Type.Boolean({ description: '特権承認済みかどうか', examples: [true] }),
          resource_type: Type.Union(
            [
              Type.Literal('predefined_user'),
              Type.Literal('selected_user'),
              Type.Literal('unspecified'),
              Type.Literal('and_resource'),
              Type.Literal('or_resource'),
              Type.Literal('and_position'),
              Type.Literal('or_position'),
              Type.Literal('switchable'),
            ],
            {
              description:
                '承認ステップの承認方法\n* `predefined_user` - メンバー指定 (1人)\n* `selected_user` - 申請時にメンバー指定\n* `unspecified` - 指定なし\n* `and_resource` - メンバー指定 (複数、全員の承認)\n* `or_resource` - メンバー指定 (複数、1人の承認)\n* `and_position` - 役職指定 (複数、全員の承認)\n* `or_position` - 役職指定 (複数、1人の承認)\n* `switchable` - 経路分岐',
              examples: ['predefined_user'],
            },
          ),
        }),
        {
          description:
            '承認者（配列）\n  承認ステップのresource_typeがunspecified (指定なし)の場合はapproversはレスポンスに含まれません。\n  しかし、resource_typeがunspecifiedの承認ステップにおいて誰かが承認・却下・差し戻しのいずれかのアクションを取った後は、\n  approversはレスポンスに含まれるようになります。\n  その場合approversにはアクションを行ったステップのIDとアクションを行ったユーザーのIDが含まれます。',
        },
      ),
      application_number: Type.String({ description: '申請No.', examples: ['2'] }),
      approval_flow_route_id: Type.Integer({
        minimum: 1,
        description: '申請経路ID',
        examples: [1],
      }),
      comments: Type.Array(
        Type.Object({
          comment: Type.String({ description: 'コメント内容', examples: ['訂正をお願いします。'] }),
          user_id: Type.Integer({ minimum: 1, description: 'ユーザーID', examples: [1] }),
          posted_at: Type.String({
            description: 'コメント日時(ISO8601形式)',
            examples: ['2019-12-17T18:30:24+09:00'],
          }),
        }),
        { description: '経費申請のコメント一覧（配列）' },
      ),
      approval_flow_logs: Type.Array(
        Type.Object({
          action: Type.Union(
            [
              Type.Literal('apply'),
              Type.Literal('approve'),
              Type.Literal('force_approve'),
              Type.Literal('cancel'),
              Type.Literal('reject'),
              Type.Literal('feedback'),
            ],
            {
              description:
                '操作(apply: 申請, approve: 承認, force_approve: 特権承認, cancel: 取消, reject: 却下, feedback: 差戻し)',
              examples: ['approve'],
            },
          ),
          user_id: Type.Integer({ minimum: 1, description: 'ユーザーID', examples: [1] }),
          updated_at: Type.String({
            description: '更新日時(ISO8601形式)',
            examples: ['2019-12-17T18:30:24+09:00'],
          }),
        }),
        { description: '経費申請の承認履歴（配列）' },
      ),
      current_step_id: Type.Union([
        Type.Integer({ minimum: 1, description: '現在承認ステップID', examples: [1] }),
        Type.Null(),
      ]),
      current_round: Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          '現在のround。差し戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
        examples: [1],
      }),
      parent_id: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 1,
            description:
              '親申請ID。\n各種申請または購買申請が使用可能なプランの事業所でのみレスポンスに含まれる（キー自体が存在しない場合がある）。\n関連付けが解除されている場合や親申請が未設定の場合は null。',
            examples: [2],
          }),
          Type.Null(),
        ]),
      ),
      parent_type: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('ApprovalRequest'), Type.Literal('PurchaseRequest')], {
            description:
              '親申請の種別。parent_id とペアで返却される。\n* `ApprovalRequest` - 各種申請\n* `PurchaseRequest` - 購買申請\n\n各種申請または購買申請が使用可能なプランの事業所でのみレスポンスに含まれる（キー自体が存在しない場合がある）。\n関連付けが解除されている場合や親申請が未設定の場合は null。',
            examples: ['ApprovalRequest'],
          }),
          Type.Null(),
        ]),
      ),
      segment_1_tag_id: Type.Optional(
        Type.Union([
          Type.Integer({ minimum: 1, description: 'セグメント１タグID', examples: [1] }),
          Type.Null(),
        ]),
      ),
      segment_2_tag_id: Type.Optional(
        Type.Union([
          Type.Integer({ minimum: 1, description: 'セグメント２タグID', examples: [2] }),
          Type.Null(),
        ]),
      ),
      segment_3_tag_id: Type.Optional(
        Type.Union([
          Type.Integer({ minimum: 1, description: 'セグメント３タグID', examples: [3] }),
          Type.Null(),
        ]),
      ),
    }),
  },
  { ref: 'expenseApplicationResponse' },
)

export type ExpenseApplicationResponse = Static<typeof ExpenseApplicationResponseSchema>

export const ExpenseApplicationLineTemplateCustomFormPartSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'カスタム申請項目ID。サーバーが採番し、レスポンスでは常に返します。\n更新時に既存の項目を指す場合だけ指定し、新規に追加する項目では省略します。\n作成時は指定しても無視され、新しいIDが採番されます。取得した経費科目の内容をそのまま送ると、その内容をコピーした経費科目を作成できます。\n経費科目の更新で経費科目が作り直されると振り直されるため、項目を安定して識別する用途にはkeyを使ってください。',
        examples: [1],
      }),
    ),
    key: Type.String({
      pattern: '^[a-z][a-z0-9_]*$',
      minLength: 1,
      maxLength: 64,
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる1〜64文字の半角英小文字・数字・アンダースコアで、経費科目内で一意です。\n金額計算式からはこのキーを {key} の形式で参照します。\nWeb版freee会計で作成した項目など、キーが未設定の項目にはシステムが custom_field_ の後ろにカスタム申請項目IDを付けたキー (例: custom_field_12) を補って返します。\ncustom_field_ で始まるキーはシステム採番に予約されているため、新しい項目には指定できません。既存の項目には取得した値をそのまま送り返せます。',
      examples: ['transport'],
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'カスタム申請項目名 (255文字以内)',
      examples: ['交通手段'],
    }),
    type: Type.Union(
      [
        Type.Literal('single_line_string'),
        Type.Literal('multi_line_string'),
        Type.Literal('date'),
        Type.Literal('date_range'),
        Type.Literal('datetime'),
        Type.Literal('number'),
        Type.Literal('pulldown'),
        Type.Literal('checkbox'),
        Type.Literal('radio_button'),
      ],
      {
        description:
          'カスタム申請項目の入力形式 (single_line_string: 一行文字列, multi_line_string: 複数行文字列, date: 日付, date_range: 期間, datetime: 日時, number: 数値, pulldown: プルダウン, checkbox: チェックボックス, radio_button: ラジオボタン)。\n金額計算式から参照できるのは number (入力された数値)、pulldown (選択された選択肢の calculation_value)、date_range (開始日から終了日までの日数) の項目です。',
        examples: ['pulldown'],
      },
    ),
    required: Type.Boolean({
      description: '経費申請の作成時にこの項目の入力を必須にするかどうか (true: 必須, false: 任意)',
      examples: [true],
    }),
    annotation: Type.Union([
      Type.String({
        maxLength: 65535,
        description: 'カスタム申請項目の補足説明。未設定の場合はnull',
        examples: ['利用した交通手段を選択してください'],
      }),
      Type.Null(),
    ]),
    default_value: Type.Union([
      Type.Union([Type.Union([Type.String({ maxLength: 10000 }), Type.Null()]), Type.Number()], {
        description:
          'カスタム申請項目の初期値。typeに応じた値で指定します (single_line_string: 255文字以内の文字列, multi_line_string: 10000文字以内の文字列, number: 整数部10桁・小数部3桁以内の数値)。\nそれ以外のtypeでは初期値を持てないためnullを指定します。未設定の場合はnull',
        examples: ['電車'],
      }),
      Type.Null(),
    ]),
    unit: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          '数値の単位 (255文字以内)。typeがnumberの場合だけ指定できます。未設定の場合はnull',
        examples: ['km'],
      }),
      Type.Null(),
    ]),
    options: Type.Array(
      Type.Object(
        {
          value: Type.String({ minLength: 1, description: '選択肢の表示値', examples: ['電車'] }),
          calculation_value: Type.Union([
            Type.Number({
              description: '金額計算式から参照されたときの評価値。計算に使わない選択肢はnull',
              examples: [100],
            }),
            Type.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
      {
        description:
          '選択肢。typeがpulldown、checkbox、radio_buttonの場合に1件以上指定し、それ以外のtypeでは空配列を指定します。\ncalculation_valueはpulldownの選択肢を金額計算式から参照するときの評価値で、計算に使わない場合はすべての選択肢でnullにします。calculation_valueを指定する場合はすべての選択肢に指定します。',
      },
    ),
  },
  { ref: 'expenseApplicationLineTemplateCustomFormPart', additionalProperties: false },
)

export type ExpenseApplicationLineTemplateCustomFormPart = Static<
  typeof ExpenseApplicationLineTemplateCustomFormPartSchema
>

export const ExpenseApplicationLineTemplateAmountCalculationSettingSchema = Type.Union(
  [
    Type.Object(
      {
        method: Type.Literal('none', {
          description: '金額設定 (none: 金額設定なし)',
          examples: ['none'],
        }),
      },
      {
        additionalProperties: false,
        description: '金額設定なし。申請者が経費申請の作成時に金額を入力します',
      },
    ),
    Type.Object(
      {
        method: Type.Literal('fixed', {
          description: '金額設定 (fixed: 固定金額)',
          examples: ['fixed'],
        }),
        fixed_amount: Type.Integer({
          minimum: 1,
          description: '固定金額 (1以上の整数)',
          examples: [1200],
        }),
      },
      {
        additionalProperties: false,
        description: '固定金額。経費申請の作成時にfixed_amountの金額が自動で入ります',
      },
    ),
    Type.Object(
      {
        method: Type.Literal('formula', {
          description: '金額設定 (formula: 計算式から算出)',
          examples: ['formula'],
        }),
        rounding: Type.Union(
          [Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')],
          {
            description:
              '計算結果の端数処理 (omit: 切り捨て, round_up: 切り上げ, round: 四捨五入)。申請フォーム設定のauto_calculation_amount_fractionと同じ語彙です',
            examples: ['round'],
          },
        ),
        rules: Type.Array(
          Type.Object(
            {
              condition: Type.Union(
                [
                  Type.Object(
                    {
                      type: Type.Literal('applicant_position', {
                        description: '条件の種類 (applicant_position: 申請者の役職による条件)',
                        examples: ['applicant_position'],
                      }),
                      match: Type.Union([Type.Literal('any_of'), Type.Literal('none_of')], {
                        description:
                          '役職の比較方法 (any_of: いずれかに一致, none_of: いずれにも一致しない)',
                        examples: ['any_of'],
                      }),
                      position_ids: Type.Array(Type.Integer({ minimum: 1 }), {
                        minItems: 1,
                        description:
                          '条件に使用する役職IDの配列 (1件以上)。役職IDは人事労務の役職から取得します',
                        examples: [[3, 7]],
                      }),
                    },
                    { additionalProperties: false, description: '申請者の役職による条件' },
                  ),
                  Type.Object(
                    {
                      type: Type.Literal('unsupported', {
                        description: '条件の種類 (unsupported: 本APIで表現できない条件)',
                        examples: ['unsupported'],
                      }),
                    },
                    {
                      additionalProperties: false,
                      description:
                        '本APIで表現できない条件。レスポンス専用で、リクエストには指定できません',
                    },
                  ),
                ],
                {
                  description:
                    'ルールの適用条件。typeで条件の種類を表します。\n- applicant_position: 申請者の役職による条件。match と position_ids を持ちます\n- unsupported: 本APIで表現できない条件 (Web版freee会計の旧設定で作成された条件式)。レスポンス専用で、リクエストには指定できません。条件を変更する場合は applicant_position の条件で送り直してください',
                },
              ),
              formula: Type.String({
                minLength: 1,
                maxLength: 65535,
                description:
                  '条件に一致した場合の金額計算式。次の文法 (EBNF) で表記します。\n<pre>\nformula  = expr ;\nexpr     = term { ( "+" | "-" ) term } ;\nterm     = factor { ( "*" | "/" ) factor } ;\nfactor   = number | variable | "(" expr ")" ;\nvariable = "{" key "}" ;             key はカスタム申請項目の key\nnumber   = digit+ [ "." digit{1,3} ] ;  整数部10桁まで、負数は不可\n</pre>\n四則演算・括弧・符号なし数値・{key} 以外は指定できません。トークンの間の空白は無視し、レスポンスでは空白を除いた式を返します。\n参照できるカスタム申請項目と評価値は次のとおりです。\n- number: 入力された数値\n- pulldown: 選択された選択肢のcalculation_value (calculation_valueがnullの選択肢を持つ項目は参照できません)\n- date_range: 開始日から終了日までの日数\n- それ以外のtypeの項目は参照できません\n評価結果はroundingの指定で整数円に丸めます。\n式が文法に合わない場合は400エラーになり、エラーメッセージにエラーコード・原因のトークン・位置 (先頭を0とした文字位置) を含めます。\n除数が{key}を含まず定数として0になる式 ({amount}/0、{amount}/(1-1) など) も、同じ形式の400エラー (エラーコード division_by_zero、位置は該当する「/」) になります。除数に{key}を含む式は保存でき、申請時に0で割ることになった場合は経費申請の作成・更新が400エラーになります。',
                examples: ['{transport}*{travel_days}*2'],
              }),
            },
            { additionalProperties: false, description: '条件付きの金額計算ルール' },
          ),
          {
            maxItems: 50,
            description:
              '条件付きの金額計算ルール (50件以内)。配列の並び順に評価し、最初に条件へ一致したルールの計算式を適用します',
          },
        ),
        default_formula: Type.Union([
          Type.String({
            minLength: 1,
            maxLength: 65535,
            description:
              'どのルールにも一致しない場合に適用する金額計算式。ルールを持たない場合はこの式で金額を算出します。\n式の文法は rules[].formula と同じです。既定の式を持たない場合はnull',
            examples: ['{transport}*{travel_days}'],
          }),
          Type.Null(),
        ]),
      },
      {
        additionalProperties: false,
        description:
          '計算式から算出。rulesを先頭から評価し、条件に一致した最初のルールの計算式で金額を算出します。どのルールにも一致しない場合はdefault_formulaを適用します',
      },
    ),
  ],
  {
    ref: 'expenseApplicationLineTemplateAmountCalculationSetting',
    description:
      '金額計算設定。methodの値によって指定できるフィールドが変わります。\n- none: 金額設定なし (申請者が金額を入力します)。他のフィールドは持ちません\n- fixed: 固定金額。fixed_amountを持ちます\n- formula: 計算式から算出。rounding、rules、default_formulaを持ちます',
  },
)

export type ExpenseApplicationLineTemplateAmountCalculationSetting = Static<
  typeof ExpenseApplicationLineTemplateAmountCalculationSettingSchema
>

export const ExpenseApplicationLineTemplateSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, description: '経費科目ID', examples: [1] }),
    source_line_template_id: Type.Integer({
      minimum: 0,
      description:
        '経費科目の元となるテンプレートを識別するID。経費科目の設定（名前や勘定科目など）を変更しても変わらない固定値',
      examples: [1],
    }),
    name: Type.String({ description: '経費科目名', examples: ['交通費'] }),
    account_item_id: Type.Integer({
      minimum: 1,
      description: '経費科目に紐づく勘定科目のID',
      examples: [1],
    }),
    account_item_name: Type.String({
      description: '経費科目に紐づく勘定科目の名前',
      examples: ['旅費交通費'],
    }),
    tax_code: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: '経費科目に紐づく税区分コード',
      examples: [1],
    }),
    tax_name: Type.String({ description: '経費科目に紐づく税区分の名前', examples: ['課対仕入'] }),
    description: Type.Union([
      Type.String({
        description: '経費科目の説明。未設定の場合はnull',
        examples: ['電車、バス、飛行機などの交通費'],
      }),
      Type.Null(),
    ]),
    line_description: Type.Union([
      Type.String({
        description:
          '内容の補足。経費申請の作成時に内容欄へ何を入力すべきかを申請者に案内する文言。未設定の場合はnull',
        examples: ['移動区間'],
      }),
      Type.Null(),
    ]),
    required_receipt: Type.Boolean({
      description:
        '添付ファイルの必須/任意（true: 経費申請の作成時に領収書などのファイル添付が必須, false: ファイル添付は任意）',
      examples: [true],
    }),
    line_content_setting: Type.Optional(
      Type.Union([Type.Literal('optional'), Type.Literal('required'), Type.Literal('disable')], {
        description:
          '内容の入力設定（optional: 経費申請の作成時に内容欄の入力が任意, required: 内容欄の入力が必須, disable: 内容欄を表示しない）',
        examples: ['required'],
      }),
    ),
    custom_form_parts: Type.Optional(
      Type.Array(ExpenseApplicationLineTemplateCustomFormPartSchema, {
        description:
          'カスタム申請項目。表示順に並びます。定義はリクエストと共通で、取得した内容をそのまま作成・更新へ送り返せます',
      }),
    ),
    amount_calculation_setting: Type.Optional(
      ExpenseApplicationLineTemplateAmountCalculationSettingSchema,
    ),
  },
  { ref: 'expense_application_line_template' },
)

export type ExpenseApplicationLineTemplate = Static<typeof ExpenseApplicationLineTemplateSchema>

export const ExpenseApplicationLineTemplateResponseSchema = Type.Object(
  { expense_application_line_template: ExpenseApplicationLineTemplateSchema },
  { ref: 'expenseApplicationLineTemplateResponse' },
)

export type ExpenseApplicationLineTemplateResponse = Static<
  typeof ExpenseApplicationLineTemplateResponseSchema
>

export const ExpenseApplicationLineTemplateAmountCalculationSettingNoneSchema = Type.Object(
  {
    method: Type.Literal('none', {
      description: '金額設定 (none: 金額設定なし)',
      examples: ['none'],
    }),
  },
  {
    ref: 'expenseApplicationLineTemplateAmountCalculationSettingNone',
    additionalProperties: false,
    description: '金額設定なし。申請者が経費申請の作成時に金額を入力します',
  },
)

export type ExpenseApplicationLineTemplateAmountCalculationSettingNone = Static<
  typeof ExpenseApplicationLineTemplateAmountCalculationSettingNoneSchema
>

export const ExpenseApplicationLineTemplateAmountCalculationSettingFixedSchema = Type.Object(
  {
    method: Type.Literal('fixed', {
      description: '金額設定 (fixed: 固定金額)',
      examples: ['fixed'],
    }),
    fixed_amount: Type.Integer({
      minimum: 1,
      description: '固定金額 (1以上の整数)',
      examples: [1200],
    }),
  },
  {
    ref: 'expenseApplicationLineTemplateAmountCalculationSettingFixed',
    additionalProperties: false,
    description: '固定金額。経費申請の作成時にfixed_amountの金額が自動で入ります',
  },
)

export type ExpenseApplicationLineTemplateAmountCalculationSettingFixed = Static<
  typeof ExpenseApplicationLineTemplateAmountCalculationSettingFixedSchema
>

export const ExpenseApplicationLineTemplateAmountCalculationSettingFormulaSchema = Type.Object(
  {
    method: Type.Literal('formula', {
      description: '金額設定 (formula: 計算式から算出)',
      examples: ['formula'],
    }),
    rounding: Type.Union([Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')], {
      description:
        '計算結果の端数処理 (omit: 切り捨て, round_up: 切り上げ, round: 四捨五入)。申請フォーム設定のauto_calculation_amount_fractionと同じ語彙です',
      examples: ['round'],
    }),
    rules: Type.Array(
      Type.Object(
        {
          condition: Type.Union(
            [
              Type.Object(
                {
                  type: Type.Literal('applicant_position', {
                    description: '条件の種類 (applicant_position: 申請者の役職による条件)',
                    examples: ['applicant_position'],
                  }),
                  match: Type.Union([Type.Literal('any_of'), Type.Literal('none_of')], {
                    description:
                      '役職の比較方法 (any_of: いずれかに一致, none_of: いずれにも一致しない)',
                    examples: ['any_of'],
                  }),
                  position_ids: Type.Array(Type.Integer({ minimum: 1 }), {
                    minItems: 1,
                    description:
                      '条件に使用する役職IDの配列 (1件以上)。役職IDは人事労務の役職から取得します',
                    examples: [[3, 7]],
                  }),
                },
                { additionalProperties: false, description: '申請者の役職による条件' },
              ),
              Type.Object(
                {
                  type: Type.Literal('unsupported', {
                    description: '条件の種類 (unsupported: 本APIで表現できない条件)',
                    examples: ['unsupported'],
                  }),
                },
                {
                  additionalProperties: false,
                  description:
                    '本APIで表現できない条件。レスポンス専用で、リクエストには指定できません',
                },
              ),
            ],
            {
              description:
                'ルールの適用条件。typeで条件の種類を表します。\n- applicant_position: 申請者の役職による条件。match と position_ids を持ちます\n- unsupported: 本APIで表現できない条件 (Web版freee会計の旧設定で作成された条件式)。レスポンス専用で、リクエストには指定できません。条件を変更する場合は applicant_position の条件で送り直してください',
            },
          ),
          formula: Type.String({
            minLength: 1,
            maxLength: 65535,
            description:
              '条件に一致した場合の金額計算式。次の文法 (EBNF) で表記します。\n<pre>\nformula  = expr ;\nexpr     = term { ( "+" | "-" ) term } ;\nterm     = factor { ( "*" | "/" ) factor } ;\nfactor   = number | variable | "(" expr ")" ;\nvariable = "{" key "}" ;             key はカスタム申請項目の key\nnumber   = digit+ [ "." digit{1,3} ] ;  整数部10桁まで、負数は不可\n</pre>\n四則演算・括弧・符号なし数値・{key} 以外は指定できません。トークンの間の空白は無視し、レスポンスでは空白を除いた式を返します。\n参照できるカスタム申請項目と評価値は次のとおりです。\n- number: 入力された数値\n- pulldown: 選択された選択肢のcalculation_value (calculation_valueがnullの選択肢を持つ項目は参照できません)\n- date_range: 開始日から終了日までの日数\n- それ以外のtypeの項目は参照できません\n評価結果はroundingの指定で整数円に丸めます。\n式が文法に合わない場合は400エラーになり、エラーメッセージにエラーコード・原因のトークン・位置 (先頭を0とした文字位置) を含めます。\n除数が{key}を含まず定数として0になる式 ({amount}/0、{amount}/(1-1) など) も、同じ形式の400エラー (エラーコード division_by_zero、位置は該当する「/」) になります。除数に{key}を含む式は保存でき、申請時に0で割ることになった場合は経費申請の作成・更新が400エラーになります。',
            examples: ['{transport}*{travel_days}*2'],
          }),
        },
        { additionalProperties: false, description: '条件付きの金額計算ルール' },
      ),
      {
        maxItems: 50,
        description:
          '条件付きの金額計算ルール (50件以内)。配列の並び順に評価し、最初に条件へ一致したルールの計算式を適用します',
      },
    ),
    default_formula: Type.Union([
      Type.String({
        minLength: 1,
        maxLength: 65535,
        description:
          'どのルールにも一致しない場合に適用する金額計算式。ルールを持たない場合はこの式で金額を算出します。\n式の文法は rules[].formula と同じです。既定の式を持たない場合はnull',
        examples: ['{transport}*{travel_days}'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'expenseApplicationLineTemplateAmountCalculationSettingFormula',
    additionalProperties: false,
    description:
      '計算式から算出。rulesを先頭から評価し、条件に一致した最初のルールの計算式で金額を算出します。どのルールにも一致しない場合はdefault_formulaを適用します',
  },
)

export type ExpenseApplicationLineTemplateAmountCalculationSettingFormula = Static<
  typeof ExpenseApplicationLineTemplateAmountCalculationSettingFormulaSchema
>

export const ExpenseApplicationLineTemplateAmountCalculationRuleSchema = Type.Object(
  {
    condition: Type.Union(
      [
        Type.Object(
          {
            type: Type.Literal('applicant_position', {
              description: '条件の種類 (applicant_position: 申請者の役職による条件)',
              examples: ['applicant_position'],
            }),
            match: Type.Union([Type.Literal('any_of'), Type.Literal('none_of')], {
              description: '役職の比較方法 (any_of: いずれかに一致, none_of: いずれにも一致しない)',
              examples: ['any_of'],
            }),
            position_ids: Type.Array(Type.Integer({ minimum: 1 }), {
              minItems: 1,
              description:
                '条件に使用する役職IDの配列 (1件以上)。役職IDは人事労務の役職から取得します',
              examples: [[3, 7]],
            }),
          },
          { additionalProperties: false, description: '申請者の役職による条件' },
        ),
        Type.Object(
          {
            type: Type.Literal('unsupported', {
              description: '条件の種類 (unsupported: 本APIで表現できない条件)',
              examples: ['unsupported'],
            }),
          },
          {
            additionalProperties: false,
            description: '本APIで表現できない条件。レスポンス専用で、リクエストには指定できません',
          },
        ),
      ],
      {
        description:
          'ルールの適用条件。typeで条件の種類を表します。\n- applicant_position: 申請者の役職による条件。match と position_ids を持ちます\n- unsupported: 本APIで表現できない条件 (Web版freee会計の旧設定で作成された条件式)。レスポンス専用で、リクエストには指定できません。条件を変更する場合は applicant_position の条件で送り直してください',
      },
    ),
    formula: Type.String({
      minLength: 1,
      maxLength: 65535,
      description:
        '条件に一致した場合の金額計算式。次の文法 (EBNF) で表記します。\n<pre>\nformula  = expr ;\nexpr     = term { ( "+" | "-" ) term } ;\nterm     = factor { ( "*" | "/" ) factor } ;\nfactor   = number | variable | "(" expr ")" ;\nvariable = "{" key "}" ;             key はカスタム申請項目の key\nnumber   = digit+ [ "." digit{1,3} ] ;  整数部10桁まで、負数は不可\n</pre>\n四則演算・括弧・符号なし数値・{key} 以外は指定できません。トークンの間の空白は無視し、レスポンスでは空白を除いた式を返します。\n参照できるカスタム申請項目と評価値は次のとおりです。\n- number: 入力された数値\n- pulldown: 選択された選択肢のcalculation_value (calculation_valueがnullの選択肢を持つ項目は参照できません)\n- date_range: 開始日から終了日までの日数\n- それ以外のtypeの項目は参照できません\n評価結果はroundingの指定で整数円に丸めます。\n式が文法に合わない場合は400エラーになり、エラーメッセージにエラーコード・原因のトークン・位置 (先頭を0とした文字位置) を含めます。\n除数が{key}を含まず定数として0になる式 ({amount}/0、{amount}/(1-1) など) も、同じ形式の400エラー (エラーコード division_by_zero、位置は該当する「/」) になります。除数に{key}を含む式は保存でき、申請時に0で割ることになった場合は経費申請の作成・更新が400エラーになります。',
      examples: ['{transport}*{travel_days}*2'],
    }),
  },
  {
    ref: 'expenseApplicationLineTemplateAmountCalculationRule',
    additionalProperties: false,
    description: '条件付きの金額計算ルール',
  },
)

export type ExpenseApplicationLineTemplateAmountCalculationRule = Static<
  typeof ExpenseApplicationLineTemplateAmountCalculationRuleSchema
>

export const ExpenseApplicationLineTemplateApplicantPositionConditionSchema = Type.Object(
  {
    type: Type.Literal('applicant_position', {
      description: '条件の種類 (applicant_position: 申請者の役職による条件)',
      examples: ['applicant_position'],
    }),
    match: Type.Union([Type.Literal('any_of'), Type.Literal('none_of')], {
      description: '役職の比較方法 (any_of: いずれかに一致, none_of: いずれにも一致しない)',
      examples: ['any_of'],
    }),
    position_ids: Type.Array(Type.Integer({ minimum: 1 }), {
      minItems: 1,
      description: '条件に使用する役職IDの配列 (1件以上)。役職IDは人事労務の役職から取得します',
      examples: [[3, 7]],
    }),
  },
  {
    ref: 'expenseApplicationLineTemplateApplicantPositionCondition',
    additionalProperties: false,
    description: '申請者の役職による条件',
  },
)

export type ExpenseApplicationLineTemplateApplicantPositionCondition = Static<
  typeof ExpenseApplicationLineTemplateApplicantPositionConditionSchema
>

export const ExpenseApplicationLineTemplateUnsupportedConditionSchema = Type.Object(
  {
    type: Type.Literal('unsupported', {
      description: '条件の種類 (unsupported: 本APIで表現できない条件)',
      examples: ['unsupported'],
    }),
  },
  {
    ref: 'expenseApplicationLineTemplateUnsupportedCondition',
    additionalProperties: false,
    description: '本APIで表現できない条件。レスポンス専用で、リクエストには指定できません',
  },
)

export type ExpenseApplicationLineTemplateUnsupportedCondition = Static<
  typeof ExpenseApplicationLineTemplateUnsupportedConditionSchema
>

export const PaymentRequestResponseSchema = Type.Object(
  {
    payment_request: Type.Object({
      id: Type.Integer({ minimum: 1, description: '支払依頼ID', examples: [1] }),
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      title: Type.String({ description: '申請タイトル', examples: ['仕入代金支払い'] }),
      application_date: Type.String({
        description: '申請日 (yyyy-mm-dd)',
        examples: ['2019-12-17'],
      }),
      description: Type.String({
        description: '備考。未入力の場合は空文字列になります。',
        examples: ['◯◯連携先ID: cx12345'],
      }),
      total_amount: Type.Integer({
        description:
          '合計金額（円、税込）\n通常取引行 (deal_line) の合計金額から控除・マイナス行 (negative_line) と源泉所得税行 (withholding_tax) の合計金額を差し引いた値です。',
        examples: [30000],
      }),
      status: Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('in_progress'),
          Type.Literal('approved'),
          Type.Literal('rejected'),
          Type.Literal('feedback'),
        ],
        {
          description:
            '申請ステータス\n* `draft` - 下書き\n* `in_progress` - 申請中\n* `approved` - 承認済\n* `rejected` - 却下\n* `feedback` - 差戻し',
          examples: ['draft'],
        },
      ),
      payment_request_lines: Type.Array(
        Type.Object({
          id: Type.Integer({ minimum: 1, description: '支払依頼の項目行ID', examples: [1] }),
          line_type: Type.Union(
            [
              Type.Literal('deal_line'),
              Type.Literal('negative_line'),
              Type.Literal('withholding_tax'),
            ],
            {
              description:
                '行の種類\n* `deal_line` - 支払依頼の通常取引行\n* `negative_line` - 支払依頼の控除・マイナス行\n* `withholding_tax` - 源泉所得税行',
              examples: ['deal_line'],
            },
          ),
          description: Type.String({ description: '内容', examples: ['原稿料'] }),
          amount: Type.Integer({
            minimum: 0,
            maximum: 99999999999,
            description: '金額',
            examples: [30000],
          }),
          account_item_id: Type.Union([
            Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
            Type.Null(),
          ]),
          tax_code: Type.Union([
            Type.Integer({
              minimum: 0,
              maximum: 2147483647,
              description: '税区分コード',
              examples: [1],
            }),
            Type.Null(),
          ]),
          item_id: Type.Union([
            Type.Integer({ minimum: 1, description: '品目ID', examples: [1] }),
            Type.Null(),
          ]),
          section_id: Type.Union([
            Type.Integer({ minimum: 1, description: '部門ID', examples: [1] }),
            Type.Null(),
          ]),
          tag_ids: Type.Array(Type.Integer({ minimum: 1 }), {
            description: 'メモタグID',
            examples: [[1, 2, 3]],
          }),
          segment_1_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: 'セグメント１タグID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          segment_2_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: 'セグメント２タグID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          segment_3_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: 'セグメント３タグID', examples: [1] }),
              Type.Null(),
            ]),
          ),
        }),
        { description: '支払依頼の項目行一覧（配列）' },
      ),
      deal_id: Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '取引ID\n申請ステータス (status) が `approved` (承認済) で、支払依頼から作成された取引が存在する場合のみ値が入ります。\nそれ以外の場合は null になります。',
          examples: [1],
        }),
        Type.Null(),
      ]),
      deal_status: Type.Union([
        Type.Union([Type.Literal('settled'), Type.Literal('unsettled')], {
          description:
            '取引ステータス\n* `settled` - 支払済み\n* `unsettled` - 支払待ち\n\n申請ステータス (status) が `approved` (承認済) で、支払依頼から作成された取引が存在する場合のみ値が入ります。\nそれ以外の場合は null になります。',
          examples: ['settled'],
        }),
        Type.Null(),
      ]),
      applicant_id: Type.Integer({
        minimum: 1,
        description: '申請者のユーザーID（`/api/1/users` のレスポンス id と同じ値）',
        examples: [1],
      }),
      approvers: Type.Array(
        Type.Object({
          step_id: Type.Integer({ minimum: 1, description: '承認ステップID', examples: [1] }),
          user_id: Type.Union([
            Type.Integer({
              minimum: 1,
              description:
                '承認者のユーザーID\n下記の場合はnullになります。\n<ul>\n  <li>resource_type:selected_userの場合で承認者未指定時</li>\n  <li>resource_type:or_positionで前stepで部門未指定の場合</li>\n</ul>',
              examples: [1],
            }),
            Type.Null(),
          ]),
          status: Type.Union(
            [
              Type.Literal('initial'),
              Type.Literal('approved'),
              Type.Literal('rejected'),
              Type.Literal('feedback'),
            ],
            {
              description:
                '承認者の承認状態\n* `initial` - 初期状態\n* `approved` - 承認済\n* `rejected` - 却下\n* `feedback` - 差戻し',
              examples: ['initial'],
            },
          ),
          is_force_action: Type.Boolean({
            description:
              '特権承認済みかどうか（true の場合、特権承認によって承認されたことを示します）',
            examples: [true],
          }),
          resource_type: Type.Union(
            [
              Type.Literal('predefined_user'),
              Type.Literal('selected_user'),
              Type.Literal('unspecified'),
              Type.Literal('and_resource'),
              Type.Literal('or_resource'),
              Type.Literal('and_position'),
              Type.Literal('or_position'),
            ],
            {
              description:
                '承認ステップの承認方法\n* `predefined_user` - メンバー指定 (1人)\n* `selected_user` - 申請時にメンバー指定\n* `unspecified` - 指定なし\n* `and_resource` - メンバー指定 (複数、全員の承認)\n* `or_resource` - メンバー指定 (複数、1人の承認)\n* `and_position` - 役職指定 (複数、全員の承認)\n* `or_position` - 役職指定 (複数、1人の承認)',
              examples: ['predefined_user'],
            },
          ),
        }),
        {
          description:
            '承認者（配列）\n  承認ステップのresource_typeがunspecified (指定なし)の場合はapproversはレスポンスに含まれません。\n  しかし、resource_typeがunspecifiedの承認ステップにおいて誰かが承認・却下・差し戻しのいずれかのアクションを取った後は、\n  approversはレスポンスに含まれるようになります。\n  その場合approversにはアクションを行ったステップのIDとアクションを行ったユーザーのIDが含まれます。',
        },
      ),
      application_number: Type.String({
        description: '申請No.（事業所内で申請単位に自動採番される番号）',
        examples: ['2'],
      }),
      approval_flow_route_id: Type.Integer({
        minimum: 1,
        description: '申請経路ID（`/api/1/approval_flow_routes` のレスポンス id と同じ値）',
        examples: [1],
      }),
      comments: Type.Array(
        Type.Object({
          comment: Type.String({ description: 'コメント内容', examples: ['訂正をお願いします。'] }),
          user_id: Type.Integer({ minimum: 1, description: 'ユーザーID', examples: [1] }),
          posted_at: Type.String({
            description: 'コメント日時(ISO8601形式)',
            examples: ['2019-12-17T18:30:24+09:00'],
          }),
        }),
        { description: '支払依頼のコメント一覧（配列）。コメントが登録された順に並びます。' },
      ),
      approval_flow_logs: Type.Array(
        Type.Object({
          action: Type.Union(
            [
              Type.Literal('apply'),
              Type.Literal('approve'),
              Type.Literal('force_approve'),
              Type.Literal('cancel'),
              Type.Literal('reject'),
              Type.Literal('feedback'),
            ],
            {
              description:
                '操作\n* `apply` - 申請\n* `approve` - 承認\n* `force_approve` - 特権承認\n* `cancel` - 取消\n* `reject` - 却下\n* `feedback` - 差戻し',
              examples: ['approve'],
            },
          ),
          user_id: Type.Integer({ minimum: 1, description: 'ユーザーID', examples: [1] }),
          updated_at: Type.String({
            description: '更新日時(ISO8601形式)',
            examples: ['2019-12-17T18:30:24+09:00'],
          }),
        }),
        { description: '支払依頼の承認履歴（配列）。承認操作が行われた順に並びます。' },
      ),
      current_step_id: Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '現在の承認ステップID（承認操作 API `POST /api/1/payment_requests/{id}/actions` の target_step_id に指定します）\n下書き・差戻し状態の場合は null になります。',
          examples: [1],
        }),
        Type.Null(),
      ]),
      current_round: Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          '現在の round（承認操作 API `POST /api/1/payment_requests/{id}/actions` の target_round に指定します）\n差戻し等により申請が step の最初からやり直しになると round の値が増えます。',
        examples: [1],
      }),
      parent_id: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 1,
            description:
              '親申請ID。\n各種申請または購買申請が使用可能なプランの事業所でのみレスポンスに含まれる（キー自体が存在しない場合がある）。\n関連付けが解除されている場合や親申請が未設定の場合は null。',
            examples: [2],
          }),
          Type.Null(),
        ]),
      ),
      parent_type: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('ApprovalRequest'), Type.Literal('PurchaseRequest')], {
            description:
              '親申請の種別。parent_id とペアで返却される。\n* `ApprovalRequest` - 各種申請\n* `PurchaseRequest` - 購買申請\n\n各種申請または購買申請が使用可能なプランの事業所でのみレスポンスに含まれる（キー自体が存在しない場合がある）。\n関連付けが解除されている場合や親申請が未設定の場合は null。',
            examples: ['ApprovalRequest'],
          }),
          Type.Null(),
        ]),
      ),
      document_code: Type.String({
        description: '請求書番号。未設定の場合は空文字列になります。',
        examples: ['2'],
      }),
      receipt_ids: Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          'ファイルボックス（証憑ファイル）ID の配列\n添付されているファイルボックスの ID を返します。添付が無い場合は空配列になります。',
        examples: [[1, 2, 3]],
      }),
      issue_date: Type.String({ description: '発生日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
      payment_date: Type.Union([
        Type.String({
          description: '支払期限 (yyyy-mm-dd)。指定されていない場合は null になります。',
          examples: ['2019-12-17'],
        }),
        Type.Null(),
      ]),
      payment_method: Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('domestic_bank_transfer'),
          Type.Literal('abroad_bank_transfer'),
          Type.Literal('account_transfer'),
          Type.Literal('credit_card'),
        ],
        {
          description:
            '支払方法\n* `none` - 指定なし\n* `domestic_bank_transfer` - 国内振込\n* `abroad_bank_transfer` - 国外振込\n* `account_transfer` - 口座振替\n* `credit_card` - クレジットカード',
          examples: ['none'],
        },
      ),
      partner_id: Type.Union([
        Type.Integer({
          minimum: 1,
          description: '取引先ID（取引先が指定されていない支払依頼の場合は null になります）',
          examples: [201],
        }),
        Type.Null(),
      ]),
      partner_code: Type.Optional(
        Type.Union([
          Type.String({
            description:
              '取引先コード\n取引先コードが設定されていない場合、および事業所が取引先コードを利用していない場合は null になります。',
            examples: ['code001'],
          }),
          Type.Null(),
        ]),
      ),
      partner_name: Type.Union([
        Type.String({
          description: '取引先名（取引先が指定されていない支払依頼の場合は null になります）',
          examples: ['freee'],
        }),
        Type.Null(),
      ]),
      bank_name: Type.String({
        description:
          '銀行名。支払先の取引先が指定されている場合は取引先の振込先口座から引用されます。未設定の場合は空文字列になります。',
        examples: ['freee銀行'],
      }),
      bank_name_kana: Type.String({
        description:
          '銀行名（カナ）。支払先の取引先が指定されている場合は取引先の振込先口座から引用されます。未設定の場合は空文字列になります。',
        examples: ['フリーギンコウ'],
      }),
      bank_code: Type.String({
        description:
          '銀行コード。支払先の取引先が指定されている場合は取引先の振込先口座から引用されます。未設定の場合は空文字列になります。',
        examples: ['0001'],
      }),
      branch_name: Type.String({
        description:
          '支店名。支払先の取引先が指定されている場合は取引先の振込先口座から引用されます。未設定の場合は空文字列になります。',
        examples: ['銀座支店'],
      }),
      branch_kana: Type.String({
        description:
          '支店名（カナ）。支払先の取引先が指定されている場合は取引先の振込先口座から引用されます。未設定の場合は空文字列になります。',
        examples: ['ギンザシテン'],
      }),
      branch_code: Type.String({
        description:
          '支店番号。支払先の取引先が指定されている場合は取引先の振込先口座から引用されます。未設定の場合は空文字列になります。',
        examples: ['101'],
      }),
      account_type: Type.Union([
        Type.Union(
          [
            Type.Literal('ordinary'),
            Type.Literal('checking'),
            Type.Literal('earmarked'),
            Type.Literal('savings'),
            Type.Literal('other'),
          ],
          {
            description:
              '口座種別\n* `ordinary` - 普通\n* `checking` - 当座\n* `earmarked` - 納税準備預金\n* `savings` - 貯蓄\n* `other` - その他',
            examples: ['ordinary'],
          },
        ),
        Type.Null(),
      ]),
      account_number: Type.String({
        description:
          '口座番号。支払先の取引先が指定されている場合は取引先の振込先口座から引用されます。未設定の場合は空文字列になります。',
        examples: ['1010101'],
      }),
      account_name: Type.String({
        description:
          '受取人名（カナ）。支払先の取引先が指定されている場合は取引先の振込先口座から引用されます。未設定の場合は空文字列になります。',
        examples: ['フリータロウ'],
      }),
      qualified_invoice_status: Type.Optional(
        Type.Union(
          [Type.Literal('qualified'), Type.Literal('not_qualified'), Type.Literal('unspecified')],
          {
            description:
              '適格請求書発行事業者の区分\n* `qualified` - 該当する\n* `not_qualified` - 該当しない\n* `unspecified` - 未選択\n\n支払依頼をインボイス要件をみたす申請として扱うかどうかを表します。',
            examples: ['qualified'],
          },
        ),
      ),
    }),
  },
  { ref: 'paymentRequestResponse' },
)

export type PaymentRequestResponse = Static<typeof PaymentRequestResponseSchema>

export const PaymentRequestsIndexResponseSchema = Type.Object(
  {
    payment_requests: Type.Array(
      Type.Object({
        id: Type.Integer({ minimum: 1, description: '支払依頼ID', examples: [1] }),
        company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
        title: Type.String({ description: '申請タイトル', examples: ['仕入代金支払い'] }),
        application_date: Type.String({
          description: '申請日 (yyyy-mm-dd)',
          examples: ['2019-12-17'],
        }),
        total_amount: Type.Integer({
          description:
            '合計金額（円、税込）\n通常取引行 (deal_line) の合計金額から控除・マイナス行 (negative_line) と源泉所得税行 (withholding_tax) の合計金額を差し引いた値です。',
          examples: [30000],
        }),
        status: Type.Union(
          [
            Type.Literal('draft'),
            Type.Literal('in_progress'),
            Type.Literal('approved'),
            Type.Literal('rejected'),
            Type.Literal('feedback'),
          ],
          {
            description:
              '申請ステータス\n* `draft` - 下書き\n* `in_progress` - 申請中\n* `approved` - 承認済\n* `rejected` - 却下\n* `feedback` - 差戻し',
            examples: ['draft'],
          },
        ),
        deal_id: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              description:
                '取引ID\n申請ステータス (status) が `approved` (承認済) で、支払依頼から作成された取引が存在する場合のみ値が入ります。\nそれ以外の場合は null になります。',
              examples: [1],
            }),
            Type.Null(),
          ]),
        ),
        deal_status: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('settled'), Type.Literal('unsettled')], {
              description:
                '取引ステータス\n* `settled` - 支払済み\n* `unsettled` - 支払待ち\n\n申請ステータス (status) が `approved` (承認済) で、支払依頼から作成された取引が存在する場合のみ値が入ります。\nそれ以外の場合は null になります。',
              examples: ['settled'],
            }),
            Type.Null(),
          ]),
        ),
        applicant_id: Type.Integer({
          minimum: 1,
          description: '申請者のユーザーID（`/api/1/users` のレスポンス id と同じ値）',
          examples: [1],
        }),
        approvers: Type.Array(
          Type.Object({
            step_id: Type.Integer({ minimum: 1, description: '承認ステップID', examples: [1] }),
            user_id: Type.Union([
              Type.Integer({
                minimum: 1,
                description:
                  '承認者のユーザーID\n下記の場合はnullになります。\n<ul>\n  <li>resource_type:selected_userの場合で承認者未指定時</li>\n  <li>resource_type:or_positionで前stepで部門未指定の場合</li>\n</ul>',
                examples: [1],
              }),
              Type.Null(),
            ]),
            status: Type.Union(
              [
                Type.Literal('initial'),
                Type.Literal('approved'),
                Type.Literal('rejected'),
                Type.Literal('feedback'),
              ],
              {
                description:
                  '承認者の承認状態\n* `initial` - 初期状態\n* `approved` - 承認済\n* `rejected` - 却下\n* `feedback` - 差戻し',
                examples: ['initial'],
              },
            ),
            is_force_action: Type.Boolean({
              description:
                '特権承認済みかどうか（true の場合、特権承認によって承認されたことを示します）',
              examples: [true],
            }),
            resource_type: Type.Union(
              [
                Type.Literal('predefined_user'),
                Type.Literal('selected_user'),
                Type.Literal('unspecified'),
                Type.Literal('and_resource'),
                Type.Literal('or_resource'),
                Type.Literal('and_position'),
                Type.Literal('or_position'),
              ],
              {
                description:
                  '承認ステップの承認方法\n* `predefined_user` - メンバー指定 (1人)\n* `selected_user` - 申請時にメンバー指定\n* `unspecified` - 指定なし\n* `and_resource` - メンバー指定 (複数、全員の承認)\n* `or_resource` - メンバー指定 (複数、1人の承認)\n* `and_position` - 役職指定 (複数、全員の承認)\n* `or_position` - 役職指定 (複数、1人の承認)',
                examples: ['predefined_user'],
              },
            ),
          }),
          {
            description:
              '承認者（配列）\n  承認ステップのresource_typeがunspecified (指定なし)の場合はapproversはレスポンスに含まれません。\n  しかし、resource_typeがunspecifiedの承認ステップにおいて誰かが承認・却下・差し戻しのいずれかのアクションを取った後は、\n  approversはレスポンスに含まれるようになります。\n  その場合approversにはアクションを行ったステップのIDとアクションを行ったユーザーのIDが含まれます。',
          },
        ),
        application_number: Type.String({
          description: '申請No.（事業所内で申請単位に自動採番される番号）',
          examples: ['2'],
        }),
        current_step_id: Type.Union([
          Type.Integer({
            minimum: 1,
            description:
              '現在の承認ステップID（承認操作 API `POST /api/1/payment_requests/{id}/actions` の target_step_id に指定します）\n下書き・差戻し状態の場合は null になります。',
            examples: [1],
          }),
          Type.Null(),
        ]),
        current_round: Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description:
            '現在の round（承認操作 API `POST /api/1/payment_requests/{id}/actions` の target_round に指定します）\n差戻し等により申請が step の最初からやり直しになると round の値が増えます。',
          examples: [1],
        }),
        document_code: Type.String({
          description: '請求書番号。未設定の場合は空文字列になります。',
          examples: ['2'],
        }),
        issue_date: Type.String({ description: '発生日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        payment_date: Type.Union([
          Type.String({
            description: '支払期限 (yyyy-mm-dd)。指定されていない場合は null になります。',
            examples: ['2019-12-17'],
          }),
          Type.Null(),
        ]),
        payment_method: Type.Union(
          [
            Type.Literal('none'),
            Type.Literal('domestic_bank_transfer'),
            Type.Literal('abroad_bank_transfer'),
            Type.Literal('account_transfer'),
            Type.Literal('credit_card'),
          ],
          {
            description:
              '支払方法\n* `none` - 指定なし\n* `domestic_bank_transfer` - 国内振込\n* `abroad_bank_transfer` - 国外振込\n* `account_transfer` - 口座振替\n* `credit_card` - クレジットカード',
            examples: ['none'],
          },
        ),
        partner_id: Type.Union([
          Type.Integer({
            minimum: 1,
            description: '取引先ID（取引先が指定されていない支払依頼の場合は null になります）',
            examples: [201],
          }),
          Type.Null(),
        ]),
        partner_code: Type.Union([
          Type.String({
            description:
              '取引先コード\n取引先コードが設定されていない場合、および事業所が取引先コードを利用していない場合は null になります。',
            examples: ['code001'],
          }),
          Type.Null(),
        ]),
        partner_name: Type.Union([
          Type.String({
            description: '取引先名（取引先が指定されていない支払依頼の場合は null になります）',
            examples: ['freee'],
          }),
          Type.Null(),
        ]),
        qualified_invoice_status: Type.Optional(
          Type.Union(
            [Type.Literal('qualified'), Type.Literal('not_qualified'), Type.Literal('unspecified')],
            {
              description:
                '適格請求書発行事業者の区分\n* `qualified` - 該当する\n* `not_qualified` - 該当しない\n* `unspecified` - 未選択\n\n支払依頼をインボイス要件をみたす申請として扱うかどうかを表します。',
              examples: ['qualified'],
            },
          ),
        ),
        input_mode: Type.Optional(
          Type.Union([Type.Literal('inclusive'), Type.Literal('exclusive')], {
            description:
              '内税/外税の区分\n* `inclusive` - 内税\n* `exclusive` - 外税\n\n外税の支払依頼は他のエンドポイント（`GET /api/1/payment_requests/{id}` / `PUT` / `DELETE`）で利用できないため、Web 画面からご確認ください。',
            examples: ['inclusive'],
          }),
        ),
      }),
      {
        description:
          '支払依頼の一覧。詳細フィールド（description / payment_request_lines / approval_flow_route_id / comments / approval_flow_logs / receipt_ids / 振込先口座情報）は含まれません。詳細は `/api/1/payment_requests/{id}` で取得してください。',
      },
    ),
  },
  { ref: 'paymentRequestsIndexResponse' },
)

export type PaymentRequestsIndexResponse = Static<typeof PaymentRequestsIndexResponseSchema>

export const PaymentRequestActionCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    approval_action: Type.Union(
      [
        Type.Literal('approve'),
        Type.Literal('force_approve'),
        Type.Literal('cancel'),
        Type.Literal('reject'),
        Type.Literal('feedback'),
        Type.Literal('force_feedback'),
      ],
      {
        description:
          '承認操作\n* `approve` - 承認する\n* `force_approve` - 特権承認する\n* `cancel` - 申請を取り消す\n* `reject` - 却下する\n* `feedback` - 申請者へ差し戻す\n* `force_feedback` - 承認済み・却下済みを取り消す\n\n承認操作は申請ステータスが `in_progress` (申請中) / `approved` (承認済) / `rejected` (却下) のもののみが対象です。',
        examples: ['approve'],
      },
    ),
    target_step_id: Type.Integer({
      minimum: 1,
      description:
        '対象承認ステップID。支払依頼の取得API (`GET /api/1/payment_requests/{id}`) のレスポンス current_step_id を送信してください。',
      examples: [1],
    }),
    target_round: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        '対象 round。支払依頼の取得API (`GET /api/1/payment_requests/{id}`) のレスポンス current_round を送信してください。\n差し戻し等により申請が step の最初からやり直しになると round の値が増えます。',
      examples: [1],
    }),
    next_approver_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '次ステップの承認者のユーザーID\n次の承認ステップが「申請時にメンバー指定」(resource_type: `selected_user`) の場合に、承認させるユーザーを指定してください。\n該当しない場合は null を指定するか省略できます。',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    next_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '次ステップの承認部門ID<br>\n次の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'paymentRequestActionCreateParams' },
)

export type PaymentRequestActionCreateParams = Static<typeof PaymentRequestActionCreateParamsSchema>

export const ApprovalRequestCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    application_date: Type.Optional(
      Type.String({
        description: '申請日 (yyyy-mm-dd)<br>\n指定しない場合は当日の日付が登録されます。\n',
        examples: ['2019-12-17'],
      }),
    ),
    approval_flow_route_id: Type.Integer({ minimum: 1, description: '申請経路ID', examples: [1] }),
    form_id: Type.Integer({ minimum: 1, description: '申請フォームID', examples: [1] }),
    approver_id: Type.Optional(
      Type.Integer({ minimum: 1, description: '承認者のユーザーID', examples: [1] }),
    ),
    applicant_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    approval_flow_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    draft: Type.Boolean({
      description:
        '各種申請のステータス<br>\nfalseを指定した時は申請中（in_progress）で各種申請を作成します。<br>\ntrueを指定した時は下書き（draft）で各種申請を作成します。\n',
      examples: [true],
    }),
    parent_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: '親申請ID(既存各種申請IDのみ指定可能です。)',
        examples: [2],
      }),
    ),
    request_items: Type.Array(
      Type.Object({
        id: Type.Optional(Type.Integer({ minimum: 1, description: '項目ID', examples: [1] })),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('title'),
              Type.Literal('single_line'),
              Type.Literal('multi_line'),
              Type.Literal('select'),
              Type.Literal('checkbox'),
              Type.Literal('date'),
              Type.Literal('amount'),
              Type.Literal('receipt'),
              Type.Literal('section'),
              Type.Literal('partner'),
            ],
            {
              description:
                '項目タイプ(title: 申請タイトル, single_line: 自由記述形式 1行, multi_line: 自由記述形式 複数行, select: プルダウン, checkbox: 複数選択, date: 日付, amount: 金額, receipt: 添付ファイル, section: 部門ID, partner: 取引先ID)',
            },
          ),
        ),
        value: Type.Optional(Type.String({ description: '項目の値', examples: ['申請理由'] })),
      }),
    ),
  },
  { ref: 'approvalRequestCreateParams' },
)

export type ApprovalRequestCreateParams = Static<typeof ApprovalRequestCreateParamsSchema>

export const ApprovalRequestUpdateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    application_date: Type.Optional(
      Type.String({
        description: '申請日 (yyyy-mm-dd)<br>\n指定しない場合は当日の日付が登録されます。\n',
        examples: ['2019-12-17'],
      }),
    ),
    approval_flow_route_id: Type.Integer({ minimum: 1, description: '申請経路ID', examples: [1] }),
    approver_id: Type.Optional(
      Type.Integer({ minimum: 1, description: '承認者のユーザーID', examples: [1] }),
    ),
    applicant_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    approval_flow_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    draft: Type.Boolean({
      description:
        '各種申請のステータス<br>\nfalseを指定した時は申請中（in_progress）で各種申請を更新します。<br>\ntrueを指定した時は下書き（draft）で各種申請を更新します。\n',
      examples: [true],
    }),
    request_items: Type.Array(
      Type.Object({
        id: Type.Optional(Type.Integer({ minimum: 1, description: '項目ID', examples: [1] })),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('title'),
              Type.Literal('single_line'),
              Type.Literal('multi_line'),
              Type.Literal('select'),
              Type.Literal('checkbox'),
              Type.Literal('date'),
              Type.Literal('amount'),
              Type.Literal('receipt'),
              Type.Literal('section'),
              Type.Literal('partner'),
            ],
            {
              description:
                '項目タイプ(title: 申請タイトル, single_line: 自由記述形式 1行, multi_line: 自由記述形式 複数行, select: プルダウン, checkbox: 複数選択, date: 日付, amount: 金額, receipt: 添付ファイル, section: 部門ID, partner: 取引先ID)',
            },
          ),
        ),
        value: Type.Optional(Type.String({ description: '項目の値', examples: ['申請理由'] })),
      }),
    ),
  },
  { ref: 'approvalRequestUpdateParams' },
)

export type ApprovalRequestUpdateParams = Static<typeof ApprovalRequestUpdateParamsSchema>

export const ApprovalRequestActionCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    approval_action: Type.Union(
      [
        Type.Literal('approve'),
        Type.Literal('force_approve'),
        Type.Literal('cancel'),
        Type.Literal('reject'),
        Type.Literal('feedback'),
        Type.Literal('force_feedback'),
      ],
      {
        description:
          '操作(approve: 承認する、force_approve: 特権承認する、cancel: 申請を取り消す、reject: 却下する、feedback: 申請者へ差し戻す、force_feedback: 承認済み・却下済みを取り消す)',
        examples: ['approve'],
      },
    ),
    target_step_id: Type.Integer({
      minimum: 1,
      description:
        '対象承認ステップID 各種申請の取得APIレスポンス.current_step_idを送信してください。',
      examples: [1],
    }),
    target_round: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        '対象round。差し戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。各種申請の取得APIレスポンス.current_roundを送信してください。',
      examples: [1],
    }),
    next_approver_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: '次ステップの承認者のユーザーID', examples: [1] }),
        Type.Null(),
      ]),
    ),
    next_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '次ステップの承認部門ID<br>\n次の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'approvalRequestActionCreateParams' },
)

export type ApprovalRequestActionCreateParams = Static<
  typeof ApprovalRequestActionCreateParamsSchema
>

export const RenewCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    update_date: Type.String({ description: '更新日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    renew_target_id: Type.Integer({
      minimum: 1,
      description:
        '+更新対象行ID (details(取引の明細行), accruals(債権債務行), renewsのdetails(+更新の明細行)のIDを指定) ',
      examples: [1],
    }),
    details: Type.Array(
      Type.Object({
        account_item_id: Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
        tax_code: Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: '税区分コード',
          examples: [1],
        }),
        amount: Type.Integer({
          minimum: -9223372036854776000,
          maximum: 9223372036854776000,
          description:
            '取引金額（円・税込で指定してください）<br>\nマイナスの値を指定した場合、控除・マイナス行として登録されます。<br>\n上記以外の値を指定した場合、通常行として登録されます。\n',
          examples: [1080],
        }),
        vat: Type.Optional(
          Type.Integer({
            minimum: -9223372036854776000,
            maximum: 9223372036854776000,
            description: '消費税額（円。指定しない場合は自動で計算されます）',
            examples: [80],
          }),
        ),
        item_id: Type.Optional(Type.Integer({ minimum: 1, description: '品目ID', examples: [1] })),
        section_id: Type.Optional(
          Type.Integer({ minimum: 1, description: '部門ID', examples: [1] }),
        ),
        partner_id: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: 0, description: '取引先ID', examples: [1] }),
            Type.Null(),
          ]),
        ),
        tag_ids: Type.Optional(
          Type.Array(Type.Integer({ minimum: 1 }), {
            description: 'メモタグID',
            examples: [[1, 2, 3]],
          }),
        ),
        segment_1_tag_id: Type.Optional(
          Type.Integer({ minimum: 1, description: 'セグメント１タグID', examples: [1] }),
        ),
        segment_2_tag_id: Type.Optional(
          Type.Integer({ minimum: 1, description: 'セグメント２タグID', examples: [1] }),
        ),
        segment_3_tag_id: Type.Optional(
          Type.Integer({ minimum: 1, description: 'セグメント３タグID', examples: [1] }),
        ),
        description: Type.Optional(Type.String({ description: '備考', examples: ['備考'] })),
      }),
      { description: '+更新の明細行' },
    ),
  },
  { ref: 'renewCreateParams' },
)

export type RenewCreateParams = Static<typeof RenewCreateParamsSchema>

export const RenewUpdateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    update_date: Type.String({ description: '更新日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    details: Type.Array(
      Type.Object({
        account_item_id: Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
        tax_code: Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: '税区分コード',
          examples: [1],
        }),
        amount: Type.Integer({
          minimum: -9223372036854776000,
          maximum: 9223372036854776000,
          description:
            '取引金額（円・税込で指定してください）<br>\nマイナスの値を指定した場合、控除・マイナス行として登録されます。<br>\n上記以外の値を指定した場合、通常行として登録されます。\n',
          examples: [1080],
        }),
        vat: Type.Optional(
          Type.Integer({
            minimum: -9223372036854776000,
            maximum: 9223372036854776000,
            description: '消費税額（円。指定しない場合は自動で計算されます）',
            examples: [80],
          }),
        ),
        item_id: Type.Optional(Type.Integer({ minimum: 1, description: '品目ID', examples: [1] })),
        section_id: Type.Optional(
          Type.Integer({ minimum: 1, description: '部門ID', examples: [1] }),
        ),
        partner_id: Type.Optional(
          Type.Union([
            Type.Integer({ minimum: 0, description: '取引先ID', examples: [1] }),
            Type.Null(),
          ]),
        ),
        tag_ids: Type.Optional(
          Type.Array(Type.Integer({ minimum: 1 }), {
            description: 'メモタグID',
            examples: [[1, 2, 3]],
          }),
        ),
        segment_1_tag_id: Type.Optional(
          Type.Integer({ minimum: 1, description: 'セグメント１タグID', examples: [1] }),
        ),
        segment_2_tag_id: Type.Optional(
          Type.Integer({ minimum: 1, description: 'セグメント２タグID', examples: [1] }),
        ),
        segment_3_tag_id: Type.Optional(
          Type.Integer({ minimum: 1, description: 'セグメント３タグID', examples: [1] }),
        ),
        description: Type.Optional(Type.String({ description: '備考', examples: ['備考'] })),
      }),
      { description: '+更新の明細行' },
    ),
  },
  { ref: 'renewUpdateParams' },
)

export type RenewUpdateParams = Static<typeof RenewUpdateParamsSchema>

export const ExpenseApplicationLineTemplateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    name: Type.String({
      maxLength: 1000,
      description: '経費科目名 (1000文字以内)',
      examples: ['交通費'],
    }),
    account_item_id: Type.Integer({
      minimum: 1,
      description:
        '経費科目に紐付ける勘定科目のID。指定した事業所に存在する勘定科目のIDのみ指定可能です（存在しない場合は400エラー）。勘定科目IDは /account_items のAPIから取得可能です。',
      examples: [1],
    }),
    item_id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          '経費科目に紐付ける品目のID。指定した事業所に存在する品目のIDのみ指定可能です（存在しない場合は400エラー）。勘定科目と品目の紐付けが設定されている事業所では、指定した勘定科目に紐付く品目のみ指定可能です。品目IDは /items のAPIから取得可能です。なお、レスポンスに品目IDは含まれません。',
        examples: [1],
      }),
    ),
    tax_code: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        '経費科目に紐付ける税区分コード（税区分のdisplay_categoryがtax_5: 5%表示の税区分, tax_r8: 軽減税率8%表示の税区分に該当するtax_codeのみ利用可能です。それ以外のtax_codeを指定した場合は400エラーになります。税区分のdisplay_categoryは /taxes/companies/{company_id}のAPIから取得可能です。）',
      examples: [1],
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 1000,
        description: '経費科目の説明 (1000文字以内)',
        examples: ['電車、バス、飛行機などの交通費'],
      }),
    ),
    line_description: Type.Optional(
      Type.String({
        maxLength: 1000,
        description:
          '内容の補足 (1000文字以内)。経費申請の作成時に内容欄へ何を入力すべきかを申請者に案内する文言',
        examples: ['移動区間'],
      }),
    ),
    required_receipt: Type.Optional(
      Type.Boolean({
        description:
          '添付ファイルの必須/任意<br>\nfalseを指定した時は申請時の領収書の添付を任意とします。<br>\ntrueを指定した時は申請時の領収書の添付を必須とします。<br>\n未指定の時は申請時の領収書の添付を任意とします。',
        examples: [true],
      }),
    ),
    line_content_setting: Type.Optional(
      Type.Union([Type.Literal('optional'), Type.Literal('required'), Type.Literal('disable')], {
        description:
          '内容の入力設定（optional: 経費申請の作成時に内容欄の入力が任意, required: 内容欄の入力が必須, disable: 内容欄を表示しない）<br>\n作成時に未指定の場合はrequiredになります。<br>\n更新時に省略した場合は変更しません（他の基本項目と異なり全置換の対象外です）。',
        examples: ['required'],
      }),
    ),
    available_section_ids: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        maxItems: 500,
        description:
          '利用可能な部門IDの配列。経費申請の部門が指定した部門のいずれかの場合に、この経費科目を選択できます（申請者の所属部門ではなく、経費申請で指定した部門で判定します）。<br>\navailable_user_idsと両方を設定した場合は、どちらかの設定に該当すれば選択できます。両方が空の場合は制限なしとなり、全従業員が選択できます。<br>\n空配列を指定すると部門による制限を解除します。更新時に省略した場合は変更しません。',
        examples: [[1, 2]],
      }),
    ),
    available_user_ids: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        maxItems: 500,
        description:
          '利用可能な事業所メンバー (ユーザー) IDの配列。経費申請の申請者が指定したメンバーのいずれかの場合に、経費申請の部門に関わらずこの経費科目を選択できます。<br>\navailable_section_idsと両方を設定した場合は、どちらかの設定に該当すれば選択できます。両方が空の場合は制限なしとなり、全従業員が選択できます。<br>\n空配列を指定するとメンバーによる制限を解除します。更新時に省略した場合は変更しません。',
        examples: [[10, 11]],
      }),
    ),
    custom_form_parts: Type.Optional(
      Type.Array(ExpenseApplicationLineTemplateCustomFormPartSchema, {
        maxItems: 20,
        description:
          'カスタム申請項目 (20件以内)。配列の並び順が経費申請の作成時の表示順になります。定義はレスポンスと共通で、取得した内容をそのまま送り返せます。\n作成時はidを指定しても無視され、すべて新しい項目として作成されます。\n更新時は指定した内容でカスタム申請項目を全置換します。既存の項目を残す場合はidとkeyを、新しく追加する項目はidを省略してkeyを指定します。\n更新時に省略した場合は変更しません。空配列を指定した場合はカスタム申請項目をすべて削除します。',
      }),
    ),
    amount_calculation_setting: Type.Optional(
      ExpenseApplicationLineTemplateAmountCalculationSettingSchema,
    ),
  },
  { ref: 'expenseApplicationLineTemplateParams' },
)

export type ExpenseApplicationLineTemplateParams = Static<
  typeof ExpenseApplicationLineTemplateParamsSchema
>

export const ExpenseApplicationCurrencySchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, description: '外貨ID', examples: [123] }),
    name: Type.String({ description: '外貨名 (30文字以内)', examples: ['米ドル'] }),
    code: Type.String({ description: '通貨コード (半角英大文字3文字)', examples: ['USD'] }),
    description: Type.Union([
      Type.String({ description: '備考', examples: ['海外出張で頻用'] }),
      Type.Null(),
    ]),
    search_status: Type.Union([Type.Literal('usable'), Type.Literal('unusable')], {
      description: '利用状態 (usable: 利用可能, unusable: 利用不可)',
      examples: ['usable'],
    }),
    updated_at: Type.String({
      description: '更新日時 (ISO8601形式)',
      examples: ['2024-05-10T14:23:11+09:00'],
    }),
  },
  { ref: 'expense_application_currency', additionalProperties: false },
)

export type ExpenseApplicationCurrency = Static<typeof ExpenseApplicationCurrencySchema>

export const ExpenseApplicationCurrencyParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    name: Type.String({
      maxLength: 30,
      description: '外貨名 (30文字以内、前後の空白を除去した上で事業所内で重複不可)',
      examples: ['ベトナム・ドン'],
    }),
    code: Type.String({
      pattern: '^[A-Z]{3}$',
      description: '通貨コード (半角英大文字3文字)',
      examples: ['VND'],
    }),
    search_status: Type.Union([Type.Literal('usable'), Type.Literal('unusable')], {
      description: '利用状態 (usable: 利用可能, unusable: 利用不可)',
      examples: ['usable'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: '備考', examples: ['ハノイ支社経費用'] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'expenseApplicationCurrencyParams', additionalProperties: false },
)

export type ExpenseApplicationCurrencyParams = Static<typeof ExpenseApplicationCurrencyParamsSchema>

export const ExpenseApplicationCurrenciesIndexResponseSchema = Type.Object(
  { data: Type.Array(ExpenseApplicationCurrencySchema, { description: '外貨一覧' }) },
  { ref: 'expenseApplicationCurrenciesIndexResponse', additionalProperties: false },
)

export type ExpenseApplicationCurrenciesIndexResponse = Static<
  typeof ExpenseApplicationCurrenciesIndexResponseSchema
>

export const ExpenseApplicationFormSchema = Type.Object(
  {
    section_setting: Type.Union([Type.Literal('optional'), Type.Literal('required')], {
      description: '部門の入力設定 (optional: 任意入力, required: 必須入力)',
      examples: ['optional'],
    }),
    tag_setting: Type.Union(
      [Type.Literal('optional'), Type.Literal('required'), Type.Literal('disable')],
      {
        description: 'メモタグの入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
        examples: ['optional'],
      },
    ),
    line_template_setting: Type.Union(
      [Type.Literal('optional'), Type.Literal('required'), Type.Literal('disable')],
      {
        description:
          '経費科目の入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)。経費科目は `/api/1/expense_application_line_templates` で取得できます。',
        examples: ['optional'],
      },
    ),
    segment_1_tag_setting: Type.Union(
      [Type.Literal('optional'), Type.Literal('required'), Type.Literal('disable')],
      {
        description:
          'セグメント1タグの入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
        examples: ['optional'],
      },
    ),
    segment_2_tag_setting: Type.Union(
      [Type.Literal('optional'), Type.Literal('required'), Type.Literal('disable')],
      {
        description:
          'セグメント2タグの入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
        examples: ['optional'],
      },
    ),
    segment_3_tag_setting: Type.Union(
      [Type.Literal('optional'), Type.Literal('required'), Type.Literal('disable')],
      {
        description:
          'セグメント3タグの入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
        examples: ['optional'],
      },
    ),
    description_setting: Type.Union([Type.Literal('optional'), Type.Literal('required')], {
      description: '備考の入力設定 (optional: 任意入力, required: 必須入力)',
      examples: ['optional'],
    }),
    commuter_pass_deduction: Type.Union([Type.Literal('disable'), Type.Literal('enable')], {
      description: '定期券区間控除の利用設定 (disable: 利用しない, enable: 利用する)',
      examples: ['disable'],
    }),
    default_flow_route_src_id: Type.Union([
      Type.Integer({
        minimum: 1,
        description:
          'デフォルトで選択する申請経路のID (未設定の場合は null)。申請経路一覧の取得API (`/api/1/approval_flow_routes`) のレスポンス id と同じ値です。',
        examples: [101],
      }),
      Type.Null(),
    ]),
    traffic_line_template_src_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '交通経路・交通系ICカードから作成した明細にデフォルトで選択する経費科目の source_line_template_id (未設定の場合は null)。経費科目一覧の取得API (`/api/1/expense_application_line_templates`) のレスポンス source_line_template_id と同じ値です。削除済みの経費科目を指していることがあります。更新では null と 0 のどちらも未設定に戻す指示になります。更新で省略した場合は現在の設定を変更しません。ただし更新で line_template_setting に disable を指定した場合は、省略しても未設定に戻します。',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    observer_addition: Type.Union([Type.Literal('disable'), Type.Literal('enable')], {
      description: '承認者以外の閲覧者追加の利用設定 (disable: 利用しない, enable: 利用する)',
      examples: ['disable'],
    }),
    receipt_partner_name_setting: Type.Union(
      [Type.Literal('optional'), Type.Literal('required'), Type.Literal('disable')],
      {
        description: '支払先の入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
        examples: ['disable'],
      },
    ),
    default_title: Type.String({
      maxLength: 255,
      description: '申請タイトルの初期値 (255文字以内)',
      examples: ['交通費精算'],
    }),
    use_currency: Type.Boolean({ description: '外貨の利用設定', examples: [true] }),
    auto_calculation_amount_fraction: Type.Union(
      [Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')],
      {
        description:
          '金額の自動計算結果の端数処理 (omit: 切り捨て, round_up: 切り上げ, round: 四捨五入)',
        examples: ['round_up'],
      },
    ),
    allow_modify_parent_application_by_applicant: Type.Boolean({
      description: '申請者による親申請の変更を許可するか',
      examples: [true],
    }),
    allow_modify_parent_application_by_approver: Type.Boolean({
      description: '承認者による親申請の変更を許可するか',
      examples: [false],
    }),
    allow_modify_parent_application_by_admin: Type.Boolean({
      description: '管理者による親申請の変更を許可するか',
      examples: [false],
    }),
    require_parent_purchase_request: Type.Boolean({
      description: '親となる購買申請を必須にするか',
      examples: [false],
    }),
    allow_modify_on_approval: Type.Boolean({
      description: '承認中の申請の変更を許可するか',
      examples: [false],
    }),
  },
  { ref: 'expense_application_form', additionalProperties: false },
)

export type ExpenseApplicationForm = Static<typeof ExpenseApplicationFormSchema>

export const ExpenseApplicationFormParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    section_setting: Type.Union([Type.Literal('optional'), Type.Literal('required')], {
      description: '部門の入力設定 (optional: 任意入力, required: 必須入力)',
      examples: ['optional'],
    }),
    tag_setting: Type.Union(
      [Type.Literal('optional'), Type.Literal('required'), Type.Literal('disable')],
      {
        description: 'メモタグの入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
        examples: ['optional'],
      },
    ),
    line_template_setting: Type.Union(
      [Type.Literal('optional'), Type.Literal('required'), Type.Literal('disable')],
      {
        description:
          '経費科目の入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)。経費科目は `/api/1/expense_application_line_templates` で取得できます。',
        examples: ['optional'],
      },
    ),
    segment_1_tag_setting: Type.Union(
      [Type.Literal('optional'), Type.Literal('required'), Type.Literal('disable')],
      {
        description:
          'セグメント1タグの入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
        examples: ['optional'],
      },
    ),
    segment_2_tag_setting: Type.Union(
      [Type.Literal('optional'), Type.Literal('required'), Type.Literal('disable')],
      {
        description:
          'セグメント2タグの入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
        examples: ['optional'],
      },
    ),
    segment_3_tag_setting: Type.Union(
      [Type.Literal('optional'), Type.Literal('required'), Type.Literal('disable')],
      {
        description:
          'セグメント3タグの入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
        examples: ['optional'],
      },
    ),
    description_setting: Type.Union([Type.Literal('optional'), Type.Literal('required')], {
      description: '備考の入力設定 (optional: 任意入力, required: 必須入力)',
      examples: ['optional'],
    }),
    commuter_pass_deduction: Type.Union([Type.Literal('disable'), Type.Literal('enable')], {
      description: '定期券区間控除の利用設定 (disable: 利用しない, enable: 利用する)',
      examples: ['disable'],
    }),
    default_flow_route_src_id: Type.Union([
      Type.Integer({
        minimum: 1,
        description:
          'デフォルトで選択する申請経路のID (未設定の場合は null)。申請経路一覧の取得API (`/api/1/approval_flow_routes`) のレスポンス id と同じ値です。',
        examples: [101],
      }),
      Type.Null(),
    ]),
    traffic_line_template_src_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '交通経路・交通系ICカードから作成した明細にデフォルトで選択する経費科目の source_line_template_id (未設定の場合は null)。経費科目一覧の取得API (`/api/1/expense_application_line_templates`) のレスポンス source_line_template_id と同じ値です。削除済みの経費科目を指していることがあります。更新では null と 0 のどちらも未設定に戻す指示になります。更新で省略した場合は現在の設定を変更しません。ただし更新で line_template_setting に disable を指定した場合は、省略しても未設定に戻します。',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    observer_addition: Type.Union([Type.Literal('disable'), Type.Literal('enable')], {
      description: '承認者以外の閲覧者追加の利用設定 (disable: 利用しない, enable: 利用する)',
      examples: ['disable'],
    }),
    receipt_partner_name_setting: Type.Union(
      [Type.Literal('optional'), Type.Literal('required'), Type.Literal('disable')],
      {
        description: '支払先の入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
        examples: ['disable'],
      },
    ),
    default_title: Type.String({
      maxLength: 255,
      description: '申請タイトルの初期値 (255文字以内)',
      examples: ['交通費精算'],
    }),
    use_currency: Type.Boolean({ description: '外貨の利用設定', examples: [true] }),
    auto_calculation_amount_fraction: Type.Union(
      [Type.Literal('omit'), Type.Literal('round_up'), Type.Literal('round')],
      {
        description:
          '金額の自動計算結果の端数処理 (omit: 切り捨て, round_up: 切り上げ, round: 四捨五入)',
        examples: ['round_up'],
      },
    ),
    allow_modify_parent_application_by_applicant: Type.Boolean({
      description: '申請者による親申請の変更を許可するか',
      examples: [true],
    }),
    allow_modify_parent_application_by_approver: Type.Boolean({
      description: '承認者による親申請の変更を許可するか',
      examples: [false],
    }),
    allow_modify_parent_application_by_admin: Type.Boolean({
      description: '管理者による親申請の変更を許可するか',
      examples: [false],
    }),
    require_parent_purchase_request: Type.Boolean({
      description: '親となる購買申請を必須にするか',
      examples: [false],
    }),
    allow_modify_on_approval: Type.Boolean({
      description: '承認中の申請の変更を許可するか',
      examples: [false],
    }),
  },
  { ref: 'expenseApplicationFormParams', additionalProperties: false },
)

export type ExpenseApplicationFormParams = Static<typeof ExpenseApplicationFormParamsSchema>

export const ExpenseApplicationAmountCalculationCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    expense_application_line_template_id: Type.Integer({
      minimum: 1,
      description: '金額計算設定を持つ経費科目のID',
      examples: [101],
    }),
    custom_values: Type.Array(
      Type.Union(
        [
          Type.Object(
            {
              key: Type.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
                examples: ['travel_days'],
              }),
              type: Type.Literal('single_line_string', {
                description: '入力値の種別',
                examples: ['single_line_string'],
              }),
              value: Type.Union([
                Type.String({
                  maxLength: 255,
                  description: '入力値 (255文字以内)',
                  examples: ['東京出張'],
                }),
                Type.Null(),
              ]),
            },
            { additionalProperties: false, description: 'カスタム申請項目の入力値 (1行テキスト)' },
          ),
          Type.Object(
            {
              key: Type.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
                examples: ['travel_days'],
              }),
              type: Type.Literal('multi_line_string', {
                description: '入力値の種別',
                examples: ['multi_line_string'],
              }),
              value: Type.Union([
                Type.String({
                  maxLength: 10000,
                  description: '入力値 (10000文字以内)',
                  examples: ['東京出張\n宿泊あり'],
                }),
                Type.Null(),
              ]),
            },
            {
              additionalProperties: false,
              description: 'カスタム申請項目の入力値 (複数行テキスト)',
            },
          ),
          Type.Object(
            {
              key: Type.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
                examples: ['travel_days'],
              }),
              type: Type.Literal('date', { description: '入力値の種別', examples: ['date'] }),
              value: Type.Union([
                Type.String({
                  pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
                  description: '入力値 (YYYY-MM-DD)',
                  examples: ['2026-04-01'],
                }),
                Type.Null(),
              ]),
            },
            { additionalProperties: false, description: 'カスタム申請項目の入力値 (日付)' },
          ),
          Type.Object(
            {
              key: Type.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
                examples: ['travel_days'],
              }),
              type: Type.Literal('date_range', {
                description: '入力値の種別',
                examples: ['date_range'],
              }),
              value: Type.Union([
                Type.Object(
                  {
                    start_date: Type.Union([
                      Type.String({
                        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
                        description: '開始日 (YYYY-MM-DD)',
                        examples: ['2026-04-01'],
                      }),
                      Type.Null(),
                    ]),
                    end_date: Type.Union([
                      Type.String({
                        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
                        description: '終了日 (YYYY-MM-DD)',
                        examples: ['2026-04-03'],
                      }),
                      Type.Null(),
                    ]),
                  },
                  { additionalProperties: false, description: '期間' },
                ),
                Type.Null(),
              ]),
            },
            { additionalProperties: false, description: 'カスタム申請項目の入力値 (期間)' },
          ),
          Type.Object(
            {
              key: Type.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
                examples: ['travel_days'],
              }),
              type: Type.Literal('datetime', {
                description: '入力値の種別',
                examples: ['datetime'],
              }),
              value: Type.Union([
                Type.String({
                  pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}$',
                  description: '入力値 (YYYY-MM-DD hh:mm)',
                  examples: ['2026-04-01 09:30'],
                }),
                Type.Null(),
              ]),
            },
            { additionalProperties: false, description: 'カスタム申請項目の入力値 (日時)' },
          ),
          Type.Object(
            {
              key: Type.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
                examples: ['travel_days'],
              }),
              type: Type.Literal('number', { description: '入力値の種別', examples: ['number'] }),
              value: Type.Union([
                Type.Number({
                  minimum: -9999999999.999,
                  maximum: 9999999999.999,
                  description: '入力値 (整数部 10 桁以内、小数 3 桁まで)',
                  examples: [3],
                }),
                Type.Null(),
              ]),
            },
            { additionalProperties: false, description: 'カスタム申請項目の入力値 (数値)' },
          ),
          Type.Object(
            {
              key: Type.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
                examples: ['travel_days'],
              }),
              type: Type.Literal('pulldown', {
                description: '入力値の種別',
                examples: ['pulldown'],
              }),
              value: Type.Union([
                Type.String({ description: '入力値 (選択肢のいずれか)', examples: ['新幹線'] }),
                Type.Null(),
              ]),
            },
            { additionalProperties: false, description: 'カスタム申請項目の入力値 (プルダウン)' },
          ),
          Type.Object(
            {
              key: Type.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
                examples: ['travel_days'],
              }),
              type: Type.Literal('radio_button', {
                description: '入力値の種別',
                examples: ['radio_button'],
              }),
              value: Type.Union([
                Type.String({ description: '入力値 (選択肢のいずれか)', examples: ['往復'] }),
                Type.Null(),
              ]),
            },
            { additionalProperties: false, description: 'カスタム申請項目の入力値 (ラジオボタン)' },
          ),
          Type.Object(
            {
              key: Type.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
                examples: ['travel_days'],
              }),
              type: Type.Literal('checkbox', {
                description: '入力値の種別',
                examples: ['checkbox'],
              }),
              value: Type.Union([
                Type.Array(Type.String(), {
                  description: '入力値 (選択肢のうち選択したもの)',
                  examples: [['朝食', '夕食']],
                }),
                Type.Null(),
              ]),
            },
            {
              additionalProperties: false,
              description: 'カスタム申請項目の入力値 (チェックボックス)',
            },
          ),
        ],
        { description: 'カスタム申請項目の入力値' },
      ),
      { description: 'カスタム申請項目の入力値。計算式が参照する項目を含めてください' },
    ),
    applicant: Type.Object(
      {
        group_id: Type.Union([
          Type.Integer({
            minimum: 1,
            description:
              '申請者 (アクセストークンのユーザー) の所属部門ID (部門に所属しない場合は null)。申請者が所属していない部門を指定した場合は 400 になります',
            examples: [2],
          }),
          Type.Null(),
        ]),
      },
      {
        additionalProperties: false,
        description:
          '計算対象の申請者。申請者はアクセストークンのユーザーに固定され、指定できるのは所属部門だけです。所属部門と役職が金額計算ルールの条件判定に使われます',
      },
    ),
  },
  {
    ref: 'expenseApplicationAmountCalculationCreateParams',
    additionalProperties: false,
    description: '金額の自動計算リクエスト',
  },
)

export type ExpenseApplicationAmountCalculationCreateParams = Static<
  typeof ExpenseApplicationAmountCalculationCreateParamsSchema
>

export const ExpenseApplicationAmountCalculationCustomValueSchema = Type.Union(
  [
    Type.Object(
      {
        key: Type.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
          examples: ['travel_days'],
        }),
        type: Type.Literal('single_line_string', {
          description: '入力値の種別',
          examples: ['single_line_string'],
        }),
        value: Type.Union([
          Type.String({
            maxLength: 255,
            description: '入力値 (255文字以内)',
            examples: ['東京出張'],
          }),
          Type.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (1行テキスト)' },
    ),
    Type.Object(
      {
        key: Type.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
          examples: ['travel_days'],
        }),
        type: Type.Literal('multi_line_string', {
          description: '入力値の種別',
          examples: ['multi_line_string'],
        }),
        value: Type.Union([
          Type.String({
            maxLength: 10000,
            description: '入力値 (10000文字以内)',
            examples: ['東京出張\n宿泊あり'],
          }),
          Type.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (複数行テキスト)' },
    ),
    Type.Object(
      {
        key: Type.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
          examples: ['travel_days'],
        }),
        type: Type.Literal('date', { description: '入力値の種別', examples: ['date'] }),
        value: Type.Union([
          Type.String({
            pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
            description: '入力値 (YYYY-MM-DD)',
            examples: ['2026-04-01'],
          }),
          Type.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (日付)' },
    ),
    Type.Object(
      {
        key: Type.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
          examples: ['travel_days'],
        }),
        type: Type.Literal('date_range', { description: '入力値の種別', examples: ['date_range'] }),
        value: Type.Union([
          Type.Object(
            {
              start_date: Type.Union([
                Type.String({
                  pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
                  description: '開始日 (YYYY-MM-DD)',
                  examples: ['2026-04-01'],
                }),
                Type.Null(),
              ]),
              end_date: Type.Union([
                Type.String({
                  pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
                  description: '終了日 (YYYY-MM-DD)',
                  examples: ['2026-04-03'],
                }),
                Type.Null(),
              ]),
            },
            { additionalProperties: false, description: '期間' },
          ),
          Type.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (期間)' },
    ),
    Type.Object(
      {
        key: Type.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
          examples: ['travel_days'],
        }),
        type: Type.Literal('datetime', { description: '入力値の種別', examples: ['datetime'] }),
        value: Type.Union([
          Type.String({
            pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}$',
            description: '入力値 (YYYY-MM-DD hh:mm)',
            examples: ['2026-04-01 09:30'],
          }),
          Type.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (日時)' },
    ),
    Type.Object(
      {
        key: Type.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
          examples: ['travel_days'],
        }),
        type: Type.Literal('number', { description: '入力値の種別', examples: ['number'] }),
        value: Type.Union([
          Type.Number({
            minimum: -9999999999.999,
            maximum: 9999999999.999,
            description: '入力値 (整数部 10 桁以内、小数 3 桁まで)',
            examples: [3],
          }),
          Type.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (数値)' },
    ),
    Type.Object(
      {
        key: Type.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
          examples: ['travel_days'],
        }),
        type: Type.Literal('pulldown', { description: '入力値の種別', examples: ['pulldown'] }),
        value: Type.Union([
          Type.String({ description: '入力値 (選択肢のいずれか)', examples: ['新幹線'] }),
          Type.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (プルダウン)' },
    ),
    Type.Object(
      {
        key: Type.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
          examples: ['travel_days'],
        }),
        type: Type.Literal('radio_button', {
          description: '入力値の種別',
          examples: ['radio_button'],
        }),
        value: Type.Union([
          Type.String({ description: '入力値 (選択肢のいずれか)', examples: ['往復'] }),
          Type.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (ラジオボタン)' },
    ),
    Type.Object(
      {
        key: Type.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
          examples: ['travel_days'],
        }),
        type: Type.Literal('checkbox', { description: '入力値の種別', examples: ['checkbox'] }),
        value: Type.Union([
          Type.Array(Type.String(), {
            description: '入力値 (選択肢のうち選択したもの)',
            examples: [['朝食', '夕食']],
          }),
          Type.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (チェックボックス)' },
    ),
  ],
  {
    ref: 'expenseApplicationAmountCalculationCustomValue',
    description: 'カスタム申請項目の入力値',
  },
)

export type ExpenseApplicationAmountCalculationCustomValue = Static<
  typeof ExpenseApplicationAmountCalculationCustomValueSchema
>

export const ExpenseApplicationAmountCalculationSingleLineStringCustomValueSchema = Type.Object(
  {
    key: Type.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
      examples: ['travel_days'],
    }),
    type: Type.Literal('single_line_string', {
      description: '入力値の種別',
      examples: ['single_line_string'],
    }),
    value: Type.Union([
      Type.String({ maxLength: 255, description: '入力値 (255文字以内)', examples: ['東京出張'] }),
      Type.Null(),
    ]),
  },
  {
    ref: 'expenseApplicationAmountCalculationSingleLineStringCustomValue',
    additionalProperties: false,
    description: 'カスタム申請項目の入力値 (1行テキスト)',
  },
)

export type ExpenseApplicationAmountCalculationSingleLineStringCustomValue = Static<
  typeof ExpenseApplicationAmountCalculationSingleLineStringCustomValueSchema
>

export const ExpenseApplicationAmountCalculationMultiLineStringCustomValueSchema = Type.Object(
  {
    key: Type.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
      examples: ['travel_days'],
    }),
    type: Type.Literal('multi_line_string', {
      description: '入力値の種別',
      examples: ['multi_line_string'],
    }),
    value: Type.Union([
      Type.String({
        maxLength: 10000,
        description: '入力値 (10000文字以内)',
        examples: ['東京出張\n宿泊あり'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'expenseApplicationAmountCalculationMultiLineStringCustomValue',
    additionalProperties: false,
    description: 'カスタム申請項目の入力値 (複数行テキスト)',
  },
)

export type ExpenseApplicationAmountCalculationMultiLineStringCustomValue = Static<
  typeof ExpenseApplicationAmountCalculationMultiLineStringCustomValueSchema
>

export const ExpenseApplicationAmountCalculationDateCustomValueSchema = Type.Object(
  {
    key: Type.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
      examples: ['travel_days'],
    }),
    type: Type.Literal('date', { description: '入力値の種別', examples: ['date'] }),
    value: Type.Union([
      Type.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        description: '入力値 (YYYY-MM-DD)',
        examples: ['2026-04-01'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'expenseApplicationAmountCalculationDateCustomValue',
    additionalProperties: false,
    description: 'カスタム申請項目の入力値 (日付)',
  },
)

export type ExpenseApplicationAmountCalculationDateCustomValue = Static<
  typeof ExpenseApplicationAmountCalculationDateCustomValueSchema
>

export const ExpenseApplicationAmountCalculationDateRangeCustomValueSchema = Type.Object(
  {
    key: Type.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
      examples: ['travel_days'],
    }),
    type: Type.Literal('date_range', { description: '入力値の種別', examples: ['date_range'] }),
    value: Type.Union([
      Type.Object(
        {
          start_date: Type.Union([
            Type.String({
              pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
              description: '開始日 (YYYY-MM-DD)',
              examples: ['2026-04-01'],
            }),
            Type.Null(),
          ]),
          end_date: Type.Union([
            Type.String({
              pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
              description: '終了日 (YYYY-MM-DD)',
              examples: ['2026-04-03'],
            }),
            Type.Null(),
          ]),
        },
        { additionalProperties: false, description: '期間' },
      ),
      Type.Null(),
    ]),
  },
  {
    ref: 'expenseApplicationAmountCalculationDateRangeCustomValue',
    additionalProperties: false,
    description: 'カスタム申請項目の入力値 (期間)',
  },
)

export type ExpenseApplicationAmountCalculationDateRangeCustomValue = Static<
  typeof ExpenseApplicationAmountCalculationDateRangeCustomValueSchema
>

export const ExpenseApplicationAmountCalculationDatetimeCustomValueSchema = Type.Object(
  {
    key: Type.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
      examples: ['travel_days'],
    }),
    type: Type.Literal('datetime', { description: '入力値の種別', examples: ['datetime'] }),
    value: Type.Union([
      Type.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}$',
        description: '入力値 (YYYY-MM-DD hh:mm)',
        examples: ['2026-04-01 09:30'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'expenseApplicationAmountCalculationDatetimeCustomValue',
    additionalProperties: false,
    description: 'カスタム申請項目の入力値 (日時)',
  },
)

export type ExpenseApplicationAmountCalculationDatetimeCustomValue = Static<
  typeof ExpenseApplicationAmountCalculationDatetimeCustomValueSchema
>

export const ExpenseApplicationAmountCalculationNumberCustomValueSchema = Type.Object(
  {
    key: Type.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
      examples: ['travel_days'],
    }),
    type: Type.Literal('number', { description: '入力値の種別', examples: ['number'] }),
    value: Type.Union([
      Type.Number({
        minimum: -9999999999.999,
        maximum: 9999999999.999,
        description: '入力値 (整数部 10 桁以内、小数 3 桁まで)',
        examples: [3],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'expenseApplicationAmountCalculationNumberCustomValue',
    additionalProperties: false,
    description: 'カスタム申請項目の入力値 (数値)',
  },
)

export type ExpenseApplicationAmountCalculationNumberCustomValue = Static<
  typeof ExpenseApplicationAmountCalculationNumberCustomValueSchema
>

export const ExpenseApplicationAmountCalculationPulldownCustomValueSchema = Type.Object(
  {
    key: Type.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
      examples: ['travel_days'],
    }),
    type: Type.Literal('pulldown', { description: '入力値の種別', examples: ['pulldown'] }),
    value: Type.Union([
      Type.String({ description: '入力値 (選択肢のいずれか)', examples: ['新幹線'] }),
      Type.Null(),
    ]),
  },
  {
    ref: 'expenseApplicationAmountCalculationPulldownCustomValue',
    additionalProperties: false,
    description: 'カスタム申請項目の入力値 (プルダウン)',
  },
)

export type ExpenseApplicationAmountCalculationPulldownCustomValue = Static<
  typeof ExpenseApplicationAmountCalculationPulldownCustomValueSchema
>

export const ExpenseApplicationAmountCalculationRadioButtonCustomValueSchema = Type.Object(
  {
    key: Type.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
      examples: ['travel_days'],
    }),
    type: Type.Literal('radio_button', { description: '入力値の種別', examples: ['radio_button'] }),
    value: Type.Union([
      Type.String({ description: '入力値 (選択肢のいずれか)', examples: ['往復'] }),
      Type.Null(),
    ]),
  },
  {
    ref: 'expenseApplicationAmountCalculationRadioButtonCustomValue',
    additionalProperties: false,
    description: 'カスタム申請項目の入力値 (ラジオボタン)',
  },
)

export type ExpenseApplicationAmountCalculationRadioButtonCustomValue = Static<
  typeof ExpenseApplicationAmountCalculationRadioButtonCustomValueSchema
>

export const ExpenseApplicationAmountCalculationCheckboxCustomValueSchema = Type.Object(
  {
    key: Type.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
      examples: ['travel_days'],
    }),
    type: Type.Literal('checkbox', { description: '入力値の種別', examples: ['checkbox'] }),
    value: Type.Union([
      Type.Array(Type.String(), {
        description: '入力値 (選択肢のうち選択したもの)',
        examples: [['朝食', '夕食']],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'expenseApplicationAmountCalculationCheckboxCustomValue',
    additionalProperties: false,
    description: 'カスタム申請項目の入力値 (チェックボックス)',
  },
)

export type ExpenseApplicationAmountCalculationCheckboxCustomValue = Static<
  typeof ExpenseApplicationAmountCalculationCheckboxCustomValueSchema
>

export const ExpenseApplicationAmountCalculationDateRangeSchema = Type.Object(
  {
    start_date: Type.Union([
      Type.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        description: '開始日 (YYYY-MM-DD)',
        examples: ['2026-04-01'],
      }),
      Type.Null(),
    ]),
    end_date: Type.Union([
      Type.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        description: '終了日 (YYYY-MM-DD)',
        examples: ['2026-04-03'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'expenseApplicationAmountCalculationDateRange',
    additionalProperties: false,
    description: '期間',
  },
)

export type ExpenseApplicationAmountCalculationDateRange = Static<
  typeof ExpenseApplicationAmountCalculationDateRangeSchema
>

export const ExpenseApplicationAmountCalculationResponseSchema = Type.Object(
  {
    calculated_amount: Type.Integer({
      description: '計算式によって算出された金額',
      examples: [15000],
    }),
    applied_rule: Type.Object(
      {
        condition: ExpenseApplicationLineTemplateAmountCalculationConditionSchema,
        formula: Type.String({
          description:
            '適用された金額計算式。カスタム申請項目の参照は {key} で表します。経費科目APIの amount_calculation_setting.rules[].formula と同じ公開文法です',
          examples: ['{travel_days}*5000'],
        }),
      },
      {
        additionalProperties: false,
        description:
          '適用された金額計算ルール。経費科目APIの amount_calculation_setting と同じ語彙です',
      },
    ),
    evaluated_as: Type.Object(
      {
        group_id: Type.Union([
          Type.Integer({
            minimum: 1,
            description: '申請者の所属部門ID (リクエストで部門を指定しなかった場合は null)',
            examples: [10],
          }),
          Type.Null(),
        ]),
        position_id: Type.Union([
          Type.Integer({
            minimum: 1,
            description: '申請者の役職ID (役職が設定されていない場合は null)',
            examples: [3],
          }),
          Type.Null(),
        ]),
      },
      { additionalProperties: false, description: '金額計算の条件判定に用いた申請者の所属情報' },
    ),
  },
  {
    ref: 'expenseApplicationAmountCalculationResponse',
    additionalProperties: false,
    description: '金額の自動計算結果',
  },
)

export type ExpenseApplicationAmountCalculationResponse = Static<
  typeof ExpenseApplicationAmountCalculationResponseSchema
>

export const ApprovalRequestsIndexResponseSchema = Type.Object(
  {
    approval_requests: Type.Array(
      Type.Object({
        id: Type.Integer({ minimum: 1, description: '各種申請ID', examples: [1] }),
        company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
        application_date: Type.String({
          description: '申請日 (yyyy-mm-dd)',
          examples: ['2019-12-17'],
        }),
        title: Type.String({ description: '申請タイトル', examples: ['大阪出張'] }),
        applicant_id: Type.Integer({
          minimum: 1,
          description: '申請者のユーザーID',
          examples: [1],
        }),
        application_number: Type.String({ description: '申請No.', examples: ['2'] }),
        status: Type.Union(
          [
            Type.Literal('draft'),
            Type.Literal('in_progress'),
            Type.Literal('approved'),
            Type.Literal('rejected'),
            Type.Literal('feedback'),
          ],
          {
            description:
              '申請ステータス(draft:下書き, in_progress:申請中, approved:承認済, rejected:却下, feedback:差戻し)',
            examples: ['draft'],
          },
        ),
        request_items: Type.Array(
          Type.Object({
            id: Type.Integer({ minimum: 1, description: '項目ID', examples: [1] }),
            type: Type.Union(
              [
                Type.Literal('title'),
                Type.Literal('single_line'),
                Type.Literal('multi_line'),
                Type.Literal('select'),
                Type.Literal('checkbox'),
                Type.Literal('date'),
                Type.Literal('amount'),
                Type.Literal('receipt'),
                Type.Literal('section'),
                Type.Literal('partner'),
                Type.Literal('ninja_sign_document'),
                Type.Literal('freee_sign_document'),
              ],
              {
                description:
                  '項目タイプ(title: 申請タイトル, single_line: 自由記述形式 1行, multi_line: 自由記述形式 複数行, select: プルダウン, checkbox: 複数選択, date: 日付, amount: 金額, receipt: 添付ファイル, section: 部門ID, partner: 取引先ID, ninja_sign_document: 契約書（freeeサイン連携・旧方式）, freee_sign_document: 契約書（freeeサイン連携）)',
                examples: ['single_line'],
              },
            ),
            value: Type.String({ description: '項目の値', examples: ['取引先への営業のため'] }),
          }),
          { description: '各種申請の項目一覧（配列）' },
        ),
        form_id: Type.Integer({ minimum: 1, description: '申請フォームID', examples: [1] }),
        current_step_id: Type.Union([
          Type.Integer({ description: '現在承認ステップID', examples: [1] }),
          Type.Null(),
        ]),
        current_round: Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description:
            '現在のround。差し戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
          examples: [1],
        }),
        deal_id: Type.Union([
          Type.Integer({
            minimum: 1,
            description:
              '取引ID (申請ステータス:statusがapprovedで、取引が存在する時のみdeal_idが表示されます)',
            examples: [1],
          }),
          Type.Null(),
        ]),
        manual_journal_id: Type.Union([
          Type.Integer({
            minimum: 1,
            description:
              '振替伝票のID (申請ステータス:statusがapprovedで、関連する振替伝票が存在する時のみmanual_journal_idが表示されます)\n\n<a href="https://support.freee.co.jp/hc/ja/articles/115003827683-#5" target="_blank">承認された各種申請から支払依頼等を作成する</a>\n',
            examples: [1],
          }),
          Type.Null(),
        ]),
        deal_status: Type.Union([
          Type.Union([Type.Literal('settled'), Type.Literal('unsettled')], {
            description:
              '取引ステータス (申請ステータス:statusがapprovedで、取引が存在する時のみdeal_statusが表示されます settled:決済済み, unsettled:未決済)',
            examples: ['settled'],
          }),
          Type.Null(),
        ]),
      }),
    ),
  },
  { ref: 'approvalRequestsIndexResponse' },
)

export type ApprovalRequestsIndexResponse = Static<typeof ApprovalRequestsIndexResponseSchema>

export const ApprovalRequestResponseSchema = Type.Object(
  {
    approval_request: Type.Object({
      id: Type.Integer({ minimum: 1, description: '各種申請ID', examples: [1] }),
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      application_date: Type.String({
        description: '申請日 (yyyy-mm-dd)',
        examples: ['2019-12-17'],
      }),
      title: Type.String({ description: '申請タイトル', examples: ['大阪出張'] }),
      applicant_id: Type.Integer({ minimum: 1, description: '申請者のユーザーID', examples: [1] }),
      approvers: Type.Array(
        Type.Object({
          step_id: Type.Integer({ minimum: 1, description: '承認ステップID', examples: [1] }),
          user_id: Type.Union([
            Type.Integer({
              minimum: 1,
              description:
                '承認者のユーザーID\n下記の場合はnullになります。\n<ul>\n  <li>resource_type:selected_userの場合で承認者未指定時</li>\n  <li>resource_type:or_positionで前stepで部門未指定の場合</li>\n</ul>',
              examples: [1],
            }),
            Type.Null(),
          ]),
          status: Type.Union(
            [
              Type.Literal('initial'),
              Type.Literal('approved'),
              Type.Literal('rejected'),
              Type.Literal('feedback'),
            ],
            {
              description:
                '承認者の承認状態\n* `initial` - 初期状態\n* `approved` - 承認済\n* `rejected` - 却下\n* `feedback` - 差戻し',
              examples: ['initial'],
            },
          ),
          is_force_action: Type.Boolean({ description: '特権承認済みかどうか', examples: [true] }),
          resource_type: Type.Union(
            [
              Type.Literal('predefined_user'),
              Type.Literal('selected_user'),
              Type.Literal('unspecified'),
              Type.Literal('and_resource'),
              Type.Literal('or_resource'),
              Type.Literal('and_position'),
              Type.Literal('or_position'),
            ],
            {
              description:
                '承認ステップの承認方法\n* ` predefined_user` - メンバー指定 (1人),\n* ` selected_user` - 申請時にメンバー指定\n* ` unspecified` - 指定なし\n* ` and_resource` - メンバー指定 (複数、全員の承認),\n* ` or_resource` - メンバー指定 (複数、1人の承認)\n* ` and_position` - 役職指定 (複数、全員の承認)\n* ` or_position` - 役職指定 (複数、1人の承認)',
              examples: ['predefined_user'],
            },
          ),
        }),
        {
          description:
            '承認者（配列）\n  承認ステップのresource_typeがunspecified (指定なし)の場合はapproversはレスポンスに含まれません。\n  しかし、resource_typeがunspecifiedの承認ステップにおいて誰かが承認・却下・差し戻しのいずれかのアクションを取った後は、\n  approversはレスポンスに含まれるようになります。\n  その場合approversにはアクションを行ったステップのIDとアクションを行ったユーザーのIDが含まれます。',
        },
      ),
      application_number: Type.String({ description: '申請No.', examples: ['2'] }),
      status: Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('in_progress'),
          Type.Literal('approved'),
          Type.Literal('rejected'),
          Type.Literal('feedback'),
        ],
        {
          description:
            '申請ステータス(draft:下書き, in_progress:申請中, approved:承認済, rejected:却下, feedback:差戻し)',
          examples: ['draft'],
        },
      ),
      request_items: Type.Array(
        Type.Object({
          id: Type.Integer({ minimum: 1, description: '項目ID', examples: [1] }),
          type: Type.Union(
            [
              Type.Literal('title'),
              Type.Literal('single_line'),
              Type.Literal('multi_line'),
              Type.Literal('select'),
              Type.Literal('checkbox'),
              Type.Literal('date'),
              Type.Literal('amount'),
              Type.Literal('receipt'),
              Type.Literal('section'),
              Type.Literal('partner'),
              Type.Literal('ninja_sign_document'),
              Type.Literal('freee_sign_document'),
            ],
            {
              description:
                '項目タイプ(title: 申請タイトル, single_line: 自由記述形式 1行, multi_line: 自由記述形式 複数行, select: プルダウン, checkbox: 複数選択, date: 日付, amount: 金額, receipt: 添付ファイル, section: 部門ID, partner: 取引先ID, ninja_sign_document: 契約書（freeeサイン連携・旧方式）, freee_sign_document: 契約書（freeeサイン連携）)',
              examples: ['single_line'],
            },
          ),
          value: Type.String({ description: '項目の値', examples: ['取引先への営業のため'] }),
        }),
        { description: '各種申請の項目一覧（配列）' },
      ),
      form_id: Type.Integer({ minimum: 1, description: '申請フォームID', examples: [1] }),
      approval_flow_route_id: Type.Integer({
        minimum: 1,
        description: '申請経路ID',
        examples: [1],
      }),
      comments: Type.Array(
        Type.Object({
          comment: Type.String({ description: 'コメント内容', examples: ['訂正をお願いします。'] }),
          user_id: Type.Integer({ minimum: 1, description: 'ユーザーID', examples: [1] }),
          posted_at: Type.String({
            description: 'コメント日時(ISO8601形式)',
            examples: ['2019-12-17T18:30:24+09:00'],
          }),
        }),
        { description: '各種申請のコメント一覧（配列）' },
      ),
      approval_flow_logs: Type.Array(
        Type.Object({
          action: Type.Union(
            [
              Type.Literal('apply'),
              Type.Literal('approve'),
              Type.Literal('force_approve'),
              Type.Literal('cancel'),
              Type.Literal('reject'),
              Type.Literal('feedback'),
            ],
            {
              description:
                '操作(apply: 申請, approve: 承認, force_approve: 特権承認, cancel: 取消, reject: 却下, feedback: 差戻し)',
              examples: ['approve'],
            },
          ),
          user_id: Type.Integer({ minimum: 1, description: 'ユーザーID', examples: [1] }),
          updated_at: Type.String({
            description: '更新日時(ISO8601形式)',
            examples: ['2019-12-17T18:30:24+09:00'],
          }),
        }),
        { description: '各種申請の承認履歴（配列）' },
      ),
      current_step_id: Type.Union([
        Type.Integer({ minimum: 1, description: '現在承認ステップID', examples: [1] }),
        Type.Null(),
      ]),
      current_round: Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          '現在のround。差し戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
        examples: [1],
      }),
      approval_request_form: Type.Object({
        parts: Type.Array(
          Type.Object({
            id: Type.Integer({ minimum: 1, description: '項目ID', examples: [1] }),
            order: Type.Optional(
              Type.Integer({ minimum: 0, maximum: 2147483647, description: '順序', examples: [1] }),
            ),
            type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('title'),
                  Type.Literal('single_line'),
                  Type.Literal('multi_line'),
                  Type.Literal('select'),
                  Type.Literal('checkbox'),
                  Type.Literal('date'),
                  Type.Literal('amount'),
                  Type.Literal('receipt'),
                  Type.Literal('section'),
                  Type.Literal('partner'),
                  Type.Literal('ninja_sign_document'),
                  Type.Literal('freee_sign_document'),
                ],
                {
                  description:
                    '項目種別 (title: 申請タイトル, single_line: 自由記述形式 1行, multi_line: 自由記述形式 複数行, select: プルダウン, checkbox: 複数選択, date: 日付, amount: 金額, receipt: 添付ファイル, section: 部門ID, partner: 取引先ID, ninja_sign_document: 契約書（freeeサイン連携・旧方式）, freee_sign_document: 契約書（freeeサイン連携）)',
                  examples: ['single_line'],
                },
              ),
            ),
            label: Type.Optional(Type.String({ description: '項目名', examples: ['項目名'] })),
            annotation: Type.Optional(
              Type.Union([
                Type.String({ description: '追加説明', examples: ['追加説明'] }),
                Type.Null(),
              ]),
            ),
            required: Type.Optional(
              Type.Union([
                Type.Boolean({ description: '必須かどうか', examples: [true] }),
                Type.Null(),
              ]),
            ),
            values: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object({
                    name: Type.String({ description: '選択項目名', examples: ['選択項目名'] }),
                    order: Type.Integer({
                      minimum: 1,
                      maximum: 2147483647,
                      description: '順序',
                      examples: [1],
                    }),
                  }),
                  { description: '選択項目' },
                ),
                Type.Null(),
              ]),
            ),
            max_amount: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 0,
                  maximum: 2147483647,
                  description: '上限金額',
                  examples: [100000],
                }),
                Type.Null(),
              ]),
            ),
            min_amount: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 0,
                  maximum: 2147483647,
                  description: '下限金額',
                  examples: [1000],
                }),
                Type.Null(),
              ]),
            ),
          }),
          { description: '申請フォームの項目' },
        ),
      }),
      deal_id: Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '取引ID (申請ステータス:statusがapprovedで、取引が存在する時のみdeal_idが表示されます)',
          examples: [1],
        }),
        Type.Null(),
      ]),
      manual_journal_id: Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '振替伝票のID (申請ステータス:statusがapprovedで、関連する振替伝票が存在する時のみmanual_journal_idが表示されます)\n\n<a href="https://support.freee.co.jp/hc/ja/articles/115003827683-#5" target="_blank">承認された各種申請から支払依頼等を作成する</a>\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
      deal_status: Type.Union([
        Type.Union([Type.Literal('settled'), Type.Literal('unsettled')], {
          description:
            '取引ステータス (申請ステータス:statusがapprovedで、取引が存在する時のみdeal_statusが表示されます settled:決済済み, unsettled:未決済)',
          examples: ['settled'],
        }),
        Type.Null(),
      ]),
    }),
  },
  { ref: 'approvalRequestResponse' },
)

export type ApprovalRequestResponse = Static<typeof ApprovalRequestResponseSchema>

export const ApprovalRequestFormIndexResponseSchema = Type.Object(
  {
    approval_request_forms: Type.Array(
      Type.Object({
        id: Type.Integer({ minimum: 1, description: '申請フォームID', examples: [1] }),
        company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
        name: Type.String({ description: '申請フォームの名前', examples: ['申請フォームの名前'] }),
        description: Type.String({
          description: '申請フォームの説明',
          examples: ['申請フォームの説明'],
        }),
        status: Type.Union([Type.Literal('draft'), Type.Literal('active')], {
          description: 'ステータス(draft: 申請で使用しない、active: 申請で使用する)',
          examples: ['active'],
        }),
        created_date: Type.String({
          description: '作成日時',
          examples: ['2019-12-17T13:47:24+09:00'],
        }),
        form_order: Type.Union([
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description:
              '表示順（申請者が選択する申請フォームの表示順を設定できます。小さい数ほど上位に表示されます。（0を除く整数のみ。マイナス不可）未入力の場合、表示順が後ろになります。同じ数字が入力された場合、登録順で表示されます。）',
            examples: [1],
          }),
          Type.Null(),
        ]),
        route_setting_count: Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: '適用された経路数（ユーザーが利用できない経路を除く）',
          examples: [1],
        }),
      }),
    ),
  },
  { ref: 'approvalRequestFormIndexResponse' },
)

export type ApprovalRequestFormIndexResponse = Static<typeof ApprovalRequestFormIndexResponseSchema>

export const ApprovalRequestFormResponseSchema = Type.Object(
  {
    approval_request_form: Type.Object({
      id: Type.Integer({ minimum: 1, description: '申請フォームID', examples: [1] }),
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      name: Type.String({ description: '申請フォームの名前', examples: ['申請フォームの名前'] }),
      description: Type.String({
        description: '申請フォームの説明',
        examples: ['申請フォームの説明'],
      }),
      status: Type.Union([Type.Literal('draft'), Type.Literal('active')], {
        description: 'ステータス(draft: 申請で使用しない、active: 申請で使用する)',
        examples: ['active'],
      }),
      created_date: Type.String({
        description: '作成日時',
        examples: ['2019-12-17T13:47:24+09:00'],
      }),
      form_order: Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description:
            '表示順（申請者が選択する申請フォームの表示順を設定できます。小さい数ほど上位に表示されます。（0を除く整数のみ。マイナス不可）未入力の場合、表示順が後ろになります。同じ数字が入力された場合、登録順で表示されます。）',
          examples: [1],
        }),
        Type.Null(),
      ]),
      parts: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Integer({ minimum: 1, description: '項目ID', examples: [1] }),
            order: Type.Optional(
              Type.Integer({ minimum: 1, maximum: 2147483647, description: '順序', examples: [1] }),
            ),
            type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('title'),
                  Type.Literal('single_line'),
                  Type.Literal('multi_line'),
                  Type.Literal('select'),
                  Type.Literal('checkbox'),
                  Type.Literal('date'),
                  Type.Literal('amount'),
                  Type.Literal('receipt'),
                  Type.Literal('section'),
                  Type.Literal('partner'),
                  Type.Literal('ninja_sign_document'),
                  Type.Literal('freee_sign_document'),
                ],
                {
                  description:
                    '項目種別 (title: 申請タイトル, single_line: 自由記述形式 1行, multi_line: 自由記述形式 複数行, select: プルダウン, checkbox: 複数選択, date: 日付, amount: 金額, receipt: 添付ファイル, section: 部門ID, partner: 取引先ID, ninja_sign_document: 契約書（freeeサイン連携・旧方式）, freee_sign_document: 契約書（freeeサイン連携）)',
                  examples: ['single_line'],
                },
              ),
            ),
            label: Type.Optional(Type.String({ description: '項目名', examples: ['項目名'] })),
            annotation: Type.Optional(
              Type.Union([
                Type.String({ description: '追加説明', examples: ['追加説明'] }),
                Type.Null(),
              ]),
            ),
            required: Type.Optional(
              Type.Union([
                Type.Boolean({ description: '必須かどうか', examples: [true] }),
                Type.Null(),
              ]),
            ),
            values: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object({
                    name: Type.String({ description: '選択項目名', examples: ['選択項目名'] }),
                    order: Type.Integer({
                      minimum: 1,
                      maximum: 2147483647,
                      description: '順序',
                      examples: [1],
                    }),
                  }),
                  { description: '選択項目' },
                ),
                Type.Null(),
              ]),
            ),
            max_amount: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 0,
                  maximum: 2147483647,
                  description: '上限金額',
                  examples: [100000],
                }),
                Type.Null(),
              ]),
            ),
            min_amount: Type.Optional(
              Type.Union([
                Type.Integer({
                  minimum: 0,
                  maximum: 2147483647,
                  description: '下限金額',
                  examples: [1000],
                }),
                Type.Null(),
              ]),
            ),
          }),
          { description: '申請フォームの項目' },
        ),
      ),
      route_setting_count: Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: '適用された経路数（ユーザーが利用できない経路を除く）',
        examples: [1],
      }),
    }),
  },
  { ref: 'approvalRequestFormResponse' },
)

export type ApprovalRequestFormResponse = Static<typeof ApprovalRequestFormResponseSchema>

export const PurchaseRequestsIndexResponseSchema = Type.Object(
  {
    purchase_requests: Type.Array(
      Type.Object({
        id: Type.Integer({ minimum: 1, description: '購買申請ID', examples: [1] }),
        company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
        application_date: Type.String({
          description: '申請日 (yyyy-mm-dd)',
          examples: ['2019-12-17'],
        }),
        title: Type.String({ description: '申請タイトル', examples: ['大阪出張'] }),
        applicant_id: Type.Integer({
          minimum: 1,
          description: '申請者のユーザーID',
          examples: [1],
        }),
        application_number: Type.String({ description: '申請No.', examples: ['2'] }),
        status: Type.Union(
          [
            Type.Literal('draft'),
            Type.Literal('in_progress'),
            Type.Literal('approved'),
            Type.Literal('rejected'),
            Type.Literal('feedback'),
          ],
          {
            description:
              '申請ステータス(draft:下書き, in_progress:申請中, approved:承認済, rejected:却下, feedback:差戻し)',
            examples: ['draft'],
          },
        ),
        form_id: Type.Integer({ minimum: 1, description: '申請フォームID', examples: [1] }),
        amount: Type.Integer({
          minimum: 0,
          description: '金額（非推奨。budget_amount を使用してください）',
          examples: [1000],
          deprecated: true,
        }),
        budget_amount: Type.Integer({ minimum: 0, description: '金額', examples: [1000] }),
        applicant: Type.Optional(
          Type.Union([
            Type.Object({
              id: Type.Integer({ minimum: 1, description: '申請者のユーザーID', examples: [1] }),
              user_name: Type.Optional(Type.String({ description: '申請者のユーザー名' })),
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    total_count: Type.Optional(
      Type.Integer({ minimum: 0, description: '検索結果の総件数', examples: [1] }),
    ),
  },
  { ref: 'purchaseRequestsIndexResponse' },
)

export type PurchaseRequestsIndexResponse = Static<typeof PurchaseRequestsIndexResponseSchema>

export const PurchaseRequestDetailResponseSchema = Type.Object(
  {
    purchase_request: Type.Object({
      id: Type.Integer({ minimum: 1, description: '購買申請ID', examples: [1] }),
      user_id: Type.Integer({ minimum: 1, description: '申請者のユーザーID', examples: [1] }),
      title: Type.String({ description: '申請タイトル', examples: ['大阪出張'] }),
      application_date: Type.String({
        description: '申請日 (yyyy-mm-dd)',
        examples: ['2019-12-17'],
      }),
      occurrence_start_date: Type.Optional(
        Type.Union([
          Type.String({ description: '発生開始日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
          Type.Null(),
        ]),
      ),
      occurrence_end_date: Type.Optional(
        Type.Union([
          Type.String({ description: '発生終了日 (yyyy-mm-dd)', examples: ['2019-12-20'] }),
          Type.Null(),
        ]),
      ),
      purchase_request_code: Type.String({ description: '申請No.', examples: ['2'] }),
      description: Type.Optional(
        Type.Union([
          Type.String({ description: '申請の説明', examples: ['出張に伴う備品購入'] }),
          Type.Null(),
        ]),
      ),
      budget_amount: Type.Optional(
        Type.Union([Type.Integer({ description: '金額', examples: [1000] }), Type.Null()]),
      ),
      current_step_id: Type.Optional(
        Type.Union([
          Type.Integer({ description: '現在の承認ステップID', examples: [1] }),
          Type.Null(),
        ]),
      ),
      status: Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('in_progress'),
          Type.Literal('approved'),
          Type.Literal('rejected'),
          Type.Literal('feedback'),
        ],
        {
          description:
            '申請ステータス(draft:下書き, in_progress:申請中, approved:承認済, rejected:却下, feedback:差戻し)',
          examples: ['draft'],
        },
      ),
      approvable: Type.Boolean({
        description: '現在のユーザーが承認操作可能か',
        examples: [false],
      }),
      default_route_src_id: Type.Optional(
        Type.Union([
          Type.Integer({ description: 'デフォルト申請経路のsrc ID', examples: [1] }),
          Type.Null(),
        ]),
      ),
      from_resubmission_purchase_request_id: Type.Optional(
        Type.Union([
          Type.Integer({ description: '再決裁元の購買申請ID', examples: [1] }),
          Type.Null(),
        ]),
      ),
      to_resubmission_purchase_request_id: Type.Optional(
        Type.Union([
          Type.Integer({ description: '再決裁先の購買申請ID', examples: [1] }),
          Type.Null(),
        ]),
      ),
      purchase_request_lines: Type.Array(
        Type.Object({
          id: Type.Integer({ minimum: 1, description: '明細行ID', examples: [1] }),
          purchase_request_id: Type.Integer({
            minimum: 1,
            description: '購買申請ID',
            examples: [1],
          }),
          line_order: Type.Integer({ description: '行番号', examples: [0] }),
          amount: Type.Optional(
            Type.Union([Type.Integer({ description: '金額', examples: [1000] }), Type.Null()]),
          ),
          selected_payment_methods: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), { description: '選択された支払方法' }),
              Type.Null(),
            ]),
          ),
          content: Type.Optional(
            Type.Union([Type.String({ description: '内容', examples: ['備品購入'] }), Type.Null()]),
          ),
          scheduled_purchase_date: Type.Optional(
            Type.Union([
              Type.String({ description: '購入予定日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
              Type.Null(),
            ]),
          ),
          scheduled_purchase_end_date: Type.Optional(
            Type.Union([
              Type.String({ description: '購入予定終了日 (yyyy-mm-dd)', examples: ['2019-12-20'] }),
              Type.Null(),
            ]),
          ),
          section: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  id: Type.Optional(Type.Integer({ examples: [1] })),
                  name: Type.Optional(Type.String({ examples: ['開発部'] })),
                  category_name: Type.Optional(Type.String({ examples: ['section'] })),
                },
                { description: '部門タグ' },
              ),
              Type.Null(),
            ]),
          ),
          partner: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  id: Type.Optional(Type.Integer({ examples: [1] })),
                  name: Type.Optional(Type.String({ examples: ['freee'] })),
                  category_name: Type.Optional(Type.String({ examples: ['partner'] })),
                },
                { description: '取引先タグ' },
              ),
              Type.Null(),
            ]),
          ),
          item: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  id: Type.Optional(Type.Integer({ examples: [1] })),
                  name: Type.Optional(Type.String({ examples: ['消耗品'] })),
                  category_name: Type.Optional(Type.String({ examples: ['item'] })),
                },
                { description: '品目タグ' },
              ),
              Type.Null(),
            ]),
          ),
          segment_1_tag: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  id: Type.Optional(Type.Integer({ examples: [1] })),
                  name: Type.Optional(Type.String({ examples: ['セグメント1'] })),
                  category_name: Type.Optional(Type.String({ examples: ['segment_1'] })),
                },
                { description: 'セグメント1タグ' },
              ),
              Type.Null(),
            ]),
          ),
          segment_2_tag: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  id: Type.Optional(Type.Integer({ examples: [1] })),
                  name: Type.Optional(Type.String({ examples: ['セグメント2'] })),
                  category_name: Type.Optional(Type.String({ examples: ['segment_2'] })),
                },
                { description: 'セグメント2タグ' },
              ),
              Type.Null(),
            ]),
          ),
          segment_3_tag: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  id: Type.Optional(Type.Integer({ examples: [1] })),
                  name: Type.Optional(Type.String({ examples: ['セグメント3'] })),
                  category_name: Type.Optional(Type.String({ examples: ['segment_3'] })),
                },
                { description: 'セグメント3タグ' },
              ),
              Type.Null(),
            ]),
          ),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(Type.Integer({ examples: [1] })),
                name: Type.Optional(Type.String({ examples: ['タグ'] })),
                category_name: Type.Optional(Type.String({ examples: ['default'] })),
              }),
              { description: 'メモタグ' },
            ),
          ),
        }),
        { description: '購買申請明細行' },
      ),
      purchase_request_custom_values: Type.Array(
        Type.Object({
          id: Type.Integer({ minimum: 1, description: 'カスタム項目値ID', examples: [1] }),
          purchase_request_id: Type.Integer({
            minimum: 1,
            description: '購買申請ID',
            examples: [1],
          }),
          custom_form_id: Type.Integer({ description: 'カスタムフォームID', examples: [1] }),
          custom_form_part_id: Type.Integer({
            description: 'カスタムフォーム項目ID',
            examples: [1],
          }),
          json_value: Type.Optional(
            Type.Union([
              Type.Any({ description: 'カスタム項目の値(項目種別により形式が異なる)' }),
              Type.Null(),
            ]),
          ),
        }),
        { description: 'カスタム項目の値' },
      ),
      approval_flow_approvers: Type.Array(
        Type.Object({
          step_id: Type.Optional(
            Type.Union([
              Type.Integer({ description: '承認ステップID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          user_id: Type.Optional(
            Type.Integer({ description: '承認者のユーザーID', examples: [1] }),
          ),
          is_force_action: Type.Optional(
            Type.Boolean({ description: '強制承認かどうか', examples: [false] }),
          ),
          status: Type.Optional(
            Type.String({ description: '承認者の承認ステータス', examples: ['approved'] }),
          ),
        }),
        { description: '承認フローの承認者' },
      ),
    }),
  },
  { ref: 'purchaseRequestDetailResponse' },
)

export type PurchaseRequestDetailResponse = Static<typeof PurchaseRequestDetailResponseSchema>

export const PurchaseRequestFormIndexResponseSchema = Type.Object(
  {
    total_count: Type.Integer({
      minimum: 0,
      description:
        '検索条件に合致する申請フォームの総数（limit / offset による絞り込みの影響を受けません）',
      examples: [1],
    }),
    purchase_request_forms: Type.Array(
      Type.Object({
        id: Type.Integer({ minimum: 1, description: '申請フォームID', examples: [1] }),
        name: Type.String({ description: '申請フォームの名前', examples: ['申請フォームの名前'] }),
        description: Type.Union([
          Type.String({ description: '申請フォームの説明', examples: ['申請フォームの説明'] }),
          Type.Null(),
        ]),
        status: Type.Union(
          [Type.Literal('draft'), Type.Literal('active'), Type.Literal('deleted')],
          {
            description:
              'ステータス(draft: 申請で使用しない、active: 申請で使用する、deleted: 削除済み)',
            examples: ['active'],
          },
        ),
        form_order: Type.Union([
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description:
              '表示順（申請者が選択する申請フォームの表示順を設定できます。小さい数ほど上位に表示されます。（0を除く整数のみ。マイナス不可）未入力の場合、表示順が後ろになります。同じ数字が入力された場合、登録順で表示されます。）',
            examples: [1],
          }),
          Type.Null(),
        ]),
        route_setting_count: Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: '申請フォームに設定された経路数',
          examples: [1],
        }),
      }),
    ),
  },
  { ref: 'purchaseRequestFormIndexResponse' },
)

export type PurchaseRequestFormIndexResponse = Static<typeof PurchaseRequestFormIndexResponseSchema>

export const PurchaseRequestFormDetailResponseSchema = Type.Object(
  {
    type: Type.String({ description: 'フォーム種別', examples: ['PurchaseRequest'] }),
    purchase_request_setting: Type.Object(
      {
        id: Type.Optional(
          Type.Union([Type.Integer({ minimum: 1, description: '申請フォームID' }), Type.Null()]),
        ),
        status: Type.Optional(
          Type.String({
            description: 'ステータス(draft: 申請で使用しない、active: 申請で使用する)',
            examples: ['active'],
          }),
        ),
        form_order: Type.Optional(
          Type.Union([Type.Integer({ description: '表示順' }), Type.Null()]),
        ),
        default_flow_route_src_id: Type.Optional(
          Type.Union([Type.Integer({ description: 'デフォルトの承認経路ID' }), Type.Null()]),
        ),
        default_title: Type.Optional(
          Type.Union([Type.String({ description: 'デフォルトのタイトル' }), Type.Null()]),
        ),
        default_content: Type.Optional(
          Type.Union([Type.String({ description: 'デフォルトの内容' }), Type.Null()]),
        ),
        name: Type.Optional(Type.String({ description: '申請フォームの名前' })),
        title_annotation: Type.Optional(
          Type.Union([Type.String({ description: 'タイトルの注釈' }), Type.Null()]),
        ),
        description: Type.Optional(
          Type.Union([Type.String({ description: '申請フォームの説明' }), Type.Null()]),
        ),
        description_setting: Type.Optional(Type.String({ description: '説明の入力設定' })),
        content_setting: Type.Optional(Type.String({ description: '内容の入力設定' })),
        payment_method_setting: Type.Optional(Type.String({ description: '支払方法の入力設定' })),
        receipt_setting: Type.Optional(Type.String({ description: '証憑の入力設定' })),
        section_setting: Type.Optional(Type.String({ description: '部門の入力設定' })),
        section_annotation: Type.Optional(
          Type.Union([Type.String({ description: '部門の注釈' }), Type.Null()]),
        ),
        partner_setting: Type.Optional(Type.String({ description: '取引先の入力設定' })),
        partner_annotation: Type.Optional(
          Type.Union([Type.String({ description: '取引先の注釈' }), Type.Null()]),
        ),
        item_setting: Type.Optional(Type.String({ description: '品目の入力設定' })),
        item_annotation: Type.Optional(
          Type.Union([Type.String({ description: '品目の注釈' }), Type.Null()]),
        ),
        tag_setting: Type.Optional(Type.String({ description: 'メモタグの入力設定' })),
        tag_annotation: Type.Optional(
          Type.Union([Type.String({ description: 'メモタグの注釈' }), Type.Null()]),
        ),
        segment_1_tag_setting: Type.Optional(Type.String({ description: 'セグメント1の入力設定' })),
        segment_1_tag_annotation: Type.Optional(
          Type.Union([Type.String({ description: 'セグメント1の注釈' }), Type.Null()]),
        ),
        segment_2_tag_setting: Type.Optional(Type.String({ description: 'セグメント2の入力設定' })),
        segment_2_tag_annotation: Type.Optional(
          Type.Union([Type.String({ description: 'セグメント2の注釈' }), Type.Null()]),
        ),
        segment_3_tag_setting: Type.Optional(Type.String({ description: 'セグメント3の入力設定' })),
        segment_3_tag_annotation: Type.Optional(
          Type.Union([Type.String({ description: 'セグメント3の注釈' }), Type.Null()]),
        ),
        scheduled_purchase_date_setting: Type.Optional(
          Type.String({ description: '購入予定日の入力設定' }),
        ),
        observer_addition: Type.Optional(Type.String({ description: '観察者の追加設定' })),
        content_display_name: Type.Optional(Type.String({ description: '内容の表示名' })),
        content_annotation: Type.Optional(
          Type.Union([Type.String({ description: '内容の注釈' }), Type.Null()]),
        ),
        scheduled_purchase_date_display_name: Type.Optional(
          Type.String({ description: '購入予定日の表示名' }),
        ),
        scheduled_purchase_date_annotation: Type.Optional(
          Type.Union([Type.String({ description: '購入予定日の注釈' }), Type.Null()]),
        ),
        enable_scheduled_purchase_date_range: Type.Optional(
          Type.Boolean({ description: '購入予定日を期間で入力できるか' }),
        ),
        specified_payment_methods: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: '指定された支払方法' }),
            Type.Null(),
          ]),
        ),
        payment_method_display_name: Type.Optional(
          Type.String({ description: '支払方法の表示名' }),
        ),
        payment_method_annotation: Type.Optional(
          Type.Union([Type.String({ description: '支払方法の注釈' }), Type.Null()]),
        ),
        receipt_display_name: Type.Optional(Type.String({ description: '証憑の表示名' })),
        receipt_annotation: Type.Optional(
          Type.Union([Type.String({ description: '証憑の注釈' }), Type.Null()]),
        ),
        description_annotation: Type.Optional(
          Type.Union([Type.String({ description: '説明の注釈' }), Type.Null()]),
        ),
        amount_display_name: Type.Optional(Type.String({ description: '金額の表示名' })),
        amount_annotation: Type.Optional(
          Type.Union([Type.String({ description: '金額の注釈' }), Type.Null()]),
        ),
        occurrence_date_setting: Type.Optional(Type.String({ description: '発生日の入力設定' })),
        occurrence_date_display_name: Type.Optional(Type.String({ description: '発生日の表示名' })),
        occurrence_date_annotation: Type.Optional(
          Type.Union([Type.String({ description: '発生日の注釈' }), Type.Null()]),
        ),
        enable_occurrence_date_range: Type.Optional(
          Type.Boolean({ description: '発生日を期間で入力できるか' }),
        ),
        receipt_fields: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Object({
                id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                display_name: Type.Optional(Type.String()),
                annotation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                line_order: Type.Optional(Type.Integer()),
                setting: Type.Optional(Type.String({ description: 'optional または required' })),
              }),
              { description: '証憑フィールドの設定' },
            ),
            Type.Null(),
          ]),
        ),
        tax_exclusive_setting: Type.Optional(Type.String({ description: '税抜経理の設定' })),
        freee_card_issue_setting: Type.Optional(
          Type.String({ description: 'freeeカード発行の設定' }),
        ),
        default_observers: Type.Optional(
          Type.Array(
            Type.Object({
              user_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
              user_name: Type.Optional(Type.String()),
              user_deleted: Type.Optional(Type.Boolean()),
            }),
            { description: 'デフォルトの観察者' },
          ),
        ),
        virtual_card_issuance_setting: Type.Optional(
          Type.Union([
            Type.Object(
              {
                card_name_annotation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                amount_limit_setting: Type.Optional(Type.String()),
                amount_limit_type_options: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                monthly_amount_limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                total_amount_limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                total_amount_limit_annotation: Type.Optional(
                  Type.Union([Type.String(), Type.Null()]),
                ),
                ends_at_setting: Type.Optional(Type.String()),
                ends_at_annotation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                memo_setting: Type.Optional(Type.String()),
                memo_annotation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                notification_setting: Type.Optional(Type.String()),
                notification_threshold_amount: Type.Optional(
                  Type.Union([Type.Integer(), Type.Null()]),
                ),
                use_usage_report: Type.Optional(Type.Boolean()),
              },
              { description: 'バーチャルカード発行設定' },
            ),
            Type.Null(),
          ]),
        ),
      },
      { description: '申請フォームの設定' },
    ),
    custom_form: Type.Union([
      Type.Object(
        {
          id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
          parts: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                display_name: Type.Optional(Type.String()),
                setting: Type.Optional(Type.String({ description: 'optional または required' })),
                type_name: Type.Optional(
                  Type.String({
                    description:
                      'single_line_string, multi_line_string, number, single_date, date_range, pulldown, checkbox, radio_button のいずれか',
                  }),
                ),
                default_value: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {},
                      { description: '項目の初期値（type_name により構造が異なる）' },
                    ),
                    Type.Null(),
                  ]),
                ),
                unit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                annotation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                line_order: Type.Optional(Type.Integer()),
                selectable_value: Type.Optional(
                  Type.Union([
                    Type.Array(Type.String(), {
                      description: '選択肢（pulldown/checkbox/radio_button のとき）',
                    }),
                    Type.Null(),
                  ]),
                ),
              }),
              { description: 'カスタムフォームの項目' },
            ),
          ),
        },
        { description: 'カスタムフォーム（フォーム項目の定義）' },
      ),
      Type.Null(),
    ]),
    flow_routes: Type.Array(
      Type.Object({
        id: Type.Optional(
          Type.Integer({
            description: '承認経路ID（購買申請作成時の approval_flow_route_id に指定する値）',
          }),
        ),
        src_id: Type.Optional(
          Type.Integer({
            description: '承認経路の元ID（`/api/1/approval_flow_routes` のレスポンス id と同じ値）',
          }),
        ),
        name: Type.Optional(Type.String({ description: '承認経路名' })),
      }),
      {
        description:
          '利用可能な承認経路（詳細は `/api/1/approval_flow_routes` を参照。同 API のレスポンス id は本レスポンスの src_id に対応）',
      },
    ),
  },
  { ref: 'purchaseRequestFormDetailResponse' },
)

export type PurchaseRequestFormDetailResponse = Static<
  typeof PurchaseRequestFormDetailResponseSchema
>

export const PurchaseRequestActionCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    do_action: Type.Union(
      [
        Type.Literal('apply'),
        Type.Literal('approve'),
        Type.Literal('reject'),
        Type.Literal('feedback'),
      ],
      {
        description:
          '操作(apply: 申請する、approve: 承認する、reject: 却下する、feedback: 申請者へ差し戻す)',
        examples: ['approve'],
      },
    ),
    next_approver_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: '次の承認ステップの承認者のユーザーID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    next_group_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description: '次の承認ステップの承認グループID',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'purchaseRequestActionCreateParams' },
)

export type PurchaseRequestActionCreateParams = Static<
  typeof PurchaseRequestActionCreateParamsSchema
>

export const PurchaseRequestCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    purchase_request_form_id: Type.Integer({
      minimum: 1,
      description: '購買申請の申請フォームID',
      examples: [1],
    }),
    status: Type.Union([Type.Literal('draft'), Type.Literal('in_progress')], {
      description:
        '申請ステータス<br>\ndraft を指定した時は下書きで購買申請を作成します。<br>\nin_progress を指定した時は申請中で購買申請を作成します。\n',
      examples: ['draft'],
    }),
    applicant_group_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: '申請者グループID', examples: [1] }),
        Type.Null(),
      ]),
    ),
    title: Type.Optional(
      Type.Union([
        Type.String({ description: '申請タイトル', examples: ['大阪出張'] }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: '申請の説明', examples: ['出張に伴う備品購入'] }),
        Type.Null(),
      ]),
    ),
    occurrence_start_date: Type.Optional(
      Type.Union([
        Type.String({ description: '発生開始日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        Type.Null(),
      ]),
    ),
    occurrence_end_date: Type.Optional(
      Type.Union([
        Type.String({ description: '発生終了日 (yyyy-mm-dd)', examples: ['2019-12-20'] }),
        Type.Null(),
      ]),
    ),
    approval_flow_route_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '申請経路ID（申請フォーム詳細の取得APIのレスポンスの flow_routes の id を指定してください。申請経路一覧の取得API /api/1/approval_flow_routes のレスポンスの id とは異なる値です）',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    approval_flow_approver_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: '申請経路の承認者ユーザーID', examples: [1] }),
        Type.Null(),
      ]),
    ),
    approval_flow_group_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: '申請経路の承認グループID', examples: [1] }),
        Type.Null(),
      ]),
    ),
    observer_user_ids: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1, examples: [1] }), {
        description: '閲覧者のユーザーID',
      }),
    ),
    parent_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: '親申請ID', examples: [1] }),
        Type.Null(),
      ]),
    ),
    parent_type: Type.Optional(
      Type.Union([
        Type.String({ description: '親申請の種別', examples: ['PurchaseRequest'] }),
        Type.Null(),
      ]),
    ),
    resubmission_from_purchase_request_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: '再決裁元の購買申請ID', examples: [1] }),
        Type.Null(),
      ]),
    ),
    purchase_request_lines: Type.Optional(
      Type.Array(
        Type.Object({
          line_order: Type.Optional(
            Type.Integer({ minimum: 0, description: '行番号', examples: [0] }),
          ),
          amount: Type.Integer({ description: '金額', examples: [1000] }),
          content: Type.Optional(Type.String({ description: '内容', examples: ['備品購入'] })),
          selected_payment_methods: Type.Optional(
            Type.Array(Type.String({ examples: ['cash'] }), { description: '選択された支払方法' }),
          ),
          receipt_ids: Type.Optional(
            Type.Array(Type.Integer({ minimum: 1, examples: [1] }), {
              description: 'ファイルボックス（証憑ファイル）ID（配列）',
            }),
          ),
          receipt_field_values: Type.Optional(
            Type.Array(
              Type.Object({
                field_id: Type.Integer({
                  minimum: 1,
                  description: 'ファイル添付項目ID',
                  examples: [1],
                }),
                receipt_ids: Type.Optional(
                  Type.Array(Type.Integer({ minimum: 1, examples: [1] }), {
                    description: 'ファイルボックス（証憑ファイル）ID（配列）',
                  }),
                ),
              }),
              { description: 'ファイル添付項目の値一覧（配列）' },
            ),
          ),
          section_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: '部門ID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          partner_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: '取引先ID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          item_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: '品目ID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          tag_ids: Type.Optional(
            Type.Array(Type.Integer({ minimum: 1, examples: [1] }), {
              description: 'メモタグID（配列）',
            }),
          ),
          segment_1_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: 'セグメント1タグID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          segment_2_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: 'セグメント2タグID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          segment_3_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: 'セグメント3タグID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          scheduled_purchase_date: Type.Optional(
            Type.Union([
              Type.String({ description: '購入予定日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
              Type.Null(),
            ]),
          ),
          scheduled_purchase_end_date: Type.Optional(
            Type.Union([
              Type.String({ description: '購入予定終了日 (yyyy-mm-dd)', examples: ['2019-12-20'] }),
              Type.Null(),
            ]),
          ),
        }),
        { description: '購買申請の項目行一覧（配列）' },
      ),
    ),
    purchase_request_custom_values: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.Integer({ minimum: 1, description: 'カスタム項目値ID', examples: [1] }),
          ),
          custom_form_part_id: Type.Integer({
            minimum: 1,
            description: 'カスタムフォーム項目ID',
            examples: [1],
          }),
          json_value: Type.Optional(
            Type.Object(
              {
                single_line_string: Type.Optional(
                  Type.Union([Type.String({ description: '1行テキスト' }), Type.Null()]),
                ),
                multi_line_string: Type.Optional(
                  Type.Union([Type.String({ description: '複数行テキスト' }), Type.Null()]),
                ),
                single_date: Type.Optional(
                  Type.Union([
                    Type.String({ description: '日付 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
                    Type.Null(),
                  ]),
                ),
                date_range: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        start_date: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: '開始日 (yyyy-mm-dd)',
                              examples: ['2019-12-17'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        end_date: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: '終了日 (yyyy-mm-dd)',
                              examples: ['2019-12-20'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                      },
                      { description: '日付期間' },
                    ),
                    Type.Null(),
                  ]),
                ),
                number: Type.Optional(
                  Type.Union([Type.Number({ description: '数値' }), Type.Null()]),
                ),
                pulldown: Type.Optional(
                  Type.Union([Type.String({ description: 'プルダウン値' }), Type.Null()]),
                ),
                checkbox: Type.Optional(
                  Type.Array(Type.String(), { description: 'チェックボックス値（配列）' }),
                ),
                radio_button: Type.Optional(
                  Type.Union([Type.String({ description: 'ラジオボタン値' }), Type.Null()]),
                ),
              },
              { description: 'カスタム項目の値(項目種別により形式が異なる)' },
            ),
          ),
        }),
        { description: 'カスタム項目の値一覧（配列）' },
      ),
    ),
  },
  { ref: 'purchaseRequestCreateParams' },
)

export type PurchaseRequestCreateParams = Static<typeof PurchaseRequestCreateParamsSchema>

export const PurchaseRequestUpdateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    purchase_request_form_id: Type.Integer({
      minimum: 1,
      description: '購買申請の申請フォームID',
      examples: [1],
    }),
    status: Type.Union([Type.Literal('draft'), Type.Literal('in_progress')], {
      description:
        '申請ステータス<br>\ndraft を指定した時は下書きで購買申請を更新します。<br>\nin_progress を指定した時は申請中で購買申請を更新します。\n',
      examples: ['draft'],
    }),
    applicant_group_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: '申請者グループID', examples: [1] }),
        Type.Null(),
      ]),
    ),
    title: Type.Optional(Type.String({ description: '申請タイトル', examples: ['大阪出張'] })),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: '申請の説明', examples: ['出張に伴う備品購入'] }),
        Type.Null(),
      ]),
    ),
    occurrence_start_date: Type.Optional(
      Type.Union([
        Type.String({ description: '発生開始日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        Type.Null(),
      ]),
    ),
    occurrence_end_date: Type.Optional(
      Type.Union([
        Type.String({ description: '発生終了日 (yyyy-mm-dd)', examples: ['2019-12-20'] }),
        Type.Null(),
      ]),
    ),
    approval_flow_route_id: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '申請経路ID（申請フォーム詳細の取得APIのレスポンスの flow_routes の id を指定してください。申請経路一覧の取得API /api/1/approval_flow_routes のレスポンスの id とは異なる値です）',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    approval_flow_approver_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: '申請経路の承認者ユーザーID', examples: [1] }),
        Type.Null(),
      ]),
    ),
    approval_flow_group_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: '申請経路の承認グループID', examples: [1] }),
        Type.Null(),
      ]),
    ),
    purchase_request_lines: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.Integer({
              minimum: 1,
              description: '購買申請の項目行ID（新規行の場合は指定しない）',
              examples: [1],
            }),
          ),
          line_order: Type.Optional(
            Type.Integer({ minimum: 0, description: '行番号', examples: [0] }),
          ),
          amount: Type.Integer({ description: '金額', examples: [1000] }),
          content: Type.Optional(Type.String({ description: '内容', examples: ['備品購入'] })),
          selected_payment_methods: Type.Optional(
            Type.Array(Type.String({ examples: ['cash'] }), { description: '選択された支払方法' }),
          ),
          receipt_ids: Type.Optional(
            Type.Array(Type.Integer({ minimum: 1, examples: [1] }), {
              description: 'ファイルボックス（証憑ファイル）ID（配列）',
            }),
          ),
          receipt_field_values: Type.Optional(
            Type.Array(
              Type.Object({
                field_id: Type.Integer({
                  minimum: 1,
                  description: 'ファイル添付項目ID',
                  examples: [1],
                }),
                receipt_ids: Type.Optional(
                  Type.Array(Type.Integer({ minimum: 1, examples: [1] }), {
                    description: 'ファイルボックス（証憑ファイル）ID（配列）',
                  }),
                ),
              }),
              { description: 'ファイル添付項目の値一覧（配列）' },
            ),
          ),
          section_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: '部門ID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          partner_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: '取引先ID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          item_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: '品目ID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          tag_ids: Type.Optional(
            Type.Array(Type.Integer({ minimum: 1, examples: [1] }), {
              description: 'メモタグID（配列）',
            }),
          ),
          segment_1_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: 'セグメント1タグID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          segment_2_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: 'セグメント2タグID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          segment_3_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: 'セグメント3タグID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          scheduled_purchase_date: Type.Optional(
            Type.Union([
              Type.String({ description: '購入予定日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
              Type.Null(),
            ]),
          ),
          scheduled_purchase_end_date: Type.Optional(
            Type.Union([
              Type.String({ description: '購入予定終了日 (yyyy-mm-dd)', examples: ['2019-12-20'] }),
              Type.Null(),
            ]),
          ),
        }),
        { description: '購買申請の項目行一覧（配列）' },
      ),
    ),
    purchase_request_custom_values: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.Integer({ minimum: 1, description: 'カスタム項目値ID', examples: [1] }),
          ),
          custom_form_part_id: Type.Integer({
            minimum: 1,
            description: 'カスタムフォーム項目ID',
            examples: [1],
          }),
          json_value: Type.Optional(
            Type.Object(
              {
                single_line_string: Type.Optional(
                  Type.Union([Type.String({ description: '1行テキスト' }), Type.Null()]),
                ),
                multi_line_string: Type.Optional(
                  Type.Union([Type.String({ description: '複数行テキスト' }), Type.Null()]),
                ),
                single_date: Type.Optional(
                  Type.Union([
                    Type.String({ description: '日付 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
                    Type.Null(),
                  ]),
                ),
                date_range: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        start_date: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: '開始日 (yyyy-mm-dd)',
                              examples: ['2019-12-17'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        end_date: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: '終了日 (yyyy-mm-dd)',
                              examples: ['2019-12-20'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                      },
                      { description: '日付期間' },
                    ),
                    Type.Null(),
                  ]),
                ),
                number: Type.Optional(
                  Type.Union([Type.Number({ description: '数値' }), Type.Null()]),
                ),
                pulldown: Type.Optional(
                  Type.Union([Type.String({ description: 'プルダウン値' }), Type.Null()]),
                ),
                checkbox: Type.Optional(
                  Type.Array(Type.String(), { description: 'チェックボックス値（配列）' }),
                ),
                radio_button: Type.Optional(
                  Type.Union([Type.String({ description: 'ラジオボタン値' }), Type.Null()]),
                ),
              },
              { description: 'カスタム項目の値(項目種別により形式が異なる)' },
            ),
          ),
        }),
        { description: 'カスタム項目の値一覧（配列）' },
      ),
    ),
  },
  { ref: 'purchaseRequestUpdateParams' },
)

export type PurchaseRequestUpdateParams = Static<typeof PurchaseRequestUpdateParamsSchema>

export const PurchaseRequestPurchaseBudgetResponseSchema = Type.Object(
  {
    tracking_status: Type.Union(
      [Type.Literal('in_progress'), Type.Literal('approved'), Type.Literal('not_tracked')],
      {
        description:
          '予算追跡状態 (in_progress: 申請中, approved: 承認済み, not_tracked: 追跡対象外)',
        examples: ['approved'],
      },
    ),
    purchase_request_id: Type.Integer({
      minimum: 1,
      description: '対象の購買申請ID',
      examples: [2001],
    }),
    purchase_budget_id: Type.Union([
      Type.Integer({
        minimum: 1,
        description: '購買予算ID。tracking_status が not_tracked の場合は null です',
        examples: [1001],
      }),
      Type.Null(),
    ]),
    budget_amount: Type.Union([
      Type.Integer({
        description: '購買予算額（円）。tracking_status が not_tracked の場合は null です',
        examples: [100000],
      }),
      Type.Null(),
    ]),
    consumed_amount: Type.Union([
      Type.Integer({
        description:
          '購買予算全体の税込消化額（円）。tracking_status が not_tracked の場合は null です',
        examples: [65000],
      }),
      Type.Null(),
    ]),
    consumed_tax_excluded_amount: Type.Union([
      Type.Integer({
        description:
          '購買予算全体の税抜消化額（円）。tracking_status が not_tracked の場合は null です',
        examples: [59091],
      }),
      Type.Null(),
    ]),
    consumed_tax_amount: Type.Union([
      Type.Integer({
        description:
          '購買予算全体の消費税額（円）。tracking_status が not_tracked の場合は null です',
        examples: [5909],
      }),
      Type.Null(),
    ]),
    budget_consumptions: Type.Array(
      Type.Object(
        {
          amount: Type.Integer({
            description: '税込消化額（円）。取消や調整により負数になり得ます',
            examples: [40000],
          }),
          source: Type.Object(
            {
              type: Type.Union(
                [
                  Type.Literal('expense_application'),
                  Type.Literal('payment_request'),
                  Type.Literal('freee_card_statement_line'),
                  Type.Literal('sweeep_document'),
                  Type.Literal('sweeep_invoice'),
                  Type.Literal('deal'),
                ],
                {
                  description:
                    '消化元リソースの種別 (expense_application: 経費申請, payment_request: 支払依頼, freee_card_statement_line: freeeカード明細, sweeep_document: sweeep v2 の支払依頼, sweeep_invoice: sweeep v2 の請求書, deal: 取引)',
                  examples: ['expense_application'],
                },
              ),
              id: Type.Union([
                Type.String({
                  description:
                    '消化元サービスにおけるリソースID。リソース間で型が異なるため文字列で返します。取得できない場合は null です',
                  examples: ['3001'],
                }),
                Type.Null(),
              ]),
              display_name: Type.Union([
                Type.String({
                  description: '消化元を人が識別するための表示名。取得できない場合は null です',
                  examples: ['備品購入の立替精算'],
                }),
                Type.Null(),
              ]),
              workflow_status: Type.Union([
                Type.Union(
                  [Type.Literal('in_progress'), Type.Literal('approved'), Type.Literal('feedback')],
                  {
                    description:
                      'ワークフローを持つ消化元の状態 (in_progress: 申請中, approved: 承認済み, feedback: 差戻し)。対象外または取得できない場合は null です',
                    examples: ['approved'],
                  },
                ),
                Type.Null(),
              ]),
            },
            {
              additionalProperties: false,
              description:
                '予算を消化した業務リソースの参照情報。表示名と状態は予算消化時点のスナップショットです',
            },
          ),
        },
        { additionalProperties: false, description: '購買予算を消化した一件の明細' },
      ),
      { description: '予算消化。tracking_status が not_tracked の場合は空配列です' },
    ),
  },
  {
    ref: 'purchaseRequestPurchaseBudgetResponse',
    additionalProperties: false,
    description: '購買申請に対する購買予算、および予算消化',
  },
)

export type PurchaseRequestPurchaseBudgetResponse = Static<
  typeof PurchaseRequestPurchaseBudgetResponseSchema
>

export const ApprovalFlowRoutesIndexResponseSchema = Type.Object(
  {
    approval_flow_routes: Type.Array(
      Type.Object({
        id: Type.Integer({ minimum: 1, description: '申請経路ID', examples: [1] }),
        name: Type.String({ description: '申請経路名', examples: ['申請経路'] }),
        description: Type.String({
          description: '申請経路の説明（未設定の場合は空文字列になります）',
          examples: ['申請経路の説明'],
        }),
        user_id: Type.Union([
          Type.Integer({
            minimum: 1,
            description:
              '申請経路を作成したユーザーのユーザーID（削除済みのユーザーでもIDは返ります。作成ユーザーが記録されていない場合は null になります）',
            examples: [1],
          }),
          Type.Null(),
        ]),
        definition_system: Type.Boolean({
          description:
            'システムにより自動作成された申請経路かどうか（true の場合、freee が自動作成した申請経路であることを示します）',
          examples: [true],
        }),
        first_step_id: Type.Integer({
          minimum: 1,
          description: '最初の承認ステップのID',
          examples: [1],
        }),
        usages: Type.Array(
          Type.Union(
            [
              Type.Literal('TxnApproval'),
              Type.Literal('ExpenseApplication'),
              Type.Literal('PaymentRequest'),
              Type.Literal('ApprovalRequest'),
              Type.Literal('DocApproval'),
              Type.Literal('PurchaseRequest'),
            ],
            { examples: ['TxnApproval'] },
          ),
          {
            description:
              '申請種別（申請経路を使用できる申請種別を示します。例えば、ApprovalRequest の場合は、各種申請で使用できる申請経路です。）\n* `TxnApproval` - 仕訳承認\n* `ExpenseApplication` - 経費精算\n* `PaymentRequest` - 支払依頼\n* `ApprovalRequest` - 各種申請\n* `DocApproval` - 請求書等 (見積書・納品書・請求書・発注書)\n* `PurchaseRequest` - 購買申請',
          },
        ),
        request_form_ids: Type.Array(
          Type.Integer({ minimum: 1, description: '申請フォームID', examples: [1] }),
          {
            description:
              '申請経路で利用できる申請フォームID配列（無効化・削除された申請フォームは含まれません）',
          },
        ),
        default_route: Type.Boolean({
          description:
            '基本経路として設定されているかどうか<br><br>\nリクエストパラメータusageに下記のいずれかが指定され、かつ、基本経路の場合はtrueになります。\n* `TxnApproval` - 仕訳承認\n* `ExpenseApplication` - 経費精算\n* `PaymentRequest` - 支払依頼\n* `ApprovalRequest`(リクエストパラメータrequest_form_idを同時に指定) - 各種申請\n* `DocApproval` - 請求書等 (見積書・納品書・請求書・発注書)\n\n<a href="https://support.freee.co.jp/hc/ja/articles/900000507963" target="_blank">申請フォームの基本経路設定</a>\n',
          examples: [true],
        }),
      }),
      { description: '申請経路の一覧' },
    ),
  },
  { ref: 'approvalFlowRoutesIndexResponse' },
)

export type ApprovalFlowRoutesIndexResponse = Static<typeof ApprovalFlowRoutesIndexResponseSchema>

export const ApprovalFlowRouteResponseSchema = Type.Object(
  {
    approval_flow_route: Type.Object({
      id: Type.Integer({ minimum: 1, description: '申請経路ID', examples: [1] }),
      name: Type.String({ description: '申請経路名', examples: ['申請経路'] }),
      description: Type.String({
        description: '申請経路の説明（未設定の場合は空文字列になります）',
        examples: ['申請経路の説明'],
      }),
      user_id: Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '申請経路を作成したユーザーのユーザーID（削除済みのユーザーでもIDは返ります。作成ユーザーが記録されていない場合は null になります）',
          examples: [1],
        }),
        Type.Null(),
      ]),
      definition_system: Type.Boolean({
        description:
          'システムにより自動作成された申請経路かどうか（true の場合、freee が自動作成した申請経路であることを示します）',
        examples: [true],
      }),
      first_step_id: Type.Integer({
        minimum: 1,
        description: '最初の承認ステップのID（steps に含まれる先頭の承認ステップのIDと一致します）',
        examples: [1],
      }),
      usages: Type.Array(
        Type.Union(
          [
            Type.Literal('TxnApproval'),
            Type.Literal('ExpenseApplication'),
            Type.Literal('PaymentRequest'),
            Type.Literal('ApprovalRequest'),
            Type.Literal('DocApproval'),
            Type.Literal('PurchaseRequest'),
          ],
          { examples: ['TxnApproval'] },
        ),
        {
          description:
            '申請種別（申請経路を使用できる申請種別を示します。例えば、ApprovalRequest の場合は、各種申請で使用できる申請経路です。）\n* `TxnApproval` - 仕訳承認\n* `ExpenseApplication` - 経費精算\n* `PaymentRequest` - 支払依頼\n* `ApprovalRequest` - 各種申請\n* `DocApproval` - 請求書等 (見積書・納品書・請求書・発注書)\n* `PurchaseRequest` - 購買申請',
        },
      ),
      request_form_ids: Type.Array(
        Type.Integer({ minimum: 1, description: '申請フォームID', examples: [1] }),
        {
          description:
            '申請経路で利用できる申請フォームID配列（無効化・削除された申請フォームは含まれません）',
        },
      ),
      steps: Type.Array(
        Type.Object({
          id: Type.Integer({ minimum: 1, description: '承認ステップID', examples: [1] }),
          next_step_id: Type.Union([
            Type.Integer({
              minimum: 1,
              description: '次の承認ステップID（最後の承認ステップの場合は null になります）',
              examples: [2],
            }),
            Type.Null(),
          ]),
          resource_type: Type.Union(
            [
              Type.Literal('predefined_user'),
              Type.Literal('selected_user'),
              Type.Literal('unspecified'),
              Type.Literal('and_resource'),
              Type.Literal('or_resource'),
              Type.Literal('and_position'),
              Type.Literal('or_position'),
              Type.Literal('switchable'),
            ],
            {
              description:
                '承認方法\n* `predefined_user` - メンバー指定 (1人)\n* `selected_user` - 申請時にメンバー指定\n* `unspecified` - 指定なし\n* `and_resource` - メンバー指定 (複数、全員の承認)\n* `or_resource` - メンバー指定 (複数、1人の承認)\n* `and_position` - 役職指定 (複数、全員の承認)\n* `or_position` - 役職指定 (複数、1人の承認)\n* `switchable` - 条件分岐（金額・役職などの評価値で承認ステップが分岐する）',
              examples: ['predefined_user'],
            },
          ),
          users_ids: Type.Array(
            Type.Integer({ minimum: 1, description: '承認者のユーザーID', examples: [3] }),
            {
              description:
                '承認者のユーザーID (配列)。resource_type が predefined_user / and_resource / or_resource の場合に承認者のユーザーIDが入ります。申請経路上で承認者となるメンバーが確定しない resource_type（selected_user / unspecified / and_position / or_position / switchable）の場合は空の配列になります。',
            },
          ),
          approver_determination_type: Type.Optional(
            Type.Union([
              Type.Literal('applicant_group', {
                description:
                  '承認者の決定方法。役職指定（申請者の所属部門）の承認ステップの場合のみ設定され、それ以外はnullになります。\n* `applicant_group` - 申請者の所属部門に追従して承認者を決定する',
                examples: ['applicant_group'],
              }),
              Type.Null(),
            ]),
          ),
          group: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  id: Type.Integer({ minimum: 1, description: '部門ID', examples: [1] }),
                  name: Type.String({
                    description: '部門名。削除済みの部門の場合は「削除済み部門」になります。',
                    examples: ['営業部'],
                  }),
                },
                {
                  description:
                    '承認ステップの部門。役職指定（申請時に部門指定）または部門および役職指定の承認ステップで部門が指定されている場合のみ設定され、それ以外はnullになります。',
                },
              ),
              Type.Null(),
            ]),
          ),
          position_types: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Integer({ minimum: 1, description: '役職ID', examples: [1] }),
                name: Type.String({
                  description: '役職名。削除済みの役職の場合は「削除済み役職」になります。',
                  examples: ['部長'],
                }),
              }),
              {
                description:
                  '承認ステップの役職 (配列)。承認ステップのresource_typeがand_position、or_positionの場合に設定され、それ以外は空の配列になります。',
              },
            ),
          ),
          switching_rules: Type.Optional(
            Type.Array(
              Type.Object({
                next_step_id: Type.Integer({
                  minimum: 1,
                  description: '条件を満たした場合に分岐する承認ステップID',
                  examples: [3],
                }),
                conditions: Type.Array(
                  Type.Object({
                    switch_evaluation_key: Type.Optional(
                      Type.Union([
                        Type.Union(
                          [
                            Type.Literal('total_amount_jpy'),
                            Type.Literal('applicant_position_type'),
                            Type.Literal('no_approver_present'),
                          ],
                          {
                            description:
                              '判定対象\n* `total_amount_jpy` - 申請金額 (円)\n* `applicant_position_type` - 申請者の役職 (valuesには役職IDが入ります。役職なしの場合はno_position)\n* `no_approver_present` - 承認者が不在かどうか',
                            examples: ['total_amount_jpy'],
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    operator: Type.Union(
                      [
                        Type.Literal('greater_than_or_equal'),
                        Type.Literal('less_than_or_equal'),
                        Type.Literal('contains'),
                        Type.Literal('not_contains'),
                        Type.Literal('of'),
                      ],
                      {
                        description:
                          '判定対象とvaluesを比較する演算子\n* `greater_than_or_equal` - valuesの値以上\n* `less_than_or_equal` - valuesの値以下\n* `contains` - valuesの値のいずれかに一致する\n* `not_contains` - valuesの値のいずれにも一致しない\n* `of` - valuesの値と一致する',
                        examples: ['greater_than_or_equal'],
                      },
                    ),
                    values: Type.Array(
                      Type.String({ description: '判定値', examples: ['100000'] }),
                      { description: '判定値 (配列)' },
                    ),
                  }),
                  { description: '分岐条件 (配列)。すべての条件を満たした場合に分岐します。' },
                ),
              }),
              {
                description:
                  '分岐ルール (配列)。承認ステップのresource_typeがswitchableの場合に設定され、それ以外は空の配列になります。先頭から順に評価され、conditionsをすべて満たした最初のルールのnext_step_idへ分岐します。どのルールも満たさない場合は分岐せず、次の承認ステップ（next_step_id）に進みます。',
              },
            ),
          ),
        }),
        { description: '承認ステップ（配列）。承認順に並びます。' },
      ),
    }),
  },
  { ref: 'approvalFlowRouteResponse' },
)

export type ApprovalFlowRouteResponse = Static<typeof ApprovalFlowRouteResponseSchema>

export const SegmentTagSchema = Type.Object(
  {
    id: Type.Integer({
      minimum: 1,
      description:
        'セグメントタグID。更新・削除APIのパスパラメータや、取引・振替伝票の明細に指定します。',
      examples: [101],
    }),
    name: Type.String({
      maxLength: 100,
      description: 'セグメントタグ名 (100文字以内)。事業所内の同じセグメント区分で重複しません。',
      examples: ['プロジェクトA'],
    }),
    description: Type.Union([
      Type.String({
        maxLength: 30,
        description: '備考 (30文字以内)。未設定の場合は null が返ります。',
        examples: ['新規事業の収支管理用'],
      }),
      Type.Null(),
    ]),
    shortcut1: Type.Union([
      Type.String({
        maxLength: 20,
        description:
          'ショートカット1 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。未設定の場合は null が返ります。',
        examples: ['PROJECT'],
      }),
      Type.Null(),
    ]),
    shortcut2: Type.Union([
      Type.String({
        maxLength: 20,
        description:
          'ショートカット2 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。未設定の場合は null が返ります。',
        examples: ['123'],
      }),
      Type.Null(),
    ]),
    code: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9a-zA-Z_-]+$',
          maxLength: 20,
          description:
            'セグメントタグコード (20文字以内)。事業所の設定でセグメントタグコードを使用する設定にしている場合のみレスポンスに含まれます。コードが未設定の場合は null が返ります。',
          examples: ['code001'],
        }),
        Type.Null(),
      ]),
    ),
    update_date: Type.String({
      format: 'date',
      description:
        'セグメントタグの最終更新日 (yyyy-mm-dd, JST)。一覧取得APIの start_update_date / end_update_date による絞り込みの対象です。',
      examples: ['2026-07-15'],
    }),
  },
  { ref: 'segment_tag' },
)

export type SegmentTag = Static<typeof SegmentTagSchema>

export const SegmentTagResponseSchema = Type.Object(
  { segment_tag: SegmentTagSchema },
  { ref: 'segmentTagResponse' },
)

export type SegmentTagResponse = Static<typeof SegmentTagResponseSchema>

export const SegmentTagParamsSchema = Type.Object(
  {
    company_id: Type.Integer({
      minimum: 1,
      description: 'セグメントタグを作成・更新する対象の事業所ID',
      examples: [1],
    }),
    name: Type.String({
      maxLength: 100,
      description: 'セグメントタグ名 (100文字以内)。事業所内の同じセグメント区分で重複できません。',
      examples: ['プロジェクトA'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 30,
          description: '備考 (30文字以内)。省略した場合は未設定（null）になります。',
          examples: ['新規事業の収支管理用'],
        }),
        Type.Null(),
      ]),
    ),
    shortcut1: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 20,
          description:
            'ショートカット1 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。省略した場合は未設定（null）になります。',
          examples: ['PROJECT'],
        }),
        Type.Null(),
      ]),
    ),
    shortcut2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 20,
          description:
            'ショートカット2 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。省略した場合は未設定（null）になります。',
          examples: ['123'],
        }),
        Type.Null(),
      ]),
    ),
    code: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9a-zA-Z_-]+$',
          maxLength: 20,
          description:
            'セグメントタグコード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内の同じセグメント区分で重複できません。事業所の設定でセグメントタグコードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても保存されません。省略した場合は未設定（null）になります。',
          examples: ['code001'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'segmentTagParams' },
)

export type SegmentTagParams = Static<typeof SegmentTagParamsSchema>

export const InvoiceIndexResponseSchema = Type.Object(
  {
    invoices: Type.Array(
      Type.Object({
        id: Type.Integer({ minimum: 1, description: '請求書ID', examples: [101] }),
        company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
        issue_date: Type.String({ description: '請求日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        partner_id: Type.Union([
          Type.Integer({ minimum: 1, description: '取引先ID', examples: [201] }),
          Type.Null(),
        ]),
        partner_code: Type.Union([
          Type.String({
            description:
              '取引先コード（事業所で取引先コードの利用設定が有効な場合のみ値が入ります）',
            examples: ['code001'],
          }),
          Type.Null(),
        ]),
        invoice_number: Type.String({ description: '請求書番号', examples: ['A001'] }),
        title: Type.Union([
          Type.String({ description: 'タイトル', examples: ['請求書'] }),
          Type.Null(),
        ]),
        due_date: Type.Union([
          Type.String({ description: '期日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
          Type.Null(),
        ]),
        total_amount: Type.Integer({ description: '合計金額', examples: [108000] }),
        total_vat: Type.Integer({ description: '消費税', examples: [8000] }),
        sub_total: Type.Integer({ description: '小計', examples: [100000] }),
        booking_date: Type.Union([
          Type.String({ description: '売上計上日', examples: ['2019-12-17'] }),
          Type.Null(),
        ]),
        description: Type.Union([
          Type.String({ description: '概要', examples: ['８月分請求書'] }),
          Type.Null(),
        ]),
        invoice_status: Type.Union(
          [
            Type.Literal('draft'),
            Type.Literal('applying'),
            Type.Literal('remanded'),
            Type.Literal('rejected'),
            Type.Literal('approved'),
            Type.Literal('submitted'),
            Type.Literal('unsubmitted'),
          ],
          {
            description:
              '請求書ステータス  (draft: 下書き, applying: 申請中, remanded: 差し戻し, rejected: 却下, approved: 承認済み, submitted: 送付済み, unsubmitted: 請求書の承認フローが無効の場合のみ、unsubmitted（送付待ち）の値をとります)',
          },
        ),
        payment_status: Type.Union(
          [Type.Literal(''), Type.Literal('unsettled'), Type.Literal('settled')],
          { description: '入金ステータス  (unsettled: 入金待ち, settled: 入金済み)' },
        ),
        payment_date: Type.Union([
          Type.String({
            description:
              '入金日 (yyyy-mm-dd)。入金ステータス(payment_status)が settled の場合のみ日付が入ります',
            examples: ['2019-12-17'],
          }),
          Type.Null(),
        ]),
        web_published_at: Type.Union([
          Type.String({
            description: 'Web共有日時(最新)',
            examples: ['2019-12-17T19:00:00+09:00'],
          }),
          Type.Null(),
        ]),
        web_downloaded_at: Type.Union([
          Type.String({
            description: 'Web共有ダウンロード日時(最新)',
            examples: ['2019-12-17T19:00:00+09:00'],
          }),
          Type.Null(),
        ]),
        web_confirmed_at: Type.Union([
          Type.String({
            description: 'Web共有取引先確認日時(最新)',
            examples: ['2019-12-17T19:00:00+09:00'],
          }),
          Type.Null(),
        ]),
        mail_sent_at: Type.Union([
          Type.String({
            description: 'メール送信日時(最新)',
            examples: ['2019-12-17T19:00:00+09:00'],
          }),
          Type.Null(),
        ]),
        posting_status: Type.Union(
          [
            Type.Literal(''),
            Type.Literal('unrequested'),
            Type.Literal('preview_registered'),
            Type.Literal('preview_failed'),
            Type.Literal('ordered'),
            Type.Literal('order_failed'),
            Type.Literal('printing'),
            Type.Literal('canceled'),
            Type.Literal('posted'),
            Type.Literal('cancel'),
            Type.Literal('ordering'),
            Type.Literal('bounced'),
          ],
          {
            description:
              '郵送ステータス(unrequested: リクエスト前, preview_registered: プレビュー登録, preview_failed: プレビュー登録失敗, ordered: 注文中, order_failed: 注文失敗, printing: 印刷中, canceled: キャンセル, posted: 投函済み, cancel: 注文前キャンセル, ordering: 注文処理中, bounced: 郵送不達)',
            examples: ['unrequested'],
          },
        ),
        partner_name: Type.Union([
          Type.String({ description: '取引先名', examples: ['freeeパートナー'] }),
          Type.Null(),
        ]),
        partner_display_name: Type.Union([
          Type.String({
            description: '請求書に表示する取引先名',
            examples: ['株式会社freeeパートナー'],
          }),
          Type.Null(),
        ]),
        partner_title: Type.Union([
          Type.String({ description: '敬称（御中、様、(空白)の3つから選択）', examples: ['御中'] }),
          Type.Null(),
        ]),
        partner_zipcode: Type.Union([
          Type.String({ description: '郵便番号', examples: ['000-0000'] }),
          Type.Null(),
        ]),
        partner_prefecture_code: Type.Union([
          Type.Integer({
            minimum: -1,
            maximum: 46,
            description:
              '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
            examples: [4],
          }),
          Type.Null(),
        ]),
        partner_prefecture_name: Type.Union([
          Type.String({ description: '都道府県', examples: ['秋田県'] }),
          Type.Null(),
        ]),
        partner_address1: Type.Union([
          Type.String({ description: '市区町村・番地', examples: ['湯沢市'] }),
          Type.Null(),
        ]),
        partner_address2: Type.Union([
          Type.String({ description: '建物名・部屋番号など', examples: ['Aビル'] }),
          Type.Null(),
        ]),
        partner_contact_info: Type.Union([
          Type.String({ description: '取引先担当者名', examples: ['営業担当'] }),
          Type.Null(),
        ]),
        company_name: Type.String({ description: '事業所名', examples: ['freee株式会社'] }),
        company_zipcode: Type.Union([
          Type.String({ description: '郵便番号', examples: ['000-0000'] }),
          Type.Null(),
        ]),
        company_prefecture_code: Type.Union([
          Type.Integer({
            minimum: -1,
            maximum: 46,
            description:
              '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
            examples: [12],
          }),
          Type.Null(),
        ]),
        company_prefecture_name: Type.Union([
          Type.String({ description: '都道府県', examples: ['東京都'] }),
          Type.Null(),
        ]),
        company_address1: Type.Union([
          Type.String({ description: '市区町村・番地', examples: ['ＸＸ区ＸＸ１−１−１'] }),
          Type.Null(),
        ]),
        company_address2: Type.Union([
          Type.String({ description: '建物名・部屋番号など', examples: ['ビル1F'] }),
          Type.Null(),
        ]),
        company_contact_info: Type.Union([
          Type.String({ description: '事業所担当者名', examples: ['法人営業担当'] }),
          Type.Null(),
        ]),
        payment_type: Type.Union(
          [Type.Literal(''), Type.Literal('transfer'), Type.Literal('direct_debit')],
          {
            description: '支払方法 (振込: transfer, 引き落とし: direct_debit)',
            examples: ['transfer'],
          },
        ),
        payment_bank_info: Type.Union([
          Type.String({ description: '支払口座', examples: ['ＸＸ銀行ＹＹ支店1111111'] }),
          Type.Null(),
        ]),
        message: Type.Union([
          Type.String({ description: 'メッセージ', examples: ['下記の通りご請求申し上げます。'] }),
          Type.Null(),
        ]),
        notes: Type.Union([
          Type.String({ description: '備考', examples: ['毎度ありがとうございます'] }),
          Type.Null(),
        ]),
        invoice_layout: Type.Union(
          [
            Type.Literal('default_classic'),
            Type.Literal('standard_classic'),
            Type.Literal('envelope_classic'),
            Type.Literal('carried_forward_standard_classic'),
            Type.Literal('carried_forward_envelope_classic'),
            Type.Literal('default_modern'),
            Type.Literal('standard_modern'),
            Type.Literal('envelope_modern'),
          ],
          {
            description:
              '請求書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `carried_forward_standard_classic` - レイアウト３（繰越金額欄あり）/クラシック\n\n* `carried_forward_envelope_classic` - 封筒２（繰越金額欄あり）/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
            examples: ['default_classic'],
          },
        ),
        tax_entry_method: Type.Union(
          [Type.Literal(''), Type.Literal('inclusive'), Type.Literal('exclusive')],
          {
            description: '請求書の消費税計算方法(inclusive: 内税, exclusive: 外税)',
            examples: ['exclusive'],
          },
        ),
        deal_id: Type.Union([
          Type.Integer({
            minimum: 1,
            description: '取引ID (invoice_statusがsubmitted, unsubmittedの時IDが表示されます)',
            examples: [1],
          }),
          Type.Null(),
        ]),
        invoice_contents: Type.Array(
          Type.Object({
            id: Type.Integer({ minimum: 1, description: '請求内容ID', examples: [1] }),
            order: Type.Union([
              Type.Integer({ minimum: 0, maximum: 2147483647, description: '順序', examples: [1] }),
              Type.Null(),
            ]),
            type: Type.Union(
              [Type.Literal('normal'), Type.Literal('discount'), Type.Literal('text')],
              { description: '行の種類', examples: ['normal'] },
            ),
            qty: Type.Number({ description: '数量', examples: [1] }),
            unit: Type.Union([Type.String({ description: '単位', examples: ['個'] }), Type.Null()]),
            unit_price: Type.Number({ description: '単価', examples: [1] }),
            amount: Type.Integer({
              minimum: -9223372036854776000,
              maximum: 9223372036854776000,
              description:
                '内税/外税の判別とamountの税込み、税抜きについて\n<ul>\n<li>tax_entry_methodがexclusive (外税)の場合</li>\n<ul>\n<li>amount: 消費税抜きの金額</li>\n<li>vat: 消費税の金額</li>\n</ul>\n<li>tax_entry_methodがinclusive (内税)の場合</li>\n<ul>\n<li>amount: 消費税込みの金額</li>\n<li>vat: 消費税の金額</li>\n</ul>\n</ul>\n',
              examples: [108000],
            }),
            vat: Type.Integer({ description: '消費税額', examples: [8000] }),
            reduced_vat: Type.Boolean({
              description: '軽減税率税区分（true: 対象、false: 対象外）',
              examples: [true],
            }),
            description: Type.Union([
              Type.String({ description: '備考', examples: ['備考'] }),
              Type.Null(),
            ]),
            account_item_id: Type.Union([
              Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
              Type.Null(),
            ]),
            account_item_name: Type.Union([
              Type.String({ description: '勘定科目名', examples: ['売上'] }),
              Type.Null(),
            ]),
            tax_code: Type.Union([
              Type.Integer({
                minimum: 0,
                maximum: 2147483647,
                description: '税区分コード',
                examples: [1],
              }),
              Type.Null(),
            ]),
            item_id: Type.Union([
              Type.Integer({ minimum: 1, description: '品目ID', examples: [1] }),
              Type.Null(),
            ]),
            item_name: Type.Union([
              Type.String({ description: '品目', examples: ['freee会計'] }),
              Type.Null(),
            ]),
            section_id: Type.Union([
              Type.Integer({ minimum: 1, description: '部門ID', examples: [1] }),
              Type.Null(),
            ]),
            section_name: Type.Union([
              Type.String({ description: '部門', examples: ['開発部'] }),
              Type.Null(),
            ]),
            tag_ids: Type.Array(
              Type.Integer({ minimum: 1, description: 'メモタグID', examples: [1] }),
            ),
            tag_names: Type.Array(Type.String({ description: 'メモタグ', examples: ['メモタグ'] })),
            segment_1_tag_id: Type.Optional(
              Type.Union([
                Type.Integer({ minimum: 1, description: 'セグメント１タグID', examples: [1] }),
                Type.Null(),
              ]),
            ),
            segment_1_tag_name: Type.Optional(
              Type.Union([
                Type.String({ description: 'セグメント１タグ名', examples: ['セグメント１'] }),
                Type.Null(),
              ]),
            ),
            segment_2_tag_id: Type.Optional(
              Type.Union([
                Type.Integer({ minimum: 1, description: 'セグメント２タグID', examples: [1] }),
                Type.Null(),
              ]),
            ),
            segment_2_tag_name: Type.Optional(
              Type.Union([
                Type.String({ description: 'セグメント２タグ名', examples: ['セグメント２'] }),
                Type.Null(),
              ]),
            ),
            segment_3_tag_id: Type.Optional(
              Type.Union([
                Type.Integer({ minimum: 1, description: 'セグメント３タグID', examples: [1] }),
                Type.Null(),
              ]),
            ),
            segment_3_tag_name: Type.Optional(
              Type.Union([
                Type.String({ description: 'セグメント３タグ名', examples: ['セグメント３'] }),
                Type.Null(),
              ]),
            ),
          }),
          { description: '請求内容' },
        ),
        total_amount_per_vat_rate: Type.Object({
          vat_5: Type.Integer({
            maximum: 9223372036854776000,
            description: '税率5%の税込み金額合計',
            examples: [0],
          }),
          vat_8: Type.Integer({
            maximum: 9223372036854776000,
            description: '税率8%の税込み金額合計',
            examples: [108000],
          }),
          reduced_vat_8: Type.Integer({
            maximum: 9223372036854776000,
            description: '軽減税率8%の税込み金額合計',
            examples: [0],
          }),
          vat_10: Type.Integer({
            maximum: 9223372036854776000,
            description: '税率10%の税込み金額合計',
            examples: [0],
          }),
        }),
      }),
    ),
  },
  { ref: 'invoiceIndexResponse' },
)

export type InvoiceIndexResponse = Static<typeof InvoiceIndexResponseSchema>

export const InvoiceResponseSchema = Type.Object(
  {
    invoice: Type.Object({
      id: Type.Integer({ minimum: 1, description: '請求書ID', examples: [101] }),
      company_id: Type.Integer({ description: '事業所ID', examples: [1] }),
      issue_date: Type.String({ description: '請求日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
      partner_id: Type.Union([
        Type.Integer({ minimum: 1, description: '取引先ID', examples: [201] }),
        Type.Null(),
      ]),
      partner_code: Type.Union([
        Type.String({
          description: '取引先コード（事業所で取引先コードの利用設定が有効な場合のみ値が入ります）',
          examples: ['code001'],
        }),
        Type.Null(),
      ]),
      invoice_number: Type.String({ description: '請求書番号', examples: ['A001'] }),
      title: Type.Union([
        Type.String({ description: 'タイトル', examples: ['請求書'] }),
        Type.Null(),
      ]),
      due_date: Type.Union([
        Type.String({ description: '期日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        Type.Null(),
      ]),
      total_amount: Type.Integer({ description: '合計金額', examples: [108000] }),
      total_vat: Type.Integer({ description: '消費税', examples: [8000] }),
      sub_total: Type.Integer({ description: '小計', examples: [100000] }),
      booking_date: Type.Union([
        Type.String({ description: '売上計上日', examples: ['2019-12-17'] }),
        Type.Null(),
      ]),
      description: Type.Union([
        Type.String({ description: '概要', examples: ['８月分請求書'] }),
        Type.Null(),
      ]),
      invoice_status: Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('applying'),
          Type.Literal('remanded'),
          Type.Literal('rejected'),
          Type.Literal('approved'),
          Type.Literal('submitted'),
          Type.Literal('unsubmitted'),
        ],
        {
          description:
            '請求書ステータス  (draft: 下書き, applying: 申請中, remanded: 差し戻し, rejected: 却下, approved: 承認済み, submitted: 送付済み, unsubmitted: 請求書の承認フローが無効の場合のみ、unsubmitted（送付待ち）の値をとります)',
        },
      ),
      payment_status: Type.Union(
        [Type.Literal(''), Type.Literal('unsettled'), Type.Literal('settled')],
        { description: '入金ステータス  (unsettled: 入金待ち, settled: 入金済み)' },
      ),
      payment_date: Type.Union([
        Type.String({
          description:
            '入金日 (yyyy-mm-dd)。入金ステータス(payment_status)が settled の場合のみ日付が入ります',
          examples: ['2019-12-17'],
        }),
        Type.Null(),
      ]),
      web_published_at: Type.Union([
        Type.String({ description: 'Web共有日時(最新)', examples: ['2019-12-17T19:00:00+09:00'] }),
        Type.Null(),
      ]),
      web_downloaded_at: Type.Union([
        Type.String({
          description: 'Web共有ダウンロード日時(最新)',
          examples: ['2019-12-17T19:00:00+09:00'],
        }),
        Type.Null(),
      ]),
      web_confirmed_at: Type.Union([
        Type.String({
          description: 'Web共有取引先確認日時(最新)',
          examples: ['2019-12-17T19:00:00+09:00'],
        }),
        Type.Null(),
      ]),
      mail_sent_at: Type.Union([
        Type.String({
          description: 'メール送信日時(最新)',
          examples: ['2019-12-17T19:00:00+09:00'],
        }),
        Type.Null(),
      ]),
      posting_status: Type.Union(
        [
          Type.Literal(''),
          Type.Literal('unrequested'),
          Type.Literal('preview_registered'),
          Type.Literal('preview_failed'),
          Type.Literal('ordered'),
          Type.Literal('order_failed'),
          Type.Literal('printing'),
          Type.Literal('canceled'),
          Type.Literal('posted'),
          Type.Literal('cancel'),
          Type.Literal('ordering'),
          Type.Literal('bounced'),
        ],
        {
          description:
            '郵送ステータス(unrequested: リクエスト前, preview_registered: プレビュー登録, preview_failed: プレビュー登録失敗, ordered: 注文中, order_failed: 注文失敗, printing: 印刷中, canceled: キャンセル, posted: 投函済み, cancel: 注文前キャンセル, ordering: 注文処理中, bounced: 郵送不達)',
          examples: ['unrequested'],
        },
      ),
      partner_name: Type.Union([
        Type.String({ description: '取引先名', examples: ['freeeパートナー'] }),
        Type.Null(),
      ]),
      partner_display_name: Type.Union([
        Type.String({
          description: '請求書に表示する取引先名',
          examples: ['株式会社freeeパートナー'],
        }),
        Type.Null(),
      ]),
      partner_title: Type.Union([
        Type.String({ description: '敬称（御中、様、(空白)の3つから選択）', examples: ['御中'] }),
        Type.Null(),
      ]),
      partner_zipcode: Type.Union([
        Type.String({ description: '郵便番号', examples: ['000-0000'] }),
        Type.Null(),
      ]),
      partner_prefecture_code: Type.Union([
        Type.Integer({
          minimum: -1,
          maximum: 46,
          description:
            '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
          examples: [4],
        }),
        Type.Null(),
      ]),
      partner_prefecture_name: Type.Union([
        Type.String({ description: '都道府県', examples: ['秋田県'] }),
        Type.Null(),
      ]),
      partner_address1: Type.Union([
        Type.String({ description: '市区町村・番地', examples: ['湯沢市'] }),
        Type.Null(),
      ]),
      partner_address2: Type.Union([
        Type.String({ description: '建物名・部屋番号など', examples: ['Aビル'] }),
        Type.Null(),
      ]),
      partner_contact_info: Type.Union([
        Type.String({ description: '取引先担当者名', examples: ['営業担当'] }),
        Type.Null(),
      ]),
      company_name: Type.String({ description: '事業所名', examples: ['freee株式会社'] }),
      company_zipcode: Type.Union([
        Type.String({ description: '郵便番号', examples: ['000-0000'] }),
        Type.Null(),
      ]),
      company_prefecture_code: Type.Union([
        Type.Integer({
          minimum: -1,
          maximum: 46,
          description:
            '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
          examples: [12],
        }),
        Type.Null(),
      ]),
      company_prefecture_name: Type.Union([
        Type.String({ description: '都道府県', examples: ['東京都'] }),
        Type.Null(),
      ]),
      company_address1: Type.Union([
        Type.String({ description: '市区町村・番地', examples: ['ＸＸ区ＸＸ１−１−１'] }),
        Type.Null(),
      ]),
      company_address2: Type.Union([
        Type.String({ description: '建物名・部屋番号など', examples: ['ビル1F'] }),
        Type.Null(),
      ]),
      company_contact_info: Type.Union([
        Type.String({ description: '事業所担当者名', examples: ['法人営業担当'] }),
        Type.Null(),
      ]),
      payment_type: Type.Union(
        [Type.Literal(''), Type.Literal('transfer'), Type.Literal('direct_debit')],
        {
          description: '支払方法 (振込: transfer, 引き落とし: direct_debit)',
          examples: ['transfer'],
        },
      ),
      payment_bank_info: Type.Union([
        Type.String({ description: '支払口座', examples: ['ＸＸ銀行ＹＹ支店1111111'] }),
        Type.Null(),
      ]),
      message: Type.Union([
        Type.String({ description: 'メッセージ', examples: ['下記の通りご請求申し上げます。'] }),
        Type.Null(),
      ]),
      notes: Type.Union([
        Type.String({ description: '備考', examples: ['毎度ありがとうございます'] }),
        Type.Null(),
      ]),
      invoice_layout: Type.Union(
        [
          Type.Literal('default_classic'),
          Type.Literal('standard_classic'),
          Type.Literal('envelope_classic'),
          Type.Literal('carried_forward_standard_classic'),
          Type.Literal('carried_forward_envelope_classic'),
          Type.Literal('default_modern'),
          Type.Literal('standard_modern'),
          Type.Literal('envelope_modern'),
        ],
        {
          description:
            '請求書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `carried_forward_standard_classic` - レイアウト３（繰越金額欄あり）/クラシック\n\n* `carried_forward_envelope_classic` - 封筒２（繰越金額欄あり）/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
          examples: ['default_classic'],
        },
      ),
      tax_entry_method: Type.Union(
        [Type.Literal(''), Type.Literal('inclusive'), Type.Literal('exclusive')],
        {
          description: '請求書の消費税計算方法(inclusive: 内税, exclusive: 外税)',
          examples: ['exclusive'],
        },
      ),
      deal_id: Type.Union([
        Type.Integer({
          minimum: 1,
          description: '取引ID (invoice_statusがsubmitted, unsubmittedの時IDが表示されます)',
          examples: [1],
        }),
        Type.Null(),
      ]),
      invoice_contents: Type.Array(
        Type.Object({
          id: Type.Integer({ minimum: 1, description: '請求内容ID', examples: [1] }),
          order: Type.Union([
            Type.Integer({ minimum: 0, maximum: 2147483647, description: '順序', examples: [1] }),
            Type.Null(),
          ]),
          type: Type.Union(
            [Type.Literal('normal'), Type.Literal('discount'), Type.Literal('text')],
            { description: '行の種類', examples: ['normal'] },
          ),
          qty: Type.Number({ description: '数量', examples: [1] }),
          unit: Type.Union([Type.String({ description: '単位', examples: ['個'] }), Type.Null()]),
          unit_price: Type.Number({ description: '単価', examples: [1] }),
          amount: Type.Integer({
            minimum: -9223372036854776000,
            maximum: 9223372036854776000,
            description:
              '内税/外税の判別とamountの税込み、税抜きについて\n<ul>\n<li>tax_entry_methodがexclusive (外税)の場合</li>\n<ul>\n<li>amount: 消費税抜きの金額</li>\n<li>vat: 消費税の金額</li>\n</ul>\n<li>tax_entry_methodがinclusive (内税)の場合</li>\n<ul>\n<li>amount: 消費税込みの金額</li>\n<li>vat: 消費税の金額</li>\n</ul>\n</ul>\n',
            examples: [108000],
          }),
          vat: Type.Integer({ description: '消費税額', examples: [8000] }),
          reduced_vat: Type.Boolean({
            description: '軽減税率税区分（true: 対象、false: 対象外）',
            examples: [true],
          }),
          description: Type.Union([
            Type.String({ description: '備考', examples: ['備考'] }),
            Type.Null(),
          ]),
          account_item_id: Type.Union([
            Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
            Type.Null(),
          ]),
          account_item_name: Type.Union([
            Type.String({ description: '勘定科目名', examples: ['売上'] }),
            Type.Null(),
          ]),
          tax_code: Type.Union([
            Type.Integer({
              minimum: 0,
              maximum: 2147483647,
              description: '税区分コード',
              examples: [1],
            }),
            Type.Null(),
          ]),
          item_id: Type.Union([
            Type.Integer({ minimum: 1, description: '品目ID', examples: [1] }),
            Type.Null(),
          ]),
          item_name: Type.Union([
            Type.String({ description: '品目', examples: ['freee会計'] }),
            Type.Null(),
          ]),
          section_id: Type.Union([
            Type.Integer({ minimum: 1, description: '部門ID', examples: [1] }),
            Type.Null(),
          ]),
          section_name: Type.Union([
            Type.String({ description: '部門', examples: ['開発部'] }),
            Type.Null(),
          ]),
          tag_ids: Type.Array(
            Type.Integer({ minimum: 1, description: 'メモタグID', examples: [1] }),
          ),
          tag_names: Type.Array(Type.String({ description: 'メモタグ', examples: ['メモタグ'] })),
          segment_1_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: 'セグメント１タグID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          segment_1_tag_name: Type.Optional(
            Type.Union([
              Type.String({ description: 'セグメント１タグ名', examples: ['セグメント１'] }),
              Type.Null(),
            ]),
          ),
          segment_2_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: 'セグメント２タグID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          segment_2_tag_name: Type.Optional(
            Type.Union([
              Type.String({ description: 'セグメント２タグ名', examples: ['セグメント２'] }),
              Type.Null(),
            ]),
          ),
          segment_3_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: 'セグメント３タグID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          segment_3_tag_name: Type.Optional(
            Type.Union([
              Type.String({ description: 'セグメント３タグ名', examples: ['セグメント３'] }),
              Type.Null(),
            ]),
          ),
        }),
        { description: '請求内容' },
      ),
      total_amount_per_vat_rate: Type.Object({
        vat_5: Type.Integer({
          maximum: 9223372036854776000,
          description: '税率5%の税込み金額合計',
          examples: [0],
        }),
        vat_8: Type.Integer({
          maximum: 9223372036854776000,
          description: '税率8%の税込み金額合計',
          examples: [108000],
        }),
        reduced_vat_8: Type.Integer({
          maximum: 9223372036854776000,
          description: '軽減税率8%の税込み金額合計',
          examples: [0],
        }),
        vat_10: Type.Integer({
          maximum: 9223372036854776000,
          description: '税率10%の税込み金額合計',
          examples: [0],
        }),
      }),
      related_quotation_ids: Type.Array(
        Type.Integer({ minimum: 1, description: '関連する見積書ID', examples: [3] }),
        {
          description:
            '関連する見積書ID(配列)<br>\n下記で作成したものが該当します。\n\n<a href="https://support.freee.co.jp/hc/ja/articles/203318410#1-2" target="_blank">見積書・納品書を納品書・請求書に変換する</a><br>\n<a href="https://support.freee.co.jp/hc/ja/articles/209076226" target="_blank">複数の見積書・納品書から合算請求書を作成する</a><br>\n',
        },
      ),
    }),
  },
  { ref: 'invoiceResponse' },
)

export type InvoiceResponse = Static<typeof InvoiceResponseSchema>

export const InvoiceCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    issue_date: Type.Optional(
      Type.String({ description: '請求日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    ),
    partner_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: '取引先ID', examples: [201] }),
        Type.Null(),
      ]),
    ),
    partner_code: Type.Optional(
      Type.Union([
        Type.String({ description: '取引先コード', examples: ['code001'] }),
        Type.Null(),
      ]),
    ),
    invoice_number: Type.Optional(
      Type.String({ description: '請求書番号 (デフォルト: 自動採番されます)', examples: ['A001'] }),
    ),
    title: Type.Optional(
      Type.String({ description: 'タイトル (デフォルト: 請求書)', examples: ['請求書'] }),
    ),
    due_date: Type.Optional(
      Type.String({ description: '期日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    ),
    booking_date: Type.Optional(
      Type.String({ description: '売上計上日', examples: ['2019-12-17'] }),
    ),
    description: Type.Optional(Type.String({ description: '概要', examples: ['８月分請求書'] })),
    invoice_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('issue'),
          Type.Literal('unsubmitted'),
          Type.Literal('submitted'),
        ],
        {
          description:
            '請求書ステータス<br>\n<ul>\n  <li>draft: 下書き (デフォルト)</li>\n  <li>(廃止予定) issue: 発行 (送付待ち (unsubmitted) と同じです。)</li>\n  <li>unsubmitted: 送付待ち</li>\n  <li>submitted: 送付済み</li>\n</ul>\nissue, unsubmitted, submitted は請求書承認ワークフローを利用している場合は指定できません。\n',
        },
      ),
    ),
    partner_display_name: Type.String({
      description: '請求書に表示する取引先名',
      examples: ['株式会社freeeパートナー'],
    }),
    partner_title: Type.Union([
      Type.String({ description: '敬称（御中、様、(空白)の3つから選択）', examples: ['御中'] }),
      Type.Null(),
    ]),
    partner_contact_info: Type.Optional(
      Type.Union([
        Type.String({ description: '取引先担当者名', examples: ['営業担当'] }),
        Type.Null(),
      ]),
    ),
    partner_zipcode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '取引先郵便番号 (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
          examples: ['012-0009'],
        }),
        Type.Null(),
      ]),
    ),
    partner_prefecture_code: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 46,
          description:
            '取引先都道府県コード（0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄) (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
          examples: [4],
        }),
        Type.Null(),
      ]),
    ),
    partner_address1: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '取引先市区町村・番地 (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
          examples: ['湯沢市'],
        }),
        Type.Null(),
      ]),
    ),
    partner_address2: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '取引先建物名・部屋番号など (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
          examples: ['Aビル'],
        }),
        Type.Null(),
      ]),
    ),
    company_name: Type.Optional(
      Type.String({
        description: '事業所名 (デフォルトは事業所設定情報が補完されます)',
        examples: ['freee株式会社'],
      }),
    ),
    company_zipcode: Type.Optional(
      Type.String({
        description: '郵便番号 (デフォルトは事業所設定情報が補完されます)',
        examples: ['000-0000'],
      }),
    ),
    company_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 46,
        description:
          '都道府県コード（0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄) (デフォルトは事業所設定情報が補完されます)',
        examples: [12],
      }),
    ),
    company_address1: Type.Optional(
      Type.String({
        description: '市区町村・番地 (デフォルトは事業所設定情報が補完されます)',
        examples: ['ＸＸ区ＹＹ１−１−１'],
      }),
    ),
    company_address2: Type.Optional(
      Type.String({
        description: '建物名・部屋番号など (デフォルトは事業所設定情報が補完されます)',
        examples: ['ビル 1F'],
      }),
    ),
    company_contact_info: Type.Optional(
      Type.String({
        description: '事業所担当者名 (デフォルトは請求書テンプレート情報が補完されます)',
        examples: ['法人営業担当'],
      }),
    ),
    payment_type: Type.Optional(
      Type.Union([Type.Literal('transfer'), Type.Literal('direct_debit')], {
        description: '支払方法 (振込: transfer, 引き落とし: direct_debit)',
        examples: ['transfer'],
      }),
    ),
    payment_bank_info: Type.Optional(
      Type.String({ description: '支払口座', examples: ['ＸＸ銀行ＹＹ支店 1111111'] }),
    ),
    use_virtual_transfer_account: Type.Optional(
      Type.Union([Type.Literal('not_use'), Type.Literal('use')], {
        description: '振込専用口座の利用(利用しない: not_use(デフォルト), 利用する: use)',
        examples: ['use'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'メッセージ (デフォルト: 下記の通りご請求申し上げます。)',
        examples: ['下記の通りご請求申し上げます。'],
      }),
    ),
    notes: Type.Optional(
      Type.String({ description: '備考', examples: ['毎度ありがとうございます'] }),
    ),
    invoice_layout: Type.Optional(
      Type.Union(
        [
          Type.Literal('default_classic'),
          Type.Literal('standard_classic'),
          Type.Literal('envelope_classic'),
          Type.Literal('carried_forward_standard_classic'),
          Type.Literal('carried_forward_envelope_classic'),
          Type.Literal('default_modern'),
          Type.Literal('standard_modern'),
          Type.Literal('envelope_modern'),
        ],
        {
          description:
            '請求書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `carried_forward_standard_classic` - レイアウト３（繰越金額欄あり）/クラシック\n\n* `carried_forward_envelope_classic` - 封筒２（繰越金額欄あり）/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
          examples: ['default_classic'],
        },
      ),
    ),
    tax_entry_method: Type.Optional(
      Type.Union([Type.Literal('inclusive'), Type.Literal('exclusive')], {
        description:
          '請求書の消費税計算方法(inclusive: 内税表示, exclusive: 外税表示 (デフォルト))',
        examples: ['exclusive'],
      }),
    ),
    invoice_contents: Type.Optional(
      Type.Array(
        Type.Object({
          order: Type.Integer({
            minimum: 0,
            maximum: 2147483647,
            description: '順序',
            examples: [0],
          }),
          type: Type.Union(
            [Type.Literal('normal'), Type.Literal('discount'), Type.Literal('text')],
            {
              description:
                '行の種類\n<ul>\n<li>normal、discountを指定する場合、account_item_id,tax_codeとunit_priceが必須となります。</li>\n<li>normalを指定した場合、qtyが必須となります。</li>\n</ul>',
              examples: ['normal'],
            },
          ),
          qty: Type.Optional(
            Type.Number({ minimum: 0, maximum: 99999999, description: '数量', examples: [1] }),
          ),
          unit: Type.Optional(Type.String({ description: '単位', examples: ['個'] })),
          unit_price: Type.Optional(
            Type.Number({
              minimum: -999999999999,
              maximum: 999999999999,
              description:
                '単価 (tax_entry_method: inclusiveの場合は税込価格、tax_entry_method: exclusiveの場合は税抜価格となります)',
              examples: [1],
            }),
          ),
          vat: Type.Optional(
            Type.Union([Type.Integer({ description: '消費税額', examples: [8000] }), Type.Null()]),
          ),
          description: Type.Optional(Type.String({ description: '備考', examples: ['備考'] })),
          account_item_id: Type.Optional(
            Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
          ),
          tax_code: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 2147483647,
              description: '税区分コード',
              examples: [1],
            }),
          ),
          item_id: Type.Optional(
            Type.Integer({ minimum: 1, description: '品目ID', examples: [1] }),
          ),
          section_id: Type.Optional(
            Type.Integer({ minimum: 1, description: '部門ID', examples: [1] }),
          ),
          tag_ids: Type.Optional(
            Type.Array(Type.Integer({ minimum: 1, description: 'メモタグID', examples: [1] })),
          ),
          segment_1_tag_id: Type.Optional(
            Type.Integer({ minimum: 1, description: 'セグメント１タグID', examples: [1] }),
          ),
          segment_2_tag_id: Type.Optional(
            Type.Integer({ minimum: 1, description: 'セグメント２タグID', examples: [1] }),
          ),
          segment_3_tag_id: Type.Optional(
            Type.Integer({ minimum: 1, description: 'セグメント３タグID', examples: [1] }),
          ),
        }),
        { description: '請求内容' },
      ),
    ),
  },
  { ref: 'invoiceCreateParams' },
)

export type InvoiceCreateParams = Static<typeof InvoiceCreateParamsSchema>

export const InvoiceUpdateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    issue_date: Type.Optional(
      Type.String({ description: '請求日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    ),
    partner_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: '取引先ID', examples: [201] }),
        Type.Null(),
      ]),
    ),
    partner_code: Type.Optional(
      Type.Union([
        Type.String({ description: '取引先コード', examples: ['code001'] }),
        Type.Null(),
      ]),
    ),
    invoice_number: Type.Optional(
      Type.String({ description: '請求書番号 (デフォルト: 自動採番されます)', examples: ['A001'] }),
    ),
    title: Type.Optional(
      Type.String({ description: 'タイトル (デフォルト: 請求書)', examples: ['請求書'] }),
    ),
    due_date: Type.Optional(
      Type.String({ description: '期日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    ),
    booking_date: Type.Optional(
      Type.String({ description: '売上計上日', examples: ['2019-12-17'] }),
    ),
    description: Type.Optional(Type.String({ description: '概要', examples: ['８月分請求書'] })),
    invoice_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('issue'),
          Type.Literal('unsubmitted'),
          Type.Literal('submitted'),
        ],
        {
          description:
            '請求書ステータス<br>\n<ul>\n  <li>draft: 下書き (デフォルト)</li>\n  <li>(廃止予定) issue: 発行 (送付待ち (unsubmitted) と同じです。)</li>\n  <li>unsubmitted: 送付待ち</li>\n  <li>submitted: 送付済み</li>\n</ul>\nissue, unsubmitted は請求書承認ワークフローを利用している場合は、承認済みの請求書にのみ指定できます。<br>\nsubmitted は請求書承認ワークフローを利用している場合は、送付待ちの請求書にのみ指定できます。\n',
        },
      ),
    ),
    partner_display_name: Type.String({
      description: '請求書に表示する取引先名',
      examples: ['株式会社freeeパートナー'],
    }),
    partner_title: Type.Union([
      Type.String({ description: '敬称（御中、様、(空白)の3つから選択）', examples: ['御中'] }),
      Type.Null(),
    ]),
    partner_contact_info: Type.Optional(
      Type.Union([
        Type.String({ description: '取引先担当者名', examples: ['営業担当'] }),
        Type.Null(),
      ]),
    ),
    partner_zipcode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '取引先郵便番号 (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
          examples: ['012-0009'],
        }),
        Type.Null(),
      ]),
    ),
    partner_prefecture_code: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 46,
          description:
            '取引先都道府県コード（0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄) (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
          examples: [4],
        }),
        Type.Null(),
      ]),
    ),
    partner_address1: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '取引先市区町村・番地 (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
          examples: ['湯沢市'],
        }),
        Type.Null(),
      ]),
    ),
    partner_address2: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '取引先建物名・部屋番号など (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
          examples: ['Aビル'],
        }),
        Type.Null(),
      ]),
    ),
    company_name: Type.Optional(
      Type.String({
        description: '事業所名 (デフォルトは事業所設定情報が補完されます)',
        examples: ['freee株式会社'],
      }),
    ),
    company_zipcode: Type.Optional(
      Type.String({
        description: '郵便番号 (デフォルトは事業所設定情報が補完されます)',
        examples: ['000-0000'],
      }),
    ),
    company_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 46,
        description:
          '都道府県コード（0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄) (デフォルトは事業所設定情報が補完されます)',
        examples: [12],
      }),
    ),
    company_address1: Type.Optional(
      Type.String({
        description: '市区町村・番地 (デフォルトは事業所設定情報が補完されます)',
        examples: ['ＸＸ区ＹＹ１−１−１'],
      }),
    ),
    company_address2: Type.Optional(
      Type.String({
        description: '建物名・部屋番号など (デフォルトは事業所設定情報が補完されます)',
        examples: ['ビル 1F'],
      }),
    ),
    company_contact_info: Type.Optional(
      Type.String({
        description: '事業所担当者名 (デフォルトは請求書テンプレート情報が補完されます)',
        examples: ['法人営業担当'],
      }),
    ),
    payment_type: Type.Optional(
      Type.Union([Type.Literal('transfer'), Type.Literal('direct_debit')], {
        description: '支払方法 (振込: transfer, 引き落とし: direct_debit)',
        examples: ['transfer'],
      }),
    ),
    payment_bank_info: Type.Optional(
      Type.String({ description: '支払口座', examples: ['ＸＸ銀行ＹＹ支店 1111111'] }),
    ),
    use_virtual_transfer_account: Type.Optional(
      Type.Union([Type.Literal('not_use'), Type.Literal('use')], {
        description: '振込専用口座の利用(利用しない: not_use(デフォルト), 利用する: use)',
        examples: ['use'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'メッセージ (デフォルト: 下記の通りご請求申し上げます。)',
        examples: ['下記の通りご請求申し上げます。'],
      }),
    ),
    notes: Type.Optional(
      Type.String({ description: '備考', examples: ['毎度ありがとうございます'] }),
    ),
    invoice_layout: Type.Optional(
      Type.Union(
        [
          Type.Literal('default_classic'),
          Type.Literal('standard_classic'),
          Type.Literal('envelope_classic'),
          Type.Literal('carried_forward_standard_classic'),
          Type.Literal('carried_forward_envelope_classic'),
          Type.Literal('default_modern'),
          Type.Literal('standard_modern'),
          Type.Literal('envelope_modern'),
        ],
        {
          description:
            '請求書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `carried_forward_standard_classic` - レイアウト３（繰越金額欄あり）/クラシック\n\n* `carried_forward_envelope_classic` - 封筒２（繰越金額欄あり）/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
          examples: ['default_classic'],
        },
      ),
    ),
    tax_entry_method: Type.Optional(
      Type.Union([Type.Literal('inclusive'), Type.Literal('exclusive')], {
        description:
          '請求書の消費税計算方法(inclusive: 内税表示, exclusive: 外税表示 (デフォルト))',
        examples: ['exclusive'],
      }),
    ),
    invoice_contents: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.Integer({ minimum: 1, description: '請求内容ID', examples: [1] })),
          order: Type.Integer({
            minimum: 0,
            maximum: 2147483647,
            description: '順序',
            examples: [0],
          }),
          type: Type.Union(
            [Type.Literal('normal'), Type.Literal('discount'), Type.Literal('text')],
            {
              description:
                '行の種類\n<ul>\n<li>normal、discountを指定する場合、account_item_id,tax_codeとunit_priceが必須となります。</li>\n<li>normalを指定した場合、qtyが必須となります。</li>\n</ul>',
              examples: ['normal'],
            },
          ),
          qty: Type.Optional(
            Type.Number({ minimum: 0, maximum: 99999999, description: '数量', examples: [1] }),
          ),
          unit: Type.Optional(Type.String({ description: '単位', examples: ['個'] })),
          unit_price: Type.Optional(
            Type.Number({
              minimum: -999999999999,
              maximum: 999999999999,
              description:
                '単価 (tax_entry_method: inclusiveの場合は税込価格、tax_entry_method: exclusiveの場合は税抜価格となります)',
              examples: [1],
            }),
          ),
          vat: Type.Optional(
            Type.Union([Type.Integer({ description: '消費税額', examples: [8000] }), Type.Null()]),
          ),
          description: Type.Optional(Type.String({ description: '備考', examples: ['備考'] })),
          account_item_id: Type.Optional(
            Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
          ),
          tax_code: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 2147483647,
              description: '税区分コード',
              examples: [1],
            }),
          ),
          item_id: Type.Optional(
            Type.Integer({ minimum: 1, description: '品目ID', examples: [1] }),
          ),
          section_id: Type.Optional(
            Type.Integer({ minimum: 1, description: '部門ID', examples: [1] }),
          ),
          tag_ids: Type.Optional(
            Type.Array(Type.Integer({ minimum: 1, description: 'メモタグID', examples: [1] })),
          ),
          segment_1_tag_id: Type.Optional(
            Type.Integer({ minimum: 1, description: 'セグメント１タグID', examples: [1] }),
          ),
          segment_2_tag_id: Type.Optional(
            Type.Integer({ minimum: 1, description: 'セグメント２タグID', examples: [1] }),
          ),
          segment_3_tag_id: Type.Optional(
            Type.Integer({ minimum: 1, description: 'セグメント３タグID', examples: [1] }),
          ),
        }),
        { description: '請求内容' },
      ),
    ),
  },
  { ref: 'invoiceUpdateParams' },
)

export type InvoiceUpdateParams = Static<typeof InvoiceUpdateParamsSchema>

export const QuotationIndexResponseSchema = Type.Object(
  {
    quotations: Type.Array(
      Type.Object({
        id: Type.Integer({ minimum: 1, description: '見積書ID', examples: [101] }),
        company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
        issue_date: Type.String({ description: '見積日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
        partner_id: Type.Union([
          Type.Integer({ minimum: 1, description: '取引先ID', examples: [201] }),
          Type.Null(),
        ]),
        partner_code: Type.Union([
          Type.String({
            description:
              '取引先コード（事業所で取引先コードの利用設定が有効な場合のみ値が入ります）',
            examples: ['code001'],
          }),
          Type.Null(),
        ]),
        quotation_number: Type.String({ description: '見積書番号', examples: ['A001'] }),
        title: Type.Union([
          Type.String({ description: 'タイトル', examples: ['見積書'] }),
          Type.Null(),
        ]),
        total_amount: Type.Integer({ description: '合計金額', examples: [108000] }),
        total_vat: Type.Integer({ description: '消費税', examples: [8000] }),
        sub_total: Type.Integer({ description: '小計', examples: [100000] }),
        description: Type.Union([
          Type.String({ description: '概要', examples: ['８月分見積書'] }),
          Type.Null(),
        ]),
        quotation_status: Type.Union([Type.Literal('unsubmitted'), Type.Literal('submitted')], {
          description: '見積書ステータス  (unsubmitted: 送付待ち, submitted: 送付済み)',
        }),
        web_published_at: Type.Union([
          Type.String({
            description: 'Web共有日時(最新)',
            examples: ['2019-12-17T19:00:00+09:00'],
          }),
          Type.Null(),
        ]),
        web_downloaded_at: Type.Union([
          Type.String({
            description: 'Web共有ダウンロード日時(最新)',
            examples: ['2019-12-17T19:00:00+09:00'],
          }),
          Type.Null(),
        ]),
        web_confirmed_at: Type.Union([
          Type.String({
            description: 'Web共有取引先確認日時(最新)',
            examples: ['2019-12-17T19:00:00+09:00'],
          }),
          Type.Null(),
        ]),
        mail_sent_at: Type.Union([
          Type.String({
            description: 'メール送信日時(最新)',
            examples: ['2019-12-17T19:00:00+09:00'],
          }),
          Type.Null(),
        ]),
        partner_name: Type.Union([
          Type.String({ description: '取引先名', examples: ['freeeパートナー'] }),
          Type.Null(),
        ]),
        partner_display_name: Type.Union([
          Type.String({
            description: '見積書に表示する取引先名',
            examples: ['株式会社freeeパートナー'],
          }),
          Type.Null(),
        ]),
        partner_title: Type.Union([
          Type.String({ description: '敬称（御中、様、(空白)の3つから選択）', examples: ['御中'] }),
          Type.Null(),
        ]),
        partner_zipcode: Type.Union([
          Type.String({ description: '郵便番号', examples: ['000-0000'] }),
          Type.Null(),
        ]),
        partner_prefecture_code: Type.Union([
          Type.Integer({
            minimum: -1,
            maximum: 46,
            description:
              '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
            examples: [4],
          }),
          Type.Null(),
        ]),
        partner_prefecture_name: Type.Union([
          Type.String({ description: '都道府県', examples: ['秋田県'] }),
          Type.Null(),
        ]),
        partner_address1: Type.Union([
          Type.String({ description: '市区町村・番地', examples: ['湯沢市'] }),
          Type.Null(),
        ]),
        partner_address2: Type.Union([
          Type.String({ description: '建物名・部屋番号など', examples: ['Aビル'] }),
          Type.Null(),
        ]),
        partner_contact_info: Type.Union([
          Type.String({ description: '取引先担当者名', examples: ['営業担当'] }),
          Type.Null(),
        ]),
        company_name: Type.String({ description: '事業所名', examples: ['freee株式会社'] }),
        company_zipcode: Type.Union([
          Type.String({ description: '郵便番号', examples: ['000-0000'] }),
          Type.Null(),
        ]),
        company_prefecture_code: Type.Union([
          Type.Integer({
            minimum: -1,
            maximum: 46,
            description:
              '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
            examples: [12],
          }),
          Type.Null(),
        ]),
        company_prefecture_name: Type.Union([
          Type.String({ description: '都道府県', examples: ['東京都'] }),
          Type.Null(),
        ]),
        company_address1: Type.Union([
          Type.String({ description: '市区町村・番地', examples: ['ＸＸ区ＸＸ１−１−１'] }),
          Type.Null(),
        ]),
        company_address2: Type.Union([
          Type.String({ description: '建物名・部屋番号など', examples: ['ビル1F'] }),
          Type.Null(),
        ]),
        company_contact_info: Type.Union([
          Type.String({ description: '事業所担当者名', examples: ['法人営業担当'] }),
          Type.Null(),
        ]),
        message: Type.Union([
          Type.String({
            description: 'メッセージ',
            examples: ['下記の通り御見積もり申し上げます。'],
          }),
          Type.Null(),
        ]),
        notes: Type.Union([
          Type.String({ description: '備考', examples: ['毎度お世話になっております。'] }),
          Type.Null(),
        ]),
        quotation_layout: Type.Union(
          [
            Type.Literal('default_classic'),
            Type.Literal('standard_classic'),
            Type.Literal('envelope_classic'),
            Type.Literal('default_modern'),
            Type.Literal('standard_modern'),
            Type.Literal('envelope_modern'),
          ],
          {
            description:
              '見積書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
            examples: ['default_classic'],
          },
        ),
        tax_entry_method: Type.Union(
          [Type.Literal(''), Type.Literal('inclusive'), Type.Literal('exclusive')],
          {
            description: '見積書の消費税計算方法(inclusive: 内税, exclusive: 外税)',
            examples: ['exclusive'],
          },
        ),
        quotation_contents: Type.Array(
          Type.Object({
            id: Type.Integer({ minimum: 1, description: '見積内容ID', examples: [1] }),
            order: Type.Integer({ description: '順序', examples: [1] }),
            type: Type.Union(
              [Type.Literal('normal'), Type.Literal('discount'), Type.Literal('text')],
              { description: '行の種類', examples: ['normal'] },
            ),
            qty: Type.Number({ description: '数量', examples: [1] }),
            unit: Type.Union([Type.String({ description: '単位', examples: ['個'] }), Type.Null()]),
            unit_price: Type.Number({ description: '単価', examples: [1] }),
            amount: Type.Integer({
              description:
                '内税/外税の判別とamountの税込み、税抜きについて\n<ul>\n<li>tax_entry_methodがexclusive (外税)の場合</li>\n<ul>\n<li>amount: 消費税抜きの金額</li>\n<li>vat: 消費税の金額</li>\n</ul>\n<li>tax_entry_methodがinclusive (内税)の場合</li>\n<ul>\n<li>amount: 消費税込みの金額</li>\n<li>vat: 消費税の金額</li>\n</ul>\n</ul>\n',
              examples: [108000],
            }),
            vat: Type.Integer({ description: '消費税額', examples: [8000] }),
            reduced_vat: Type.Boolean({
              description: '軽減税率税区分（true: 対象、false: 対象外）',
              examples: [true],
            }),
            description: Type.Union([
              Type.String({ description: '備考', examples: ['備考'] }),
              Type.Null(),
            ]),
            account_item_id: Type.Union([
              Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
              Type.Null(),
            ]),
            account_item_name: Type.Union([
              Type.String({ description: '勘定科目名', examples: ['売上'] }),
              Type.Null(),
            ]),
            tax_code: Type.Union([
              Type.Integer({ description: '税区分コード', examples: [1] }),
              Type.Null(),
            ]),
            item_id: Type.Union([
              Type.Integer({ minimum: 1, description: '品目ID', examples: [1] }),
              Type.Null(),
            ]),
            item_name: Type.Union([
              Type.String({ description: '品目', examples: ['freee会計'] }),
              Type.Null(),
            ]),
            section_id: Type.Union([
              Type.Integer({ minimum: 1, description: '部門ID', examples: [1] }),
              Type.Null(),
            ]),
            section_name: Type.Union([
              Type.String({ description: '部門', examples: ['開発部'] }),
              Type.Null(),
            ]),
            tag_ids: Type.Array(
              Type.Integer({ minimum: 1, description: 'メモタグID', examples: [1] }),
            ),
            tag_names: Type.Array(Type.String({ description: 'メモタグ', examples: ['メモタグ'] })),
            segment_1_tag_id: Type.Optional(
              Type.Union([
                Type.Integer({ minimum: 1, description: 'セグメント１タグID', examples: [1] }),
                Type.Null(),
              ]),
            ),
            segment_1_tag_name: Type.Optional(
              Type.Union([
                Type.String({ description: 'セグメント１タグ名', examples: ['セグメント１'] }),
                Type.Null(),
              ]),
            ),
            segment_2_tag_id: Type.Optional(
              Type.Union([
                Type.Integer({ minimum: 1, description: 'セグメント２タグID', examples: [1] }),
                Type.Null(),
              ]),
            ),
            segment_2_tag_name: Type.Optional(
              Type.Union([
                Type.String({ description: 'セグメント２タグ名', examples: ['セグメント２'] }),
                Type.Null(),
              ]),
            ),
            segment_3_tag_id: Type.Optional(
              Type.Union([
                Type.Integer({ minimum: 1, description: 'セグメント３タグID', examples: [1] }),
                Type.Null(),
              ]),
            ),
            segment_3_tag_name: Type.Optional(
              Type.Union([
                Type.String({ description: 'セグメント３タグ名', examples: ['セグメント３'] }),
                Type.Null(),
              ]),
            ),
          }),
          { description: '見積内容' },
        ),
        total_amount_per_vat_rate: Type.Object({
          vat_5: Type.Integer({
            maximum: 9223372036854776000,
            description: '税率5%の税込み金額合計',
            examples: [0],
          }),
          vat_8: Type.Integer({
            maximum: 9223372036854776000,
            description: '税率8%の税込み金額合計',
            examples: [108000],
          }),
          reduced_vat_8: Type.Integer({
            maximum: 9223372036854776000,
            description: '軽減税率8%の税込み金額合計',
            examples: [0],
          }),
          vat_10: Type.Integer({
            maximum: 9223372036854776000,
            description: '税率10%の税込み金額合計',
            examples: [0],
          }),
        }),
      }),
    ),
  },
  { ref: 'quotationIndexResponse' },
)

export type QuotationIndexResponse = Static<typeof QuotationIndexResponseSchema>

export const QuotationResponseSchema = Type.Object(
  {
    quotation: Type.Object({
      id: Type.Integer({ minimum: 1, description: '見積書ID', examples: [101] }),
      company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
      issue_date: Type.String({ description: '見積日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
      partner_id: Type.Union([
        Type.Integer({ minimum: 1, description: '取引先ID', examples: [201] }),
        Type.Null(),
      ]),
      partner_code: Type.Union([
        Type.String({
          description: '取引先コード（事業所で取引先コードの利用設定が有効な場合のみ値が入ります）',
          examples: ['code001'],
        }),
        Type.Null(),
      ]),
      quotation_number: Type.String({ description: '見積書番号', examples: ['A001'] }),
      title: Type.Union([
        Type.String({ description: 'タイトル', examples: ['見積書'] }),
        Type.Null(),
      ]),
      total_amount: Type.Integer({ description: '合計金額', examples: [108000] }),
      total_vat: Type.Integer({ description: '消費税', examples: [8000] }),
      sub_total: Type.Integer({ description: '小計', examples: [100000] }),
      description: Type.Union([
        Type.String({ description: '概要', examples: ['８月分見積書'] }),
        Type.Null(),
      ]),
      quotation_status: Type.Union([Type.Literal('unsubmitted'), Type.Literal('submitted')], {
        description: '見積書ステータス  (unsubmitted: 送付待ち, submitted: 送付済み)',
      }),
      web_published_at: Type.Union([
        Type.String({ description: 'Web共有日時(最新)', examples: ['2019-12-17T19:00:00+09:00'] }),
        Type.Null(),
      ]),
      web_downloaded_at: Type.Union([
        Type.String({
          description: 'Web共有ダウンロード日時(最新)',
          examples: ['2019-12-17T19:00:00+09:00'],
        }),
        Type.Null(),
      ]),
      web_confirmed_at: Type.Union([
        Type.String({
          description: 'Web共有取引先確認日時(最新)',
          examples: ['2019-12-17T19:00:00+09:00'],
        }),
        Type.Null(),
      ]),
      mail_sent_at: Type.Union([
        Type.String({
          description: 'メール送信日時(最新)',
          examples: ['2019-12-17T19:00:00+09:00'],
        }),
        Type.Null(),
      ]),
      partner_name: Type.Union([
        Type.String({ description: '取引先名', examples: ['freeeパートナー'] }),
        Type.Null(),
      ]),
      partner_display_name: Type.Union([
        Type.String({
          description: '見積書に表示する取引先名',
          examples: ['株式会社freeeパートナー'],
        }),
        Type.Null(),
      ]),
      partner_title: Type.Union([
        Type.String({ description: '敬称（御中、様、(空白)の3つから選択）', examples: ['御中'] }),
        Type.Null(),
      ]),
      partner_zipcode: Type.Union([
        Type.String({ description: '郵便番号', examples: ['000-0000'] }),
        Type.Null(),
      ]),
      partner_prefecture_code: Type.Union([
        Type.Integer({
          minimum: -1,
          maximum: 46,
          description:
            '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
          examples: [4],
        }),
        Type.Null(),
      ]),
      partner_prefecture_name: Type.Union([
        Type.String({ description: '都道府県', examples: ['秋田県'] }),
        Type.Null(),
      ]),
      partner_address1: Type.Union([
        Type.String({ description: '市区町村・番地', examples: ['湯沢市'] }),
        Type.Null(),
      ]),
      partner_address2: Type.Union([
        Type.String({ description: '建物名・部屋番号など', examples: ['Aビル'] }),
        Type.Null(),
      ]),
      partner_contact_info: Type.Union([
        Type.String({ description: '取引先担当者名', examples: ['営業担当'] }),
        Type.Null(),
      ]),
      company_name: Type.String({ description: '事業所名', examples: ['freee株式会社'] }),
      company_zipcode: Type.Union([
        Type.String({ description: '郵便番号', examples: ['000-0000'] }),
        Type.Null(),
      ]),
      company_prefecture_code: Type.Union([
        Type.Integer({
          minimum: -1,
          maximum: 46,
          description:
            '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
          examples: [12],
        }),
        Type.Null(),
      ]),
      company_prefecture_name: Type.Union([
        Type.String({ description: '都道府県', examples: ['東京都'] }),
        Type.Null(),
      ]),
      company_address1: Type.Union([
        Type.String({ description: '市区町村・番地', examples: ['ＸＸ区ＸＸ１−１−１'] }),
        Type.Null(),
      ]),
      company_address2: Type.Union([
        Type.String({ description: '建物名・部屋番号など', examples: ['ビル1F'] }),
        Type.Null(),
      ]),
      company_contact_info: Type.Union([
        Type.String({ description: '事業所担当者名', examples: ['法人営業担当'] }),
        Type.Null(),
      ]),
      message: Type.Union([
        Type.String({
          description: 'メッセージ',
          examples: ['下記の通り御見積もり申し上げます。'],
        }),
        Type.Null(),
      ]),
      notes: Type.Union([
        Type.String({ description: '備考', examples: ['毎度お世話になっております。'] }),
        Type.Null(),
      ]),
      quotation_layout: Type.Union(
        [
          Type.Literal('default_classic'),
          Type.Literal('standard_classic'),
          Type.Literal('envelope_classic'),
          Type.Literal('default_modern'),
          Type.Literal('standard_modern'),
          Type.Literal('envelope_modern'),
        ],
        {
          description:
            '見積書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
          examples: ['default_classic'],
        },
      ),
      tax_entry_method: Type.Union(
        [Type.Literal(''), Type.Literal('inclusive'), Type.Literal('exclusive')],
        {
          description: '見積書の消費税計算方法(inclusive: 内税, exclusive: 外税)',
          examples: ['exclusive'],
        },
      ),
      quotation_contents: Type.Array(
        Type.Object({
          id: Type.Integer({ minimum: 1, description: '見積内容ID', examples: [1] }),
          order: Type.Integer({ description: '順序', examples: [1] }),
          type: Type.Union(
            [Type.Literal('normal'), Type.Literal('discount'), Type.Literal('text')],
            { description: '行の種類', examples: ['normal'] },
          ),
          qty: Type.Number({ description: '数量', examples: [1] }),
          unit: Type.Union([Type.String({ description: '単位', examples: ['個'] }), Type.Null()]),
          unit_price: Type.Number({ description: '単価', examples: [1] }),
          amount: Type.Integer({
            description:
              '内税/外税の判別とamountの税込み、税抜きについて\n<ul>\n<li>tax_entry_methodがexclusive (外税)の場合</li>\n<ul>\n<li>amount: 消費税抜きの金額</li>\n<li>vat: 消費税の金額</li>\n</ul>\n<li>tax_entry_methodがinclusive (内税)の場合</li>\n<ul>\n<li>amount: 消費税込みの金額</li>\n<li>vat: 消費税の金額</li>\n</ul>\n</ul>\n',
            examples: [108000],
          }),
          vat: Type.Integer({ description: '消費税額', examples: [8000] }),
          reduced_vat: Type.Boolean({
            description: '軽減税率税区分（true: 対象、false: 対象外）',
            examples: [true],
          }),
          description: Type.Union([
            Type.String({ description: '備考', examples: ['備考'] }),
            Type.Null(),
          ]),
          account_item_id: Type.Union([
            Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
            Type.Null(),
          ]),
          account_item_name: Type.Union([
            Type.String({ description: '勘定科目名', examples: ['売上'] }),
            Type.Null(),
          ]),
          tax_code: Type.Union([
            Type.Integer({ description: '税区分コード', examples: [1] }),
            Type.Null(),
          ]),
          item_id: Type.Union([
            Type.Integer({ minimum: 1, description: '品目ID', examples: [1] }),
            Type.Null(),
          ]),
          item_name: Type.Union([
            Type.String({ description: '品目', examples: ['freee会計'] }),
            Type.Null(),
          ]),
          section_id: Type.Union([
            Type.Integer({ minimum: 1, description: '部門ID', examples: [1] }),
            Type.Null(),
          ]),
          section_name: Type.Union([
            Type.String({ description: '部門', examples: ['開発部'] }),
            Type.Null(),
          ]),
          tag_ids: Type.Array(
            Type.Integer({ minimum: 1, description: 'メモタグID', examples: [1] }),
          ),
          tag_names: Type.Array(Type.String({ description: 'メモタグ', examples: ['メモタグ'] })),
          segment_1_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: 'セグメント１タグID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          segment_1_tag_name: Type.Optional(
            Type.Union([
              Type.String({ description: 'セグメント１タグ名', examples: ['セグメント１'] }),
              Type.Null(),
            ]),
          ),
          segment_2_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: 'セグメント２タグID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          segment_2_tag_name: Type.Optional(
            Type.Union([
              Type.String({ description: 'セグメント２タグ名', examples: ['セグメント２'] }),
              Type.Null(),
            ]),
          ),
          segment_3_tag_id: Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 1, description: 'セグメント３タグID', examples: [1] }),
              Type.Null(),
            ]),
          ),
          segment_3_tag_name: Type.Optional(
            Type.Union([
              Type.String({ description: 'セグメント３タグ名', examples: ['セグメント３'] }),
              Type.Null(),
            ]),
          ),
        }),
        { description: '見積内容' },
      ),
      total_amount_per_vat_rate: Type.Object({
        vat_5: Type.Integer({
          maximum: 9223372036854776000,
          description: '税率5%の税込み金額合計',
          examples: [0],
        }),
        vat_8: Type.Integer({
          maximum: 9223372036854776000,
          description: '税率8%の税込み金額合計',
          examples: [108000],
        }),
        reduced_vat_8: Type.Integer({
          maximum: 9223372036854776000,
          description: '軽減税率8%の税込み金額合計',
          examples: [0],
        }),
        vat_10: Type.Integer({
          maximum: 9223372036854776000,
          description: '税率10%の税込み金額合計',
          examples: [0],
        }),
      }),
      related_invoice_id: Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            '関連する請求書ID<br>\n下記で作成したものが該当します。\n\n<a href="https://support.freee.co.jp/hc/ja/articles/203318410#1-2" target="_blank">見積書・納品書を納品書・請求書に変換する</a><br>\n<a href="https://support.freee.co.jp/hc/ja/articles/209076226" target="_blank">複数の見積書・納品書から合算請求書を作成する</a><br>\n',
          examples: [1],
        }),
        Type.Null(),
      ]),
      related_quotation_ids: Type.Array(
        Type.Integer({ minimum: 1, description: '関連する見積書ID', examples: [3] }),
        {
          description:
            '関連する見積書ID(配列)<br>\n下記で作成したものが該当します。\n\n<a href="https://support.freee.co.jp/hc/ja/articles/203318410#1-2" target="_blank">見積書・納品書を納品書・請求書に変換する</a><br>\n<a href="https://support.freee.co.jp/hc/ja/articles/209076226" target="_blank">複数の見積書・納品書から合算請求書を作成する</a><br>\n',
          examples: [[1]],
        },
      ),
    }),
  },
  { ref: 'quotationResponse' },
)

export type QuotationResponse = Static<typeof QuotationResponseSchema>

export const QuotationCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ description: '事業所ID', examples: [1] }),
    issue_date: Type.Optional(
      Type.String({ description: '見積日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    ),
    partner_id: Type.Optional(
      Type.Union([Type.Integer({ description: '取引先ID', examples: [201] }), Type.Null()]),
    ),
    partner_code: Type.Optional(
      Type.Union([
        Type.String({ description: '取引先コード', examples: ['code001'] }),
        Type.Null(),
      ]),
    ),
    quotation_number: Type.Optional(
      Type.String({ description: '見積書番号 (デフォルト: 自動採番されます)', examples: ['A001'] }),
    ),
    title: Type.Optional(
      Type.String({ description: 'タイトル (デフォルト: 見積書)', examples: ['見積書'] }),
    ),
    description: Type.Optional(Type.String({ description: '概要', examples: ['８月分見積書'] })),
    quotation_status: Type.Optional(
      Type.Union([Type.Literal('unsubmitted'), Type.Literal('submitted')], {
        description:
          '見積書ステータス  (unsubmitted: 送付待ち, submitted: 送付済み) (請求書承認ワークフローを利用している場合、unsubmitted を指定すると、下書きの見積書が作成されます)',
      }),
    ),
    partner_display_name: Type.String({
      description: '見積書に表示する取引先名',
      examples: ['freeeパートナー株式会社'],
    }),
    partner_title: Type.String({
      description: '敬称（御中、様、(空白)の3つから選択）',
      examples: ['御中'],
    }),
    partner_contact_info: Type.Optional(
      Type.Union([
        Type.String({ description: '取引先担当者名', examples: ['営業担当'] }),
        Type.Null(),
      ]),
    ),
    partner_zipcode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '取引先郵便番号 (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
          examples: ['012-0009'],
        }),
        Type.Null(),
      ]),
    ),
    partner_prefecture_code: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 46,
          description:
            '取引先都道府県コード（0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄) (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
          examples: [4],
        }),
        Type.Null(),
      ]),
    ),
    partner_address1: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '取引先市区町村・番地 (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
          examples: ['湯沢市'],
        }),
        Type.Null(),
      ]),
    ),
    partner_address2: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '取引先建物名・部屋番号など (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
          examples: ['Aビル'],
        }),
        Type.Null(),
      ]),
    ),
    company_name: Type.Optional(
      Type.String({
        description: '事業所名 (デフォルトは事業所設定情報が補完されます)',
        examples: ['freee株式会社'],
      }),
    ),
    company_zipcode: Type.Optional(
      Type.String({
        description: '郵便番号 (デフォルトは事業所設定情報が補完されます)',
        examples: ['000-0000'],
      }),
    ),
    company_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 46,
        description:
          '都道府県コード（0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄) (デフォルトは事業所設定情報が補完されます)',
        examples: [12],
      }),
    ),
    company_address1: Type.Optional(
      Type.String({
        description: '市区町村・番地 (デフォルトは事業所設定情報が補完されます)',
        examples: ['ＸＸ区ＹＹ１−１−１'],
      }),
    ),
    company_address2: Type.Optional(
      Type.String({
        description: '建物名・部屋番号など (デフォルトは事業所設定情報が補完されます)',
        examples: ['ビル1F'],
      }),
    ),
    company_contact_info: Type.Optional(
      Type.String({
        description: '事業所担当者名 (デフォルトは見積書テンプレート情報が補完されます)',
        examples: ['法人営業担当'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'メッセージ (デフォルト: 下記の通り御見積申し上げます。)',
        examples: ['下記の通り御見積申し上げます。'],
      }),
    ),
    notes: Type.Optional(
      Type.String({ description: '備考', examples: ['毎度ありがとうございます'] }),
    ),
    quotation_layout: Type.Optional(
      Type.Union(
        [
          Type.Literal('default_classic'),
          Type.Literal('standard_classic'),
          Type.Literal('envelope_classic'),
          Type.Literal('default_modern'),
          Type.Literal('standard_modern'),
          Type.Literal('envelope_modern'),
        ],
        {
          description:
            '見積書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
          examples: ['default_classic'],
        },
      ),
    ),
    tax_entry_method: Type.Optional(
      Type.Union([Type.Literal('inclusive'), Type.Literal('exclusive')], {
        description:
          '見積書の消費税計算方法(inclusive: 内税表示, exclusive: 外税表示 (デフォルト))',
        examples: ['exclusive'],
      }),
    ),
    quotation_contents: Type.Optional(
      Type.Array(
        Type.Object({
          order: Type.Integer({
            minimum: 0,
            maximum: 2147483647,
            description: '順序',
            examples: [0],
          }),
          type: Type.Union(
            [Type.Literal('normal'), Type.Literal('discount'), Type.Literal('text')],
            {
              description:
                '行の種類\n<ul>\n<li>normal、discountを指定する場合、account_item_id,tax_codeとunit_priceが必須となります。</li>\n<li>normalを指定した場合、qtyが必須となります。</li>\n</ul>',
              examples: ['normal'],
            },
          ),
          qty: Type.Optional(
            Type.Number({ minimum: 0, maximum: 99999999, description: '数量', examples: [1] }),
          ),
          unit: Type.Optional(Type.String({ description: '単位', examples: ['個'] })),
          unit_price: Type.Optional(
            Type.Number({
              minimum: -999999999999,
              maximum: 999999999999,
              description:
                '単価 (tax_entry_method: inclusiveの場合は税込価格、tax_entry_method: exclusiveの場合は税抜価格となります)',
              examples: [1],
            }),
          ),
          vat: Type.Optional(
            Type.Union([Type.Integer({ description: '消費税額', examples: [8000] }), Type.Null()]),
          ),
          description: Type.Optional(Type.String({ description: '備考', examples: ['備考'] })),
          account_item_id: Type.Optional(
            Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
          ),
          tax_code: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 2147483647,
              description: '税区分コード',
              examples: [1],
            }),
          ),
          item_id: Type.Optional(
            Type.Integer({ minimum: 1, description: '品目ID', examples: [1] }),
          ),
          section_id: Type.Optional(
            Type.Integer({ minimum: 1, description: '部門ID', examples: [1] }),
          ),
          tag_ids: Type.Optional(
            Type.Array(Type.Integer({ minimum: 1, description: 'メモタグID', examples: [1] })),
          ),
          segment_1_tag_id: Type.Optional(
            Type.Integer({ minimum: 1, description: 'セグメント１タグID', examples: [1] }),
          ),
          segment_2_tag_id: Type.Optional(
            Type.Integer({ minimum: 1, description: 'セグメント２タグID', examples: [1] }),
          ),
          segment_3_tag_id: Type.Optional(
            Type.Integer({ minimum: 1, description: 'セグメント３タグID', examples: [1] }),
          ),
        }),
        { description: '見積内容' },
      ),
    ),
  },
  { ref: 'quotationCreateParams' },
)

export type QuotationCreateParams = Static<typeof QuotationCreateParamsSchema>

export const QuotationUpdateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
    issue_date: Type.Optional(
      Type.String({ description: '見積日 (yyyy-mm-dd)', examples: ['2019-12-17'] }),
    ),
    partner_id: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 1, description: '取引先ID', examples: [201] }),
        Type.Null(),
      ]),
    ),
    partner_code: Type.Optional(
      Type.Union([
        Type.String({ description: '取引先コード', examples: ['code001'] }),
        Type.Null(),
      ]),
    ),
    quotation_number: Type.Optional(
      Type.String({ description: '見積書番号 (デフォルト: 自動採番されます)', examples: ['A001'] }),
    ),
    title: Type.Optional(
      Type.String({ description: 'タイトル (デフォルト: 見積書)', examples: ['見積書'] }),
    ),
    description: Type.Optional(Type.String({ description: '概要', examples: ['８月分見積書'] })),
    quotation_status: Type.Optional(
      Type.Union([Type.Literal('unsubmitted'), Type.Literal('submitted')], {
        description:
          '見積書ステータス  (unsubmitted: 送付待ち, submitted: 送付済み) (請求書承認ワークフローを利用している場合、unsubmitted を指定すると、下書きの見積書が作成されます)',
      }),
    ),
    partner_display_name: Type.String({
      description: '見積書に表示する取引先名',
      examples: ['freeeパートナー株式会社'],
    }),
    partner_title: Type.String({
      description: '敬称（御中、様、(空白)の3つから選択）',
      examples: ['御中'],
    }),
    partner_contact_info: Type.Optional(
      Type.Union([
        Type.String({ description: '取引先担当者名', examples: ['営業担当'] }),
        Type.Null(),
      ]),
    ),
    partner_zipcode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '取引先郵便番号 (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
          examples: ['012-0009'],
        }),
        Type.Null(),
      ]),
    ),
    partner_prefecture_code: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 46,
          description:
            '取引先都道府県コード（0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄) (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
          examples: [4],
        }),
        Type.Null(),
      ]),
    ),
    partner_address1: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '取引先市区町村・番地 (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
          examples: ['湯沢市'],
        }),
        Type.Null(),
      ]),
    ),
    partner_address2: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '取引先建物名・部屋番号など (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
          examples: ['Aビル'],
        }),
        Type.Null(),
      ]),
    ),
    company_name: Type.Optional(
      Type.String({
        description: '事業所名 (デフォルトは事業所設定情報が補完されます)',
        examples: ['freee株式会社'],
      }),
    ),
    company_zipcode: Type.Optional(
      Type.String({
        description: '郵便番号 (デフォルトは事業所設定情報が補完されます)',
        examples: ['000-0000'],
      }),
    ),
    company_prefecture_code: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 46,
        description:
          '都道府県コード（0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄) (デフォルトは事業所設定情報が補完されます)',
        examples: [12],
      }),
    ),
    company_address1: Type.Optional(
      Type.String({
        description: '市区町村・番地 (デフォルトは事業所設定情報が補完されます)',
        examples: ['ＸＸ区ＹＹ１−１−１'],
      }),
    ),
    company_address2: Type.Optional(
      Type.String({
        description: '建物名・部屋番号など (デフォルトは事業所設定情報が補完されます)',
        examples: ['ビル1F'],
      }),
    ),
    company_contact_info: Type.Optional(
      Type.String({
        description: '事業所担当者名 (デフォルトは見積書テンプレート情報が補完されます)',
        examples: ['法人営業担当'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'メッセージ (デフォルト: 下記の通り御見積申し上げます。)',
        examples: ['下記の通り御見積申し上げます。'],
      }),
    ),
    notes: Type.Optional(
      Type.String({ description: '備考', examples: ['毎度ありがとうございます'] }),
    ),
    quotation_layout: Type.Optional(
      Type.Union(
        [
          Type.Literal('default_classic'),
          Type.Literal('standard_classic'),
          Type.Literal('envelope_classic'),
          Type.Literal('default_modern'),
          Type.Literal('standard_modern'),
          Type.Literal('envelope_modern'),
        ],
        {
          description:
            '見積書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
          examples: ['default_classic'],
        },
      ),
    ),
    tax_entry_method: Type.Optional(
      Type.Union([Type.Literal('inclusive'), Type.Literal('exclusive')], {
        description:
          '見積書の消費税計算方法(inclusive: 内税表示, exclusive: 外税表示 (デフォルト))',
        examples: ['exclusive'],
      }),
    ),
    quotation_contents: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.Integer({ minimum: 1, description: '見積内容ID', examples: [1] })),
          order: Type.Integer({
            minimum: 0,
            maximum: 2147483647,
            description: '順序',
            examples: [0],
          }),
          type: Type.Union(
            [Type.Literal('normal'), Type.Literal('discount'), Type.Literal('text')],
            {
              description:
                '行の種類\n<ul>\n<li>normal、discountを指定する場合、account_item_id,tax_codeとunit_priceが必須となります。</li>\n<li>normalを指定した場合、qtyが必須となります。</li>\n</ul>',
              examples: ['normal'],
            },
          ),
          qty: Type.Optional(
            Type.Number({ minimum: 0, maximum: 99999999, description: '数量', examples: [1] }),
          ),
          unit: Type.Optional(Type.String({ description: '単位', examples: ['個'] })),
          unit_price: Type.Optional(
            Type.Number({
              minimum: -999999999999,
              maximum: 999999999999,
              description:
                '単価 (tax_entry_method: inclusiveの場合は税込価格、tax_entry_method: exclusiveの場合は税抜価格となります)',
              examples: [1],
            }),
          ),
          vat: Type.Optional(
            Type.Union([Type.Integer({ description: '消費税額', examples: [8000] }), Type.Null()]),
          ),
          description: Type.Optional(Type.String({ description: '備考', examples: ['備考'] })),
          account_item_id: Type.Optional(
            Type.Integer({ minimum: 1, description: '勘定科目ID', examples: [1] }),
          ),
          tax_code: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 2147483647,
              description: '税区分コード',
              examples: [1],
            }),
          ),
          item_id: Type.Optional(
            Type.Integer({ minimum: 1, description: '品目ID', examples: [1] }),
          ),
          section_id: Type.Optional(
            Type.Integer({ minimum: 1, description: '部門ID', examples: [1] }),
          ),
          tag_ids: Type.Optional(
            Type.Array(Type.Integer({ minimum: 1, description: 'メモタグID', examples: [1] })),
          ),
          segment_1_tag_id: Type.Optional(
            Type.Integer({ minimum: 1, description: 'セグメント１タグID', examples: [1] }),
          ),
          segment_2_tag_id: Type.Optional(
            Type.Integer({ minimum: 1, description: 'セグメント２タグID', examples: [1] }),
          ),
          segment_3_tag_id: Type.Optional(
            Type.Integer({ minimum: 1, description: 'セグメント３タグID', examples: [1] }),
          ),
        }),
        { description: '見積内容' },
      ),
    ),
  },
  { ref: 'quotationUpdateParams' },
)

export type QuotationUpdateParams = Static<typeof QuotationUpdateParamsSchema>

export const FixedAssetResponseSchema = Type.Object(
  {
    fixed_assets: Type.Array(
      Type.Object({
        company_id: Type.Integer({ minimum: 1, description: '事業所ID', examples: [1] }),
        id: Type.Integer({ minimum: 1, description: '固定資産ID', examples: [1] }),
        name: Type.String({ description: '固定資産名', examples: ['pc'] }),
        management_number: Type.Union([
          Type.String({
            description:
              '管理番号。事業所内で固定資産を識別するためにユーザーが任意に付与する番号です（未設定の場合はnull）',
            examples: ['pc-0001'],
          }),
          Type.Null(),
        ]),
        account_item_id: Type.Integer({
          minimum: 1,
          description: '勘定科目ID。固定資産の取得を計上している勘定科目です',
          examples: [22],
        }),
        section_id: Type.Union([
          Type.Integer({ minimum: 1, description: '部門ID（未設定の場合はnull）', examples: [1] }),
          Type.Null(),
        ]),
        item_id: Type.Union([
          Type.Integer({ minimum: 1, description: '品目ID（未設定の場合はnull）', examples: [1] }),
          Type.Null(),
        ]),
        depreciation_method: Type.Union(
          [
            Type.Literal('small_sum_method'),
            Type.Literal('lump_sum_method'),
            Type.Literal('straight_line_method'),
            Type.Literal('multiple_method'),
            Type.Literal('old_multiple_method'),
            Type.Literal('old_straight_line_method'),
            Type.Literal('non_depreciate_method'),
            Type.Literal('voluntary_method'),
            Type.Literal('immediate_method'),
            Type.Literal('equal_method'),
          ],
          {
            description:
              '償却方法 (少額償却: small_sum_method, 一括償却: lump_sum_method, 定額法: straight_line_method, 定率法: multiple_method, 旧定率法: old_multiple_method, 旧定額法: old_straight_line_method, 償却なし: non_depreciate_method, 任意償却: voluntary_method, 即時償却: immediate_method, 均等償却: equal_method)',
            examples: ['straight_line_method'],
          },
        ),
        depreciation_account_item_id: Type.Integer({
          minimum: 0,
          description: '減価償却費の計上に使う勘定科目ID（未設定の場合は0）',
          examples: [99],
        }),
        prefecture_code: Type.Union([
          Type.Integer({
            minimum: 0,
            maximum: 46,
            description:
              '償却資産税の申告先の都道府県コード（未設定の場合はnull）。0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
            examples: [4],
          }),
          Type.Null(),
        ]),
        city_name: Type.Union([
          Type.String({
            description: '償却資産税の申告先市区町村（未設定の場合はnull）',
            examples: ['港区'],
          }),
          Type.Null(),
        ]),
        depreciation_amount: Type.Integer({
          description: '本年分の償却費合計（円）。普通償却額と特別償却費の合計です',
          examples: [18533],
        }),
        acquisition_cost: Type.Integer({ description: '取得価額（円）', examples: [150000] }),
        opening_balance: Type.Integer({
          description: '期首残高（円）。取得日が指定した会計期間に含まれる場合は0になります',
          examples: [92000],
        }),
        undepreciated_balance: Type.Union([
          Type.Integer({
            description: '未償却残高（円）。土地など償却しない固定資産の場合はnullになります',
            examples: [46000],
          }),
          Type.Null(),
        ]),
        opening_accumulated_depreciation: Type.Integer({
          description: '期首減価償却累計額（円）',
          examples: [100000],
        }),
        closing_accumulated_depreciation: Type.Integer({
          description: '期末減価償却累計額（円）',
          examples: [46000],
        }),
        life_years: Type.Union([
          Type.Integer({ description: '耐用年数（年）（未設定の場合はnull）', examples: [5] }),
          Type.Null(),
        ]),
        acquisition_date: Type.String({
          format: 'date',
          description: '取得日 (yyyy-mm-dd)',
          examples: ['2021-07-13'],
        }),
        created_at: Type.String({
          description: '固定資産をfreeeに登録した日時（ISO8601形式）',
          examples: ['2021-07-15T18:30:24+09:00'],
        }),
        depreciation_status: Type.Union(
          [
            Type.Literal('sold'),
            Type.Literal('retired'),
            Type.Literal('depreciated'),
            Type.Literal('depreciation'),
            Type.Literal('non_depreciation'),
          ],
          {
            description:
              '固定資産の状態 (売却済: sold, 除却済: retired, 償却済: depreciated, 償却中: depreciation, 償却なし: non_depreciation)',
            examples: ['depreciation'],
          },
        ),
        retire_date: Type.Union([
          Type.String({
            format: 'date',
            description: '除却日、もしくは売却日 (yyyy-mm-dd)。除却・売却されていない場合はnull',
            examples: ['2022-03-24'],
          }),
          Type.Null(),
        ]),
      }),
      {
        description:
          '固定資産の一覧（固定資産IDの昇順）。指定した会計期間に償却データが存在する固定資産のみが含まれます',
      },
    ),
    fiscal_year: Type.Object(
      {
        start_date: Type.String({
          description: '会計期間の開始日 (yyyy-mm-dd)',
          examples: ['2022-01-01'],
        }),
        end_date: Type.String({
          description: '会計期間の終了日 (yyyy-mm-dd)',
          examples: ['2022-12-31'],
        }),
      },
      {
        description:
          'target_dateで指定した日付が含まれる会計期間。fixed_assetsの償却費や残高はこの会計期間で集計されています',
      },
    ),
    up_to_date: Type.Boolean({
      description:
        '集計結果が最新かどうか。falseの場合は残高の集計が完了していないため、時間を空けて再度取得してください',
      examples: [true],
    }),
    up_to_date_reasons: Type.Array(
      Type.Object({
        code: Type.Union(
          [Type.Literal('depreciation_creating'), Type.Literal('depreciation_create_error')],
          {
            description:
              '要因コード (償却の作成処理が実行中: depreciation_creating, 償却の作成処理がエラー終了: depreciation_create_error)',
            examples: ['depreciation_creating'],
          },
        ),
        message: Type.String({
          description: '集計が最新でない理由の説明',
          examples: [
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。',
          ],
        }),
      }),
      {
        description:
          '集計が最新でない場合（up_to_dateがfalseの場合）の要因情報。最新の場合は空配列になります',
      },
    ),
  },
  { ref: 'fixedAssetResponse' },
)

export type FixedAssetResponse = Static<typeof FixedAssetResponseSchema>

export const GeneralLedgersResponseSchema = Type.Object(
  {
    general_ledgers: Type.Array(
      Type.Object({
        account_item_id: Type.Optional(Type.Integer({ description: '勘定科目ID', examples: [1] })),
        account_item_name: Type.Optional(
          Type.String({ description: '勘定科目名', examples: ['売掛金'] }),
        ),
        total_amount: Type.Optional(Type.Integer({ description: '発生額累計', examples: [100] })),
        final_balance: Type.Optional(Type.Integer({ description: '残高', examples: [100] })),
        debit_amount: Type.Optional(
          Type.Integer({ description: '借方発生額累計', examples: [100] }),
        ),
        credit_amount: Type.Optional(
          Type.Integer({ description: '貸方発生額累計', examples: [100] }),
        ),
      }),
    ),
  },
  { ref: 'generalLedgersResponse' },
)

export type GeneralLedgersResponse = Static<typeof GeneralLedgersResponseSchema>

export const AccountGroupCreateParamsSchema = Type.Object(
  {
    company_id: Type.Integer({ description: '事業所ID', examples: [1] }),
    name: Type.String({
      maxLength: 20,
      description:
        '決算書表示名 (20文字以内)。同一年度内で一意である必要があります。末尾に半角スペースは指定できません。',
      examples: ['新しい決算書表示名'],
    }),
    account_category_id: Type.Integer({
      description:
        '勘定科目カテゴリーID。決算書表示名を配下に作成できる勘定科目カテゴリーのみ指定できます。指定可能な値はSelectablesフォーム用選択項目情報エンドポイント(account_groups.account_category_id)で取得可能です。指定できないIDの場合は400エラーになります。',
      examples: [1],
    }),
    index: Type.Optional(
      Type.Integer({
        description:
          '表示順 (同一勘定科目カテゴリー内の挿入位置、0始まり)。指定した位置に挿入され、同一勘定科目カテゴリー内の他の決算書表示名の表示順は自動で振り直されます。未指定の場合や既存の決算書表示名の数を超える値を指定した場合は末尾に追加されます。',
        examples: [1],
      }),
    ),
  },
  { ref: 'accountGroupCreateParams' },
)

export type AccountGroupCreateParams = Static<typeof AccountGroupCreateParamsSchema>

export const AccountGroupCreateResponseSchema = Type.Object(
  {
    account_group: Type.Object(
      {
        company_id: Type.Integer({ description: '事業所ID', examples: [1] }),
        id: Type.Integer({ description: '決算書表示名(小カテゴリー)ID', examples: [1] }),
        name: Type.String({ description: '決算書表示名', examples: ['新しい決算書表示名'] }),
        account_structure_id: Type.Integer({ description: '年度ID', examples: [1] }),
        account_category_id: Type.Integer({ description: '勘定科目カテゴリーID', examples: [1] }),
        index: Type.Integer({
          description: '表示順 (同一勘定科目カテゴリー内、0始まり)',
          examples: [1],
        }),
      },
      { description: '作成された決算書表示名（小カテゴリー）' },
    ),
  },
  { ref: 'accountGroupCreateResponse' },
)

export type AccountGroupCreateResponse = Static<typeof AccountGroupCreateResponseSchema>

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.secure.freee.co.jp/public_api/authorize',
      tokenUrl: 'https://accounts.secure.freee.co.jp/public_api/token',
      scopes: { write: 'データの書き込み', read: 'データの読み取り' },
    },
  },
}
