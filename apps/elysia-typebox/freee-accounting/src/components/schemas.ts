import { t } from 'elysia'

export const PaymentParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  date: t.String({ example: '2019-12-17', description: '支払日 (yyyy-mm-dd)' }),
  from_walletable_type: t.UnionEnum(
    ['bank_account', 'credit_card', 'wallet', 'private_account_item'],
    {
      example: 'bank_account',
      description:
        '口座区分 (銀行口座: bank_account, クレジットカード: credit_card, 現金: wallet, プライベート資金: private_account_item)',
      default: undefined,
    },
  ),
  from_walletable_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '口座ID（from_walletable_typeがprivate_account_itemの場合は勘定科目ID）',
  }),
  amount: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9223372036854776000,
    example: 10000,
    description: '支払金額（円）',
  }),
})

export const DealCreateParamsSchema = t.Object({
  issue_date: t.String({ example: '2019-12-17', description: '発生日 (yyyy-mm-dd)' }),
  type: t.UnionEnum(['income', 'expense'], {
    example: 'income',
    description: '収支区分 (収入: income, 支出: expense)',
    default: undefined,
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  due_date: t.Optional(t.String({ example: '2019-12-17', description: '支払期日(yyyy-mm-dd)' })),
  partner_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '取引先ID。partner_codeと同時に指定することはできません。',
    }),
  ),
  partner_code: t.Optional(
    t.String({
      example: 'code001',
      description:
        '取引先コード。利用するには事業所の設定で取引先コードの利用を有効にする必要があります。partner_idと同時に指定することはできません。',
    }),
  ),
  ref_number: t.Optional(t.String({ example: '1', description: '管理番号' })),
  details: t.Array(
    t.Object({
      tax_code: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 2147483647,
        example: 1,
        description: '税区分コード',
      }),
      account_item_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '勘定科目ID。account_item_idまたはaccount_item_codeのいずれかの指定が必要です（同時に指定することはできません）。',
        }),
      ),
      account_item_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            '勘定科目コード。利用するには事業所の設定で勘定科目コードの利用を有効にする必要があります。account_item_idまたはaccount_item_codeのいずれかの指定が必要です（同時に指定することはできません）。',
        }),
      ),
      amount: t.Integer({
        format: 'int64',
        minimum: -9223372036854776000,
        maximum: 9223372036854776000,
        example: 1,
        description:
          '取引金額（円・税込で指定してください）<br>\nマイナスの値を指定した場合、控除・マイナス行として登録されます。<br>\n上記以外の値を指定した場合、通常行として登録されます。\n',
      }),
      item_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '品目ID。item_codeと同時に指定することはできません。',
        }),
      ),
      item_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            '品目コード。利用するには事業所の設定で品目コードの利用を有効にする必要があります。item_idと同時に指定することはできません。',
        }),
      ),
      section_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '部門ID。section_codeと同時に指定することはできません。',
        }),
      ),
      section_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            '部門コード。利用するには事業所の設定で部門コードの利用を有効にする必要があります。section_idと同時に指定することはできません。',
        }),
      ),
      partner_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            example: 1,
            description: '取引先ID。partner_codeと同時に指定することはできません。',
          }),
          t.Null(),
        ]),
      ),
      partner_code: t.Optional(
        t.Union([
          t.String({
            example: 'code001',
            description:
              '取引先コード。利用するには事業所の設定で取引先コードの利用を有効にする必要があります。partner_idと同時に指定することはできません。',
          }),
          t.Null(),
        ]),
      ),
      tag_ids: t.Optional(
        t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }), {
          description: 'メモタグID',
        }),
      ),
      segment_1_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            'セグメント１タグID。セグメントタグが利用可能なプランでのみ指定できます。segment_1_tag_codeと同時に指定することはできません。',
        }),
      ),
      segment_1_tag_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            'セグメント１タグコード。利用するには事業所の設定でセグメントタグコードの利用を有効にする必要があります。segment_1_tag_idと同時に指定することはできません。',
        }),
      ),
      segment_2_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            'セグメント２タグID。セグメントタグが利用可能なプランでのみ指定できます。segment_2_tag_codeと同時に指定することはできません。',
        }),
      ),
      segment_2_tag_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            'セグメント２タグコード。利用するには事業所の設定でセグメントタグコードの利用を有効にする必要があります。segment_2_tag_idと同時に指定することはできません。',
        }),
      ),
      segment_3_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            'セグメント３タグID。セグメントタグが利用可能なプランでのみ指定できます。segment_3_tag_codeと同時に指定することはできません。',
        }),
      ),
      segment_3_tag_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            'セグメント３タグコード。利用するには事業所の設定でセグメントタグコードの利用を有効にする必要があります。segment_3_tag_idと同時に指定することはできません。',
        }),
      ),
      description: t.Optional(t.String({ example: '備考', description: '備考' })),
      vat: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 800,
          description:
            '消費税額（円。指定しない場合は自動で計算されます）。 tax_code で税額が不要な税区分を指定する場合は指定できません。',
        }),
      ),
    }),
    { description: '取引の明細行（最大100行）' },
  ),
  payments: t.Optional(
    t.Array(
      t.Object({
        amount: t.Integer({
          format: 'int64',
          minimum: -9223372036854776000,
          maximum: 9223372036854776000,
          example: 5250,
          description: '支払金額（円）：payments指定時は必須',
        }),
        from_walletable_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '口座ID（from_walletable_typeがprivate_account_itemの場合は勘定科目ID）：payments指定時は必須',
        }),
        from_walletable_type: t.UnionEnum(
          ['bank_account', 'credit_card', 'wallet', 'private_account_item'],
          {
            example: 'bank_account',
            description:
              '口座区分 (銀行口座: bank_account, クレジットカード: credit_card, 現金: wallet, プライベート資金: private_account_item)：payments指定時は必須',
            default: undefined,
          },
        ),
        date: t.String({
          example: '2019-12-17',
          description: '支払日 (yyyy-mm-dd)：payments指定時は必須',
        }),
      }),
      { description: '支払行一覧（配列）：未指定の場合、未決済の取引を作成します。' },
    ),
  ),
  receipt_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }), {
      description: 'ファイルボックス（証憑ファイル）ID（配列）',
    }),
  ),
  parent_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        '作成した取引を紐付ける各種申請のID。承認済みの各種申請を元に取引を作成する場合に指定します。作成した取引は指定した各種申請に紐付き、各種申請APIのレスポンスのdeal_idで確認できます。存在しない・閲覧権限のない各種申請、承認されていない各種申請、すでに取引・振替伝票と紐付いている各種申請を指定した場合はエラーになり、取引は作成されません。指定するには、各種申請を利用できるプランであること、各種申請を閲覧する権限、アプリに read または accounting:approval_requests:read のスコープが必要です (満たさない場合は 403 になります)。',
    }),
  ),
})

export const DealUpdateParamsSchema = t.Object({
  issue_date: t.String({ example: '2019-12-17', description: '発生日 (yyyy-mm-dd)' }),
  type: t.UnionEnum(['income', 'expense'], {
    example: 'income',
    description: '収支区分 (収入: income, 支出: expense)',
    default: undefined,
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  due_date: t.Optional(t.String({ example: '2019-12-17', description: '支払期日(yyyy-mm-dd)' })),
  partner_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '取引先ID。partner_codeと同時に指定することはできません。',
    }),
  ),
  partner_code: t.Optional(
    t.String({
      example: 'code001',
      description:
        '取引先コード。利用するには事業所の設定で取引先コードの利用を有効にする必要があります。partner_idと同時に指定することはできません。',
    }),
  ),
  ref_number: t.Optional(t.String({ example: '1', description: '管理番号' })),
  details: t.Array(
    t.Object({
      id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '取引行ID: 既存取引行を更新する場合に指定します。IDを指定しない取引行は、新規行として扱われ追加されます。また、detailsに含まれない既存の取引行は削除されます。更新後も残したい行は、必ず取引行IDを指定してdetailsに含めてください。',
        }),
      ),
      tax_code: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 2147483647,
        example: 1,
        description: '税区分コード',
      }),
      account_item_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '勘定科目ID',
      }),
      amount: t.Integer({
        format: 'int64',
        minimum: -9223372036854776000,
        maximum: 9223372036854776000,
        example: 1,
        description:
          '取引金額（円・税込で指定してください）<br>\nマイナスの値を指定した場合、控除・マイナス行として登録されます。<br>\n上記以外の値を指定した場合、通常行として登録されます。\n',
      }),
      item_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '品目ID',
        }),
      ),
      section_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '部門ID',
        }),
      ),
      partner_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            example: 1,
            description: '取引先ID',
          }),
          t.Null(),
        ]),
      ),
      tag_ids: t.Optional(
        t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }), {
          description: 'メモタグID',
        }),
      ),
      segment_1_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'セグメント１タグID。セグメントタグが利用可能なプランでのみ指定できます。',
        }),
      ),
      segment_2_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'セグメント２タグID。セグメントタグが利用可能なプランでのみ指定できます。',
        }),
      ),
      segment_3_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'セグメント３タグID。セグメントタグが利用可能なプランでのみ指定できます。',
        }),
      ),
      description: t.Optional(t.String({ example: '備考', description: '備考' })),
      vat: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 800,
          description:
            '消費税額（円。指定しない場合は自動で計算されます）。 tax_code で税額が不要な税区分を指定する場合は指定できません。',
        }),
      ),
    }),
    {
      description:
        '取引の明細行（最大100行）。detailsに含まれない既存の取引行は削除されます。更新後も残したい行は、必ず取引行ID（id）を指定してdetailsに含めてください。',
    },
  ),
  receipt_ids: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }), {
        description:
          'ファイルボックス（証憑ファイル）ID（配列）。指定した場合、取引に紐づくファイルはこの配列の内容で置き換えられます。指定しない場合は変更されません。',
      }),
      t.Null(),
    ]),
  ),
})

export const ManualJournalCreateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  issue_date: t.String({ example: '2019-12-17', description: '振替伝票の発生日（yyyy-mm-dd）' }),
  adjustment: t.Optional(
    t.Boolean({
      example: false,
      description: '決算整理仕訳フラグ（true: 決算整理仕訳、falseまたは未指定: 日常仕訳）',
    }),
  ),
  ref_number: t.Optional(
    t.String({
      maxLength: 20,
      example: '123-456',
      description: '利用者が振替伝票を管理するための管理番号（20文字以内）',
    }),
  ),
  details: t.Array(
    t.Object({
      entry_side: t.UnionEnum(['debit', 'credit'], {
        example: 'debit',
        description: '貸借区分（debit: 借方、credit: 貸方）',
        default: undefined,
      }),
      tax_code: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 2147483647,
        example: 1,
        description: '貸借行に適用する税区分コード。税区分APIで取得したcodeを指定します。',
      }),
      account_item_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '勘定科目ID。account_item_codeと同時に指定できません。どちらか一方を指定してください。',
        }),
      ),
      account_item_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            '勘定科目コード。事業所の勘定科目コード利用設定が有効な場合に、account_item_idの代わりに指定できます。',
        }),
      ),
      amount: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 10800,
        description: '取引金額（税込・円）',
      }),
      vat: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 800,
          description: '消費税額（円）。未指定の場合はamountとtax_codeから自動計算されます。',
        }),
      ),
      partner_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '取引先ID。partner_codeと同時に指定できません。',
        }),
      ),
      partner_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            '取引先コード。事業所の取引先コード利用設定が有効な場合に、partner_idの代わりに指定できます。',
        }),
      ),
      item_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '品目ID。item_codeと同時に指定できません。',
        }),
      ),
      item_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            '品目コード。事業所の品目コード利用設定が有効な場合に、item_idの代わりに指定できます。',
        }),
      ),
      section_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '部門ID。section_codeと同時に指定できません。操作ユーザーが利用可能な部門を指定してください。',
        }),
      ),
      section_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            '部門コード。事業所の部門コード利用設定が有効な場合に、section_idの代わりに指定できます。',
        }),
      ),
      tag_ids: t.Optional(
        t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }), {
          description: '貸借行に付与するメモタグIDの一覧',
        }),
      ),
      segment_1_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'セグメント1タグID。segment_1_tag_codeと同時に指定できません。',
        }),
      ),
      segment_2_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'セグメント2タグID。segment_2_tag_codeと同時に指定できません。',
        }),
      ),
      segment_3_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'セグメント3タグID。segment_3_tag_codeと同時に指定できません。',
        }),
      ),
      segment_1_tag_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            'セグメント1タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_1_tag_idの代わりに指定できます。',
        }),
      ),
      segment_2_tag_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            'セグメント2タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_2_tag_idの代わりに指定できます。',
        }),
      ),
      segment_3_tag_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            'セグメント3タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_3_tag_idの代わりに指定できます。',
        }),
      ),
      description: t.Optional(t.String({ example: '備考', description: '備考' })),
    }),
    { description: '貸借行一覧。貸方と借方の合計金額を一致させ、合計100行以内で指定します。' },
  ),
  receipt_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }), {
      description:
        '振替伝票に添付するファイルボックス（証憑ファイル）IDの一覧。操作ユーザーが参照可能なファイルを指定してください。',
    }),
  ),
  parent_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        '作成した振替伝票を紐付ける各種申請のID。承認済みの各種申請を元に振替伝票を作成する場合に指定します。作成した振替伝票は指定した各種申請に紐付き、各種申請APIのレスポンスのmanual_journal_idで確認できます。存在しない・閲覧権限のない各種申請、承認されていない各種申請、すでに取引・振替伝票と紐付いている各種申請を指定した場合はエラーになり、振替伝票は作成されません。指定するには、各種申請を利用できるプランであること、各種申請を閲覧する権限、アプリに read または accounting:approval_requests:read のスコープが必要です (満たさない場合は 403 になります)。',
    }),
  ),
})

export const ManualJournalUpdateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  issue_date: t.String({ example: '2019-12-17', description: '振替伝票の発生日（yyyy-mm-dd）' }),
  adjustment: t.Optional(
    t.Boolean({
      example: false,
      description: '決算整理仕訳フラグ（true: 決算整理仕訳、falseまたは未指定: 日常仕訳）',
    }),
  ),
  ref_number: t.Optional(
    t.String({
      maxLength: 20,
      example: '123-456',
      description: '利用者が振替伝票を管理するための管理番号（20文字以内）',
    }),
  ),
  details: t.Array(
    t.Object({
      id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '貸借行ID。既存行を更新して残す場合に指定します。IDを指定しない行は新規行として追加されます。',
        }),
      ),
      entry_side: t.UnionEnum(['debit', 'credit'], {
        example: 'debit',
        description: '貸借区分（debit: 借方、credit: 貸方）',
        default: undefined,
      }),
      tax_code: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 2147483647,
        example: 1,
        description: '貸借行に適用する税区分コード。税区分APIで取得したcodeを指定します。',
      }),
      account_item_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '勘定科目ID。account_item_codeと同時に指定できません。どちらか一方を指定してください。',
        }),
      ),
      account_item_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            '勘定科目コード。事業所の勘定科目コード利用設定が有効な場合に、account_item_idの代わりに指定できます。',
        }),
      ),
      amount: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 10800,
        description: '取引金額（税込・円）',
      }),
      vat: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 800,
          description: '消費税額（円）。未指定の場合はamountとtax_codeから自動計算されます。',
        }),
      ),
      partner_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '取引先ID。partner_codeと同時に指定できません。',
        }),
      ),
      partner_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            '取引先コード。事業所の取引先コード利用設定が有効な場合に、partner_idの代わりに指定できます。',
        }),
      ),
      item_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '品目ID。item_codeと同時に指定できません。',
        }),
      ),
      item_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            '品目コード。事業所の品目コード利用設定が有効な場合に、item_idの代わりに指定できます。',
        }),
      ),
      section_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '部門ID。section_codeと同時に指定できません。操作ユーザーが利用可能な部門を指定してください。',
        }),
      ),
      section_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            '部門コード。事業所の部門コード利用設定が有効な場合に、section_idの代わりに指定できます。',
        }),
      ),
      tag_ids: t.Optional(
        t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }), {
          description: '貸借行に付与するメモタグIDの一覧',
        }),
      ),
      segment_1_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'セグメント1タグID。segment_1_tag_codeと同時に指定できません。',
        }),
      ),
      segment_2_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'セグメント2タグID。segment_2_tag_codeと同時に指定できません。',
        }),
      ),
      segment_3_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'セグメント3タグID。segment_3_tag_codeと同時に指定できません。',
        }),
      ),
      segment_1_tag_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            'セグメント1タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_1_tag_idの代わりに指定できます。',
        }),
      ),
      segment_2_tag_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            'セグメント2タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_2_tag_idの代わりに指定できます。',
        }),
      ),
      segment_3_tag_code: t.Optional(
        t.String({
          example: 'code001',
          description:
            'セグメント3タグコード。事業所のセグメントタグコード利用設定が有効な場合に、segment_3_tag_idの代わりに指定できます。',
        }),
      ),
      description: t.Optional(t.String({ example: '備考', description: '備考' })),
    }),
    {
      description:
        '貸借行一覧。貸方と借方の合計金額を一致させ、合計100行以内で指定します。ここに含めない既存の貸借行は削除されます。',
    },
  ),
  receipt_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }), {
      description:
        '更新後に振替伝票へ添付するファイルボックス（証憑ファイル）IDの一覧。操作ユーザーが参照可能なファイルを指定してください。',
    }),
  ),
})

export const ItemParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID。品目を作成・更新する対象の事業所を指定します。',
  }),
  name: t.String({
    maxLength: 30,
    example: '新しい品目',
    description:
      '品目名 (30文字以内)。事業所内で重複できません。既に同名の品目が存在する場合は 400 エラーになります。',
  }),
  shortcut1: t.Optional(
    t.String({
      maxLength: 20,
      example: 'NEWITEM',
      description:
        'ショートカット１ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
    }),
  ),
  shortcut2: t.Optional(
    t.String({
      maxLength: 20,
      example: '202',
      description:
        'ショートカット２ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
    }),
  ),
  code: t.Optional(
    t.String({
      pattern: '^[0-9a-zA-Z_-]+$',
      maxLength: 20,
      example: 'code001',
      description:
        '品目コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内で重複できません。事業所の設定で品目コードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても無視されます。更新時に省略した場合は未設定（null）に更新されます。',
    }),
  ),
})

export const WalletableCreateParamsSchema = t.Object({
  name: t.String({
    maxLength: 255,
    example: 'ＸＸ銀行',
    description:
      '口座名（255文字以内）。事業所内で既存の口座名と重複する場合は 400 エラーになります。',
  }),
  type: t.UnionEnum(['bank_account', 'credit_card', 'wallet'], {
    example: 'bank_account',
    description:
      '口座種別。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
    default: undefined,
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID。/api/1/companies（事業所一覧の取得）で取得できます。',
  }),
  bank_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '連携サービスID。/api/1/banks（連携サービス一覧の取得）で取得できます。type に bank_account、credit_card を指定する場合は必須です。type に wallet を指定する場合は省略できます（省略時は連携サービスに紐づかない現金口座などとして作成されます）。',
      }),
      t.Null(),
    ]),
  ),
  is_asset: t.Optional(
    t.Boolean({
      example: true,
      description:
        '口座を資産口座（true、デフォルト）とするか負債口座（false）とするか。<br>\ntype に wallet を指定し、かつ bank_id を省略した場合にのみ有効です。<br>\nbank_id を指定した場合は、資産口座か負債口座かは bank_id に指定したサービスに応じて自動判定され、is_asset に指定した値は無視されます。\n',
    }),
  ),
})

export const WalletableUpdateParamsSchema = t.Object({
  name: t.String({
    maxLength: 255,
    example: 'ＸＸ銀行',
    description:
      '口座名（255文字以内）。事業所内で既存の口座名と重複する場合は 400 エラーになります。type や bank_id、資産/負債区分は更新できません（変更したい場合は口座を作り直してください）。',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID。/api/1/companies（事業所一覧の取得）で取得できます。',
  }),
})

export const WalletableUpdateResponseSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '口座ID',
  }),
  name: t.String({ maxLength: 255, example: 'freee銀行', description: '口座名（255文字以内）' }),
  bank_id: t.Union([
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 3,
      description:
        '連携サービスID。type が wallet で連携サービスに紐づかない口座の場合は null になります。',
    }),
    t.Null(),
  ]),
  type: t.UnionEnum(['bank_account', 'credit_card', 'wallet'], {
    example: 'bank_account',
    description:
      '口座種別。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
    default: undefined,
  }),
  last_balance: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1565583,
    description: '同期残高（円）。連携サービスから同期した残高です。',
  }),
  walletable_balance: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1340261,
    description: '登録残高（円）。freee会計上の取引から計算される、借方を正とする残高です。',
  }),
})

export const TransferParamsSchema = t.Object({
  to_walletable_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        '振替先口座ID（単一振替先の場合に指定）。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesを利用してください。',
      deprecated: true,
    }),
  ),
  to_walletable_type: t.Optional(
    t.UnionEnum(['bank_account', 'credit_card', 'wallet'], {
      example: 'bank_account',
      description:
        '振替先口座の口座区分（単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesを利用してください。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
      deprecated: true,
      default: undefined,
    }),
  ),
  from_walletable_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description:
      '振替元口座ID。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。',
  }),
  from_walletable_type: t.UnionEnum(['bank_account', 'credit_card', 'wallet'], {
    example: 'credit_card',
    description:
      '振替元口座の口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
    default: undefined,
  }),
  amount: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: -9223372036854776000,
      maximum: 9223372036854776000,
      example: 5000,
      description:
        '振替金額（円・単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesの各行amountを利用してください。',
      deprecated: true,
    }),
  ),
  from_partner_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 201,
        description:
          '振替元口座行の取引先ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは取引先を外す指定です。作成時にキーを省略するか、0またはnullを指定すると取引先なしになります。「口座振替（口座間移動）での取引先タグ付与ルール」が未設定の場合、既存値と同じIDの指定を除き、取引先の追加・変更・削除はできません。',
      }),
      t.Null(),
    ]),
  ),
  from_section_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '振替元口座行の部門ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは部門を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。部門の入力が必須（全ての科目）の事業所では、部門なしになる保存はエラーです。',
      }),
      t.Null(),
    ]),
  ),
  from_item_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 501,
        description:
          '振替元口座行の品目ID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullは品目を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
      }),
      t.Null(),
    ]),
  ),
  from_tag_ids: t.Optional(
    t.Union([
      t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }), {
        example: [1, 2],
        description:
          '振替元口座行のメモタグID。更新時にキーを省略すると既存値を引き継ぎます。空配列またはnullはメモタグをすべて外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
      }),
      t.Null(),
    ]),
  ),
  from_segment_1_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '振替元口座行のセグメント１タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
      }),
      t.Null(),
    ]),
  ),
  from_segment_2_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '振替元口座行のセグメント２タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
      }),
      t.Null(),
    ]),
  ),
  from_segment_3_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '振替元口座行のセグメント３タグID。更新時にキーを省略すると既存値を引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
      }),
      t.Null(),
    ]),
  ),
  date: t.String({ example: '2019-12-17', description: '振替日 (yyyy-mm-dd)' }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  description: t.Optional(
    t.String({
      example: '備考',
      description:
        '備考（単一振替先の場合に指定）。to_walletablesと同時に指定することはできません。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesの各行descriptionを利用してください。',
      deprecated: true,
    }),
  ),
  to_walletables: t.Optional(
    t.Array(
      t.Object({
        type: t.UnionEnum(['bank_account', 'credit_card', 'wallet'], {
          example: 'bank_account',
          description:
            '振替先口座の口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
          default: undefined,
        }),
        id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '振替先口座ID。口座一覧の取得（GET /api/1/walletables）で取得できるIDを指定します。',
        }),
        amount: t.Integer({
          format: 'int64',
          minimum: -9223372036854776000,
          maximum: 9223372036854776000,
          example: 3000,
          description: '振替先口座への振替金額（円）。0円より大きい金額を指定します。',
        }),
        description: t.Optional(t.String({ example: '備考', description: '備考' })),
        partner_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 9007199254740991,
              example: 201,
              description:
                '振替先口座行の取引先ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは取引先を外す指定です。作成時にキーを省略するか、0またはnullを指定すると取引先なしになります。「口座振替（口座間移動）での取引先タグ付与ルール」が未設定の場合、既存値と同じIDの指定を除き、取引先の追加・変更・削除はできません。',
            }),
            t.Null(),
          ]),
        ),
        section_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 9007199254740991,
              example: 2,
              description:
                '振替先口座行の部門ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは部門を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。部門の入力が必須（全ての科目）の事業所では、部門なしになる保存はエラーです。',
            }),
            t.Null(),
          ]),
        ),
        item_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 9007199254740991,
              example: 501,
              description:
                '振替先口座行の品目ID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullは品目を外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
            }),
            t.Null(),
          ]),
        ),
        tag_ids: t.Optional(
          t.Union([
            t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }), {
              example: [1, 2],
              description:
                '振替先口座行のメモタグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。空配列またはnullはメモタグをすべて外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。',
            }),
            t.Null(),
          ]),
        ),
        segment_1_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 9007199254740991,
              example: 1,
              description:
                '振替先口座行のセグメント１タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
            }),
            t.Null(),
          ]),
        ),
        segment_2_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 9007199254740991,
              example: 1,
              description:
                '振替先口座行のセグメント２タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
            }),
            t.Null(),
          ]),
        ),
        segment_3_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 9007199254740991,
              example: 1,
              description:
                '振替先口座行のセグメント３タグID。更新時にキーを省略すると同一口座の既存行から引き継ぎます。0またはnullはタグを外す指定です。作成時にキーを省略すると口座タグ設定に従います。口座タグ設定が固定の場合は設定タグを優先し、未設定の場合は有効なIDを指定できません。セグメントタグを利用できないプランでは指定を無視します。',
            }),
            t.Null(),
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
})

export const WalletTxnParamsSchema = t.Object({
  entry_side: t.UnionEnum(['income', 'expense'], {
    example: 'income',
    description: '入金・出金の区分\n* `income` - 入金\n* `expense` - 出金',
    default: undefined,
  }),
  description: t.Optional(
    t.String({
      example: '振込 カ）ABC',
      description: '取引内容（摘要）。未指定の場合は空文字列で登録されます。',
    }),
  ),
  amount: t.Integer({
    format: 'int64',
    minimum: -9223372036854776000,
    maximum: 9223372036854776000,
    example: 5000,
    description: '取引金額（単位: 円）。入金・出金の区別は entry_side で指定します。',
  }),
  walletable_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description:
      '口座ID（walletable_type で指定した口座区分の口座のID）。口座一覧の取得API（GET /api/1/walletables）で確認できます。',
  }),
  walletable_type: t.UnionEnum(['bank_account', 'credit_card', 'wallet'], {
    example: 'bank_account',
    description:
      '口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - 現金・その他の決済口座',
    default: undefined,
  }),
  date: t.String({ example: '2019-12-17', description: '取引日 (yyyy-mm-dd)' }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  balance: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: -9223372036854776000,
      maximum: 9223372036854776000,
      example: 10000,
      description:
        '残高（単位: 円）。指定しない場合、作成された明細の balance は null になります。',
    }),
  ),
})

export const WalletTxnReconcileDealSchema = t.Object(
  {
    deal_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 101,
      description: '取引ID',
    }),
    amount: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 5000,
      description: '決済金額（単位: 円）。正の整数で指定します。',
    }),
  },
  { additionalProperties: false, description: '消込対象の取引' },
)

export const WalletTxnReconcileAdjustmentDealSchema = t.Object(
  {
    issue_date: t.Optional(
      t.Date({
        example: '2026-08-24',
        description:
          '取引発生日 (yyyy-mm-dd)。明細の取引日以前の日付を指定します。省略時は明細の取引日と同日になります。',
      }),
    ),
    ref: t.Optional(t.String({ maxLength: 20, example: 'REF-001', description: '管理番号' })),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 101,
        description: '取引先ID',
      }),
    ),
    deal_lines: t.Array(
      t.Object(
        {
          amount: t.Not(t.Literal(0), {
            example: 1100,
            description:
              '金額（税込。単位: 円）。0以外の符号付きの整数で指定します。明細の入出金区分（entry_side）と符号から借方・貸方が決まります。',
          }),
          vat: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 100,
              description: '税額（単位: 円）。省略時は amount と tax_code から自動計算されます。',
            }),
          ),
          tag_ids: t.Optional(
            t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
              example: [201],
              description: 'メモタグIDのリスト',
            }),
          ),
          segment_1_tag_id: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 601,
              description: 'セグメント1タグID',
            }),
          ),
          segment_2_tag_id: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 602,
              description: 'セグメント2タグID',
            }),
          ),
          segment_3_tag_id: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 603,
              description: 'セグメント3タグID',
            }),
          ),
          item_id: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 301,
              description: '品目ID',
            }),
          ),
          description: t.Optional(
            t.String({ maxLength: 1024, example: '利用料', description: '摘要' }),
          ),
          tax_code: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 21,
              description:
                '税区分コード。省略時は勘定科目に紐づくデフォルトの税区分が適用されます。',
            }),
          ),
          tax_entry_method: t.Optional(
            t.UnionEnum(['in', 'out'], {
              description: '税入力方法\n- `in` - 内税\n- `out` - 外税',
              default: undefined,
            }),
          ),
          section_id: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 401,
              description: '部門ID',
            }),
          ),
          account_item_id: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 501,
            description: '勘定科目ID',
          }),
          partner_id: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 102,
              description:
                '取引先ID。「内訳行ごとの取引先個別指定」の設定が有効な事業所でのみ指定できます。設定が有効な場合、省略するとその内訳行には取引先を設定しません。',
            }),
          ),
        },
        { additionalProperties: false, description: '明細から登録する取引の内訳行' },
      ),
      { minItems: 1, description: '取引の内訳行' },
    ),
  },
  { additionalProperties: false, description: '消込時に差額を新規取引として登録するための取引' },
)

export const WalletTxnDealLineSchema = t.Object(
  {
    amount: t.Not(t.Literal(0), {
      example: 1100,
      description:
        '金額（税込。単位: 円）。0以外の符号付きの整数で指定します。明細の入出金区分（entry_side）と符号から借方・貸方が決まります。',
    }),
    vat: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100,
        description: '税額（単位: 円）。省略時は amount と tax_code から自動計算されます。',
      }),
    ),
    tag_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        example: [201],
        description: 'メモタグIDのリスト',
      }),
    ),
    segment_1_tag_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 601,
        description: 'セグメント1タグID',
      }),
    ),
    segment_2_tag_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 602,
        description: 'セグメント2タグID',
      }),
    ),
    segment_3_tag_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 603,
        description: 'セグメント3タグID',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 301,
        description: '品目ID',
      }),
    ),
    description: t.Optional(t.String({ maxLength: 1024, example: '利用料', description: '摘要' })),
    tax_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 21,
        description: '税区分コード。省略時は勘定科目に紐づくデフォルトの税区分が適用されます。',
      }),
    ),
    tax_entry_method: t.Optional(
      t.UnionEnum(['in', 'out'], {
        description: '税入力方法\n- `in` - 内税\n- `out` - 外税',
        default: undefined,
      }),
    ),
    section_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 401,
        description: '部門ID',
      }),
    ),
    account_item_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 501,
      description: '勘定科目ID',
    }),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 102,
        description:
          '取引先ID。「内訳行ごとの取引先個別指定」の設定が有効な事業所でのみ指定できます。設定が有効な場合、省略するとその内訳行には取引先を設定しません。',
      }),
    ),
  },
  { additionalProperties: false, description: '明細から登録する取引の内訳行' },
)

export const WalletTxnTaxEntryMethodSchema = t.UnionEnum(['in', 'out'], {
  description: '税入力方法\n- `in` - 内税\n- `out` - 外税',
  default: undefined,
})

export const WalletTxnWalletableTagsSchema = t.Object(
  {
    item_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 301,
          description: '振替の仕訳行に付与する品目のID',
        }),
        t.Null(),
      ]),
    ),
    section_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 401,
          description: '振替の仕訳行に付与する部門のID',
        }),
        t.Null(),
      ]),
    ),
    partner_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 102,
          description: '振替の仕訳行に付与する取引先のID',
        }),
        t.Null(),
      ]),
    ),
    tag_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        example: [201],
        description: '振替の仕訳行に付与するメモタグのIDのリスト',
      }),
    ),
    segment_1_tag_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 601,
          description: '振替の仕訳行に付与するセグメント1のタグID',
        }),
        t.Null(),
      ]),
    ),
    segment_2_tag_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 602,
          description: '振替の仕訳行に付与するセグメント2のタグID',
        }),
        t.Null(),
      ]),
    ),
    segment_3_tag_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 603,
          description: '振替の仕訳行に付与するセグメント3のタグID',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: '口座振替の仕訳行に付与する品目・部門・取引先・メモタグ・セグメント',
  },
)

export const WalletTxnTransferFromLineSchema = t.Object(
  {
    walletable_type: t.UnionEnum(['bank_account', 'credit_card', 'wallet'], {
      description:
        '口座区分\n- `bank_account` - 銀行口座\n- `credit_card` - クレジットカード\n- `wallet` - 現金・その他の決済口座',
      default: undefined,
    }),
    walletable_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 10,
      description: 'walletable_type で指定した振替元口座のID',
    }),
    walletable_tags: t.Optional(
      t.Object(
        {
          item_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 301,
                description: '振替の仕訳行に付与する品目のID',
              }),
              t.Null(),
            ]),
          ),
          section_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 401,
                description: '振替の仕訳行に付与する部門のID',
              }),
              t.Null(),
            ]),
          ),
          partner_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 102,
                description: '振替の仕訳行に付与する取引先のID',
              }),
              t.Null(),
            ]),
          ),
          tag_ids: t.Optional(
            t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
              example: [201],
              description: '振替の仕訳行に付与するメモタグのIDのリスト',
            }),
          ),
          segment_1_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 601,
                description: '振替の仕訳行に付与するセグメント1のタグID',
              }),
              t.Null(),
            ]),
          ),
          segment_2_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 602,
                description: '振替の仕訳行に付与するセグメント2のタグID',
              }),
              t.Null(),
            ]),
          ),
          segment_3_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 603,
                description: '振替の仕訳行に付与するセグメント3のタグID',
              }),
              t.Null(),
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
  { additionalProperties: false, description: '口座振替の振替元の口座' },
)

export const WalletTxnTransferToLineSchema = t.Object(
  {
    walletable_type: t.UnionEnum(['bank_account', 'credit_card', 'wallet'], {
      description:
        '口座区分\n- `bank_account` - 銀行口座\n- `credit_card` - クレジットカード\n- `wallet` - 現金・その他の決済口座',
      default: undefined,
    }),
    walletable_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 20,
      description: 'walletable_type で指定した振替先口座のID',
    }),
    amount: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 6000,
      description: '振替先口座へ振り替える金額（単位: 円）。正の整数で指定します。',
    }),
    description: t.Optional(
      t.Union([
        t.String({
          maxLength: 1024,
          example: '現金口座への振替',
          description: '振替先の仕訳行に記録する摘要',
        }),
        t.Null(),
      ]),
    ),
    walletable_tags: t.Optional(
      t.Object(
        {
          item_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 301,
                description: '振替の仕訳行に付与する品目のID',
              }),
              t.Null(),
            ]),
          ),
          section_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 401,
                description: '振替の仕訳行に付与する部門のID',
              }),
              t.Null(),
            ]),
          ),
          partner_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 102,
                description: '振替の仕訳行に付与する取引先のID',
              }),
              t.Null(),
            ]),
          ),
          tag_ids: t.Optional(
            t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
              example: [201],
              description: '振替の仕訳行に付与するメモタグのIDのリスト',
            }),
          ),
          segment_1_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 601,
                description: '振替の仕訳行に付与するセグメント1のタグID',
              }),
              t.Null(),
            ]),
          ),
          segment_2_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 602,
                description: '振替の仕訳行に付与するセグメント2のタグID',
              }),
              t.Null(),
            ]),
          ),
          segment_3_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 603,
                description: '振替の仕訳行に付与するセグメント3のタグID',
              }),
              t.Null(),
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
  { additionalProperties: false, description: '口座振替の振替先の口座と振替金額' },
)

export const WalletTxnTransferChargeLineSchema = t.Object(
  {
    account_item_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 40,
      description: '手数料等の仕訳行に使用する勘定科目のID',
    }),
    amount: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 100,
      description: '手数料等の金額（単位: 円）。正の整数で指定します。',
    }),
    line_type: t.UnionEnum(['paid', 'received'], {
      description:
        '手数料等の収支区分\n- `paid` - 支払手数料等として計上する\n- `received` - 受取利息等として計上する',
      default: undefined,
    }),
    tax_code: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 21,
          description: '手数料等の仕訳行に適用する税区分コード',
        }),
        t.Null(),
      ]),
    ),
    vat: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          example: 0,
          description:
            '手数料等の消費税額（単位: 円）。0以上の整数で指定します。省略時は amount と tax_code から自動計算されます。税込経理の事業所では指定できません。',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          maxLength: 1024,
          example: '振込手数料',
          description: '手数料等の仕訳行に記録する摘要',
        }),
        t.Null(),
      ]),
    ),
    item_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 301,
          description: '手数料等の仕訳行に付与する品目のID',
        }),
        t.Null(),
      ]),
    ),
    section_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 401,
          description: '手数料等の仕訳行に付与する部門のID',
        }),
        t.Null(),
      ]),
    ),
    partner_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 102,
          description: '手数料等の仕訳行に付与する取引先のID',
        }),
        t.Null(),
      ]),
    ),
    tag_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        example: [201],
        description: '手数料等の仕訳行に付与するメモタグのIDのリスト',
      }),
    ),
    segment_1_tag_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 601,
          description: '手数料等の仕訳行に付与するセグメント1のタグID',
        }),
        t.Null(),
      ]),
    ),
    segment_2_tag_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 602,
          description: '手数料等の仕訳行に付与するセグメント2のタグID',
        }),
        t.Null(),
      ]),
    ),
    segment_3_tag_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 603,
          description: '手数料等の仕訳行に付与するセグメント3のタグID',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: '口座振替と同時に支払または受取として計上する手数料等の仕訳行',
  },
)

export const WalletTxnTransferChargeLineTypeSchema = t.UnionEnum(['paid', 'received'], {
  description:
    '手数料等の収支区分\n- `paid` - 支払手数料等として計上する\n- `received` - 受取利息等として計上する',
  default: undefined,
})

export const WalletTxnWalletableTypeSchema = t.UnionEnum(
  ['bank_account', 'credit_card', 'wallet'],
  {
    description:
      '口座区分\n- `bank_account` - 銀行口座\n- `credit_card` - クレジットカード\n- `wallet` - 現金・その他の決済口座',
    default: undefined,
  },
)

export const ExpenseApplicationCreateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  title: t.String({
    maxLength: 250,
    example: '大阪出張',
    description: '申請タイトル (250文字以内)',
  }),
  issue_date: t.Optional(
    t.String({
      example: '2019-12-17',
      description: '申請日 (yyyy-mm-dd)<br>\n指定しない場合は当日の日付が登録されます。\n',
    }),
  ),
  description: t.Optional(
    t.String({
      maxLength: 10000,
      example: '◯◯連携先ID: cx12345',
      description: '備考 (10000文字以内)',
    }),
  ),
  section_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 101,
      description: '部門ID',
    }),
  ),
  tag_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 202 }), {
      description: 'メモタグID',
    }),
  ),
  purchase_lines: t.Optional(
    t.Array(
      t.Object({
        receipt_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 606,
            description: 'ファイルボックス（証憑ファイル）ID',
          }),
        ),
        transaction_date: t.String({ example: '2019-12-17', description: '発生日(yyyy-mm-dd)' }),
        sub_receipt_ids: t.Optional(
          t.Array(
            t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 606 }),
            {
              description:
                '補足資料（配列）\n  receipt_id（証憑ファイル）を指定してください。\n  receipt_id（証憑ファイル）は5個まで指定できます',
            },
          ),
        ),
        use_currency: t.Optional(
          t.Boolean({
            example: true,
            description:
              '外貨を利用するか<br>\ntrueを指定する場合は、expense_application_purchase_line_currencyも指定してください。事業所の外貨利用設定が無効な場合は400エラーになります。<br>',
          }),
        ),
        expense_application_purchase_line_currency: t.Optional(
          t.Object(
            {
              currency_id: t.Optional(
                t.Integer({
                  format: 'int64',
                  minimum: 1,
                  maximum: 9007199254740991,
                  example: 1,
                  description:
                    '通貨ID。事業所で利用可能な通貨を指定します。存在しない通貨IDを指定すると400エラーになります。',
                }),
              ),
              currency_code: t.Optional(
                t.String({
                  example: 'USD',
                  description:
                    '通貨コード（ISO 4217）。currency_idの通貨コードと一致しない場合は400エラーになります。',
                }),
              ),
              exchange_rate: t.Optional(
                t.Number({
                  example: 150.25,
                  description:
                    '為替レート（小数点以下4桁まで）。5桁以上を指定すると400エラーになります。',
                }),
              ),
            },
            { description: '申請行の通貨情報<br>\nuse_currencyにtrueを指定した場合に有効です。' },
          ),
        ),
        expense_application_lines: t.Optional(
          t.Array(
            t.Object({
              description: t.Optional(
                t.String({
                  maxLength: 250,
                  example: '交通費：新幹線往復（東京〜大阪）',
                  description: '内容 (250文字以内)',
                }),
              ),
              amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 2147483647,
                  example: 15200,
                  description:
                    '金額（円）<br>\nuse_currency・exchange_rate・currency_amountをすべて指定した場合は省略できます。省略した場合は、外貨額と為替レートからサーバーが円換算した金額を設定します。指定した場合は、換算額と異なっていても指定した金額がそのまま保存されます（カード手数料などで換算額と実際の申請金額が異なる場合は、実際の金額を指定してください）。<br>\n上記を指定しない場合は、金額を指定してください。',
                }),
              ),
              expense_application_line_template_id: t.Optional(
                t.Integer({
                  format: 'int64',
                  minimum: 1,
                  maximum: 9007199254740991,
                  example: 505,
                  description:
                    '経費科目ID<br>\n申請時（draftにfalseを指定した時）は、経費科目の利用可能範囲（部門・申請者）により、section_idの部門と申請者で利用できない経費科目を指定すると400エラーになります。下書きでは利用可否を検証しません。<br>\n利用可能な経費科目は、経費科目一覧APIのsection_ids[]に部門IDを指定して取得してください。',
                }),
              ),
              expense_application_line_currency_amount: t.Optional(
                t.Object(
                  {
                    currency_amount: t.Optional(
                      t.Number({
                        example: 100,
                        description:
                          '外貨額（小数点以下4桁まで）。5桁以上を指定すると400エラーになります。',
                      }),
                    ),
                  },
                  {
                    description:
                      '明細行の外貨額<br>\n申請行でuse_currencyにtrueを指定した場合に有効です。<br>\n外貨額と為替レートから円換算した金額は、amountを省略した場合にamountへ設定されます。amountを指定した場合も、円換算した金額はレスポンスのsystem_calc_amountとして返ります。円換算時の端数は、事業所の経費精算設定の端数処理に従います。',
                  },
                ),
              ),
              custom_values: t.Optional(
                t.Array(
                  t.Object({
                    key: t.String({
                      pattern: '^[a-z][a-z0-9_]*$',
                      maxLength: 64,
                      example: 'travel_days',
                      description:
                        'カスタム申請項目のキー。経費科目APIのカスタム申請項目が返すkeyを指定します。<br>\n明細行の経費科目に存在しないキーを指定した場合は400エラーになります。',
                    }),
                    type: t.UnionEnum(
                      [
                        'single_line_string',
                        'multi_line_string',
                        'date',
                        'date_range',
                        'datetime',
                        'pulldown',
                        'radio_button',
                        'checkbox',
                        'number',
                      ],
                      {
                        example: 'number',
                        description:
                          'カスタム申請項目の入力形式<br>\n経費科目に登録されているカスタム申請項目の入力形式と一致しない場合は400エラーになります。',
                        default: undefined,
                      },
                    ),
                    value: t.Optional(t.Unknown()),
                  }),
                  {
                    description:
                      'カスタム申請項目の値一覧（配列）<br>\n経費科目に設定されたカスタム申請項目に対する入力値を指定します。カスタム申請項目の一覧は経費科目APIから取得してください。<br>\n金額の自動計算が設定された経費科目では、custom_valuesから計算した金額とamountが一致しない場合は400エラーになります（サーバー側の計算結果でamountを上書きすることはありません）。',
                  },
                ),
              ),
              tag_assignment: t.Optional(
                t.Union([
                  t.String({
                    example: 'line',
                    description:
                      '明細行の部門・メモタグ・セグメントの付与先<br>\n<ul>\n  <li>application: 申請全体に付与（画面の「申請全体に合わせる」）。申請全体のsection_id・tag_ids・segment_1〜3_tag_idを明細行に適用します。明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定しても無視します。</li>\n  <li>line: 明細に個別付与（画面の「個別付与」）。明細行のsection_id・tag_ids・segment_1〜3_tag_idを明細行に設定します。</li>\n</ul>\n未指定またはnullの場合は申請全体に付与（application）として作成します。<br>\n明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定する場合は、lineを指定してください。tag_assignmentを指定せずにこれらを指定すると400エラーになります。<br>\n上記以外の値を指定すると400エラーになります。',
                  }),
                  t.Null(),
                ]),
              ),
              section_id: t.Optional(
                t.Union([
                  t.Integer({
                    format: 'int64',
                    minimum: 1,
                    maximum: 9007199254740991,
                    example: 101,
                    description:
                      '明細行の部門ID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合は部門なしになります。<br>\n存在しない部門や、申請者が利用できない部門を指定すると400エラーになります。',
                  }),
                  t.Null(),
                ]),
              ),
              tag_ids: t.Optional(
                t.Array(
                  t.Integer({
                    format: 'int64',
                    minimum: 1,
                    maximum: 9007199254740991,
                    example: 202,
                  }),
                  {
                    description:
                      '明細行のメモタグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定の場合はメモタグなしになります。<br>\n存在しないメモタグを指定すると400エラーになります。',
                  },
                ),
              ),
              segment_1_tag_id: t.Optional(
                t.Union([
                  t.Integer({
                    format: 'int64',
                    minimum: 1,
                    maximum: 9007199254740991,
                    example: 1,
                    description:
                      '明細行のセグメント１タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント１タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント１が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                  }),
                  t.Null(),
                ]),
              ),
              segment_2_tag_id: t.Optional(
                t.Union([
                  t.Integer({
                    format: 'int64',
                    minimum: 1,
                    maximum: 9007199254740991,
                    example: 2,
                    description:
                      '明細行のセグメント２タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント２タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント２が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                  }),
                  t.Null(),
                ]),
              ),
              segment_3_tag_id: t.Optional(
                t.Union([
                  t.Integer({
                    format: 'int64',
                    minimum: 1,
                    maximum: 9007199254740991,
                    example: 3,
                    description:
                      '明細行のセグメント３タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント３タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント３が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                  }),
                  t.Null(),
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
  approval_flow_route_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        '申請経路ID<br>\n<ul>\n    <li>経費申請のステータスを申請中として作成する場合は、必ず指定してください。</li>\n    <li>指定する申請経路IDは、申請経路APIを利用して取得してください。</li>\n    <li>\n        未指定の場合は、基本経路を設定している事業所では基本経路が、基本経路を設定していない事業所では利用可能な申請経路の中から最初の申請経路が自動的に使用されます。\n        <ul>\n           <li>意図しない申請経路を持った経費申請の作成を防ぐために、使用する申請経路IDを指定することを推奨します。</li>\n        </ul>\n    </li>\n    <li>\n        法人スタータープラン、法人スタンダードプラン（および旧法人ベーシックプラン）の事業所では以下のデフォルトで用意された申請経路のみ指定できます\n        <ul>\n        <li>指定なし</li>\n        <li>承認者を指定</li>\n        </ul>\n    </li>\n</ul>\n',
    }),
  ),
  approver_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        '承認者のユーザーID<br>\n「承認者を指定」の経路を申請経路として使用する場合に指定してください。<br>\n指定する承認者のユーザーIDは、申請経路APIを利用して取得してください。\n',
    }),
  ),
  applicant_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
      }),
      t.Null(),
    ]),
  ),
  approval_flow_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
      }),
      t.Null(),
    ]),
  ),
  draft: t.Optional(
    t.Boolean({
      example: true,
      description:
        '経費申請のステータス<br>\nfalseを指定した時は申請中（in_progress）で経費申請を作成します。<br>\ntrueを指定した時は下書き（draft）で経費申請を作成します。<br>\n未指定の時は下書きとみなして経費申請を作成します。\n',
    }),
  ),
  parent_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 2,
      description:
        '親申請ID(法人アドバンスプラン（および旧法人プロフェッショナルプラン）, 法人エンタープライズプラン)<br>\n<ul>\n  <li>承認済みの既存各種申請IDのみ指定可能です。</li>\n  <li>各種申請一覧APIを利用して取得してください。</li>\n  <li>親申請の種別を購買申請にする場合は parent_type に PurchaseRequest を指定してください。</li>\n</ul>\n',
    }),
  ),
  parent_type: t.Optional(
    t.String({
      example: 'ApprovalRequest',
      description:
        '親申請の種別 (parent_id を指定した場合のみ有効)<br>\n<ul>\n  <li>ApprovalRequest: 各種申請 (parent_type 未指定時のデフォルト)</li>\n  <li>PurchaseRequest: 購買申請</li>\n</ul>\n上記以外の値を指定するとバリデーションエラーになります。\n',
    }),
  ),
  segment_1_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        'セグメント１タグID<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
    }),
  ),
  segment_2_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 2,
      description:
        'セグメント２タグID<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
    }),
  ),
  segment_3_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 3,
      description:
        'セグメント３タグID<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
    }),
  ),
})

export const ExpenseApplicationUpdateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  title: t.String({
    maxLength: 250,
    example: '大阪出張',
    description: '申請タイトル (250文字以内)',
  }),
  issue_date: t.Optional(
    t.String({
      example: '2019-12-17',
      description: '申請日 (yyyy-mm-dd)<br>\n指定しない場合は当日の日付が登録されます。\n',
    }),
  ),
  description: t.Optional(
    t.String({
      maxLength: 10000,
      example: '◯◯連携先ID: cx12345',
      description: '備考 (10000文字以内)',
    }),
  ),
  section_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 101,
      description:
        '部門ID<br>\n未指定の場合は部門なしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。',
    }),
  ),
  tag_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 202 }), {
      description:
        'メモタグID<br>\n未指定の場合はメモタグなしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。',
    }),
  ),
  purchase_lines: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description:
              '経費申請の申請行ID: 既存申請行を更新する場合に指定します。IDを指定しない申請行は、新規行として扱われ追加されます。また、purchase_linesに含まれない既存の申請行は削除されます。更新後も残したい行は、必ず経費申請の申請行IDを指定してpurchase_linesに含めてください。',
          }),
        ),
        transaction_date: t.String({ example: '2019-12-17', description: '発生日(yyyy-mm-dd)' }),
        receipt_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 606,
            description: 'ファイルボックス（証憑ファイル）ID',
          }),
        ),
        sub_receipt_ids: t.Optional(
          t.Array(
            t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 606 }),
            {
              description:
                '補足資料（配列）\n  receipt_id（証憑ファイル）を指定してください。\n  receipt_id（証憑ファイル）は5個まで指定できます',
            },
          ),
        ),
        use_currency: t.Optional(
          t.Boolean({
            example: true,
            description:
              '外貨を利用するか<br>\ntrueを指定する場合は、expense_application_purchase_line_currencyも指定してください。事業所の外貨利用設定が無効な場合は400エラーになります。<br>\n更新時、use_currencyを省略した場合は既存の外貨情報が保持されます。falseを指定した場合のみ外貨情報が削除されます。<br>',
          }),
        ),
        expense_application_purchase_line_currency: t.Optional(
          t.Object(
            {
              currency_id: t.Optional(
                t.Integer({
                  format: 'int64',
                  minimum: 1,
                  maximum: 9007199254740991,
                  example: 1,
                  description:
                    '通貨ID。事業所で利用可能な通貨を指定します。存在しない通貨IDを指定すると400エラーになります。',
                }),
              ),
              currency_code: t.Optional(
                t.String({
                  example: 'USD',
                  description:
                    '通貨コード（ISO 4217）。currency_idの通貨コードと一致しない場合は400エラーになります。',
                }),
              ),
              exchange_rate: t.Optional(
                t.Number({
                  example: 150.25,
                  description:
                    '為替レート（小数点以下4桁まで）。5桁以上を指定すると400エラーになります。',
                }),
              ),
            },
            { description: '申請行の通貨情報<br>\nuse_currencyにtrueを指定した場合に有効です。' },
          ),
        ),
        expense_application_lines: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(
                t.Integer({
                  format: 'int64',
                  minimum: 1,
                  maximum: 9007199254740991,
                  example: 1,
                  description:
                    '経費申請の明細行ID: 既存明細行を更新する場合に指定します。IDを指定しない明細行は、新規行として扱われ追加されます。また、expense_application_linesに含まれない既存の明細行は削除されます。更新後も残したい行は、必ず経費申請の明細行IDを指定してexpense_application_linesに含めてください。',
                }),
              ),
              description: t.Optional(
                t.String({
                  maxLength: 250,
                  example: '交通費：新幹線往復（東京〜大阪）',
                  description: '内容 (250文字以内)',
                }),
              ),
              amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 2147483647,
                  example: 15200,
                  description:
                    '金額（円）<br>\nuse_currency・exchange_rate・currency_amountをすべて指定した場合は省略できます。省略した場合は、外貨額と為替レートからサーバーが円換算した金額を設定します。指定した場合は、換算額と異なっていても指定した金額がそのまま保存されます（カード手数料などで換算額と実際の申請金額が異なる場合は、実際の金額を指定してください）。<br>\n上記を指定しない場合は、金額を指定してください。',
                }),
              ),
              expense_application_line_template_id: t.Optional(
                t.Integer({
                  format: 'int64',
                  minimum: 1,
                  maximum: 9007199254740991,
                  example: 505,
                  description:
                    '経費科目ID<br>\n申請時（draftにfalseを指定した時）は、経費科目の利用可能範囲（部門・申請者）により、section_idの部門と申請者で利用できない経費科目を指定すると400エラーになります。下書きでは利用可否を検証しません。<br>\n利用可能な経費科目は、経費科目一覧APIのsection_ids[]に部門IDを指定して取得してください。',
                }),
              ),
              expense_application_line_currency_amount: t.Optional(
                t.Object(
                  {
                    currency_amount: t.Optional(
                      t.Number({
                        example: 100,
                        description:
                          '外貨額（小数点以下4桁まで）。5桁以上を指定すると400エラーになります。',
                      }),
                    ),
                  },
                  {
                    description:
                      '明細行の外貨額<br>\n申請行でuse_currencyにtrueを指定した場合に有効です。<br>\n外貨額と為替レートから円換算した金額は、amountを省略した場合にamountへ設定されます。amountを指定した場合も、円換算した金額はレスポンスのsystem_calc_amountとして返ります。円換算時の端数は、事業所の経費精算設定の端数処理に従います。',
                  },
                ),
              ),
              custom_values: t.Optional(
                t.Array(
                  t.Object({
                    key: t.String({
                      pattern: '^[a-z][a-z0-9_]*$',
                      maxLength: 64,
                      example: 'travel_days',
                      description:
                        'カスタム申請項目のキー。経費科目APIのカスタム申請項目が返すkeyを指定します。<br>\n明細行の経費科目に存在しないキーを指定した場合は400エラーになります。',
                    }),
                    type: t.UnionEnum(
                      [
                        'single_line_string',
                        'multi_line_string',
                        'date',
                        'date_range',
                        'datetime',
                        'pulldown',
                        'radio_button',
                        'checkbox',
                        'number',
                      ],
                      {
                        example: 'number',
                        description:
                          'カスタム申請項目の入力形式<br>\n経費科目に登録されているカスタム申請項目の入力形式と一致しない場合は400エラーになります。',
                        default: undefined,
                      },
                    ),
                    value: t.Optional(t.Unknown()),
                  }),
                  {
                    description:
                      'カスタム申請項目の値一覧（配列）<br>\n経費科目に設定されたカスタム申請項目に対する入力値を指定します。カスタム申請項目の一覧は経費科目APIから取得してください。<br>\n明細行のカスタム申請項目の値は、指定したcustom_valuesの内容で置き換えられます。custom_valuesに含まれない既存の値は削除されるため、更新後も残したい値は必ずcustom_valuesに含めてください。<br>\n金額の自動計算が設定された経費科目では、custom_valuesから計算した金額とamountが一致しない場合は400エラーになります（サーバー側の計算結果でamountを上書きすることはありません）。',
                  },
                ),
              ),
              tag_assignment: t.Optional(
                t.Union([
                  t.String({
                    example: 'line',
                    description:
                      '明細行の部門・メモタグ・セグメントの付与先<br>\n<ul>\n  <li>application: 申請全体に付与（画面の「申請全体に合わせる」）。申請全体のsection_id・tag_ids・segment_1〜3_tag_idを明細行に適用します。明細に個別付与した部門・メモタグ・セグメントは削除されます。明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定しても無視します。</li>\n  <li>line: 明細に個別付与（画面の「個別付与」）。明細行の部門・メモタグ・セグメントを、明細行のsection_id・tag_ids・segment_1〜3_tag_idの内容で置き換えます。指定しなかった項目は空になるため、更新後も残したい値は必ず指定してください。</li>\n</ul>\n未指定またはnullの場合、既存の明細行の部門・メモタグ・セグメントと付与先は変更しません（申請全体のsection_id・tag_ids・segment_1〜3_tag_idと異なり、省略しても削除されません）。新規に追加する明細行は申請全体に付与（application）として作成します。<br>\nただし未指定またはnullの場合、経費科目の利用可否は明細行の部門ではなく申請全体のsection_idで判定します。個別付与した明細行で部門の利用制限がある経費科目を使っている場合に申請中（draft: false）にするときは、lineを指定し、明細行のsection_id・tag_ids・segment_1〜3_tag_idも指定してください。<br>\n個別付与した明細行を申請全体に合わせるには、applicationを指定してください。<br>\n明細行のsection_id・tag_ids・segment_1〜3_tag_idを指定する場合は、lineを指定してください。tag_assignmentを指定せずにこれらを指定すると400エラーになります。<br>\n上記以外の値を指定すると400エラーになります。',
                  }),
                  t.Null(),
                ]),
              ),
              section_id: t.Optional(
                t.Union([
                  t.Integer({
                    format: 'int64',
                    minimum: 1,
                    maximum: 9007199254740991,
                    example: 101,
                    description:
                      '明細行の部門ID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合は部門なしになります。<br>\n存在しない部門や、申請者が利用できない部門を指定すると400エラーになります。',
                  }),
                  t.Null(),
                ]),
              ),
              tag_ids: t.Optional(
                t.Array(
                  t.Integer({
                    format: 'int64',
                    minimum: 1,
                    maximum: 9007199254740991,
                    example: 202,
                  }),
                  {
                    description:
                      '明細行のメモタグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定の場合はメモタグなしになります。<br>\n存在しないメモタグを指定すると400エラーになります。',
                  },
                ),
              ),
              segment_1_tag_id: t.Optional(
                t.Union([
                  t.Integer({
                    format: 'int64',
                    minimum: 1,
                    maximum: 9007199254740991,
                    example: 1,
                    description:
                      '明細行のセグメント１タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント１タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント１が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                  }),
                  t.Null(),
                ]),
              ),
              segment_2_tag_id: t.Optional(
                t.Union([
                  t.Integer({
                    format: 'int64',
                    minimum: 1,
                    maximum: 9007199254740991,
                    example: 2,
                    description:
                      '明細行のセグメント２タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント２タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント２が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                  }),
                  t.Null(),
                ]),
              ),
              segment_3_tag_id: t.Optional(
                t.Union([
                  t.Integer({
                    format: 'int64',
                    minimum: 1,
                    maximum: 9007199254740991,
                    example: 3,
                    description:
                      '明細行のセグメント３タグID<br>\ntag_assignmentにlineを指定した場合のみ有効です。未指定またはnullの場合はセグメント３タグなしになります。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。事業所でセグメント３が利用可能なプラン契約・設定になっている必要があります。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
                  }),
                  t.Null(),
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
  approval_flow_route_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        '申請経路ID<br>\n<ul>\n    <li>経費申請のステータスを申請中として作成する場合は、必ず指定してください。</li>\n    <li>指定する申請経路IDは、申請経路APIを利用して取得してください。</li>\n    <li>\n        未指定の場合は、基本経路を設定している事業所では基本経路が、基本経路を設定していない事業所では利用可能な申請経路の中から最初の申請経路が自動的に使用されます。\n        <ul>\n          <li>意図しない申請経路を持った経費申請の作成を防ぐために、使用する申請経路IDを指定することを推奨します。</li>\n        </ul>\n    </li>\n    <li>\n        法人スタータープラン、法人スタンダードプラン（および旧法人ベーシックプラン）の事業所では以下のデフォルトで用意された申請経路のみ指定できます\n        <ul>\n        <li>指定なし</li>\n        <li>承認者を指定</li>\n        </ul>\n    </li>\n</ul>\n',
    }),
  ),
  approver_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        '承認者のユーザーID<br>\n指定する承認者のユーザーIDは、申請経路APIを利用して取得してください。\n',
    }),
  ),
  applicant_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
      }),
      t.Null(),
    ]),
  ),
  approval_flow_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
      }),
      t.Null(),
    ]),
  ),
  draft: t.Optional(
    t.Boolean({
      example: true,
      description:
        '経費申請のステータス<br>\nfalseを指定した時は申請中（in_progress）で経費申請を更新します。<br>\ntrueを指定した時は下書き（draft）で経費申請を更新します。<br>\n未指定の時は下書きとみなして経費申請を更新します。\n',
    }),
  ),
  parent_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 2,
        description:
          '親申請ID(法人アドバンスプラン（および旧法人プロフェッショナルプラン）, 法人エンタープライズプラン)<br>\n<ul>\n  <li>承認済みの既存各種申請IDのみ指定可能です。</li>\n  <li>各種申請一覧APIを利用して取得してください。</li>\n  <li>親申請の種別を購買申請にする場合は parent_type に PurchaseRequest を指定してください。</li>\n  <li>null を指定すると、現在設定されている親申請との関連付けを解除します。</li>\n  <li>キーを指定しない場合、親申請は更新されません（他のフィールドと同じキー未指定=更新なしの挙動）。</li>\n</ul>\n',
      }),
      t.Null(),
    ]),
  ),
  parent_type: t.Optional(
    t.String({
      example: 'ApprovalRequest',
      description:
        '親申請の種別 (parent_id を指定した場合のみ有効)<br>\n<ul>\n  <li>ApprovalRequest: 各種申請 (parent_type 未指定時のデフォルト)</li>\n  <li>PurchaseRequest: 購買申請</li>\n</ul>\n上記以外の値を指定するとバリデーションエラーになります。\n',
    }),
  ),
  segment_1_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        'セグメント１タグID<br>\n未指定の場合はセグメント１タグなしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
    }),
  ),
  segment_2_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 2,
      description:
        'セグメント２タグID<br>\n未指定の場合はセグメント２タグなしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
    }),
  ),
  segment_3_tag_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 3,
      description:
        'セグメント３タグID<br>\n未指定の場合はセグメント３タグなしで更新されます。<br>\n明細行のtag_assignmentがapplication（申請全体に付与）の明細行にも同じ値が適用されます。<br>\nセグメントタグ一覧の取得APIを利用して取得してください。<br>\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a><br>\n',
    }),
  ),
})

export const ExpenseApplicationActionCreateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  approval_action: t.UnionEnum(
    ['approve', 'force_approve', 'cancel', 'reject', 'feedback', 'force_feedback'],
    {
      example: 'approve',
      description:
        '操作(approve: 承認する、force_approve: 特権承認する、cancel: 申請を取り消す、reject: 却下する、feedback: 申請者へ差し戻す、force_feedback: 承認済み・却下済みを取り消す)',
      default: undefined,
    },
  ),
  target_step_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description:
      '対象承認ステップID 経費申請の取得APIレスポンス.current_step_idを送信してください。',
  }),
  target_round: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description:
      '対象round。差し戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。経費申請の取得APIレスポンス.current_roundを送信してください。',
  }),
  next_approver_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '次ステップの承認者のユーザーID',
      }),
      t.Null(),
    ]),
  ),
  next_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '次ステップの承認部門ID<br>\n次の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
      }),
      t.Null(),
    ]),
  ),
})

export const ExpenseApplicationParentApprovableRequestUpdateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  parent_id: t.Union([
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        '各種申請ID\n- 経費申請に関連付ける各種申請IDを指定します\n- 閲覧権限のある承認済みの既存各種申請IDのみ指定ができます\n- 既に経費申請に紐付いている各種申請との関連は解除されます\n- 経費申請に紐付く各種申請を解除する場合はnullを指定してください\n',
    }),
    t.Null(),
  ]),
})

export const PaymentRequestCreateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  title: t.String({ example: '仕入代金支払い', description: '申請タイトル（250文字以内）' }),
  application_date: t.Optional(
    t.String({
      example: '2019-12-17',
      description: '申請日 (yyyy-mm-dd)\n指定しない場合は当日の日付が登録されます。',
    }),
  ),
  description: t.Optional(
    t.String({
      example: '◯◯連携先ID: cx12345',
      description: '備考。未指定の場合は空文字列になります。',
    }),
  ),
  payment_request_lines: t.Array(
    t.Object({
      line_type: t.Optional(
        t.UnionEnum(['deal_line', 'negative_line', 'withholding_tax'], {
          example: 'deal_line',
          description:
            '行の種類（デフォルトは `deal_line`）\n* `deal_line` - 支払依頼の通常取引行\n* `negative_line` - 支払依頼の控除・マイナス行\n* `withholding_tax` - 源泉所得税行（1件のみ指定可能）',
          default: undefined,
        }),
      ),
      description: t.Optional(t.String({ example: '原稿料', description: '内容' })),
      amount: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 99999999999,
        example: 30000,
        description:
          '金額（円、税込）。申請中 (draft=false) で作成する場合は0より大きい値を指定してください。',
      }),
      account_item_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '勘定科目ID（`/api/1/account_items` のレスポンス id で取得できます）',
          }),
          t.Null(),
        ]),
      ),
      tax_code: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 2147483647,
          example: 1,
          description:
            '税区分コード\n勘定科目IDを指定する場合は必須です。税区分コードは `/api/1/taxes/codes` で取得できます。',
        }),
      ),
      item_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '品目ID（`/api/1/items` のレスポンス id で取得できます）',
        }),
      ),
      section_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '部門ID（`/api/1/sections` のレスポンス id で取得できます）',
        }),
      ),
      tag_ids: t.Optional(
        t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }), {
          example: [1, 2, 3],
          description: 'メモタグID の配列（`/api/1/tags` のレスポンス id で取得できます）',
        }),
      ),
      segment_1_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            'セグメント１タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント１が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
        }),
      ),
      segment_2_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            'セグメント２タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント２が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
        }),
      ),
      segment_3_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            'セグメント３タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント３が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
        }),
      ),
    }),
    {
      description:
        '支払依頼の項目行一覧（配列）。最大100行までです。\n通常行 (line_type=`deal_line`) を最低1行含める必要があり、控除・マイナス行 (`negative_line`) や源泉所得税行 (`withholding_tax`) だけで構成することはできません。\n申請中 (draft=false) で作成する場合は、通常行の合計金額が控除・マイナス行と源泉所得税行の合計金額より大きい必要があります。',
    },
  ),
  approver_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        '承認者のユーザーID\n「承認者を指定」の申請経路 (resource_type: `selected_user`) を利用する場合に指定してください。\n指定する承認者のユーザーIDは、申請経路取得API (`/api/1/approval_flow_routes`) のレスポンス steps[].users_ids から取得できます。',
    }),
  ),
  approval_flow_route_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description:
      '申請経路ID\n指定する申請経路IDは、申請経路一覧API (`/api/1/approval_flow_routes`) のレスポンス id から取得してください。\nusages に `PaymentRequest` を含む申請経路のみ利用可能です。',
  }),
  applicant_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
      }),
      t.Null(),
    ]),
  ),
  approval_flow_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
      }),
      t.Null(),
    ]),
  ),
  parent_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 2,
        description:
          '親申請ID\n法人エンタープライズプラン、法人アドバンスプラン（および旧法人プロフェッショナルプラン）で利用できます。\n承認済みの既存各種申請IDまたは購買申請IDのみ指定可能です（各種申請一覧API `/api/1/approval_requests`、購買申請一覧API `/api/1/purchase_requests` で取得できます）。\n親申請の種別を購買申請にする場合は parent_type に `PurchaseRequest` を指定してください。',
      }),
      t.Null(),
    ]),
  ),
  parent_type: t.Optional(
    t.Union([
      t.UnionEnum(['ApprovalRequest', 'PurchaseRequest'], {
        example: 'ApprovalRequest',
        description:
          '親申請の種別（parent_id を指定した場合のみ有効）\n* `ApprovalRequest` - 各種申請（parent_type 未指定時のデフォルト）\n* `PurchaseRequest` - 購買申請\n\n上記以外の値を指定するとバリデーションエラーになります。',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  draft: t.Boolean({
    example: true,
    description:
      '支払依頼のステータス\n* `true` - 下書き (draft) で支払依頼を作成します\n* `false` - 申請中 (in_progress) で支払依頼を作成します',
  }),
  document_code: t.Optional(
    t.String({ maxLength: 255, example: '2', description: '請求書番号（255文字以内）' }),
  ),
  receipt_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }), {
      description: 'ファイルボックス（証憑ファイル）ID の配列（`/api/1/receipts` で取得できます）',
    }),
  ),
  issue_date: t.String({ example: '2019-12-17', description: '発生日 (yyyy-mm-dd)' }),
  payment_date: t.Optional(
    t.Union([
      t.String({
        example: '2019-12-17',
        description: '支払期限 (yyyy-mm-dd)。指定しない場合は null で登録されます。',
      }),
      t.Null(),
    ]),
  ),
  payment_method: t.Optional(
    t.UnionEnum(
      ['none', 'domestic_bank_transfer', 'abroad_bank_transfer', 'account_transfer', 'credit_card'],
      {
        example: 'none',
        description:
          '支払方法（デフォルトは `none`）\n* `none` - 指定なし\n* `domestic_bank_transfer` - 国内振込\n* `abroad_bank_transfer` - 国外振込\n* `account_transfer` - 口座振替\n* `credit_card` - クレジットカード',
        default: undefined,
      },
    ),
  ),
  partner_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 201,
        description: '支払先の取引先ID（`/api/1/partners` のレスポンス id で取得できます）',
      }),
      t.Null(),
    ]),
  ),
  partner_code: t.Optional(
    t.Union([
      t.String({
        example: 'code001',
        description:
          '支払先の取引先コード\npartner_id と同時指定した場合は partner_id が優先され、partner_code は無視されます。\n取引先コードを利用するには事業所側で「取引先コードを利用する」設定が有効になっている必要があります。',
      }),
      t.Null(),
    ]),
  ),
  bank_code: t.Optional(
    t.String({
      maxLength: 4,
      example: '0001',
      description:
        '銀行コード（半角数字1桁〜4桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
    }),
  ),
  bank_name: t.Optional(
    t.String({
      maxLength: 255,
      example: 'freee銀行',
      description:
        '銀行名（255文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
    }),
  ),
  bank_name_kana: t.Optional(
    t.String({
      maxLength: 15,
      example: 'フリーギンコウ',
      description:
        '銀行名（カナ）（15文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
    }),
  ),
  branch_code: t.Optional(
    t.String({
      maxLength: 3,
      example: '101',
      description:
        '支店番号（半角数字1桁〜3桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
    }),
  ),
  branch_name: t.Optional(
    t.String({
      maxLength: 255,
      example: '銀座支店',
      description:
        '支店名（255文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
    }),
  ),
  branch_kana: t.Optional(
    t.String({
      maxLength: 15,
      example: 'ギンザシテン',
      description:
        '支店名（カナ）（15文字以内）\n指定可能な文字は、英数・カナ・丸括弧・ハイフン・スペースのみです。\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
    }),
  ),
  account_name: t.Optional(
    t.String({
      maxLength: 48,
      example: 'フリータロウ',
      description:
        '受取人名（カナ）（48文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
    }),
  ),
  account_number: t.Optional(
    t.String({
      maxLength: 7,
      example: '1010101',
      description:
        '口座番号（半角数字1桁〜7桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
    }),
  ),
  account_type: t.Optional(
    t.UnionEnum(['ordinary', 'checking', 'earmarked', 'savings', 'other'], {
      example: 'ordinary',
      description:
        '口座種別（デフォルトは `ordinary`）\n* `ordinary` - 普通\n* `checking` - 当座\n* `earmarked` - 納税準備預金\n* `savings` - 貯蓄\n* `other` - その他\n\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
      default: undefined,
    }),
  ),
  qualified_invoice_status: t.Optional(
    t.UnionEnum(['qualified', 'not_qualified', 'unspecified'], {
      example: 'qualified',
      description:
        '適格請求書発行事業者の区分（キーを省略した場合は `unspecified` が適用されます）\n* `qualified` - 該当する\n* `not_qualified` - 該当しない\n* `unspecified` - 未選択\n\n支払依頼をインボイス要件をみたす申請として扱うかどうかを表します。\n以下の場合は `unspecified` 以外を指定できません:\n- issue_date が 2023年9月30日以前の場合\n- 事業所側のインボイス経過措置の税区分の設定が「使用する」になっていない場合',
      default: undefined,
    }),
  ),
})

export const PaymentRequestUpdateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  title: t.String({
    example: '仕入代金支払い',
    description:
      '申請タイトル（250文字以内）\n申請中 (in_progress) の支払依頼に対しては更新できません。下書き状態もしくは差戻し状態の場合のみ有効です。',
  }),
  application_date: t.Optional(
    t.String({
      example: '2019-12-17',
      description:
        '申請日 (yyyy-mm-dd)\n指定しない場合は当日の日付が登録されます。\n申請中 (in_progress) の支払依頼に対しては更新できません。下書き状態もしくは差戻し状態の場合のみ有効です。',
    }),
  ),
  description: t.Optional(
    t.String({
      example: '◯◯連携先ID: cx12345',
      description: '備考。未指定の場合は空文字列で登録されます。',
    }),
  ),
  payment_request_lines: t.Array(
    t.Object({
      id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '支払依頼の項目行ID\n既存項目行を更新する場合に指定します。ID を指定しない項目行は新規行として追加されます。\npayment_request_lines に含まれない既存の項目行は削除されます。更新後も残したい行は、必ず支払依頼の項目行 ID を指定して payment_request_lines に含めてください。',
        }),
      ),
      line_type: t.Optional(
        t.UnionEnum(['deal_line', 'negative_line', 'withholding_tax'], {
          example: 'deal_line',
          description:
            '行の種類（デフォルトは `deal_line`）\n* `deal_line` - 支払依頼の通常取引行\n* `negative_line` - 支払依頼の控除・マイナス行\n* `withholding_tax` - 源泉所得税行（1件のみ指定可能）',
          default: undefined,
        }),
      ),
      description: t.Optional(t.String({ example: '原稿料', description: '内容' })),
      amount: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 99999999999,
        example: 30000,
        description:
          '金額（円、税込）。申請中 (draft=false) で更新する場合は0より大きい値を指定してください。',
      }),
      account_item_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '勘定科目ID（`/api/1/account_items` のレスポンス id で取得できます）',
          }),
          t.Null(),
        ]),
      ),
      tax_code: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 2147483647,
          example: 1,
          description:
            '税区分コード\n勘定科目IDを指定する場合は必須です。税区分コードは `/api/1/taxes/codes` で取得できます。',
        }),
      ),
      item_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '品目ID（`/api/1/items` のレスポンス id で取得できます）',
        }),
      ),
      section_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '部門ID（`/api/1/sections` のレスポンス id で取得できます）',
        }),
      ),
      tag_ids: t.Optional(
        t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }), {
          example: [1, 2, 3],
          description: 'メモタグID の配列（`/api/1/tags` のレスポンス id で取得できます）',
        }),
      ),
      segment_1_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            'セグメント１タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント１が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
        }),
      ),
      segment_2_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            'セグメント２タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント２が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
        }),
      ),
      segment_3_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            'セグメント３タグID\nセグメントタグ一覧API (`/api/1/segments/{segment_id}/tags`) で取得できます。\n事業所側でセグメント３が利用可能なプラン契約になっている必要があります。\n<a href="https://support.freee.co.jp/hc/ja/articles/360020679611" target="_blank">セグメント（分析用タグ）の設定</a>',
        }),
      ),
    }),
    {
      description:
        '支払依頼の項目行一覧（配列）。最大100行までです。\n通常行 (line_type=`deal_line`) を最低1行含める必要があり、控除・マイナス行 (`negative_line`) や源泉所得税行 (`withholding_tax`) だけで構成することはできません。\n申請中 (draft=false) で更新する場合は、通常行の合計金額が控除・マイナス行と源泉所得税行の合計金額より大きい必要があります。',
    },
  ),
  approver_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        '承認者のユーザーID\n「承認者を指定」の申請経路 (resource_type: `selected_user`) を利用する場合に指定してください。\n指定する承認者のユーザーIDは、申請経路取得API (`/api/1/approval_flow_routes`) のレスポンス steps[].users_ids から取得できます。\n申請中 (in_progress) の支払依頼に対しては更新できません。下書き状態もしくは差戻し状態の場合のみ有効です。',
    }),
  ),
  approval_flow_route_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description:
      '申請経路ID\n指定する申請経路IDは、申請経路一覧API (`/api/1/approval_flow_routes`) のレスポンス id から取得してください。\nusages に `PaymentRequest` を含む申請経路のみ利用可能です。\n申請中 (in_progress) の支払依頼に対しては更新できません。下書き状態もしくは差戻し状態の場合のみ有効です。',
  }),
  applicant_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
      }),
      t.Null(),
    ]),
  ),
  approval_flow_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
      }),
      t.Null(),
    ]),
  ),
  parent_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 2,
        description:
          '親申請ID\n法人エンタープライズプラン、法人アドバンスプラン（および旧法人プロフェッショナルプラン）で利用できます。\n承認済みの既存各種申請IDまたは購買申請IDのみ指定可能です（各種申請一覧API `/api/1/approval_requests`、購買申請一覧API `/api/1/purchase_requests` で取得できます）。\n* 親申請の種別を購買申請にする場合は parent_type に `PurchaseRequest` を指定してください。\n* `null` を指定すると、現在設定されている親申請との関連付けを解除します。\n* キーを指定しない場合、親申請は更新されません。\n* 親申請の更新には、申請フォームの設定で申請者（申請中の場合は承認者）による親申請の変更が許可されている必要があります。',
      }),
      t.Null(),
    ]),
  ),
  parent_type: t.Optional(
    t.Union([
      t.UnionEnum(['ApprovalRequest', 'PurchaseRequest'], {
        example: 'ApprovalRequest',
        description:
          '親申請の種別（parent_id を指定した場合のみ有効）\n* `ApprovalRequest` - 各種申請（parent_type 未指定時のデフォルト）\n* `PurchaseRequest` - 購買申請\n\n上記以外の値を指定するとバリデーションエラーになります。',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  draft: t.Boolean({
    example: true,
    description:
      '支払依頼のステータス\n* `true` - 下書き (draft) で支払依頼を更新します\n* `false` - 申請中 (in_progress) で支払依頼を更新します',
  }),
  document_code: t.Optional(
    t.String({ maxLength: 255, example: '2', description: '請求書番号（255文字以内）' }),
  ),
  receipt_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }), {
      description: 'ファイルボックス（証憑ファイル）ID の配列（`/api/1/receipts` で取得できます）',
    }),
  ),
  issue_date: t.String({ example: '2019-12-17', description: '発生日 (yyyy-mm-dd)' }),
  payment_date: t.Optional(
    t.Union([
      t.String({
        example: '2019-12-17',
        description: '支払期限 (yyyy-mm-dd)。指定しない場合は null で登録されます。',
      }),
      t.Null(),
    ]),
  ),
  payment_method: t.Optional(
    t.UnionEnum(
      ['none', 'domestic_bank_transfer', 'abroad_bank_transfer', 'account_transfer', 'credit_card'],
      {
        example: 'none',
        description:
          '支払方法（デフォルトは `none`）\n* `none` - 指定なし\n* `domestic_bank_transfer` - 国内振込\n* `abroad_bank_transfer` - 国外振込\n* `account_transfer` - 口座振替\n* `credit_card` - クレジットカード',
        default: undefined,
      },
    ),
  ),
  partner_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 201,
        description: '支払先の取引先ID（`/api/1/partners` のレスポンス id で取得できます）',
      }),
      t.Null(),
    ]),
  ),
  partner_code: t.Optional(
    t.Union([
      t.String({
        example: 'code001',
        description:
          '支払先の取引先コード\npartner_id と同時指定した場合は partner_id が優先され、partner_code は無視されます。\n取引先コードを利用するには事業所側で「取引先コードを利用する」設定が有効になっている必要があります。',
      }),
      t.Null(),
    ]),
  ),
  bank_code: t.Optional(
    t.String({
      maxLength: 4,
      example: '0001',
      description:
        '銀行コード（半角数字1桁〜4桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
    }),
  ),
  bank_name: t.Optional(
    t.String({
      maxLength: 255,
      example: 'freee銀行',
      description:
        '銀行名（255文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
    }),
  ),
  bank_name_kana: t.Optional(
    t.String({
      maxLength: 15,
      example: 'フリーギンコウ',
      description:
        '銀行名（カナ）（15文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
    }),
  ),
  branch_code: t.Optional(
    t.String({
      maxLength: 3,
      example: '101',
      description:
        '支店番号（半角数字1桁〜3桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
    }),
  ),
  branch_name: t.Optional(
    t.String({
      maxLength: 255,
      example: '銀座支店',
      description:
        '支店名（255文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
    }),
  ),
  branch_kana: t.Optional(
    t.String({
      maxLength: 15,
      example: 'ギンザシテン',
      description:
        '支店名（カナ）（15文字以内）\n指定可能な文字は、英数・カナ・丸括弧・ハイフン・スペースのみです。\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
    }),
  ),
  account_name: t.Optional(
    t.String({
      maxLength: 48,
      example: 'フリータロウ',
      description:
        '受取人名（カナ）（48文字以内）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
    }),
  ),
  account_number: t.Optional(
    t.String({
      maxLength: 7,
      example: '1010101',
      description:
        '口座番号（半角数字1桁〜7桁）\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
    }),
  ),
  account_type: t.Optional(
    t.UnionEnum(['ordinary', 'checking', 'earmarked', 'savings', 'other'], {
      example: 'ordinary',
      description:
        '口座種別（デフォルトは `ordinary`）\n* `ordinary` - 普通\n* `checking` - 当座\n* `earmarked` - 納税準備預金\n* `savings` - 貯蓄\n* `other` - その他\n\npartner_id / partner_code で支払先を指定した場合は無視され、取引先の振込先口座の値が採用されます。',
      default: undefined,
    }),
  ),
  qualified_invoice_status: t.Optional(
    t.UnionEnum(['qualified', 'not_qualified', 'unspecified'], {
      example: 'qualified',
      description:
        '適格請求書発行事業者の区分（キーを省略した場合は `unspecified` が適用されます）\n* `qualified` - 該当する\n* `not_qualified` - 該当しない\n* `unspecified` - 未選択\n\n支払依頼をインボイス要件をみたす申請として扱うかどうかを表します。\n以下の場合は `unspecified` 以外を指定できません:\n- issue_date が 2023年9月30日以前の場合\n- 事業所側のインボイス経過措置の税区分の設定が「使用する」になっていない場合',
      default: undefined,
    }),
  ),
})

export const PartnerCreateParamsSchema = t.Object(
  {
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID。作成先の事業所を指定します。',
    }),
    name: t.String({
      maxLength: 255,
      example: '新しい取引先',
      description: '取引先名 (255 文字以内、事業所内で重複不可)。取引・請求書で参照される表示名。',
    }),
    code: t.Optional(
      t.String({
        example: 'code001',
        description:
          '取引先コード。事業所設定で「取引先コードの利用」を有効にしている場合は必須で、事業所内で重複不可。無効な事業所では指定するとエラーになります。',
      }),
    ),
    shortcut1: t.Optional(
      t.String({
        maxLength: 255,
        example: 'NEWPARTNER',
        description: 'ショートカット1 (255 文字以内)。取引先検索用の任意キーワード。',
      }),
    ),
    shortcut2: t.Optional(
      t.String({
        maxLength: 255,
        example: '502',
        description: 'ショートカット2 (255 文字以内)。shortcut1 と併用可能な補助キーワード。',
      }),
    ),
    org_code: t.Optional(
      t.Union([
        t.UnionEnum([1, 2], {
          example: 1,
          description:
            '事業所種別。\n<ul>\n  <li>null: 未設定（デフォルト）</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    country_code: t.Optional(
      t.UnionEnum(['JP', 'ZZ'], {
        example: 'JP',
        description:
          '地域。指定しない場合は JP になります。\n<ul>\n  <li>JP: 国内</li>\n  <li>ZZ: 国外</li>\n</ul>\n',
        default: undefined,
      }),
    ),
    long_name: t.Optional(
      t.String({
        maxLength: 255,
        example: '株式会社ABC商店',
        description:
          '正式名称（255 文字以内）。取引先の正式な法人・屋号名称。請求書などの帳票に印字される名称。',
      }),
    ),
    name_kana: t.Optional(
      t.String({
        maxLength: 255,
        example: 'エービーシーショウテン',
        description:
          'カナ名称（255 文字以内）。取引先名の全角カナ表記。Web 画面のカナ検索で利用されます。',
      }),
    ),
    default_title: t.Optional(
      t.String({
        example: '御中',
        description:
          '敬称。請求書などで取引先名の後ろに付与される敬称。御中、様、(空白) の 3 つから選択します。',
      }),
    ),
    phone: t.Optional(
      t.String({
        example: '03-1234-5678',
        description: '電話番号。取引先の連絡先電話番号。フォーマット制約はありません。',
      }),
    ),
    contact_name: t.Optional(
      t.String({
        maxLength: 255,
        example: 'freee太郎',
        description: '担当者 氏名 (255 文字以内)。取引先窓口の担当者名。',
      }),
    ),
    email: t.Optional(
      t.String({
        maxLength: 255,
        example: 'contact@example.com',
        description: '担当者 メールアドレス (255 文字以内)。取引先窓口の担当者メールアドレス。',
      }),
    ),
    payer_walletable_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            "振込元口座ID（一括振込ファイル用）。walletable の type が 'bank_account' の口座 ID のみ指定できます。未設定にする場合は null を指定してください。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能で、それ未満の事業所では指定しても無視されます。",
        }),
        t.Null(),
      ]),
    ),
    transfer_fee_handling_side: t.Optional(
      t.UnionEnum(['payer', 'payee'], {
        example: 'payer',
        description:
          '振込手数料負担（一括振込ファイル用）。指定しない場合は payer になります。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能で、それ未満の事業所では指定しても無視されます。\n<ul>\n  <li>payer: 振込元（当方）負担</li>\n  <li>payee: 振込先（先方）負担</li>\n</ul>\n',
        default: undefined,
      }),
    ),
    qualified_invoice_issuer: t.Optional(
      t.Boolean({
        example: false,
        description:
          'インボイス制度適格請求書発行事業者フラグ。デフォルトは false。\n<ul>\n  <li>true: 適格請求書発行事業者</li>\n  <li>false: 非対象事業者</li>\n</ul>\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
        default: false,
      }),
    ),
    invoice_registration_number: t.Optional(
      t.Union([
        t.String({
          pattern: '^T?[1-9][0-9]{12}$',
          minLength: 13,
          maxLength: 14,
          example: 'T1000000000001',
          description:
            'インボイス制度適格請求書発行事業者登録番号。先頭 T + 数字 13 桁の固定 14 文字（先頭 T なしの数字 13 桁も許容）。\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
        }),
        t.Null(),
      ]),
    ),
    address_attributes: t.Optional(
      t.Object(
        {
          zipcode: t.Optional(
            t.String({
              maxLength: 8,
              example: '000-0000',
              description: '郵便番号（ハイフン含む可、8 文字以内）。',
            }),
          ),
          prefecture_code: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: -1,
              maximum: 46,
              example: 4,
              description:
                '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
            }),
          ),
          street_name1: t.Optional(
            t.String({
              maxLength: 255,
              example: '千代田区丸の内1-1-1',
              description: '市区町村・番地（255 文字以内）。',
            }),
          ),
          street_name2: t.Optional(
            t.String({
              maxLength: 255,
              example: 'freeeビル 10F',
              description: '建物名・部屋番号など（255 文字以内）。',
            }),
          ),
        },
        {
          description:
            '住所情報。省略した場合、address_attributes 自体が未設定になります。country_code を指定していれば address_attributes を省略しても地域は反映されます。',
        },
      ),
    ),
    partner_doc_setting_attributes: t.Optional(
      t.Object(
        {
          sending_method: t.Optional(
            t.Union([
              t.UnionEnum(
                [
                  'email',
                  'posting',
                  'email_and_posting',
                  'pdf_delivery',
                  'pdf_delivery_and_posting',
                ],
                {
                  example: 'posting',
                  description:
                    '請求書送付方法。null を指定すると未設定になります。\n<ul>\n  <li>email: メール</li>\n  <li>posting: 郵送</li>\n  <li>email_and_posting: メールと郵送</li>\n  <li>pdf_delivery: メール（PDFファイル添付）</li>\n  <li>pdf_delivery_and_posting: メール（PDFファイル添付）と郵送</li>\n</ul>\n',
                  default: undefined,
                },
              ),
              t.Null(),
            ]),
          ),
        },
        { description: '請求書送付方法の設定。' },
      ),
    ),
    partner_bank_account_attributes: t.Optional(
      t.Object(
        {
          bank_name: t.Optional(t.String({ example: 'freee銀行', description: '銀行名。' })),
          bank_name_kana: t.Optional(
            t.String({ example: 'フリーギンコウ', description: '銀行名（カナ）。' }),
          ),
          bank_code: t.Optional(
            t.String({ example: '0001', description: '銀行コード（4 桁の統一金融機関コード）。' }),
          ),
          branch_name: t.Optional(t.String({ example: '銀座支店', description: '支店名。' })),
          branch_kana: t.Optional(
            t.String({ example: 'ギンザシテン', description: '支店名（カナ）。' }),
          ),
          branch_code: t.Optional(t.String({ example: '101', description: '支店番号（3 桁）。' })),
          account_type: t.Optional(
            t.String({
              example: 'ordinary',
              description:
                '口座種別。指定しない場合は ordinary になります。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
            }),
          ),
          account_number: t.Optional(t.String({ example: '1010101', description: '口座番号。' })),
          long_account_name: t.Optional(
            t.String({ example: 'freee太郎', description: '受取人名。' }),
          ),
          account_name: t.Optional(
            t.String({
              example: 'フリータロウ',
              description: '受取人名（カナ）。全銀フォーマットで送信する際に使用されます。',
            }),
          ),
        },
        { description: '銀行口座情報（この取引先の受取口座）。' },
      ),
    ),
    payment_term_attributes: t.Optional(
      t.Object(
        {
          cutoff_day: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 32,
              example: 15,
              description:
                '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
            }),
          ),
          additional_months: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 6,
              example: 1,
              description:
                '支払月。締め日から数えて何ヶ月後に支払うか。当月を指定する場合は 0 を指定してください。',
            }),
          ),
          fixed_day: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 32,
              example: 32,
              description:
                '支払日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
            }),
          ),
        },
        {
          description:
            '支払期日設定。この取引先への支払日を締め日基準で計算するための設定。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day を組み合わせて指定します。',
        },
      ),
    ),
    invoice_payment_term_attributes: t.Optional(
      t.Object(
        {
          cutoff_day: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 32,
              example: 15,
              description:
                '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
            }),
          ),
          additional_months: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 6,
              example: 1,
              description:
                '入金月。締め日から数えて何ヶ月後に入金されるか。当月を指定する場合は 0 を指定してください。',
            }),
          ),
          fixed_day: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 32,
              example: 32,
              description:
                '入金日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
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
  { description: '取引先作成のリクエストパラメータ。POST /api/1/partners のリクエストボディ。' },
)

export const PartnerUpdateParamsSchema = t.Object(
  {
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID。取引先が属する事業所を指定します。',
    }),
    name: t.String({
      maxLength: 255,
      example: '新しい取引先',
      description: '取引先名 (255 文字以内、事業所内で重複不可)。',
    }),
    available: t.Optional(
      t.Boolean({
        example: false,
        description:
          '使用可能フラグ。false を指定すると Web 画面の入力候補として表示されなくなります（取引先自体は削除されません）。\n<ul>\n  <li>true: 使用可能</li>\n  <li>false: 使用停止</li>\n</ul>\n',
      }),
    ),
    shortcut1: t.Optional(
      t.String({
        maxLength: 255,
        example: 'NEWPARTNER',
        description: 'ショートカット1 (255 文字以内)。取引先検索用の任意キーワード。',
      }),
    ),
    shortcut2: t.Optional(
      t.String({
        maxLength: 255,
        example: '502',
        description: 'ショートカット2 (255 文字以内)。shortcut1 と併用可能な補助キーワード。',
      }),
    ),
    org_code: t.Optional(
      t.Union([
        t.UnionEnum([1, 2], {
          example: 1,
          description:
            '事業所種別。null を指定すると未設定に戻ります。\n<ul>\n  <li>null: 未設定</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    country_code: t.Optional(
      t.UnionEnum(['JP', 'ZZ'], {
        example: 'JP',
        description:
          '地域。指定しない場合は JP になります。\n<ul>\n  <li>JP: 国内</li>\n  <li>ZZ: 国外</li>\n</ul>\n',
        default: undefined,
      }),
    ),
    long_name: t.Optional(
      t.String({
        maxLength: 255,
        example: '株式会社ABC商店',
        description: '正式名称（255 文字以内）。取引先の正式な法人・屋号名称。',
      }),
    ),
    name_kana: t.Optional(
      t.String({
        maxLength: 255,
        example: 'エービーシーショウテン',
        description: 'カナ名称（255 文字以内）。取引先名の全角カナ表記。',
      }),
    ),
    default_title: t.Optional(
      t.String({ example: '御中', description: '敬称。御中、様、(空白) の 3 つから選択します。' }),
    ),
    phone: t.Optional(
      t.String({
        example: '03-1234-5678',
        description: '電話番号。フォーマット制約はありません。',
      }),
    ),
    contact_name: t.Optional(
      t.String({
        maxLength: 255,
        example: 'freee太郎',
        description: '担当者 氏名 (255 文字以内)。',
      }),
    ),
    email: t.Optional(
      t.String({
        maxLength: 255,
        example: 'contact@example.com',
        description: '担当者 メールアドレス (255 文字以内)。',
      }),
    ),
    payer_walletable_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            "振込元口座ID（一括振込ファイル用）。walletable の type が 'bank_account' の口座 ID のみ指定できます。未設定にする場合は null。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。",
        }),
        t.Null(),
      ]),
    ),
    transfer_fee_handling_side: t.Optional(
      t.UnionEnum(['payer', 'payee'], {
        example: 'payer',
        description:
          '振込手数料負担（一括振込ファイル用）。指定しない場合は payer になります。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。\n<ul>\n  <li>payer: 振込元（当方）負担</li>\n  <li>payee: 振込先（先方）負担</li>\n</ul>\n',
        default: undefined,
      }),
    ),
    qualified_invoice_issuer: t.Optional(
      t.Boolean({
        example: false,
        description:
          'インボイス制度適格請求書発行事業者フラグ。\n<ul>\n  <li>true: 適格請求書発行事業者</li>\n  <li>false: 非対象事業者</li>\n</ul>\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
      }),
    ),
    invoice_registration_number: t.Optional(
      t.Union([
        t.String({
          pattern: '^T?[1-9][0-9]{12}$',
          minLength: 13,
          maxLength: 14,
          example: 'T1000000000001',
          description:
            'インボイス制度適格請求書発行事業者登録番号。先頭 T + 数字 13 桁の固定 14 文字（先頭 T なしの数字 13 桁も許容）。\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
        }),
        t.Null(),
      ]),
    ),
    address_attributes: t.Optional(
      t.Object(
        {
          zipcode: t.Optional(
            t.String({
              maxLength: 8,
              example: '000-0000',
              description: '郵便番号（ハイフン含む可、8 文字以内）。',
            }),
          ),
          prefecture_code: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: -1,
              maximum: 46,
              example: 4,
              description:
                '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
            }),
          ),
          street_name1: t.Optional(
            t.String({
              maxLength: 255,
              example: '千代田区丸の内1-1-1',
              description: '市区町村・番地（255 文字以内）。',
            }),
          ),
          street_name2: t.Optional(
            t.String({
              maxLength: 255,
              example: 'freeeビル 10F',
              description: '建物名・部屋番号など（255 文字以内）。',
            }),
          ),
        },
        { description: '住所情報。指定した属性のみ更新されます（省略した属性は既存値を維持）。' },
      ),
    ),
    partner_doc_setting_attributes: t.Optional(
      t.Object(
        {
          sending_method: t.Optional(
            t.Union([
              t.UnionEnum(
                [
                  'email',
                  'posting',
                  'email_and_posting',
                  'pdf_delivery',
                  'pdf_delivery_and_posting',
                ],
                {
                  example: 'posting',
                  description:
                    '請求書送付方法。null を指定すると未設定になります。\n<ul>\n  <li>email: メール</li>\n  <li>posting: 郵送</li>\n  <li>email_and_posting: メールと郵送</li>\n  <li>pdf_delivery: メール（PDFファイル添付）</li>\n  <li>pdf_delivery_and_posting: メール（PDFファイル添付）と郵送</li>\n</ul>\n',
                  default: undefined,
                },
              ),
              t.Null(),
            ]),
          ),
        },
        { description: '請求書送付方法の設定。' },
      ),
    ),
    partner_bank_account_attributes: t.Optional(
      t.Object(
        {
          bank_name: t.Optional(t.String({ example: 'freee銀行', description: '銀行名。' })),
          bank_name_kana: t.Optional(
            t.String({ example: 'フリーギンコウ', description: '銀行名（カナ）。' }),
          ),
          bank_code: t.Optional(
            t.String({ example: '0001', description: '銀行コード（4 桁の統一金融機関コード）。' }),
          ),
          branch_name: t.Optional(t.String({ example: '銀座支店', description: '支店名。' })),
          branch_kana: t.Optional(
            t.String({ example: 'ギンザシテン', description: '支店名（カナ）。' }),
          ),
          branch_code: t.Optional(t.String({ example: '101', description: '支店番号（3 桁）。' })),
          account_type: t.Optional(
            t.String({
              example: 'ordinary',
              description:
                '口座種別。指定しない場合は既存値を維持します（空文字は ordinary で置き換わります）。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
            }),
          ),
          account_number: t.Optional(t.String({ example: '1010101', description: '口座番号。' })),
          long_account_name: t.Optional(
            t.String({ example: 'freee太郎', description: '受取人名。' }),
          ),
          account_name: t.Optional(
            t.String({
              example: 'フリータロウ',
              description: '受取人名（カナ）。全銀フォーマットで送信する際に使用されます。',
            }),
          ),
        },
        {
          description:
            '銀行口座情報（この取引先の受取口座）。指定した属性のみ更新されます。account_type に空文字を指定した場合は ordinary で置き換わる点に注意してください。',
        },
      ),
    ),
    payment_term_attributes: t.Optional(
      t.Union([
        t.Object(
          {
            cutoff_day: t.Optional(
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 32,
                example: 15,
                description:
                  '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
              }),
            ),
            additional_months: t.Optional(
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 6,
                example: 1,
                description:
                  '支払月。締め日から数えて何ヶ月後に支払うか。当月を指定する場合は 0 を指定してください。',
              }),
            ),
            fixed_day: t.Optional(
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 32,
                example: 32,
                description:
                  '支払日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
              }),
            ),
          },
          {
            description:
              '支払期日設定。null を指定すると期日設定を未設定に戻します。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります（一部だけの更新はできません）。',
          },
        ),
        t.Null(),
      ]),
    ),
    invoice_payment_term_attributes: t.Optional(
      t.Union([
        t.Object(
          {
            cutoff_day: t.Optional(
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 32,
                example: 15,
                description:
                  '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
              }),
            ),
            additional_months: t.Optional(
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 6,
                example: 1,
                description:
                  '入金月。締め日から数えて何ヶ月後に入金されるか。当月を指定する場合は 0 を指定してください。',
              }),
            ),
            fixed_day: t.Optional(
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 32,
                example: 32,
                description:
                  '入金日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を指定してください。',
              }),
            ),
          },
          {
            description:
              '請求の入金期日設定。null を指定すると期日設定を未設定に戻します。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります。',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      '取引先更新のリクエストパラメータ。PUT /api/1/partners/{id} および PUT /api/1/partners/code/{code} のリクエストボディ。PATCH 相当の挙動をするため、リクエストに含まれていない属性は既存値が維持されます（payment_term_attributes / invoice_payment_term_attributes のみ null 指定で未設定に戻せます）。',
  },
)

export const ReceiptCreateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  description: t.Optional(
    t.String({ maxLength: 255, example: 'タクシー利用', description: 'メモ (255文字以内)' }),
  ),
  receipt: t.File({
    description: '証憑ファイル（multipart/form-dataのファイルパートとして送信します）',
  }),
  receipt_metadatum_partner_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: 'freeeパートナー',
        description:
          '発行元。本APIではmultipart/form-dataで送信するため、更新APIと異なりreceipt_metadatum_のプレフィックスが付いたフラットなキー名で指定します。',
      }),
      t.Null(),
    ]),
  ),
  receipt_metadatum_issue_date: t.Optional(
    t.Union([t.String({ example: '2019-12-17', description: '発行日 (yyyy-mm-dd)' }), t.Null()]),
  ),
  receipt_metadatum_amount: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: -999999999999,
        maximum: 999999999999,
        example: 5250,
        description: '金額（円）',
      }),
      t.Null(),
    ]),
  ),
  qualified_invoice: t.Optional(
    t.UnionEnum(['qualified', 'not_qualified', 'unselected'], {
      example: 'qualified',
      description:
        '適格請求書等（qualified: 該当する、not_qualified: 該当しない、unselected: 未選択）。未指定の場合はOCR解析結果が採用されます。',
      default: undefined,
    }),
  ),
  document_type: t.Optional(
    t.UnionEnum(['receipt', 'invoice', 'other'], {
      example: 'receipt',
      description:
        '書類の種類（receipt: 領収書、invoice: 請求書、other: その他）。未指定の場合はOCR解析結果が採用されます。',
      default: undefined,
    }),
  ),
})

export const ReceiptUpdateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  description: t.Optional(
    t.String({ maxLength: 255, example: 'タクシー利用', description: 'メモ (255文字以内)' }),
  ),
  receipt_metadatum: t.Optional(
    t.Object(
      {
        partner_name: t.Optional(
          t.Union([
            t.String({ maxLength: 255, example: 'freeeパートナー', description: '発行元' }),
            t.Null(),
          ]),
        ),
        issue_date: t.Optional(
          t.Union([
            t.String({ example: '2019-12-17', description: '発行日 (yyyy-mm-dd)' }),
            t.Null(),
          ]),
        ),
        amount: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: -999999999999,
              maximum: 999999999999,
              example: 5250,
              description: '金額（円）',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: '電子帳簿保存法の検索要件に対応するメタデータ（発行元・発行日・金額）' },
    ),
  ),
  qualified_invoice: t.Optional(
    t.UnionEnum(['qualified', 'not_qualified', 'unselected'], {
      example: 'qualified',
      description:
        '適格請求書等（qualified: 該当する、not_qualified: 該当しない、unselected: 未選択）',
      default: undefined,
    }),
  ),
  invoice_registration_number: t.Optional(
    t.String({
      pattern: '^T?[1-9][0-9]{12}$',
      minLength: 13,
      maxLength: 14,
      example: 'T1000000000001',
      description:
        'インボイス制度適格請求書発行事業者登録番号\n- 先頭T数字13桁の14桁の文字列。先頭のTは省略可能です（省略した場合もT付きの登録番号として登録され、レスポンスではT付きの14桁で返ります）\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
    }),
  ),
  document_type: t.Optional(
    t.UnionEnum(['receipt', 'invoice', 'other'], {
      example: 'receipt',
      description: '書類の種類（receipt: 領収書、invoice: 請求書、other: その他）',
      default: undefined,
    }),
  ),
})

export const AccountItemCreateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  account_item: t.Object({
    name: t.String({
      maxLength: 30,
      example: '新しい勘定科目',
      description: '勘定科目名 (30文字以内)',
    }),
    shortcut: t.Optional(
      t.String({
        maxLength: 20,
        example: 'NEWACCOUNTITEM',
        description: 'ショートカット1 (20文字以内)',
      }),
    ),
    shortcut_num: t.Optional(
      t.String({ maxLength: 20, example: '999', description: 'ショートカット2 (20文字以内)' }),
    ),
    code: t.Optional(
      t.String({
        pattern: '^[0-9a-zA-Z_-]+$',
        maxLength: 20,
        example: '999',
        description:
          '勘定科目コード (20文字以内)。半角英数字・ハイフン・アンダースコアのみ利用できます。事業所の設定で勘定科目コードを使用する設定にしている場合のみ有効で、設定が無効の場合は指定しても無視されます。',
      }),
    ),
    tax_code: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 2147483647,
      example: 1,
      description: '税区分コード 指定できるコードは本APIの注意点をご確認ください。',
    }),
    group_name: t.String({
      example: 'その他預金',
      description:
        '決算書表示名（小カテゴリー） Selectablesフォーム用選択項目情報エンドポイント(account_groups.name)で取得可能です',
    }),
    account_category_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        '勘定科目カテゴリーID Selectablesフォーム用選択項目情報エンドポイント(account_groups.account_category_id)で取得可能です',
    }),
    corresponding_income_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '収入取引相手勘定科目ID',
    }),
    corresponding_expense_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '支出取引相手勘定科目ID',
    }),
    accumulated_dep_account_item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '減価償却累計額勘定科目ID（法人のみ利用可能）',
      }),
    ),
    searchable: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 2,
        maximum: 3,
        example: 2,
        description:
          '検索可能:2, 検索不可：3(登録時未指定の場合は2で登録されます。更新時未指定の場合はsearchableは変更されません。)',
      }),
    ),
    items: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '品目ID',
            }),
          ),
        }),
        { description: '勘定科目に紐付ける品目の一覧' },
      ),
    ),
    partners: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '取引先ID',
            }),
          ),
        }),
        { description: '勘定科目に紐付ける取引先の一覧' },
      ),
    ),
  }),
})

export const AccountItemsResponseSchema = t.Object({
  account_items: t.Array(
    t.Object({
      id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '勘定科目ID',
      }),
      name: t.String({ example: 'ソフトウェア', description: '勘定科目名 (30文字以内)' }),
      tax_code: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: '税区分コード',
      }),
      shortcut: t.Union([
        t.String({
          maxLength: 255,
          example: 'SOFUTO',
          description: 'ショートカット1 (20文字以内)。未設定の場合はnullが返ります。',
        }),
        t.Null(),
      ]),
      shortcut_num: t.Union([
        t.String({
          maxLength: 255,
          example: '123',
          description: 'ショートカット2 (20文字以内)。未設定の場合はnullが返ります。',
        }),
        t.Null(),
      ]),
      code: t.Optional(
        t.Union([
          t.String({
            maxLength: 20,
            example: '123',
            description:
              '勘定科目コード。事業所の設定で勘定科目コードを使用する設定にしている場合のみ返ります。',
          }),
          t.Null(),
        ]),
      ),
      default_tax_code: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 34,
        description:
          'デフォルト設定がされている税区分コード。base_date（未指定の場合はリクエスト日）を基準とした税率に基づく値が返ります。',
      }),
      account_category: t.String({ example: '現金・預金', description: '勘定科目カテゴリー' }),
      account_category_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '勘定科目のカテゴリーID',
      }),
      categories: t.Array(t.String({ example: '資産', description: '勘定科目カテゴリー' }), {
        description: '勘定科目カテゴリーの階層（大分類から順）',
      }),
      available: t.Boolean({
        example: true,
        description: '勘定科目の使用設定（true: 使用する、false: 使用しない）',
      }),
      walletable_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '口座ID',
        }),
        t.Null(),
      ]),
      group_name: t.Union([
        t.String({ example: '売掛金', description: '決算書表示名（小カテゴリー）' }),
        t.Null(),
      ]),
      group_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '決算書表示名ID（小カテゴリー）',
        }),
        t.Null(),
      ]),
      corresponding_income_name: t.Union([
        t.String({ example: '売掛金', description: '収入取引相手勘定科目名' }),
        t.Null(),
      ]),
      corresponding_income_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '収入取引相手勘定科目ID',
        }),
        t.Null(),
      ]),
      corresponding_expense_name: t.Union([
        t.String({ example: '買掛金', description: '支出取引相手勘定科目名' }),
        t.Null(),
      ]),
      corresponding_expense_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '支出取引相手勘定科目ID',
        }),
        t.Null(),
      ]),
      update_date: t.String({ example: '2020-06-15', description: '更新日(yyyy-mm-dd)' }),
    }),
  ),
})

export const AccountItemResponseSchema = t.Object({
  account_item: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '勘定科目ID',
    }),
    name: t.String({
      maxLength: 255,
      example: 'ソフトウェア',
      description: '勘定科目名 (30文字以内)',
    }),
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    tax_code: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 2147483647,
      example: 1,
      description: '税区分コード',
    }),
    account_category: t.String({ example: '現金・預金', description: '勘定科目カテゴリー' }),
    account_category_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '勘定科目のカテゴリーID',
    }),
    shortcut: t.Union([
      t.String({
        maxLength: 255,
        example: 'SOFUTO',
        description: 'ショートカット1 (20文字以内)。未設定の場合はnullが返ります。',
      }),
      t.Null(),
    ]),
    shortcut_num: t.Union([
      t.String({
        maxLength: 255,
        example: '123',
        description: 'ショートカット2 (20文字以内)。未設定の場合はnullが返ります。',
      }),
      t.Null(),
    ]),
    code: t.Optional(
      t.Union([
        t.String({
          maxLength: 20,
          example: '123',
          description:
            '勘定科目コード。事業所の設定で勘定科目コードを使用する設定にしている場合のみ返ります。',
        }),
        t.Null(),
      ]),
    ),
    searchable: t.Integer({
      format: 'int64',
      minimum: 2,
      maximum: 3,
      example: 2,
      description: '検索可能の設定（2: 検索可能, 3: 検索不可）',
    }),
    accumulated_dep_account_item_name: t.String({
      example: '減価償却累計額',
      description: '減価償却累計額勘定科目名（法人のみ利用可能）。未設定の場合は空文字が返ります。',
    }),
    accumulated_dep_account_item_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '減価償却累計額勘定科目ID（法人のみ利用可能）',
      }),
      t.Null(),
    ]),
    items: t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '品目ID',
        }),
        name: t.String({ example: '住民税', description: '品目名' }),
      }),
      { description: '勘定科目に紐付く品目の一覧。紐付く品目がない場合は空配列が返ります。' },
    ),
    partners: t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '取引先ID',
        }),
        name: t.String({ example: 'test', description: '取引先名' }),
      }),
      { description: '勘定科目に紐付く取引先の一覧。紐付く取引先がない場合は空配列が返ります。' },
    ),
    available: t.Boolean({
      example: true,
      description: '勘定科目の使用設定（true: 使用する、false: 使用しない）',
    }),
    walletable_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '口座ID',
      }),
      t.Null(),
    ]),
    group_name: t.Union([
      t.String({ example: '売掛金', description: '決算書表示名（小カテゴリー）' }),
      t.Null(),
    ]),
    group_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '決算書表示名ID（小カテゴリー）',
      }),
      t.Null(),
    ]),
    corresponding_income_name: t.Optional(
      t.Union([t.String({ example: '売掛金', description: '収入取引相手勘定科目名' }), t.Null()]),
    ),
    corresponding_income_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '収入取引相手勘定科目ID',
      }),
      t.Null(),
    ]),
    corresponding_expense_name: t.Optional(
      t.Union([t.String({ example: '買掛金', description: '支出取引相手勘定科目名' }), t.Null()]),
    ),
    corresponding_expense_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '支出取引相手勘定科目ID',
      }),
      t.Null(),
    ]),
    default_tax_code: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 34,
        description:
          'リクエストした日時を基準とした税区分コード。勘定科目の取得API（GET /api/1/account_items/{id}）でのみ返ります。勘定科目の作成・更新時に利用するものではありません。',
      }),
    ),
    categories: t.Optional(
      t.Array(t.String({ example: '資産', description: '勘定科目カテゴリー' }), {
        description:
          '勘定科目カテゴリーの階層（大分類から順）。勘定科目の取得API（GET /api/1/account_items/{id}）でのみ返ります。',
      }),
    ),
  }),
})

export const AccountItemUpdateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  account_item: t.Object({
    name: t.Optional(
      t.String({
        maxLength: 30,
        example: '新しい勘定科目',
        description:
          '勘定科目名 (30文字以内)\n口座に紐付かない勘定科目の更新時は必須です。\n口座に紐付く勘定科目の更新時は指定することができません。\n',
      }),
    ),
    shortcut: t.Optional(
      t.String({
        maxLength: 20,
        example: 'NEWACCOUNTITEM',
        description: 'ショートカット1 (20文字以内)',
      }),
    ),
    shortcut_num: t.Optional(
      t.String({ maxLength: 20, example: '999', description: 'ショートカット2 (20文字以内)' }),
    ),
    code: t.Optional(
      t.String({
        pattern: '^[0-9a-zA-Z_-]+$',
        maxLength: 20,
        example: '999',
        description:
          '勘定科目コード (20文字以内)。半角英数字・ハイフン・アンダースコアのみ利用できます。事業所の設定で勘定科目コードを使用する設定にしている場合のみ有効で、設定が無効の場合は指定しても無視されます。',
      }),
    ),
    tax_code: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 2147483647,
      example: 1,
      description: '税区分コード 指定できるコードは本APIの注意点をご確認ください。',
    }),
    group_name: t.String({
      example: 'その他預金',
      description:
        '決算書表示名（小カテゴリー） Selectablesフォーム用選択項目情報エンドポイント(account_groups.name)で取得可能です',
    }),
    account_category_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        '勘定科目カテゴリーID Selectablesフォーム用選択項目情報エンドポイント(account_groups.account_category_id)で取得可能です',
    }),
    corresponding_income_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1,
      description: '収入取引相手勘定科目ID',
    }),
    corresponding_expense_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '支出取引相手勘定科目ID',
    }),
    accumulated_dep_account_item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '減価償却累計額勘定科目ID（法人のみ利用可能）',
      }),
    ),
    searchable: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 2,
        maximum: 3,
        example: 2,
        description:
          '検索可能:2, 検索不可：3(登録時未指定の場合は2で登録されます。更新時未指定の場合はsearchableは変更されません。)',
      }),
    ),
    items: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '品目ID',
            }),
          ),
        }),
        { description: '勘定科目に紐付ける品目の一覧' },
      ),
    ),
    partners: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '取引先ID',
            }),
          ),
        }),
        { description: '勘定科目に紐付ける取引先の一覧' },
      ),
    ),
  }),
})

export const BankSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description:
      '連携サービスID。口座の作成（POST /api/1/walletables）のbank_idパラメータに指定して利用します。',
  }),
  name: t.String({ example: 'フリー銀行', description: '連携サービス名' }),
  type: t.UnionEnum(['bank_account', 'credit_card', 'wallet'], {
    example: 'bank_account',
    description:
      '連携サービス種別\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座',
    default: undefined,
  }),
  name_kana: t.Union([
    t.String({
      example: 'フリーギンコウ',
      description:
        '連携サービス名(カナ)。連携サービス一覧の取得（GET /api/1/banks）の取得結果はこの値の昇順で返ります。カナ名が未登録の場合はnullになります。',
    }),
    t.Null(),
  ]),
})

export const BankResponseSchema = t.Object({ bank: BankSchema })

export const JournalsResponseSchema = t.Object({
  journals: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        '受け付けID。仕訳帳のステータスの取得（GET /api/1/journals/reports/{id}/status）・仕訳帳のダウンロード（GET /api/1/journals/reports/{id}/download）の id として使用します。',
    }),
    messages: t.Array(t.String({ example: 'ID:1 でリクエストを受け付けました。' }), {
      description: '受け付けメッセージ',
    }),
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    download_type: t.UnionEnum(['generic', 'generic_v2', 'csv', 'pdf'], {
      example: 'csv',
      description:
        'ダウンロード形式\n* `generic` - 旧CSV形式\n* `generic_v2` - 新CSV形式（freee汎用形式）\n* `csv` - 弥生会計形式のCSV\n* `pdf` - PDF形式',
      default: undefined,
    }),
    encoding: t.Union([
      t.UnionEnum(['sjis', 'utf-8'], {
        example: 'sjis',
        description:
          '出力ファイルの文字コード。download_type が csv の場合は常に sjis、pdf の場合は null になります。',
        default: undefined,
      }),
      t.Null(),
    ]),
    start_date: t.String({
      example: '2019-12-17',
      description:
        '取得開始日（yyyy-mm-dd）。リクエストで未指定の場合は当期の会計年度の開始日が設定されます。',
    }),
    end_date: t.String({
      example: '2019-12-17',
      description:
        '取得終了日（yyyy-mm-dd）。リクエストで未指定の場合は当期の会計年度の終了日が設定されます。',
    }),
    visible_tags: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'partner',
            'item',
            'tag',
            'section',
            'description',
            'wallet_txn_description',
            'all',
            'segment_1_tag',
            'segment_2_tag',
            'segment_3_tag',
          ],
          {
            example: 'partner',
            description:
              '出力する項目\n* `partner` - 取引先タグ\n* `item` - 品目タグ\n* `tag` - メモタグ\n* `section` - 部門タグ\n* `description` - 備考欄\n* `wallet_txn_description` - 明細の備考欄\n* `segment_1_tag` - セグメント１タグ\n* `segment_2_tag` - セグメント２タグ\n* `segment_3_tag` - セグメント３タグ\n* `all` - すべて',
            default: undefined,
          },
        ),
        {
          description:
            '補助科目やコメントとして出力する項目。リクエストで visible_tags を指定した場合のみ返ります。all を指定した場合は展開された個別の項目が返ります。',
        },
      ),
    ),
    visible_ids: t.Optional(
      t.Array(
        t.UnionEnum(['deal_id', 'transfer_id', 'manual_journal_id'], {
          example: 'deal_id',
          description:
            '追加出力するID項目\n* `deal_id` - 取引ID\n* `transfer_id` - 取引（振替）ID\n* `manual_journal_id` - 振替伝票ID',
          default: undefined,
        }),
        {
          description: '追加出力するID項目。リクエストで visible_ids を指定した場合のみ返ります。',
        },
      ),
    ),
    status_url: t.String({
      example: 'https://api.freee.co.jp/api/1/journals/reports/4/status',
      description:
        '仕訳帳のステータスの取得（GET /api/1/journals/reports/{id}/status）用URL。作成の進捗はこのURLで確認します。',
    }),
    up_to_date: t.Boolean({
      example: true,
      description: '集計結果が最新かどうか。false の場合は up_to_date_reasons に要因が入ります。',
    }),
    up_to_date_reasons: t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '集計が最新でない要因のコード\n* `depreciation_creating` - 当期の固定資産の償却作成が実行中\n* `depreciation_create_error` - 当期の固定資産の償却作成がエラー終了',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。up_to_date が true の場合は空配列になります。',
      },
    ),
  }),
})

export const ReportJournalsJournalSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: '仕訳ID。' }),
    deal_id: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: '取引ID。取引に紐づかない仕訳 (振替伝票のみ等) では null。',
      }),
      t.Null(),
    ]),
    txn_date: t.Date({ description: '発生日 (YYYY-MM-DD)。' }),
    txn_number: t.Union([
      t.String({
        description:
          '仕訳番号。仕訳番号を使用しない設定の事業所では常に null。英数字形式があるため文字列。',
      }),
      t.Null(),
    ]),
    adjustment: t.Boolean({ description: '決算整理仕訳フラグ。' }),
    approval_status: t.UnionEnum(['none', 'in_progress', 'approved'], {
      description: '仕訳の承認ステータス',
      default: undefined,
    }),
    create_user_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: '作成者ユーザーID。',
    }),
    last_approver_user_id: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: '最終承認者ユーザーID。未承認は null。',
      }),
      t.Null(),
    ]),
    current_approver_user_ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description:
        '現在の承認待ちユーザーIDのリスト。承認済み・フローなしは空配列。会計のロールを持たないユーザーは含まない。',
    }),
    ref_number: t.Union([t.String({ description: '管理番号 (ref_number)。' }), t.Null()]),
    deal_origin_name: t.Union([
      t.String({
        description: '取引の登録元表示ラベル (「手動」「自動で経理」「freee請求書」など)。',
      }),
      t.Null(),
    ]),
    created_at: t.Date({ description: '仕訳の作成日時。' }),
    updated_at: t.Date({ description: '仕訳の最終更新日時。' }),
    receipt_ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: '紐づく証憑IDのリスト。閲覧権限がない場合は空配列。',
    }),
    debit: t.Array(
      t.Object(
        {
          id: t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: '明細行ID。消費税行では null。',
            }),
            t.Null(),
          ]),
          line_type: t.UnionEnum(['detail', 'tax'], {
            description: '仕訳明細行の種別。detail は通常明細、tax は税抜経理事業所の消費税行。',
            default: undefined,
          }),
          account_item_id: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: '勘定科目ID。消費税行では仮払/仮受消費税勘定を指す。',
          }),
          amount: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              '表示金額。税込経理では税込金額、税抜経理では税抜金額。消費税行では集約された税額そのものが入る。',
          }),
          net_amount: t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                '税抜金額。経理方式によらず、その明細の税込金額から消費税額を引いた値。消費税行では null。',
            }),
            t.Null(),
          ]),
          vat: t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: '消費税額。通常明細ではその明細の税額、消費税行では null。',
            }),
            t.Null(),
          ]),
          tax_code: t.Union([
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: '税区分コード。',
            }),
            t.Null(),
          ]),
          partner_id: t.Union([
            t.Integer({ format: 'int64', maximum: 9007199254740991, description: '取引先ID。' }),
            t.Null(),
          ]),
          item_id: t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: '品目ID。消費税行では null。',
            }),
            t.Null(),
          ]),
          section_id: t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                '部門ID。消費税行では、部門必須設定が「全科目」の事業所のときのみ集約キーとして設定される。',
            }),
            t.Null(),
          ]),
          segment_tag_1_id: t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'セグメント1タグID。消費税行では null。',
            }),
            t.Null(),
          ]),
          segment_tag_2_id: t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'セグメント2タグID。消費税行では null。',
            }),
            t.Null(),
          ]),
          segment_tag_3_id: t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'セグメント3タグID。消費税行では null。',
            }),
            t.Null(),
          ]),
          memo_tag_ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
            description:
              'メモタグIDのリスト。常に配列を返し、null は返さない。消費税行では空配列。',
          }),
          description: t.Union([
            t.String({ description: '行の備考。逆仕訳の確認等で利用可能。消費税行では null。' }),
            t.Null(),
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
    credit: t.Array(t.Unknown(), {
      description:
        '貸方行のリスト。配列順が表示順。税抜経理事業所では消費税行 (line_type: tax) が末尾に付与されることがある。',
    }),
  },
  { additionalProperties: false, description: '仕訳 (Transaction) 単位のレスポンス。' },
)

export const ReportJournalsJournalLineSchema = t.Object(
  {
    id: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: '明細行ID。消費税行では null。',
      }),
      t.Null(),
    ]),
    line_type: t.UnionEnum(['detail', 'tax'], {
      description: '仕訳明細行の種別。detail は通常明細、tax は税抜経理事業所の消費税行。',
      default: undefined,
    }),
    account_item_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: '勘定科目ID。消費税行では仮払/仮受消費税勘定を指す。',
    }),
    amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        '表示金額。税込経理では税込金額、税抜経理では税抜金額。消費税行では集約された税額そのものが入る。',
    }),
    net_amount: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          '税抜金額。経理方式によらず、その明細の税込金額から消費税額を引いた値。消費税行では null。',
      }),
      t.Null(),
    ]),
    vat: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: '消費税額。通常明細ではその明細の税額、消費税行では null。',
      }),
      t.Null(),
    ]),
    tax_code: t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '税区分コード。',
      }),
      t.Null(),
    ]),
    partner_id: t.Union([
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: '取引先ID。' }),
      t.Null(),
    ]),
    item_id: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: '品目ID。消費税行では null。',
      }),
      t.Null(),
    ]),
    section_id: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          '部門ID。消費税行では、部門必須設定が「全科目」の事業所のときのみ集約キーとして設定される。',
      }),
      t.Null(),
    ]),
    segment_tag_1_id: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'セグメント1タグID。消費税行では null。',
      }),
      t.Null(),
    ]),
    segment_tag_2_id: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'セグメント2タグID。消費税行では null。',
      }),
      t.Null(),
    ]),
    segment_tag_3_id: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'セグメント3タグID。消費税行では null。',
      }),
      t.Null(),
    ]),
    memo_tag_ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: 'メモタグIDのリスト。常に配列を返し、null は返さない。消費税行では空配列。',
    }),
    description: t.Union([
      t.String({ description: '行の備考。逆仕訳の確認等で利用可能。消費税行では null。' }),
      t.Null(),
    ]),
  },
  {
    additionalProperties: false,
    description:
      '仕訳の借方または貸方の 1 行。通常明細 (detail) と消費税行 (tax) が同じスキーマで返る。',
  },
)

export const ReportJournalsLineTypeSchema = t.UnionEnum(['detail', 'tax'], {
  description: '仕訳明細行の種別。detail は通常明細、tax は税抜経理事業所の消費税行。',
  default: undefined,
})

export const ReportJournalsApprovalStatusSchema = t.UnionEnum(['none', 'in_progress', 'approved'], {
  description: '仕訳の承認ステータス',
  default: undefined,
})

export const ReportJournalsDetailAmountBasisSchema = t.UnionEnum(['auto', 'tax_included'], {
  description:
    '明細金額絞り込みの基準。auto は検索期間に重なる全会計年度が税込経理のときのみ税込基準、それ以外は税抜基準。',
  default: undefined,
})

export const ReportJournalsAdjustmentOptionSchema = t.UnionEnum(['only', 'without'], {
  description: '決算整理仕訳による絞り込み',
  default: undefined,
})

export const ReportJournalsReceiptsOptionSchema = t.UnionEnum(['only', 'without'], {
  description: '証憑 (レシート) 添付有無による絞り込み',
  default: undefined,
})

export const ReportJournalsCostAllocationOptionSchema = t.UnionEnum(['only', 'without'], {
  description: '配賦仕訳による絞り込み。事業所で配賦機能が無効な場合に指定すると 400。',
  default: undefined,
})

export const ReportJournalsReverseJournalOptionSchema = t.UnionEnum(
  ['reverse', 'not_reverse', 'base', 'not_base', 'both', 'neither'],
  {
    description: '逆仕訳・元仕訳による絞り込み。事業所で逆仕訳機能が無効な場合に指定すると 400。',
    default: undefined,
  },
)

export const ReportJournalsCommentStatusOptionSchema = t.UnionEnum(
  ['posted', 'raised', 'resolved'],
  { description: 'コメントステータスによる絞り込み', default: undefined },
)

export const ReportJournalsOrderByOptionSchema = t.UnionEnum(['txn_date', 'created_at'], {
  description: '並び順のキー。値はレスポンスのフィールド名と揃えている。',
  default: undefined,
})

export const ReportJournalsDirectionOptionSchema = t.UnionEnum(['asc', 'desc'], {
  description: '並び順の方向',
  default: undefined,
})

export const JournalStatusResponseSchema = t.Object({
  journals: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        '受け付けID。仕訳帳のダウンロード要求（GET /api/1/journals）のレスポンスで返る id です。',
    }),
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    download_type: t.UnionEnum(['generic', 'generic_v2', 'csv', 'pdf'], {
      example: 'csv',
      description:
        'ダウンロード形式\n* `generic` - 旧CSV形式\n* `generic_v2` - 新CSV形式（freee汎用形式）\n* `csv` - 弥生会計形式のCSV\n* `pdf` - PDF形式',
      default: undefined,
    }),
    encoding: t.Union([
      t.UnionEnum(['sjis', 'utf-8'], {
        example: 'sjis',
        description:
          '出力ファイルの文字コード。download_type が csv の場合は常に sjis、pdf の場合は null になります。',
        default: undefined,
      }),
      t.Null(),
    ]),
    status: t.UnionEnum(['enqueued', 'working', 'uploaded', 'failed'], {
      example: 'enqueued',
      description:
        'ダウンロードリクエストのステータス\n* `enqueued` - 実行待ち\n* `working` - 実行中\n* `uploaded` - 準備完了（仕訳帳のダウンロード（GET /api/1/journals/reports/{id}/download）でダウンロードできます）\n* `failed` - ファイルの作成に失敗（仕訳帳のダウンロード要求（GET /api/1/journals）から再度やり直してください）',
      default: undefined,
    }),
    start_date: t.String({ example: '2019-12-17', description: '取得開始日（yyyy-mm-dd）' }),
    end_date: t.String({ example: '2019-12-17', description: '取得終了日（yyyy-mm-dd）' }),
    visible_tags: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'partner',
            'item',
            'tag',
            'section',
            'description',
            'wallet_txn_description',
            'all',
            'segment_1_tag',
            'segment_2_tag',
            'segment_3_tag',
          ],
          {
            example: 'partner',
            description:
              '出力する項目\n* `partner` - 取引先タグ\n* `item` - 品目タグ\n* `tag` - メモタグ\n* `section` - 部門タグ\n* `description` - 備考欄\n* `wallet_txn_description` - 明細の備考欄\n* `segment_1_tag` - セグメント１タグ\n* `segment_2_tag` - セグメント２タグ\n* `segment_3_tag` - セグメント３タグ\n* `all` - すべて',
            default: undefined,
          },
        ),
        {
          description:
            '補助科目やコメントとして出力する項目。ダウンロード要求時に visible_tags を指定した場合のみ返ります。all を指定した場合は展開された個別の項目が返ります。',
        },
      ),
    ),
    visible_ids: t.Optional(
      t.Array(
        t.UnionEnum(['deal_id', 'transfer_id', 'manual_journal_id'], {
          example: 'deal_id',
          description:
            '追加出力するID項目\n* `deal_id` - 取引ID\n* `transfer_id` - 取引（振替）ID\n* `manual_journal_id` - 振替伝票ID',
          default: undefined,
        }),
        {
          description:
            '追加出力するID項目。ダウンロード要求時に visible_ids を指定した場合のみ返ります。',
        },
      ),
    ),
    download_url: t.Optional(
      t.String({
        example: 'https://api.freee.co.jp/api/1/journals/reports/1/download',
        description:
          '仕訳帳のダウンロード（GET /api/1/journals/reports/{id}/download）用URL。status が uploaded の場合のみ返ります。',
      }),
    ),
  }),
})

export const TrialBsResponseSchema = t.Object({
  trial_bs: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(
        [
          'partner',
          'item',
          'section',
          'account_item',
          'segment_1_tag',
          'segment_2_tag',
          'segment_3_tag',
        ],
        {
          example: 'partner',
          description:
            '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
          default: undefined,
        },
      ),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    section_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({ example: '現金', description: '勘定科目名。勘定科目行の場合のみ含まれる。' }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '現金及び預金',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        partners: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 22,
                description:
                  '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'freee',
                  description: '取引先名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。BSの区分合計（資産の部合計、または負債及び純資産の部合計）に対する当該行の残高割合を 100 換算した値。相殺科目などで基準額を超える場合は 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        items: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '源泉所得税',
                  description: '品目名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。BSの区分合計（資産の部合計、または負債及び純資産の部合計）に対する当該行の残高割合を 100 換算した値。相殺科目などで基準額を超える場合は 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        sections: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '開発部門',
                  description: '部門名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。BSの区分合計（資産の部合計、または負債及び純資産の部合計）に対する当該行の残高割合を 100 換算した値。相殺科目などで基準額を超える場合は 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_1_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。BSの区分合計（資産の部合計、または負債及び純資産の部合計）に対する当該行の残高割合を 100 換算した値。相殺科目などで基準額を超える場合は 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_2_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。BSの区分合計（資産の部合計、または負債及び純資産の部合計）に対する当該行の残高割合を 100 換算した値。相殺科目などで基準額を超える場合は 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_3_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。BSの区分合計（資産の部合計、または負債及び純資産の部合計）に対する当該行の残高割合を 100 換算した値。相殺科目などで基準額を超える場合は 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        account_category_name: t.Optional(
          t.String({
            example: '販売管理費',
            description: '勘定科目カテゴリー名（例: 流動資産、固定負債など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '流動資産',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        opening_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: '期首残高（円）',
          }),
        ),
        debit_amount: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: '期間中の借方金額（円）',
          }),
        ),
        credit_amount: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '期間中の貸方金額（円）',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: -25920,
            description: '期末残高（円）',
          }),
        ),
        composition_ratio: t.Optional(
          t.Number({
            example: 85,
            description:
              '構成比（百分率、%）。BSの区分合計（資産の部合計、または負債及び純資産の部合計）に対する当該行の残高割合を 100 換算した値。相殺科目などで基準額を超える場合は 100 を超え得る。',
          }),
        ),
      }),
      {
        description:
          '残高一覧。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 現金、売掛金）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const TrialBsTwoYearsResponseSchema = t.Object({
  trial_bs_two_years: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(
        [
          'partner',
          'item',
          'section',
          'account_item',
          'segment_1_tag',
          'segment_2_tag',
          'segment_3_tag',
        ],
        {
          example: 'partner',
          description:
            '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
          default: undefined,
        },
      ),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    section_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({ example: '現金', description: '勘定科目名。勘定科目行の場合のみ含まれる。' }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '現金及び預金',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        partners: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 22,
                description:
                  '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'freee',
                  description: '取引先名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        items: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '源泉所得税',
                  description: '品目名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        sections: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '開発部門',
                  description: '部門名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_1_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_2_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_3_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        account_category_name: t.Optional(
          t.String({
            example: '販売管理費',
            description: '勘定科目カテゴリー名（例: 流動資産、固定負債など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '流動資産',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        last_year_closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: '前年度期末残高（円）',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: -25920,
            description: '当年度期末残高（円）',
          }),
        ),
        year_on_year: t.Optional(
          t.Number({
            example: 200,
            description:
              '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
          }),
        ),
      }),
      {
        description:
          '残高一覧。当年度期末残高と前年度期末残高、および前年比を返す。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 現金、売掛金）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const TrialBsThreeYearsResponseSchema = t.Object({
  trial_bs_three_years: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(
        [
          'partner',
          'item',
          'section',
          'account_item',
          'segment_1_tag',
          'segment_2_tag',
          'segment_3_tag',
        ],
        {
          example: 'partner',
          description:
            '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
          default: undefined,
        },
      ),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    section_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({ example: '現金', description: '勘定科目名。勘定科目行の場合のみ含まれる。' }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '現金及び預金',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        partners: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 22,
                description:
                  '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'freee',
                  description: '取引先名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        items: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '源泉所得税',
                  description: '品目名(未選択の合計行では「未選択」が入る)',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        sections: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '開発部門',
                  description: '部門名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_1_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_2_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_3_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: -25920,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        account_category_name: t.Optional(
          t.String({
            example: '販売管理費',
            description: '勘定科目カテゴリー名（例: 流動資産、固定負債など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '流動資産',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        two_years_before_closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: '前々年度期末残高（円）',
          }),
        ),
        last_year_closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: '前年度期末残高（円）',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: -25920,
            description: '当年度期末残高（円）',
          }),
        ),
        year_on_year: t.Optional(
          t.Number({
            example: 200,
            description:
              '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
          }),
        ),
      }),
      {
        description:
          '残高一覧。当年度・前年度・前々年度の期末残高と前年比を返す。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 現金、売掛金）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const TrialPlResponseSchema = t.Object({
  trial_pl: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(
        [
          'partner',
          'item',
          'section',
          'account_item',
          'segment_1_tag',
          'segment_2_tag',
          'segment_3_tag',
        ],
        {
          example: 'partner',
          description:
            '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
          default: undefined,
        },
      ),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    section_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    cost_allocation: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({
            example: '売上高',
            description: '勘定科目名。勘定科目行の場合のみ含まれる。',
          }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '売上高',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        partners: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 22,
                description:
                  '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'freee',
                  description: '取引先名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。PLの基準額（法人の場合は売上高の合計、個人の場合は収入金額の合計）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        items: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '源泉所得税',
                  description: '品目名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。PLの基準額（法人の場合は売上高の合計、個人の場合は収入金額の合計）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        sections: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '開発部門',
                  description: '部門名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。PLの基準額（法人の場合は売上高の合計、個人の場合は収入金額の合計）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_1_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。PLの基準額（法人の場合は売上高の合計、個人の場合は収入金額の合計）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_2_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。PLの基準額（法人の場合は売上高の合計、個人の場合は収入金額の合計）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_3_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。PLの基準額（法人の場合は売上高の合計、個人の場合は収入金額の合計）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        account_category_name: t.Optional(
          t.String({
            example: '販売管理費',
            description: '勘定科目カテゴリー名（例: 売上高、販売管理費など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '営業損益',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        opening_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: '期首残高（円）',
          }),
        ),
        debit_amount: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: '期間中の借方金額（円）',
          }),
        ),
        credit_amount: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '期間中の貸方金額（円）',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '期末残高（円）',
          }),
        ),
        composition_ratio: t.Optional(
          t.Number({
            example: 85,
            description:
              '構成比（百分率、%）。PLの基準額（法人の場合は売上高の合計、個人の場合は収入金額の合計）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
          }),
        ),
      }),
      {
        description:
          '残高一覧。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 売上高、地代家賃）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const TrialPlTwoYearsResponseSchema = t.Object({
  trial_pl_two_years: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(
        [
          'partner',
          'item',
          'section',
          'account_item',
          'segment_1_tag',
          'segment_2_tag',
          'segment_3_tag',
        ],
        {
          example: 'partner',
          description:
            '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
          default: undefined,
        },
      ),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    section_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    cost_allocation: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({
            example: '売上高',
            description: '勘定科目名。勘定科目行の場合のみ含まれる。',
          }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '売上高',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        partners: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 22,
                description:
                  '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'freee',
                  description: '取引先名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        items: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '源泉所得税',
                  description: '品目名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        sections: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '開発部門',
                  description: '部門名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_1_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_2_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_3_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        account_category_name: t.Optional(
          t.String({
            example: '販売管理費',
            description: '勘定科目カテゴリー名（例: 売上高、販売管理費など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '営業損益',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        last_year_closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: '前年度期末残高（円）',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '当年度期末残高（円）',
          }),
        ),
        year_on_year: t.Optional(
          t.Number({
            example: 200,
            description:
              '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
          }),
        ),
      }),
      {
        description:
          '残高一覧。当年度期末残高と前年度期末残高、および前年比を返す。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 売上高、地代家賃）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const TrialPlThreeYearsResponseSchema = t.Object({
  trial_pl_three_years: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(
        [
          'partner',
          'item',
          'section',
          'account_item',
          'segment_1_tag',
          'segment_2_tag',
          'segment_3_tag',
        ],
        {
          example: 'partner',
          description:
            '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
          default: undefined,
        },
      ),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    section_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    cost_allocation: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({
            example: '売上高',
            description: '勘定科目名。勘定科目行の場合のみ含まれる。',
          }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '売上高',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        partners: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 22,
                description:
                  '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'freee',
                  description: '取引先名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        items: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '源泉所得税',
                  description: '品目名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        sections: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '開発部門',
                  description: '部門名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_1_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_2_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_3_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        account_category_name: t.Optional(
          t.String({
            example: '販売管理費',
            description: '勘定科目カテゴリー名（例: 売上高、販売管理費など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '営業損益',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        two_years_before_closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: '前々年度期末残高（円）',
          }),
        ),
        last_year_closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: '前年度期末残高（円）',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '当年度期末残高（円）',
          }),
        ),
        year_on_year: t.Optional(
          t.Number({
            example: 200,
            description:
              '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
          }),
        ),
      }),
      {
        description:
          '残高一覧。当年度・前年度・前々年度の期末残高と前年比を返す。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 売上高、地代家賃）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const TrialPlSectionsResponseSchema = t.Object({
  trial_pl_sections: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    section_ids: t.String({
      example: 123,
      description:
        '比較対象に指定された部門IDの一覧（リクエストで指定したカンマ区切りの文字列がそのまま返る。0 は「部門が未選択の取引」を意味する）',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(
        ['partner', 'item', 'account_item', 'segment_1_tag', 'segment_2_tag', 'segment_3_tag'],
        {
          example: 'partner',
          description:
            '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。`balances[].sections[]` の各部門要素配下の `partners` / `items` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n* 部門比較では `section` は指定できない\n',
          default: undefined,
        },
      ),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    cost_allocation: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({
            example: '売上高',
            description: '勘定科目名。勘定科目行の場合のみ含まれる。',
          }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '売上高',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        sections: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '開発部門',
                  description: '部門名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当該部門の期末残高（円）',
                }),
              ),
              partners: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 22,
                      description:
                        '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: 'freee',
                        description: '取引先名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該部門・取引先の期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              items: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: '源泉所得税',
                        description: '品目名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該部門・品目の期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              segment_1_tags: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: 'プロジェクトA',
                        description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該部門・セグメント1タグの期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              segment_2_tags: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: 'プロジェクトA',
                        description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該部門・セグメント2タグの期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              segment_3_tags: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: 'プロジェクトA',
                        description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該部門・セグメント3タグの期末残高（円）',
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
        account_category_name: t.Optional(
          t.String({
            example: '販売管理費',
            description: '勘定科目カテゴリー名（例: 売上高、販売管理費など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '営業損益',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '期末残高（円）。比較対象に指定した部門の合計値。',
          }),
        ),
      }),
      {
        description:
          '残高一覧。指定した部門ごとの期末残高を `sections` に並べて比較する。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 売上高、地代家賃）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const TrialPlSegment1TagsResponseSchema = t.Object({
  trial_pl_segment_1_tags: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    segment_1_tag_ids: t.String({
      example: 123,
      description:
        '比較対象に指定されたセグメント1タグIDの一覧（リクエストで指定したカンマ区切りの文字列がそのまま返る。0 は「セグメント1タグが未選択の取引」を意味する）',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(['partner', 'item', 'section', 'account_item'], {
        example: 'partner',
        description:
          '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。`balances[].segment_1_tags[]` の各セグメント1タグ要素配下の `partners` / `items` / `sections` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
        default: undefined,
      }),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    section_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    cost_allocation: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({
            example: '売上高',
            description: '勘定科目名。勘定科目行の場合のみ含まれる。',
          }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '売上高',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        segment_1_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当該セグメント1タグの期末残高（円）',
                }),
              ),
              partners: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 22,
                      description:
                        '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: 'freee',
                        description: '取引先名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント1タグ・取引先の期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              items: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: '源泉所得税',
                        description: '品目名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント1タグ・品目の期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              sections: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: '開発部門',
                        description: '部門名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント1タグ・部門の期末残高（円）',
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
        account_category_name: t.Optional(
          t.String({
            example: '販売管理費',
            description: '勘定科目カテゴリー名（例: 売上高、販売管理費など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '営業損益',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '期末残高（円）。比較対象に指定したセグメント1タグの合計値。',
          }),
        ),
      }),
      {
        description:
          '残高一覧。指定したセグメント1タグごとの期末残高を `segment_1_tags` に並べて比較する。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 売上高、地代家賃）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const TrialPlSegment2TagsResponseSchema = t.Object({
  trial_pl_segment_2_tags: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    segment_2_tag_ids: t.String({
      example: 123,
      description:
        '比較対象に指定されたセグメント2タグIDの一覧（リクエストで指定したカンマ区切りの文字列がそのまま返る。0 は「セグメント2タグが未選択の取引」を意味する）',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(['partner', 'item', 'section', 'account_item'], {
        example: 'partner',
        description:
          '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。`balances[].segment_2_tags[]` の各セグメント2タグ要素配下の `partners` / `items` / `sections` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
        default: undefined,
      }),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    section_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    cost_allocation: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({
            example: '売上高',
            description: '勘定科目名。勘定科目行の場合のみ含まれる。',
          }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '売上高',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        segment_2_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当該セグメント2タグの期末残高（円）',
                }),
              ),
              partners: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 22,
                      description:
                        '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: 'freee',
                        description: '取引先名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント2タグ・取引先の期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              items: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: '源泉所得税',
                        description: '品目名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント2タグ・品目の期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              sections: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: '開発部門',
                        description: '部門名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント2タグ・部門の期末残高（円）',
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
        account_category_name: t.Optional(
          t.String({
            example: '販売管理費',
            description: '勘定科目カテゴリー名（例: 売上高、販売管理費など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '営業損益',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '期末残高（円）。比較対象に指定したセグメント2タグの合計値。',
          }),
        ),
      }),
      {
        description:
          '残高一覧。指定したセグメント2タグごとの期末残高を `segment_2_tags` に並べて比較する。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 売上高、地代家賃）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const TrialPlSegment3TagsResponseSchema = t.Object({
  trial_pl_segment_3_tags: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    segment_3_tag_ids: t.String({
      example: 123,
      description:
        '比較対象に指定されたセグメント3タグIDの一覧（リクエストで指定したカンマ区切りの文字列がそのまま返る。0 は「セグメント3タグが未選択の取引」を意味する）',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(['partner', 'item', 'section', 'account_item'], {
        example: 'partner',
        description:
          '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。`balances[].segment_3_tags[]` の各セグメント3タグ要素配下の `partners` / `items` / `sections` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
        default: undefined,
      }),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    section_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    cost_allocation: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({
            example: '売上高',
            description: '勘定科目名。勘定科目行の場合のみ含まれる。',
          }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '売上高',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        segment_3_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当該セグメント3タグの期末残高（円）',
                }),
              ),
              partners: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 22,
                      description:
                        '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: 'freee',
                        description: '取引先名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント3タグ・取引先の期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              items: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: '源泉所得税',
                        description: '品目名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント3タグ・品目の期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              sections: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: '開発部門',
                        description: '部門名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント3タグ・部門の期末残高（円）',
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
        account_category_name: t.Optional(
          t.String({
            example: '販売管理費',
            description: '勘定科目カテゴリー名（例: 売上高、販売管理費など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '営業損益',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '期末残高（円）。比較対象に指定したセグメント3タグの合計値。',
          }),
        ),
      }),
      {
        description:
          '残高一覧。指定したセグメント3タグごとの期末残高を `segment_3_tags` に並べて比較する。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: 売上高、地代家賃）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const TrialCrResponseSchema = t.Object({
  trial_cr: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(
        [
          'partner',
          'item',
          'section',
          'account_item',
          'segment_1_tag',
          'segment_2_tag',
          'segment_3_tag',
        ],
        {
          example: 'partner',
          description:
            '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
          default: undefined,
        },
      ),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    section_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    cost_allocation: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({
            example: '[製]期首材料棚卸高',
            description: '勘定科目名。勘定科目行の場合のみ含まれる。',
          }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '期首材料棚卸高',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        partners: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 22,
                description:
                  '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'freee',
                  description: '取引先名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。製造原価報告書の基準額（勘定科目カテゴリー「製造原価」の金額。法人・個人共通）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        items: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '源泉所得税',
                  description: '品目名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。製造原価報告書の基準額（勘定科目カテゴリー「製造原価」の金額。法人・個人共通）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        sections: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '開発部門',
                  description: '部門名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。製造原価報告書の基準額（勘定科目カテゴリー「製造原価」の金額。法人・個人共通）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_1_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。製造原価報告書の基準額（勘定科目カテゴリー「製造原価」の金額。法人・個人共通）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_2_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。製造原価報告書の基準額（勘定科目カテゴリー「製造原価」の金額。法人・個人共通）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_3_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              opening_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期首残高（円）',
                }),
              ),
              debit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '期間中の借方金額（円）',
                }),
              ),
              credit_amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期間中の貸方金額（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '期末残高（円）',
                }),
              ),
              composition_ratio: t.Optional(
                t.Number({
                  example: 85,
                  description:
                    '構成比（百分率、%）。製造原価報告書の基準額（勘定科目カテゴリー「製造原価」の金額。法人・個人共通）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
                }),
              ),
            }),
            {
              description:
                'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        account_category_name: t.Optional(
          t.String({
            example: '材料費',
            description: '勘定科目カテゴリー名（例: 材料費、労務費、総製造費用 など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '材料費',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        opening_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: '期首残高（円）',
          }),
        ),
        debit_amount: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: '期間中の借方金額（円）',
          }),
        ),
        credit_amount: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '期間中の貸方金額（円）',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '期末残高（円）',
          }),
        ),
        composition_ratio: t.Optional(
          t.Number({
            example: 85,
            description:
              '構成比（百分率、%）。製造原価報告書の基準額（勘定科目カテゴリー「製造原価」の金額。法人・個人共通）に対する当該行の金額割合を 100 換算した値。基準額を超える行では 100 を超え得る。',
          }),
        ),
      }),
      {
        description:
          '残高一覧。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: [製]期首材料棚卸高、[製]給料手当）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const TrialCrTwoYearsResponseSchema = t.Object({
  trial_cr_two_years: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(
        [
          'partner',
          'item',
          'section',
          'account_item',
          'segment_1_tag',
          'segment_2_tag',
          'segment_3_tag',
        ],
        {
          example: 'partner',
          description:
            '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
          default: undefined,
        },
      ),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    section_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    cost_allocation: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({
            example: '[製]期首材料棚卸高',
            description: '勘定科目名。勘定科目行の場合のみ含まれる。',
          }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '期首材料棚卸高',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        partners: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 22,
                description:
                  '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'freee',
                  description: '取引先名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        items: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '源泉所得税',
                  description: '品目名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        sections: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '開発部門',
                  description: '部門名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_1_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_2_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_3_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        account_category_name: t.Optional(
          t.String({
            example: '材料費',
            description: '勘定科目カテゴリー名（例: 材料費、労務費、総製造費用 など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '材料費',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        last_year_closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: '前年度期末残高（円）',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '当年度期末残高（円）',
          }),
        ),
        year_on_year: t.Optional(
          t.Number({
            example: 200,
            description:
              '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
          }),
        ),
      }),
      {
        description:
          '残高一覧。当年度期末残高と前年度期末残高、および前年比を返す。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: [製]期首材料棚卸高、[製]給料手当）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const TrialCrThreeYearsResponseSchema = t.Object({
  trial_cr_three_years: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(
        [
          'partner',
          'item',
          'section',
          'account_item',
          'segment_1_tag',
          'segment_2_tag',
          'segment_3_tag',
        ],
        {
          example: 'partner',
          description:
            '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。各行の `balances[].partners` / `items` / `sections` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
          default: undefined,
        },
      ),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    section_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    cost_allocation: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({
            example: '[製]期首材料棚卸高',
            description: '勘定科目名。勘定科目行の場合のみ含まれる。',
          }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '期首材料棚卸高',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        partners: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 22,
                description:
                  '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'freee',
                  description: '取引先名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        items: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '源泉所得税',
                  description: '品目名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        sections: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '開発部門',
                  description: '部門名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                '部門ごとの内訳。`breakdown_display_type=section` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_1_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_2_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        segment_3_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              two_years_before_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前々年度期末残高（円）',
                }),
              ),
              last_year_closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: '前年度期末残高（円）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当年度期末残高（円）',
                }),
              ),
              year_on_year: t.Optional(
                t.Number({
                  example: 200,
                  description:
                    '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
                }),
              ),
            }),
            {
              description:
                'セグメント3タグごとの内訳。`breakdown_display_type=segment_3_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
            },
          ),
        ),
        account_category_name: t.Optional(
          t.String({
            example: '材料費',
            description: '勘定科目カテゴリー名（例: 材料費、労務費、総製造費用 など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '材料費',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        two_years_before_closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: '前々年度期末残高（円）',
          }),
        ),
        last_year_closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: '前年度期末残高（円）',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '当年度期末残高（円）',
          }),
        ),
        year_on_year: t.Optional(
          t.Number({
            example: 200,
            description:
              '前年比（百分率、%。100 は前年と同額、200 は前年比 2 倍、50 は前年比 0.5 倍を意味する。前年度期末残高が 0 以下、または当年度期末残高が負数の場合は 0 が返る）',
          }),
        ),
      }),
      {
        description:
          '残高一覧。当年度・前年度・前々年度の期末残高と前年比を返す。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: [製]期首材料棚卸高、[製]給料手当）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const TrialCrSectionsResponseSchema = t.Object({
  trial_cr_sections: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    section_ids: t.String({
      example: 123,
      description:
        '比較対象に指定された部門IDの一覧（リクエストで指定したカンマ区切りの文字列がそのまま返る。0 は「部門が未選択の取引」を意味する）',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(
        ['partner', 'item', 'account_item', 'segment_1_tag', 'segment_2_tag', 'segment_3_tag'],
        {
          example: 'partner',
          description:
            '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `segment_1_tag` / `segment_2_tag` / `segment_3_tag` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。`balances[].sections[]` の各部門要素配下の `partners` / `items` / `segment_1_tags` / `segment_2_tags` / `segment_3_tags` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n* 部門比較では `section` は指定できない\n',
          default: undefined,
        },
      ),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    cost_allocation: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({
            example: '[製]期首材料棚卸高',
            description: '勘定科目名。勘定科目行の場合のみ含まれる。',
          }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '期首材料棚卸高',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        sections: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: '開発部門',
                  description: '部門名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当該部門の期末残高（円）',
                }),
              ),
              partners: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 22,
                      description:
                        '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: 'freee',
                        description: '取引先名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該部門・取引先の期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              items: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: '源泉所得税',
                        description: '品目名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該部門・品目の期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              segment_1_tags: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: 'プロジェクトA',
                        description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該部門・セグメント1タグの期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      'セグメント1タグごとの内訳。`breakdown_display_type=segment_1_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              segment_2_tags: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: 'プロジェクトA',
                        description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該部門・セグメント2タグの期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      'セグメント2タグごとの内訳。`breakdown_display_type=segment_2_tag` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              segment_3_tags: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: 'プロジェクトA',
                        description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該部門・セグメント3タグの期末残高（円）',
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
        account_category_name: t.Optional(
          t.String({
            example: '材料費',
            description: '勘定科目カテゴリー名（例: 材料費、労務費、総製造費用 など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '材料費',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '期末残高（円）。比較対象に指定した部門の合計値。',
          }),
        ),
      }),
      {
        description:
          '残高一覧。指定した部門ごとの期末残高を `sections` に並べて比較する。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: [製]期首材料棚卸高、[製]給料手当）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const TrialCrSegment1TagsResponseSchema = t.Object({
  trial_cr_segment_1_tags: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    segment_1_tag_ids: t.String({
      example: 123,
      description:
        '比較対象に指定されたセグメント1タグIDの一覧（リクエストで指定したカンマ区切りの文字列がそのまま返る。0 は「セグメント1タグが未選択の取引」を意味する）',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(['partner', 'item', 'section', 'account_item'], {
        example: 'partner',
        description:
          '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。`balances[].segment_1_tags[]` の各セグメント1タグ要素配下の `partners` / `items` / `sections` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
        default: undefined,
      }),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    section_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    cost_allocation: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({
            example: '[製]期首材料棚卸高',
            description: '勘定科目名。勘定科目行の場合のみ含まれる。',
          }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '期首材料棚卸高',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        segment_1_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント1タグID。0 はセグメント1タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント1タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当該セグメント1タグの期末残高（円）',
                }),
              ),
              partners: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 22,
                      description:
                        '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: 'freee',
                        description: '取引先名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント1タグ・取引先の期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              items: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: '源泉所得税',
                        description: '品目名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント1タグ・品目の期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              sections: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: '開発部門',
                        description: '部門名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント1タグ・部門の期末残高（円）',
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
        account_category_name: t.Optional(
          t.String({
            example: '材料費',
            description: '勘定科目カテゴリー名（例: 材料費、労務費、総製造費用 など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '材料費',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '期末残高（円）。比較対象に指定したセグメント1タグの合計値。',
          }),
        ),
      }),
      {
        description:
          '残高一覧。指定したセグメント1タグごとの期末残高を `segment_1_tags` に並べて比較する。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: [製]期首材料棚卸高、[製]給料手当）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const TrialCrSegment2TagsResponseSchema = t.Object({
  trial_cr_segment_2_tags: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    segment_2_tag_ids: t.String({
      example: 123,
      description:
        '比較対象に指定されたセグメント2タグIDの一覧（リクエストで指定したカンマ区切りの文字列がそのまま返る。0 は「セグメント2タグが未選択の取引」を意味する）',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(['partner', 'item', 'section', 'account_item'], {
        example: 'partner',
        description:
          '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。`balances[].segment_2_tags[]` の各セグメント2タグ要素配下の `partners` / `items` / `sections` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
        default: undefined,
      }),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    section_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    cost_allocation: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({
            example: '[製]期首材料棚卸高',
            description: '勘定科目名。勘定科目行の場合のみ含まれる。',
          }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '期首材料棚卸高',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        segment_2_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント2タグID。0 はセグメント2タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント2タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当該セグメント2タグの期末残高（円）',
                }),
              ),
              partners: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 22,
                      description:
                        '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: 'freee',
                        description: '取引先名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント2タグ・取引先の期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              items: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: '源泉所得税',
                        description: '品目名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント2タグ・品目の期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              sections: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: '開発部門',
                        description: '部門名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント2タグ・部門の期末残高（円）',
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
        account_category_name: t.Optional(
          t.String({
            example: '材料費',
            description: '勘定科目カテゴリー名（例: 材料費、労務費、総製造費用 など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '材料費',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '期末残高（円）。比較対象に指定したセグメント2タグの合計値。',
          }),
        ),
      }),
      {
        description:
          '残高一覧。指定したセグメント2タグごとの期末残高を `segment_2_tags` に並べて比較する。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: [製]期首材料棚卸高、[製]給料手当）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const TrialCrSegment3TagsResponseSchema = t.Object({
  trial_cr_segment_3_tags: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    segment_3_tag_ids: t.String({
      example: 123,
      description:
        '比較対象に指定されたセグメント3タグIDの一覧（リクエストで指定したカンマ区切りの文字列がそのまま返る。0 は「セグメント3タグが未選択の取引」を意味する）',
    }),
    fiscal_year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2019,
        description:
          '会計年度（会計期間の開始日が属する年。例: 会計期間が 2019-04-01 開始なら 2019）。リクエストで指定した場合、または月・日の絞り込み条件が指定されていない場合にのみ含まれる。',
      }),
    ),
    start_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 1,
        description: '発生月で絞込：開始会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_month: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 12,
        example: 12,
        description: '発生月で絞込：終了会計月(1-12)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2019-01-01',
        description: '発生日で絞込：開始日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2019-12-31',
        description: '発生日で絞込：終了日(yyyy-mm-dd)。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], {
        example: 'account_item',
        description:
          '勘定科目の表示。リクエストで指定した場合にのみ含まれる。\n* `account_item` - 勘定科目単位で表示（デフォルト）\n* `group` - 決算書表示単位で表示\n',
        default: undefined,
      }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(['partner', 'item', 'section', 'account_item'], {
        example: 'partner',
        description:
          '内訳の表示。リクエストで指定した場合にのみ含まれる。`account_item_display_type` と組み合わせ制約がある。\n* `partner` / `item` / `section` は `account_item_display_type=account_item`（または省略）のときのみ指定可能。`balances[].segment_3_tags[]` の各セグメント3タグ要素配下の `partners` / `items` / `sections` に内訳配列が返る\n* `account_item` は `account_item_display_type=group` のときのみ指定可能。他の値と異なり内訳配列は返らず、`balances[]` の中に決算書表示名行に続けて勘定科目行が展開される\n',
        default: undefined,
      }),
    ),
    partner_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された取引先ID。リクエストで指定した場合にのみ含まれる。0 の場合は「取引先が未選択の取引を対象」を意味する（リクエスト側の 0 指定と同じ）。',
      }),
    ),
    partner_code: t.Optional(
      t.String({
        example: 'code001',
        description: '絞込に指定された取引先コード。リクエストで指定した場合にのみ含まれる。',
      }),
    ),
    item_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された品目ID。リクエストで指定した場合にのみ含まれる。0 の場合は「品目が未選択の取引を対象」を意味する。',
      }),
    ),
    section_id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          '絞込に指定された部門ID。リクエストで指定した場合にのみ含まれる。0 の場合は「部門が未選択の取引を対象」を意味する。',
      }),
    ),
    adjustment: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '決算整理仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 決算整理仕訳のみを集計\n* `without` - 決算整理仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    cost_allocation: t.Optional(
      t.UnionEnum(['only', 'without'], {
        example: 'only',
        description:
          '配賦仕訳の絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `only` - 配賦仕訳のみを集計\n* `without` - 配賦仕訳を除外して集計\n',
        default: undefined,
      }),
    ),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], {
        example: 'without_in_progress',
        description:
          '承認ステータスの絞り込み条件。リクエストで指定した場合にのみ含まれる。\n* `without_in_progress` - 未承認を除く（デフォルト）\n* `all` - 全ての承認ステータスを含む\n',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.String({
        example: '2019-12-17T13:47:24+09:00',
        description: 'レスポンスを生成した日時(ISO 8601, JST)',
      }),
    ),
    balances: t.Array(
      t.Object({
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 192,
            description:
              '勘定科目ID。勘定科目行の場合のみ含まれる（勘定科目カテゴリー行では含まれない）。',
          }),
        ),
        account_item_name: t.Optional(
          t.String({
            example: '[製]期首材料棚卸高',
            description: '勘定科目名。勘定科目行の場合のみ含まれる。',
          }),
        ),
        account_group_name: t.Optional(
          t.String({
            example: '期首材料棚卸高',
            description:
              '決算書表示名。`account_item_display_type=group` を指定した場合にのみ、決算書表示行に含まれる。',
          }),
        ),
        segment_3_tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント3タグID。0 はセグメント3タグが未選択の取引の合計を示す（name には「未選択」が入る）。',
              }),
              name: t.Optional(
                t.String({
                  example: 'プロジェクトA',
                  description: 'セグメント3タグ名（未選択の合計行では「未選択」が入る）',
                }),
              ),
              closing_balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2592,
                  description: '当該セグメント3タグの期末残高（円）',
                }),
              ),
              partners: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 22,
                      description:
                        '取引先ID。0 は取引先が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: 'freee',
                        description: '取引先名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント3タグ・取引先の期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      '取引先ごとの内訳。`breakdown_display_type=partner` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              items: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '品目ID。0 は品目が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: '源泉所得税',
                        description: '品目名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント3タグ・品目の期末残高（円）',
                      }),
                    ),
                  }),
                  {
                    description:
                      '品目ごとの内訳。`breakdown_display_type=item` かつ `account_item_display_type=account_item`（または省略）を指定した場合にのみ含まれる。',
                  },
                ),
              ),
              sections: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '部門ID。0 は部門が未選択の取引の合計を示す（name には「未選択」が入る）。',
                    }),
                    name: t.Optional(
                      t.String({
                        example: '開発部門',
                        description: '部門名（未選択の合計行では「未選択」が入る）',
                      }),
                    ),
                    closing_balance: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2592,
                        description: '当該セグメント3タグ・部門の期末残高（円）',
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
        account_category_name: t.Optional(
          t.String({
            example: '材料費',
            description: '勘定科目カテゴリー名（例: 材料費、労務費、総製造費用 など）',
          }),
        ),
        total_line: t.Optional(
          t.Boolean({
            example: true,
            description:
              '合計行かどうか。勘定科目カテゴリーの合計行（当該カテゴリーの小計を表す行）の場合のみ含まれ、`true` となる。',
          }),
        ),
        hierarchy_level: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: '階層レベル（1が最上位。値が大きいほど深い階層）',
          }),
        ),
        parent_account_category_name: t.Optional(
          t.String({
            example: '材料費',
            description:
              '上位勘定科目カテゴリー名。勘定科目カテゴリー行かつ上位階層が存在する場合のみ含まれる。',
          }),
        ),
        closing_balance: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2592,
            description: '期末残高（円）。比較対象に指定したセグメント3タグの合計値。',
          }),
        ),
      }),
      {
        description:
          '残高一覧。指定したセグメント3タグごとの期末残高を `segment_3_tags` に並べて比較する。`hierarchy_level` の階層構造で並ぶ。行は次の 3 種類が混在する。\n* 勘定科目行: `account_item_id` あり（例: [製]期首材料棚卸高、[製]給料手当）\n* 決算書表示名行: `account_item_id` なし・`account_group_name` あり（`account_item_display_type=group` 指定時のみ現れる）\n* 勘定科目カテゴリー行: `account_item_id` も `account_group_name` も無く、`account_category_name` あり（カテゴリー合計行は `total_line=true`）\n',
      },
    ),
  }),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。`false` の場合は残高の集計が完了していないため、時間を置いてから再取得してください。',
  }),
  up_to_date_reasons: t.Optional(
    t.Array(
      t.Object({
        code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
          example: 'depreciation_creating',
          description:
            '要因コード。現時点で返り得る値は以下。\n* `depreciation_creating` - 当期の固定資産の償却を作成中\n* `depreciation_create_error` - 当期の固定資産の償却作成でエラーが発生\n',
          default: undefined,
        }),
        message: t.String({
          example:
            '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。しばらく時間をおいてからもう一度お試しください。',
          description: '集計が最新でない理由',
        }),
      }),
      {
        description:
          '集計が最新でない場合の要因情報。`up_to_date=false` のときのみ要因が含まれ、`up_to_date=true` のときは空配列となる。',
      },
    ),
  ),
})

export const SectionParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID。部門を作成・更新する対象の事業所を指定します。',
  }),
  name: t.String({
    maxLength: 30,
    example: '開発部門',
    description:
      '部門名 (30文字以内)。事業所内で重複できません。既に同名の部門が存在する場合は 400 エラーになります。',
  }),
  long_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: '開発本部',
        description:
          '部門の正式名称 (255文字以内)。作成時に省略した場合は未設定（null）になります。更新時に省略した場合は現在の値を維持し、null を指定した場合は未設定に更新します。',
      }),
      t.Null(),
    ]),
  ),
  shortcut1: t.Optional(
    t.Union([
      t.String({
        maxLength: 20,
        example: 'DEVELOPER',
        description:
          'ショートカット1 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
      }),
      t.Null(),
    ]),
  ),
  shortcut2: t.Optional(
    t.Union([
      t.String({
        maxLength: 20,
        example: '123',
        description:
          'ショートカット2 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
      }),
      t.Null(),
    ]),
  ),
  code: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9a-zA-Z_-]+$',
        maxLength: 20,
        example: 'code001',
        description:
          '部門コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内で重複できません。事業所の設定で部門コードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても無視されます。更新時に省略または null を指定した場合は未設定（null）に更新されます。',
      }),
      t.Null(),
    ]),
  ),
  parent_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 101,
        description:
          '親部門ID。部門階層を利用できるプランでのみ反映されます。更新時に省略した場合は現在の親子関係を維持し、null を指定した場合は親部門との関係を解除します。',
      }),
      t.Null(),
    ]),
  ),
})

export const SectionSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 101,
    description:
      '部門ID。部門の取得・更新・削除APIのパスパラメータや、取引作成時の明細（details）の section_id に指定します。',
  }),
  name: t.String({
    maxLength: 30,
    example: '開発部門',
    description: '部門名 (30文字以内)。事業所内で重複しません。',
  }),
  available: t.Boolean({
    example: true,
    description:
      '部門の使用設定（true: 使用する、false: 使用しない）。\n<br>\n<ul>\n  <li>\n    本APIで部門を作成した場合は true になります。\n  </li>\n  <li>\n    false にする場合はWeb画面から変更できます。\n  </li>\n  <li>\n    true の場合、Web画面での取引登録時などに入力候補として表示されます。\n  </li>\n  <li>\n    false の場合、部門自体は削除せず、Web画面での取引登録時などに入力候補として表示されません。ただし取引（収入・支出）の作成APIなどでは、false の部門もパラメータに指定できます。\n  </li>\n</ul>',
  }),
  long_name: t.Union([
    t.String({
      maxLength: 255,
      example: '開発部門',
      description: '部門の正式名称 (255文字以内)。未設定の場合は null が返ります。',
    }),
    t.Null(),
  ]),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '部門が属する事業所ID',
  }),
  shortcut1: t.Union([
    t.String({
      maxLength: 20,
      example: 'DEVELOPER',
      description:
        'ショートカット1 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。未設定の場合は null が返ります。',
    }),
    t.Null(),
  ]),
  shortcut2: t.Union([
    t.String({
      maxLength: 20,
      example: '123',
      description:
        'ショートカット2 (20文字以内)。Web画面などで部門を検索する際のキーワードとして使用します。未設定の場合は null が返ります。',
    }),
    t.Null(),
  ]),
  code: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9a-zA-Z_-]+$',
        maxLength: 20,
        example: 'code001',
        description:
          '部門コード (20文字以内)。事業所の設定で部門コードを使用する設定にしている場合のみレスポンスに含まれます（設定が無効の場合は code キー自体が返りません）。部門コードが未設定の場合は null が返ります。',
      }),
      t.Null(),
    ]),
  ),
  indent_count: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      example: 0,
      description:
        '<a target="_blank" href="https://support.freee.co.jp/hc/ja/articles/209093566">部門階層</a>の深さ。最上位の部門は 0 です。部門階層を利用できるプランの場合のみレスポンスに含まれます。',
    }),
  ),
  parent_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 100,
        description:
          '<a target="_blank" href="https://support.freee.co.jp/hc/ja/articles/209093566">親部門ID</a>。最上位の部門では null が返ります。部門階層を利用できるプランの場合のみレスポンスに含まれます。',
      }),
      t.Null(),
    ]),
  ),
  update_date: t.Optional(
    t.String({
      example: '2024-01-15',
      description:
        '部門の最終更新日 (yyyy-mm-dd, JST)。部門一覧の取得APIでのみレスポンスに含まれ、start_update_date / end_update_date による絞り込みの対象です。',
    }),
  ),
})

export const SectionResponseSchema = t.Object(
  { section: SectionSchema },
  { description: '部門の取得・作成・更新結果' },
)

export const DealCreateResponseSchema = t.Object({
  deal: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 101,
      description: '取引ID',
    }),
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    issue_date: t.String({ example: '2019-12-17', description: '発生日 (yyyy-mm-dd)' }),
    due_date: t.Optional(
      t.Union([
        t.String({
          example: '2019-12-17',
          description: '支払期日 (yyyy-mm-dd)。支払期日が設定されていない場合はnullを返します。',
        }),
        t.Null(),
      ]),
    ),
    amount: t.Integer({
      format: 'int64',
      minimum: -9223372036854776000,
      maximum: 9223372036854776000,
      example: 5250,
      description: '金額（円・税込）',
    }),
    due_amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description: '支払残額（円）。決済が完了している場合は0を返します。',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['income', 'expense'], {
        example: 'expense',
        description: '収支区分 (収入: income, 支出: expense)',
        default: undefined,
      }),
    ),
    partner_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 201,
        description: '取引先ID。取引先が設定されていない場合はnullを返します。',
      }),
      t.Null(),
    ]),
    partner_code: t.Optional(
      t.Union([
        t.String({
          example: 'code001',
          description:
            '取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
        }),
        t.Null(),
      ]),
    ),
    ref_number: t.Optional(
      t.Union([
        t.String({
          example: '123-456',
          description: '管理番号。設定されていない場合はnullを返します。',
        }),
        t.Null(),
      ]),
    ),
    status: t.UnionEnum(['unsettled', 'settled'], {
      example: 'settled',
      description: '決済状況 (未決済: unsettled, 完了: settled)',
      default: undefined,
    }),
    deal_origin_name: t.Optional(
      t.String({
        example: '手動',
        description:
          '取引の登録元の表示名（例: 手動, freee請求書, 自動で経理, 経費精算）。登録元の機能・連携アプリによって値が異なります。',
      }),
    ),
    details: t.Optional(
      t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 11,
            description:
              '取引行ID。取引の更新（PUT /api/1/deals/{id}）で既存の明細行を指定する際に使用します。',
          }),
          account_item_id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 803,
            description: '勘定科目ID',
          }),
          account_item_code: t.Optional(
            t.Union([
              t.String({
                example: 'code001',
                description:
                  '勘定科目コード。事業所の設定で勘定科目コードの利用が無効の場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          tax_code: t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 2147483647,
            example: 2,
            description: '税区分コード',
          }),
          partner_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 201,
                description: '取引先ID。取引先が設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          partner_code: t.Optional(
            t.Union([
              t.String({
                example: 'code001',
                description:
                  '取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          item_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 501,
                description: '品目ID。品目が設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          item_code: t.Optional(
            t.Union([
              t.String({
                example: 'code001',
                description:
                  '品目コード。事業所の設定で品目コードの利用が無効の場合、または品目が設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          section_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description: '部門ID。部門が設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          section_code: t.Optional(
            t.Union([
              t.String({
                example: 'code001',
                description:
                  '部門コード。事業所の設定で部門コードの利用が無効の場合、または部門が設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          tag_ids: t.Optional(
            t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }), {
              example: [1, 2, 3],
              description: 'メモタグID',
            }),
          ),
          segment_1_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント１タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント１タグが設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          segment_1_tag_code: t.Optional(
            t.Union([
              t.String({
                example: 'code001',
                description:
                  'セグメント１タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント１タグが設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          segment_2_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント２タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント２タグが設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          segment_2_tag_code: t.Optional(
            t.Union([
              t.String({
                example: 'code001',
                description:
                  'セグメント２タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント２タグが設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          segment_3_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント３タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント３タグが設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          segment_3_tag_code: t.Optional(
            t.Union([
              t.String({
                example: 'code001',
                description:
                  'セグメント３タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント３タグが設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          amount: t.Integer({
            format: 'int64',
            minimum: -9223372036854776000,
            maximum: 9223372036854776000,
            example: 5250,
            description: '取引金額（円・税込）',
          }),
          vat: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 250,
            description: '消費税額（円）',
          }),
          description: t.Optional(
            t.Union([t.String({ example: '備考', description: '備考' }), t.Null()]),
          ),
          entry_side: t.UnionEnum(['credit', 'debit'], {
            example: 'debit',
            description: '貸借（貸方: credit, 借方: debit）',
            default: undefined,
          }),
        }),
        { description: '取引の明細行' },
      ),
    ),
    payments: t.Optional(
      t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 202,
            description:
              '支払行ID。支払行の更新（PUT /api/1/deals/{id}/payments/{payment_id}）・削除（DELETE /api/1/deals/{id}/payments/{payment_id}）のpayment_idに指定します。支払行の更新後は決済行が再集計されるため、IDやタグが変わることがあります。',
          }),
          date: t.String({ example: '2019-12-17', description: '支払日 (yyyy-mm-dd)' }),
          from_walletable_type: t.Optional(
            t.UnionEnum(['bank_account', 'credit_card', 'wallet', 'private_account_item'], {
              example: 'bank_account',
              description:
                '口座区分 (銀行口座: bank_account, クレジットカード: credit_card, 現金: wallet, プライベート資金: private_account_item)。後から決済した場合の支払手数料行はprivate_account_itemで出力されます。',
              default: undefined,
            }),
          ),
          from_walletable_id: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 103,
              description: '口座ID（from_walletable_typeがprivate_account_itemの場合は勘定科目ID）',
            }),
          ),
          amount: t.Integer({
            format: 'int64',
            minimum: -9223372036854776000,
            maximum: 9223372036854776000,
            example: 5250,
            description: '支払金額（円）',
          }),
          partner_id: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 201,
            description: '取引先ID。取引先が設定されていない場合は0を返します。',
          }),
          partner_code: t.Union([
            t.String({
              example: 'code001',
              description:
                '取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
          item_id: t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 501,
              description: '品目ID。品目が設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
          item_code: t.Union([
            t.String({
              example: 'code001',
              description:
                '品目コード。事業所の設定で品目コードの利用が無効の場合、または品目が設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
          section_id: t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '部門ID。部門が設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
          section_code: t.Union([
            t.String({
              example: 'code001',
              description:
                '部門コード。事業所の設定で部門コードの利用が無効の場合、または部門が設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
          tag_ids: t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }), {
            example: [1, 2, 3],
            description: 'メモタグID',
          }),
          segment_1_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント１タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント１タグが設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          segment_1_tag_code: t.Optional(
            t.Union([
              t.String({
                example: 'code001',
                description:
                  'セグメント１タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント１タグが設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          segment_2_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント２タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント２タグが設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          segment_2_tag_code: t.Optional(
            t.Union([
              t.String({
                example: 'code001',
                description:
                  'セグメント２タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント２タグが設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          segment_3_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description:
                  'セグメント３タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント３タグが設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          segment_3_tag_code: t.Optional(
            t.Union([
              t.String({
                example: 'code001',
                description:
                  'セグメント３タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント３タグが設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
        }),
        {
          description:
            '取引の支払行。支払行が存在しない場合、キー自体がレスポンスに含まれません。決済行単位の配列のため、1回の決済でも口座タグの組合せによって複数の要素に分かれることがあります。各行のタグは口座タグ設定に基づくサーバー決定値のため、detailsのタグと一致しないことがあります。+更新による決済行は含まれず、renewsに出力されます。',
        },
      ),
    ),
    receipts: t.Optional(
      t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'ファイルボックス（証憑ファイル）ID',
          }),
          status: t.UnionEnum(['confirmed', 'deleted', 'ignored'], {
            example: 'confirmed',
            description: 'ステータス（confirmed: 確認済み, deleted: 削除済み, ignored: 無視）',
            default: undefined,
          }),
          description: t.Optional(
            t.Union([t.String({ example: 'タクシー利用', description: 'メモ' }), t.Null()]),
          ),
          mime_type: t.String({
            example: 'image/png',
            description: 'ファイルのMIMEタイプ（例：image/png, image/jpeg, application/pdf）',
          }),
          issue_date: t.Optional(
            t.Union([
              t.String({
                example: '2019-12-17',
                description: '発生日 (yyyy-mm-dd)。設定されていない場合はnullを返します。',
              }),
              t.Null(),
            ]),
          ),
          origin: t.UnionEnum(
            [
              'unknown',
              'web',
              'mobile_camera',
              'mobile_album',
              'scansnap',
              'scannable',
              'dropbox',
              'mail',
              'safety_contact_file',
              'public_api',
            ],
            { example: 'public_api', description: 'アップロード元種別', default: undefined },
          ),
          qualified_invoice: t.Optional(
            t.Union([
              t.UnionEnum(['qualified', 'not_qualified', 'unselected'], {
                example: 'qualified',
                description:
                  '適格請求書等（qualified: 該当する、not_qualified: 該当しない、unselected: 未選択、null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）',
                default: undefined,
              }),
              t.Null(),
            ]),
          ),
          invoice_registration_number: t.Optional(
            t.Union([
              t.String({
                pattern: '^T[1-9][0-9]{12}$',
                minLength: 14,
                maxLength: 14,
                example: 'T1000000000001',
                description:
                  'インボイス制度適格請求書発行事業者登録番号（null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
              }),
              t.Null(),
            ]),
          ),
          document_type: t.Optional(
            t.Union([
              t.UnionEnum(['receipt', 'invoice', 'other', 'receipt_and_invoice', 'contract'], {
                example: 'receipt',
                description:
                  '書類の種類（receipt: 領収書、invoice: 請求書、other: その他、receipt_and_invoice: 領収書・請求書（旧区分）、contract: 契約書（旧区分）、null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）。receipt_and_invoiceとcontractは2023年6月に廃止された旧区分で、旧区分のまま保存されている既存ファイルでのみ返ります。',
                default: undefined,
              }),
              t.Null(),
            ]),
          ),
          created_at: t.String({
            example: '2019-12-17T18:30:24+09:00',
            description: 'アップロード日時（ISO8601形式）',
          }),
          file_src: t.String({
            example: 'https://www.freee.co.jp/api/p/receipts/revisions/1234xxxxx/download',
            description:
              'ファイルのダウンロードURL（freeeにログインした状態でのみ閲覧可能です。）\n<br>\n<br>\nfile_srcは廃止予定の属性になります。<br>\nfile_srcに替わり、ファイルボックス（証憑ファイル）のダウンロード APIをご利用ください。<br>\nファイルボックス（証憑ファイル）のダウンロードAPIを利用することで、以下のようになります。\n<ul>\n  <li>アプリケーション利用者はfreee APIアプリケーションにログインしていれば、証憑ダウンロード毎にfreeeに改めてログインすることなくファイルが参照できるようになります。</li>\n</ul>',
            deprecated: true,
          }),
          user: t.Union([
            t.Object(
              {
                id: t.Integer({
                  format: 'int64',
                  minimum: 1,
                  maximum: 9007199254740991,
                  example: 1,
                  description: 'ユーザーID',
                }),
                email: t.String({ example: 'contact@example.com', description: 'メールアドレス' }),
                display_name: t.Optional(
                  t.Union([t.String({ example: 'フリー太郎', description: '表示名' }), t.Null()]),
                ),
              },
              { description: 'ファイルをアップロードしたユーザー' },
            ),
            t.Null(),
          ]),
          receipt_metadatum: t.Optional(
            t.Object(
              {
                partner_name: t.Optional(
                  t.Union([
                    t.String({ maxLength: 255, example: 'freeeパートナー', description: '発行元' }),
                    t.Null(),
                  ]),
                ),
                issue_date: t.Optional(
                  t.Union([
                    t.String({ example: '2019-12-17', description: '発行日 (yyyy-mm-dd)' }),
                    t.Null(),
                  ]),
                ),
                amount: t.Optional(
                  t.Union([
                    t.Integer({
                      format: 'int64',
                      minimum: -9223372036854776000,
                      maximum: 9223372036854776000,
                      example: 5250,
                      description: '金額（円）',
                    }),
                    t.Null(),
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
})

export const DealSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 101,
    description: '取引ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  issue_date: t.String({ example: '2019-12-17', description: '発生日 (yyyy-mm-dd)' }),
  due_date: t.Optional(
    t.Union([
      t.String({
        example: '2019-12-17',
        description: '支払期日 (yyyy-mm-dd)。支払期日が設定されていない場合はnullを返します。',
      }),
      t.Null(),
    ]),
  ),
  amount: t.Integer({
    format: 'int64',
    minimum: -9223372036854776000,
    maximum: 9223372036854776000,
    example: 5250,
    description: '金額（円・税込）',
  }),
  due_amount: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 0,
      description: '支払残額（円）。決済が完了している場合は0を返します。',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['income', 'expense'], {
      example: 'expense',
      description: '収支区分 (収入: income, 支出: expense)',
      default: undefined,
    }),
  ),
  partner_id: t.Union([
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 201,
      description: '取引先ID。取引先が設定されていない場合はnullを返します。',
    }),
    t.Null(),
  ]),
  partner_code: t.Optional(
    t.Union([
      t.String({
        example: 'code001',
        description:
          '取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
      }),
      t.Null(),
    ]),
  ),
  ref_number: t.Optional(
    t.Union([
      t.String({
        example: '123-456',
        description: '管理番号。設定されていない場合はnullを返します。',
      }),
      t.Null(),
    ]),
  ),
  status: t.UnionEnum(['unsettled', 'settled'], {
    example: 'settled',
    description: '決済状況 (未決済: unsettled, 完了: settled)',
    default: undefined,
  }),
  deal_origin_name: t.Optional(
    t.String({
      example: '手動',
      description:
        '取引の登録元の表示名（例: 手動, freee請求書, 自動で経理, 経費精算）。登録元の機能・連携アプリによって値が異なります。',
    }),
  ),
  details: t.Optional(
    t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 11,
          description:
            '取引行ID。取引の更新（PUT /api/1/deals/{id}）で既存の明細行を指定する際に使用します。',
        }),
        account_item_id: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 803,
          description: '勘定科目ID',
        }),
        account_item_code: t.Optional(
          t.Union([
            t.String({
              example: 'code001',
              description:
                '勘定科目コード。事業所の設定で勘定科目コードの利用が無効の場合はnullを返します。一覧の取得（GET /api/1/deals）のレスポンスには含まれません。',
            }),
            t.Null(),
          ]),
        ),
        tax_code: t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 2147483647,
          example: 2,
          description: '税区分コード',
        }),
        partner_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 201,
              description: '取引先ID。取引先が設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        partner_code: t.Optional(
          t.Union([
            t.String({
              example: 'code001',
              description:
                '取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        item_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 501,
              description: '品目ID。品目が設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        item_code: t.Optional(
          t.Union([
            t.String({
              example: 'code001',
              description:
                '品目コード。事業所の設定で品目コードの利用が無効の場合、または品目が設定されていない場合はnullを返します。一覧の取得（GET /api/1/deals）のレスポンスには含まれません。',
            }),
            t.Null(),
          ]),
        ),
        section_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: '部門ID。部門が設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        section_code: t.Optional(
          t.Union([
            t.String({
              example: 'code001',
              description:
                '部門コード。事業所の設定で部門コードの利用が無効の場合、または部門が設定されていない場合はnullを返します。一覧の取得（GET /api/1/deals）のレスポンスには含まれません。',
            }),
            t.Null(),
          ]),
        ),
        tag_ids: t.Optional(
          t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
            example: [1, 2, 3],
            description: 'メモタグID',
          }),
        ),
        segment_1_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description:
                'セグメント１タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント１タグが設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        segment_1_tag_code: t.Optional(
          t.Union([
            t.String({
              example: 'code001',
              description:
                'セグメント１タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント１タグが設定されていない場合はnullを返します。一覧の取得（GET /api/1/deals）のレスポンスには含まれません。',
            }),
            t.Null(),
          ]),
        ),
        segment_2_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description:
                'セグメント２タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント２タグが設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        segment_2_tag_code: t.Optional(
          t.Union([
            t.String({
              example: 'code001',
              description:
                'セグメント２タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント２タグが設定されていない場合はnullを返します。一覧の取得（GET /api/1/deals）のレスポンスには含まれません。',
            }),
            t.Null(),
          ]),
        ),
        segment_3_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description:
                'セグメント３タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント３タグが設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        segment_3_tag_code: t.Optional(
          t.Union([
            t.String({
              example: 'code001',
              description:
                'セグメント３タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント３タグが設定されていない場合はnullを返します。一覧の取得（GET /api/1/deals）のレスポンスには含まれません。',
            }),
            t.Null(),
          ]),
        ),
        amount: t.Integer({
          format: 'int64',
          minimum: -9223372036854776000,
          maximum: 9223372036854776000,
          example: 5250,
          description: '取引金額（円・税込）',
        }),
        vat: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 250,
          description: '消費税額（円）',
        }),
        description: t.Optional(
          t.Union([t.String({ example: '備考', description: '備考' }), t.Null()]),
        ),
        entry_side: t.UnionEnum(['credit', 'debit'], {
          example: 'debit',
          description: '貸借（貸方: credit, 借方: debit）',
          default: undefined,
        }),
      }),
      { description: '取引の明細行' },
    ),
  ),
  accruals: t.Optional(
    t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 21,
          description:
            '債権債務行ID。+更新の作成（POST /api/1/deals/{id}/renews）のrenew_target_idに指定できます。',
        }),
        account_item_id: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 803,
          description: '勘定科目ID',
        }),
        tax_code: t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 2147483647,
          example: 2,
          description: '税区分コード',
        }),
        partner_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 201,
              description: '取引先ID。取引先が設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        partner_code: t.Optional(
          t.Union([
            t.String({
              example: 'code001',
              description:
                '取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        item_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 501,
              description: '品目ID。品目が設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        section_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: '部門ID。部門が設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        tag_ids: t.Optional(
          t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
            example: [1, 2, 3],
            description: 'メモタグID',
          }),
        ),
        amount: t.Integer({
          format: 'int64',
          minimum: -9223372036854776000,
          maximum: 9223372036854776000,
          example: 5250,
          description: '金額（円・税込）',
        }),
        vat: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 250,
          description: '消費税額（円）',
        }),
        description: t.Optional(
          t.String({
            example: '備考',
            description: '備考。設定されていない場合は空文字を返します。',
          }),
        ),
        entry_side: t.UnionEnum(['credit', 'debit'], {
          example: 'debit',
          description: '貸借（貸方: credit, 借方: debit）',
          default: undefined,
        }),
        segment_1_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description:
                'セグメント１タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント１タグが設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        segment_2_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description:
                'セグメント２タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント２タグが設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        segment_3_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description:
                'セグメント３タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント３タグが設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
      }),
      {
        description:
          '取引の債権債務行。一覧の取得（GET /api/1/deals）または取引の取得（GET /api/1/deals/{id}）でクエリパラメータaccruals=withを指定し、かつ債権債務行が存在する場合のみレスポンスに含まれます。',
      },
    ),
  ),
  renews: t.Optional(
    t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 11,
          description:
            '+更新行ID。+更新の更新（PUT /api/1/deals/{id}/renews/{renew_id}）・削除（DELETE /api/1/deals/{id}/renews/{renew_id}）のrenew_idに指定します。',
        }),
        update_date: t.String({ example: '2019-12-17', description: '更新日 (yyyy-mm-dd)' }),
        renew_target_id: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 12,
          description: '+更新の対象行ID',
        }),
        renew_target_type: t.UnionEnum(['detail', 'accrual', 'renew'], {
          example: 'detail',
          description:
            '+更新の対象行タイプ（detail: 取引の明細行, accrual: 債権債務行, renew: +更新の明細行）',
          default: undefined,
        }),
        details: t.Array(
          t.Object({
            id: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: '+更新の明細行ID',
            }),
            entry_side: t.UnionEnum(['credit', 'debit'], {
              example: 'debit',
              description: '貸借(貸方: credit, 借方: debit)',
              default: undefined,
            }),
            account_item_id: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: '勘定科目ID',
            }),
            tax_code: t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 2147483647,
              example: 1,
              description: '税区分コード',
            }),
            partner_id: t.Optional(
              t.Union([
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 201,
                  description: '取引先ID',
                }),
                t.Null(),
              ]),
            ),
            partner_code: t.Optional(
              t.Union([t.String({ example: 'code001', description: '取引先コード' }), t.Null()]),
            ),
            item_id: t.Optional(
              t.Union([
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 1,
                  description: '品目ID',
                }),
                t.Null(),
              ]),
            ),
            section_id: t.Optional(
              t.Union([
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 1,
                  description: '部門ID',
                }),
                t.Null(),
              ]),
            ),
            tag_ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
              example: [1, 2, 3],
              description: 'メモタグID',
            }),
            segment_1_tag_id: t.Optional(
              t.Union([
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 1,
                  description:
                    'セグメント１タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント１タグが設定されていない場合はnullを返します。',
                }),
                t.Null(),
              ]),
            ),
            segment_2_tag_id: t.Optional(
              t.Union([
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 1,
                  description:
                    'セグメント２タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント２タグが設定されていない場合はnullを返します。',
                }),
                t.Null(),
              ]),
            ),
            segment_3_tag_id: t.Optional(
              t.Union([
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 1,
                  description:
                    'セグメント３タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント３タグが設定されていない場合はnullを返します。',
                }),
                t.Null(),
              ]),
            ),
            amount: t.Integer({
              format: 'int64',
              minimum: -9223372036854776000,
              maximum: 9223372036854776000,
              example: 108000,
              description: '金額（円・税込）',
            }),
            vat: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 8000,
              description: '消費税額（円）',
            }),
            description: t.Optional(
              t.Union([t.String({ example: '備考', description: '備考' }), t.Null()]),
            ),
          }),
          { description: '+更新の明細行一覧（配列）' },
        ),
      }),
      {
        description: '取引の+更新行。+更新行が存在しない場合、キー自体がレスポンスに含まれません。',
      },
    ),
  ),
  payments: t.Optional(
    t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 202,
          description:
            '支払行ID。支払行の更新（PUT /api/1/deals/{id}/payments/{payment_id}）・削除（DELETE /api/1/deals/{id}/payments/{payment_id}）のpayment_idに指定します。支払行の更新後は決済行が再集計されるため、IDやタグが変わることがあります。',
        }),
        date: t.String({ example: '2019-12-17', description: '支払日 (yyyy-mm-dd)' }),
        from_walletable_type: t.Optional(
          t.UnionEnum(['bank_account', 'credit_card', 'wallet', 'private_account_item'], {
            example: 'bank_account',
            description:
              '口座区分 (銀行口座: bank_account, クレジットカード: credit_card, 現金: wallet, プライベート資金: private_account_item)。後から決済した場合の支払手数料行はprivate_account_itemで出力されます。',
            default: undefined,
          }),
        ),
        from_walletable_id: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 103,
            description: '口座ID（from_walletable_typeがprivate_account_itemの場合は勘定科目ID）',
          }),
        ),
        amount: t.Integer({
          format: 'int64',
          minimum: -9223372036854776000,
          maximum: 9223372036854776000,
          example: 5250,
          description: '支払金額（円）',
        }),
        partner_id: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 201,
          description: '取引先ID。取引先が設定されていない場合は0を返します。',
        }),
        partner_code: t.Union([
          t.String({
            example: 'code001',
            description:
              '取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
          }),
          t.Null(),
        ]),
        item_id: t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 501,
            description: '品目ID。品目が設定されていない場合はnullを返します。',
          }),
          t.Null(),
        ]),
        item_code: t.Union([
          t.String({
            example: 'code001',
            description:
              '品目コード。事業所の設定で品目コードの利用が無効の場合、または品目が設定されていない場合はnullを返します。',
          }),
          t.Null(),
        ]),
        section_id: t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: '部門ID。部門が設定されていない場合はnullを返します。',
          }),
          t.Null(),
        ]),
        section_code: t.Union([
          t.String({
            example: 'code001',
            description:
              '部門コード。事業所の設定で部門コードの利用が無効の場合、または部門が設定されていない場合はnullを返します。',
          }),
          t.Null(),
        ]),
        tag_ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
          example: [1, 2, 3],
          description: 'メモタグID',
        }),
        segment_1_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description:
                'セグメント１タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント１タグが設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        segment_1_tag_code: t.Optional(
          t.Union([
            t.String({
              example: 'code001',
              description:
                'セグメント１タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント１タグが設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        segment_2_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description:
                'セグメント２タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント２タグが設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        segment_2_tag_code: t.Optional(
          t.Union([
            t.String({
              example: 'code001',
              description:
                'セグメント２タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント２タグが設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        segment_3_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description:
                'セグメント３タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント３タグが設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        segment_3_tag_code: t.Optional(
          t.Union([
            t.String({
              example: 'code001',
              description:
                'セグメント３タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント３タグが設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
      }),
      {
        description:
          '取引の支払行。支払行が存在しない場合、キー自体がレスポンスに含まれません。決済行単位の配列のため、1回の決済でも口座タグの組合せによって複数の要素に分かれることがあります。各行のタグは口座タグ設定に基づくサーバー決定値のため、detailsのタグと一致しないことがあります。+更新による決済行は含まれず、renewsに出力されます。',
      },
    ),
  ),
  receipts: t.Optional(
    t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'ファイルボックス（証憑ファイル）ID',
        }),
        status: t.UnionEnum(['confirmed', 'deleted', 'ignored'], {
          example: 'confirmed',
          description: 'ステータス（confirmed: 確認済み, deleted: 削除済み, ignored: 無視）',
          default: undefined,
        }),
        description: t.Optional(
          t.Union([t.String({ example: 'タクシー利用', description: 'メモ' }), t.Null()]),
        ),
        mime_type: t.String({
          example: 'image/png',
          description: 'ファイルのMIMEタイプ（例：image/png, image/jpeg, application/pdf）',
        }),
        issue_date: t.Optional(
          t.Union([
            t.String({
              example: '2019-12-17',
              description: '発生日 (yyyy-mm-dd)。設定されていない場合はnullを返します。',
            }),
            t.Null(),
          ]),
        ),
        origin: t.UnionEnum(
          [
            'unknown',
            'web',
            'mobile_camera',
            'mobile_album',
            'scansnap',
            'scannable',
            'dropbox',
            'mail',
            'safety_contact_file',
            'public_api',
          ],
          { example: 'public_api', description: 'アップロード元種別', default: undefined },
        ),
        qualified_invoice: t.Optional(
          t.Union([
            t.UnionEnum(['qualified', 'not_qualified', 'unselected'], {
              example: 'qualified',
              description:
                '適格請求書等（qualified: 該当する、not_qualified: 該当しない、unselected: 未選択、null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        invoice_registration_number: t.Optional(
          t.Union([
            t.String({
              pattern: '^T[1-9][0-9]{12}$',
              minLength: 14,
              maxLength: 14,
              example: 'T1000000000001',
              description:
                'インボイス制度適格請求書発行事業者登録番号（null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
            }),
            t.Null(),
          ]),
        ),
        document_type: t.Optional(
          t.Union([
            t.UnionEnum(['receipt', 'invoice', 'other', 'receipt_and_invoice', 'contract'], {
              example: 'receipt',
              description:
                '書類の種類（receipt: 領収書、invoice: 請求書、other: その他、receipt_and_invoice: 領収書・請求書（旧区分）、contract: 契約書（旧区分）、null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）。receipt_and_invoiceとcontractは2023年6月に廃止された旧区分で、旧区分のまま保存されている既存ファイルでのみ返ります。',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        created_at: t.String({
          example: '2019-12-17T18:30:24+09:00',
          description: 'アップロード日時（ISO8601形式）',
        }),
        file_src: t.String({
          example: 'https://www.freee.co.jp/api/p/receipts/revisions/1234xxxxx/download',
          description:
            'ファイルのダウンロードURL（freeeにログインした状態でのみ閲覧可能です。）\n<br>\n<br>\nfile_srcは廃止予定の属性になります。<br>\nfile_srcに替わり、ファイルボックス（証憑ファイル）のダウンロード APIをご利用ください。<br>\nファイルボックス（証憑ファイル）のダウンロードAPIを利用することで、以下のようになります。\n<ul>\n  <li>アプリケーション利用者はfreee APIアプリケーションにログインしていれば、証憑ダウンロード毎にfreeeに改めてログインすることなくファイルが参照できるようになります。</li>\n</ul>',
          deprecated: true,
        }),
        user: t.Union([
          t.Object(
            {
              id: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description: 'ユーザーID',
              }),
              email: t.String({ example: 'contact@example.com', description: 'メールアドレス' }),
              display_name: t.Optional(
                t.Union([t.String({ example: 'フリー太郎', description: '表示名' }), t.Null()]),
              ),
            },
            { description: 'ファイルをアップロードしたユーザー' },
          ),
          t.Null(),
        ]),
        receipt_metadatum: t.Optional(
          t.Object(
            {
              partner_name: t.Optional(
                t.Union([
                  t.String({ maxLength: 255, example: 'freeeパートナー', description: '発行元' }),
                  t.Null(),
                ]),
              ),
              issue_date: t.Optional(
                t.Union([
                  t.String({ example: '2019-12-17', description: '発行日 (yyyy-mm-dd)' }),
                  t.Null(),
                ]),
              ),
              amount: t.Optional(
                t.Union([
                  t.Integer({
                    format: 'int64',
                    minimum: -9223372036854776000,
                    maximum: 9223372036854776000,
                    example: 5250,
                    description: '金額（円）',
                  }),
                  t.Null(),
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
})

export const DealResponseSchema = t.Object({ deal: DealSchema })

export const SelectablesIndexResponseSchema = t.Object(
  {
    account_categories: t.Optional(
      t.Array(
        t.Object({
          balance: t.UnionEnum(['expense', 'income'], {
            example: 'expense',
            description: '収支区分（expense: 支出、income: 収入）',
            default: undefined,
          }),
          org_code: t.UnionEnum(['personal', 'corporate'], {
            example: 'personal',
            description: '事業形態（personal: 個人事業主、corporate: 法人）',
            default: undefined,
          }),
          role: t.String({ example: 'ex_food', description: '勘定科目カテゴリーを識別するコード' }),
          title: t.String({
            example: '飲食費',
            description: 'フォームに表示する勘定科目カテゴリー名',
          }),
          desc: t.String({
            example: '飲食に使用した経費',
            description: '勘定科目カテゴリーの用途。説明がない場合は空文字列になります。',
          }),
          account_items: t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description: '勘定科目ID',
              }),
              name: t.String({ example: '交際費', description: '勘定科目名' }),
              desc: t.String({
                example: '福利厚生以外の飲食費',
                description: '勘定科目の用途。説明がない場合は空文字列になります。',
              }),
              help: t.String({
                example: '',
                description: '勘定科目の詳細な用途。説明がない場合は空文字列になります。',
              }),
              shortcut: t.Union([
                t.String({
                  example: 'KOUSAI',
                  description:
                    '勘定科目を検索するためのショートカット。設定されていない場合は null になります。',
                }),
                t.Null(),
              ]),
              default_tax: t.Object(
                {
                  tax_rate_5: t.Optional(
                    t.Object(
                      {
                        code: t.Union([
                          t.Integer({
                            format: 'int64',
                            minimum: 0,
                            maximum: 2147483647,
                            example: 1,
                            description: '税区分コード',
                          }),
                          t.Null(),
                        ]),
                        name: t.Union([
                          t.String({ example: '課対仕入', description: '税区分' }),
                          t.Null(),
                        ]),
                      },
                      {
                        description:
                          '税率5%に適用するデフォルト税区分。事業所で税率5%を利用しない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_8: t.Optional(
                    t.Object(
                      {
                        code: t.Union([
                          t.Integer({
                            format: 'int64',
                            minimum: 0,
                            maximum: 2147483647,
                            example: 1,
                            description: '税区分コード',
                          }),
                          t.Null(),
                        ]),
                        name: t.Union([
                          t.String({ example: '課対仕入8%', description: '税区分' }),
                          t.Null(),
                        ]),
                      },
                      {
                        description:
                          '税率8%に適用するデフォルト税区分。事業所で税率8%を利用しない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_10: t.Optional(
                    t.Object(
                      {
                        code: t.Union([
                          t.Integer({
                            format: 'int64',
                            minimum: 0,
                            maximum: 2147483647,
                            example: 1,
                            description: '税区分コード',
                          }),
                          t.Null(),
                        ]),
                        name: t.Union([
                          t.String({ example: '課対仕入10%', description: '税区分' }),
                          t.Null(),
                        ]),
                      },
                      {
                        description:
                          '税率10%に適用するデフォルト税区分。事業所で税率10%を利用しない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_r8: t.Optional(
                    t.Object(
                      {
                        code: t.Union([
                          t.Integer({
                            format: 'int64',
                            minimum: 0,
                            maximum: 2147483647,
                            example: 1,
                            description: '税区分コード',
                          }),
                          t.Null(),
                        ]),
                        name: t.Union([
                          t.String({ example: '課対仕入8%（軽）', description: '税区分' }),
                          t.Null(),
                        ]),
                      },
                      {
                        description:
                          '軽減税率8%に適用するデフォルト税区分。事業所で軽減税率8%を利用しない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_5_exempt_80: t.Optional(
                    t.Object(
                      {
                        code: t.Integer({
                          format: 'int64',
                          minimum: 0,
                          maximum: 2147483647,
                          example: 1,
                          description: '税区分コード',
                        }),
                        name: t.String({ example: '課対仕入（控80）', description: '税区分' }),
                      },
                      {
                        description:
                          '税率5%・仕入税額控除80%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_5_exempt_50: t.Optional(
                    t.Object(
                      {
                        code: t.Integer({
                          format: 'int64',
                          minimum: 0,
                          maximum: 2147483647,
                          example: 1,
                          description: '税区分コード',
                        }),
                        name: t.String({ example: '課対仕入（控50）', description: '税区分' }),
                      },
                      {
                        description:
                          '税率5%・仕入税額控除50%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_8_exempt_80: t.Optional(
                    t.Object(
                      {
                        code: t.Integer({
                          format: 'int64',
                          minimum: 0,
                          maximum: 2147483647,
                          example: 1,
                          description: '税区分コード',
                        }),
                        name: t.String({ example: '課対仕入（控80）8%', description: '税区分' }),
                      },
                      {
                        description:
                          '税率8%・仕入税額控除80%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_8_exempt_50: t.Optional(
                    t.Object(
                      {
                        code: t.Integer({
                          format: 'int64',
                          minimum: 0,
                          maximum: 2147483647,
                          example: 1,
                          description: '税区分コード',
                        }),
                        name: t.String({ example: '課対仕入（控50）8%', description: '税区分' }),
                      },
                      {
                        description:
                          '税率8%・仕入税額控除50%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_10_exempt_80: t.Optional(
                    t.Object(
                      {
                        code: t.Integer({
                          format: 'int64',
                          minimum: 0,
                          maximum: 2147483647,
                          example: 1,
                          description: '税区分コード',
                        }),
                        name: t.String({ example: '課対仕入（控80）10%', description: '税区分' }),
                      },
                      {
                        description:
                          '税率10%・仕入税額控除80%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_10_exempt_50: t.Optional(
                    t.Object(
                      {
                        code: t.Integer({
                          format: 'int64',
                          minimum: 0,
                          maximum: 2147483647,
                          example: 1,
                          description: '税区分コード',
                        }),
                        name: t.String({ example: '課対仕入（控50）10%', description: '税区分' }),
                      },
                      {
                        description:
                          '税率10%・仕入税額控除50%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_r8_exempt_80: t.Optional(
                    t.Object(
                      {
                        code: t.Integer({
                          format: 'int64',
                          minimum: 0,
                          maximum: 2147483647,
                          example: 1,
                          description: '税区分コード',
                        }),
                        name: t.String({
                          example: '課対仕入（控80）8%（軽）',
                          description: '税区分',
                        }),
                      },
                      {
                        description:
                          '軽減税率8%・仕入税額控除80%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_r8_exempt_50: t.Optional(
                    t.Object(
                      {
                        code: t.Integer({
                          format: 'int64',
                          minimum: 0,
                          maximum: 2147483647,
                          example: 1,
                          description: '税区分コード',
                        }),
                        name: t.String({
                          example: '課対仕入（控50）8%（軽）',
                          description: '税区分',
                        }),
                      },
                      {
                        description:
                          '軽減税率8%・仕入税額控除50%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_5_exempt_70: t.Optional(
                    t.Object(
                      {
                        code: t.Integer({
                          format: 'int64',
                          minimum: 0,
                          maximum: 2147483647,
                          example: 1,
                          description: '税区分コード',
                        }),
                        name: t.String({ example: '課対仕入（控70）', description: '税区分' }),
                      },
                      {
                        description:
                          '税率5%・仕入税額控除70%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_5_exempt_30: t.Optional(
                    t.Object(
                      {
                        code: t.Integer({
                          format: 'int64',
                          minimum: 0,
                          maximum: 2147483647,
                          example: 1,
                          description: '税区分コード',
                        }),
                        name: t.String({ example: '課対仕入（控30）', description: '税区分' }),
                      },
                      {
                        description:
                          '税率5%・仕入税額控除30%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_8_exempt_70: t.Optional(
                    t.Object(
                      {
                        code: t.Integer({
                          format: 'int64',
                          minimum: 0,
                          maximum: 2147483647,
                          example: 1,
                          description: '税区分コード',
                        }),
                        name: t.String({ example: '課対仕入（控70）8%', description: '税区分' }),
                      },
                      {
                        description:
                          '税率8%・仕入税額控除70%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_8_exempt_30: t.Optional(
                    t.Object(
                      {
                        code: t.Integer({
                          format: 'int64',
                          minimum: 0,
                          maximum: 2147483647,
                          example: 1,
                          description: '税区分コード',
                        }),
                        name: t.String({ example: '課対仕入（控30）8%', description: '税区分' }),
                      },
                      {
                        description:
                          '税率8%・仕入税額控除30%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_10_exempt_70: t.Optional(
                    t.Object(
                      {
                        code: t.Integer({
                          format: 'int64',
                          minimum: 0,
                          maximum: 2147483647,
                          example: 1,
                          description: '税区分コード',
                        }),
                        name: t.String({ example: '課対仕入（控70）10%', description: '税区分' }),
                      },
                      {
                        description:
                          '税率10%・仕入税額控除70%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_10_exempt_30: t.Optional(
                    t.Object(
                      {
                        code: t.Integer({
                          format: 'int64',
                          minimum: 0,
                          maximum: 2147483647,
                          example: 1,
                          description: '税区分コード',
                        }),
                        name: t.String({ example: '課対仕入（控30）10%', description: '税区分' }),
                      },
                      {
                        description:
                          '税率10%・仕入税額控除30%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_r8_exempt_70: t.Optional(
                    t.Object(
                      {
                        code: t.Integer({
                          format: 'int64',
                          minimum: 0,
                          maximum: 2147483647,
                          example: 1,
                          description: '税区分コード',
                        }),
                        name: t.String({
                          example: '課対仕入（控70）8%（軽）',
                          description: '税区分',
                        }),
                      },
                      {
                        description:
                          '軽減税率8%・仕入税額控除70%に適用するデフォルト税区分。該当する税区分がない場合は返りません。',
                      },
                    ),
                  ),
                  tax_rate_r8_exempt_30: t.Optional(
                    t.Object(
                      {
                        code: t.Integer({
                          format: 'int64',
                          minimum: 0,
                          maximum: 2147483647,
                          example: 1,
                          description: '税区分コード',
                        }),
                        name: t.String({
                          example: '課対仕入（控30）8%（軽）',
                          description: '税区分',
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
              account_item: t.Optional(
                t.Object(
                  {
                    a_chart_template_id: t.Union([
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 126,
                        description: '勘定科目テンプレートID',
                      }),
                      t.Null(),
                    ]),
                    cf_category_id: t.Union([
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: '内部管理用のID。設定されていない場合は null になります。',
                      }),
                      t.Null(),
                    ]),
                    company_id: t.Integer({
                      format: 'int64',
                      minimum: 1,
                      maximum: 9007199254740991,
                      example: 1,
                      description: '事業所ID',
                    }),
                    corresponding_type_expense: t.Union([
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 3,
                        description:
                          '支出取引相手勘定科目の種別。設定されていない場合は null になります。',
                      }),
                      t.Null(),
                    ]),
                    corresponding_type_income: t.Union([
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 2,
                        description:
                          '収入取引相手勘定科目の種別。設定されていない場合は null になります。',
                      }),
                      t.Null(),
                    ]),
                    created_at: t.Date({
                      example: '2023-10-06T11:58:12+09:00',
                      description: '作成日時（ISO 8601）',
                    }),
                    entry_side: t.Union([
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: -1,
                        description: '勘定科目の貸借（0: 未定義、1: 貸方、-1: 借方）',
                      }),
                      t.Null(),
                    ]),
                    id: t.Integer({
                      format: 'int64',
                      minimum: 1,
                      maximum: 9007199254740991,
                      example: 1,
                      description: '勘定科目ID（親の id と同じ値）',
                    }),
                    master_code: t.Union([
                      t.String({
                        description:
                          '勘定科目コード。事業所の設定によらず返ります。設定されていない場合は null になります。',
                      }),
                      t.Null(),
                    ]),
                    name: t.String({
                      example: '会議費',
                      description: '勘定科目名（親の name と同じ値）',
                    }),
                    origin_code: t.Integer({
                      format: 'int64',
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '勘定科目の作成元（0: 未定義、1: 初期登録、2: 口座、3: 事業所独自）',
                    }),
                    report_order: t.Union([
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 229,
                        description: '内部管理用の並び順',
                      }),
                      t.Null(),
                    ]),
                    searchable: t.Integer({
                      format: 'int64',
                      maximum: 9007199254740991,
                      example: 2,
                      description: '検索可能の設定（2: 検索可能。0, 1 は旧区分）',
                    }),
                    shortcut: t.Union([
                      t.String({
                        example: 'KAIGI',
                        description:
                          '勘定科目を検索するためのショートカット（親の shortcut と同じ値）。設定されていない場合は null になります。',
                      }),
                      t.Null(),
                    ]),
                    shortcut_num: t.Union([
                      t.String({
                        example: '754',
                        description:
                          '勘定科目を検索するためのショートカット番号。設定されていない場合は null になります。',
                      }),
                      t.Null(),
                    ]),
                    status: t.Union([
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 0,
                        description: '勘定科目のステータス（0: 有効）',
                      }),
                      t.Null(),
                    ]),
                    sys_locked: t.Boolean({
                      example: false,
                      description: 'システムによる編集制限の有無',
                    }),
                    tax_business_code: t.Union([
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: '内部管理用のコード',
                      }),
                      t.Null(),
                    ]),
                    tax_calc_type_code: t.Union([
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: '内部管理用のコード',
                      }),
                      t.Null(),
                    ]),
                    tax_code: t.Union([
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 34,
                        description: '税区分コード',
                      }),
                      t.Null(),
                    ]),
                    tax_truncate_code: t.Union([
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: '内部管理用のコード',
                      }),
                      t.Null(),
                    ]),
                    template_code: t.Union([
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: '内部管理用のコード',
                      }),
                      t.Null(),
                    ]),
                    updated_at: t.Date({
                      example: '2023-10-06T11:58:12+09:00',
                      description: '更新日時（ISO 8601）',
                    }),
                    walletable_id: t.Union([
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description:
                          '勘定科目に紐づく口座ID。口座に紐づかない場合は null になります。',
                      }),
                      t.Null(),
                    ]),
                    walletable_type: t.Union([
                      t.String({
                        description:
                          '勘定科目に紐づく口座の種別。口座に紐づかない場合は null になります。',
                      }),
                      t.Null(),
                    ]),
                    group_id: t.Integer({
                      format: 'int64',
                      maximum: 9007199254740991,
                      example: 643667300,
                      description: '決算書表示名（小カテゴリー）ID',
                    }),
                    group_name: t.String({
                      example: '会議費',
                      description: '決算書表示名（小カテゴリー）',
                    }),
                    group_index: t.Integer({
                      format: 'int64',
                      maximum: 9007199254740991,
                      example: 15,
                      description: '決算書表示名の並び順',
                    }),
                    account_category_id: t.Integer({
                      format: 'int64',
                      maximum: 9007199254740991,
                      example: 93,
                      description: '決算書表示名が属する勘定科目カテゴリーのID',
                    }),
                    account_item_index: t.Integer({
                      format: 'int64',
                      maximum: 9007199254740991,
                      example: 126,
                      description: '決算書表示名内での勘定科目の並び順',
                    }),
                    a_report_code: t.Union([
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 1,
                        description:
                          '勘定科目カテゴリーのレポート区分（0: 貸借対照表、1: 損益計算書、2: 製造原価報告書、3: 不動産所得）',
                      }),
                      t.Null(),
                    ]),
                    a_order: t.Union([
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 740,
                        description: '勘定科目カテゴリーの表示順',
                      }),
                      t.Null(),
                    ]),
                    category_entry_side: t.Union([
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: -1,
                        description: '勘定科目カテゴリーの貸借（0: 未定義、1: 貸方、-1: 借方）',
                      }),
                      t.Null(),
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
    account_groups: t.Optional(
      t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '決算書表示名（小カテゴリー）を識別するID',
          }),
          name: t.String({ example: '預託金', description: '決算書に表示する小カテゴリー名' }),
          account_structure_id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '決算書表示名が属する勘定科目体系のID',
          }),
          account_category_id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '決算書表示名が属する勘定科目カテゴリーのID',
          }),
          company_id: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: '事業所ID',
          }),
          detail_type: t.UnionEnum([0, 1, 2, 3, 4], {
            example: 0,
            description: '補助項目種別（現状は常に `0`（補助項目なし）が返ります）',
            default: undefined,
          }),
          index: t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 2147483647,
            example: 1,
            description: '決算書表示名の並び順。小さい値ほど先に表示されます。',
          }),
          created_at: t.Union([
            t.Date({
              example: '2019-12-17T13:47:24+09:00',
              description: '作成日時（ISO 8601）。記録されていない場合は null になります。',
            }),
            t.Null(),
          ]),
          updated_at: t.Union([
            t.Date({
              example: '2019-12-17T13:47:24+09:00',
              description: '更新日時（ISO 8601）。記録されていない場合は null になります。',
            }),
            t.Null(),
          ]),
        }),
        { description: '勘定科目を決算書上で集約するための決算書表示名（小カテゴリー）の一覧' },
      ),
    ),
  },
  {
    description:
      'フォーム用選択項目情報。includes に account_item を指定しない場合は空のオブジェクトになります。',
  },
)

export const ItemSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 101,
    description:
      '品目ID。品目の取得・更新・削除APIのパスパラメータや、取引作成時の明細（details）の item_id に指定します。',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  name: t.String({
    maxLength: 255,
    example: 'タクシー代',
    description: '品目名 (255文字以内)。事業所内で重複しません。',
  }),
  update_date: t.String({
    example: '2019-12-17',
    description:
      '品目の最終更新日 (yyyy-mm-dd, JST)。品目一覧の取得APIの start_update_date / end_update_date による絞り込みの対象です。',
  }),
  available: t.Boolean({
    example: true,
    description:
      '品目の使用設定（true: 使用する、false: 使用しない）\n<br>\n<ul>\n  <li>\n    本APIでitemを作成した場合はtrueになります。\n  </li>\n  <li>\n    falseにする場合はWeb画面から変更できます。\n  </li>\n  <li>\n    trueの場合、Web画面での取引登録時などに入力候補として表示されます。\n  </li>\n  <li>\n    falseの場合、品目自体は削除せず、Web画面での取引登録時などに入力候補として表示されません。ただし取引（収入・支出）の作成APIなどでfalseの品目をパラメータに指定すれば、取引などにfalseの品目を設定できます。\n  </li>\n</ul>',
  }),
  shortcut1: t.Union([
    t.String({
      example: 'TAXI',
      description:
        'ショートカット１ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。未設定の場合は null が返ります。',
    }),
    t.Null(),
  ]),
  shortcut2: t.Union([
    t.String({
      example: '201',
      description:
        'ショートカット２ (20文字以内)。Web画面などで品目を検索する際のキーワードとして使用します。未設定の場合は null が返ります。',
    }),
    t.Null(),
  ]),
  code: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9a-zA-Z_-]+$',
        maxLength: 20,
        example: 'code001',
        description:
          '品目コード (20文字以内)。事業所の設定で品目コードを使用する設定にしている場合のみレスポンスに含まれます（設定が無効の場合は code キー自体が返りません）。品目コードが未設定の品目では null が返ります。',
      }),
      t.Null(),
    ]),
  ),
})

export const ItemResponseSchema = t.Object({ item: ItemSchema })

export const ManualJournalSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '振替伝票ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  issue_date: t.String({ example: '2019-12-17', description: '振替伝票の発生日（yyyy-mm-dd）' }),
  adjustment: t.Boolean({
    example: false,
    description: '決算整理仕訳フラグ（true: 決算整理仕訳、false: 日常仕訳）',
  }),
  txn_number: t.Optional(
    t.Union([
      t.String({
        example: '2CX05',
        description:
          '仕訳番号。事業所の仕訳番号形式が無効の場合はnullです。作成時のレスポンスには含まれません。',
      }),
      t.Null(),
    ]),
  ),
  ref_number: t.Union([
    t.String({
      example: '123-456',
      description: '利用者が振替伝票を管理するための管理番号。未設定の場合はnullです。',
    }),
    t.Null(),
  ]),
  details: t.Array(
    t.Object({
      id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '貸借行ID',
      }),
      entry_side: t.UnionEnum(['credit', 'debit'], {
        example: 'credit',
        description: '貸借区分（credit: 貸方、debit: 借方）',
        default: undefined,
      }),
      account_item_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '勘定科目ID',
      }),
      tax_code: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 2147483647,
        example: 1,
        description: '貸借行に適用されている税区分コード',
      }),
      partner_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '取引先ID。取引先が未選択の場合はnullです。',
        }),
        t.Null(),
      ]),
      partner_name: t.Union([
        t.String({ example: 'freee', description: '取引先名。取引先が未選択の場合はnullです。' }),
        t.Null(),
      ]),
      partner_code: t.Union([
        t.String({
          example: 'code001',
          description:
            '取引先コード。事業所の取引先コード利用設定が無効、または取引先が未選択の場合はnullです。',
        }),
        t.Null(),
      ]),
      partner_long_name: t.Union([
        t.String({
          maxLength: 255,
          example: 'freee株式会社',
          description:
            '取引先の正式名称（255文字以内）。取引先が未選択、または正式名称が未設定の場合はnullです。',
        }),
        t.Null(),
      ]),
      item_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '品目ID。品目が未選択の場合はnullです。',
        }),
        t.Null(),
      ]),
      item_name: t.Union([
        t.String({ example: 'freee会計', description: '品目名。品目が未選択の場合はnullです。' }),
        t.Null(),
      ]),
      section_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '部門ID。部門が未選択の場合はnullです。',
        }),
        t.Null(),
      ]),
      section_name: t.Union([
        t.String({ example: '開発部', description: '部門名。部門が未選択の場合はnullです。' }),
        t.Null(),
      ]),
      tag_ids: t.Array(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'メモタグID',
        }),
        { description: '貸借行に付与されているメモタグIDの一覧。未設定の場合は空配列です。' },
      ),
      tag_names: t.Array(t.String({ example: 'メモタグ', description: 'メモタグ' }), {
        description: '貸借行に付与されているメモタグ名の一覧。未設定の場合は空配列です。',
      }),
      segment_1_tag_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description:
              'セグメント1タグID。契約プランでセグメント1が利用できる場合のみ含まれ、未選択の場合はnullです。',
          }),
          t.Null(),
        ]),
      ),
      segment_1_tag_name: t.Optional(
        t.Union([
          t.String({
            example: 'セグメント１',
            description:
              'セグメント1タグ名。契約プランでセグメント1が利用できる場合のみ含まれ、未選択の場合はnullです。',
          }),
          t.Null(),
        ]),
      ),
      segment_2_tag_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description:
              'セグメント2タグID。契約プランでセグメント2が利用できる場合のみ含まれ、未選択の場合はnullです。',
          }),
          t.Null(),
        ]),
      ),
      segment_2_tag_name: t.Optional(
        t.Union([
          t.String({
            example: 'セグメント２',
            description:
              'セグメント2タグ名。契約プランでセグメント2が利用できる場合のみ含まれ、未選択の場合はnullです。',
          }),
          t.Null(),
        ]),
      ),
      segment_3_tag_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description:
              'セグメント3タグID。契約プランでセグメント3が利用できる場合のみ含まれ、未選択の場合はnullです。',
          }),
          t.Null(),
        ]),
      ),
      segment_3_tag_name: t.Optional(
        t.Union([
          t.String({
            example: 'セグメント３',
            description:
              'セグメント3タグ名。契約プランでセグメント3が利用できる場合のみ含まれ、未選択の場合はnullです。',
          }),
          t.Null(),
        ]),
      ),
      account_item_code: t.Optional(
        t.Union([
          t.String({
            example: 'code001',
            description:
              '勘定科目コード。事業所の勘定科目コード利用設定が有効な場合のみ含まれ、コードが未設定の場合はnullです。',
          }),
          t.Null(),
        ]),
      ),
      item_code: t.Optional(
        t.Union([
          t.String({
            example: 'code001',
            description:
              '品目コード。事業所の品目コード利用設定が有効な場合のみ含まれ、品目が未選択またはコードが未設定の場合はnullです。',
          }),
          t.Null(),
        ]),
      ),
      section_code: t.Optional(
        t.Union([
          t.String({
            example: 'code001',
            description:
              '部門コード。事業所の部門コード利用設定が有効な場合のみ含まれ、部門が未選択またはコードが未設定の場合はnullです。',
          }),
          t.Null(),
        ]),
      ),
      segment_1_tag_code: t.Optional(
        t.Union([
          t.String({
            example: 'code001',
            description:
              'セグメント1タグコード。セグメント1と事業所のセグメントタグコード利用設定が有効な場合のみ含まれ、未選択の場合はnullです。',
          }),
          t.Null(),
        ]),
      ),
      segment_2_tag_code: t.Optional(
        t.Union([
          t.String({
            example: 'code001',
            description:
              'セグメント2タグコード。セグメント2と事業所のセグメントタグコード利用設定が有効な場合のみ含まれ、未選択の場合はnullです。',
          }),
          t.Null(),
        ]),
      ),
      segment_3_tag_code: t.Optional(
        t.Union([
          t.String({
            example: 'code001',
            description:
              'セグメント3タグコード。セグメント3と事業所のセグメントタグコード利用設定が有効な場合のみ含まれ、未選択の場合はnullです。',
          }),
          t.Null(),
        ]),
      ),
      amount: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9223372036854776000,
        example: 108000,
        description: '取引金額（税込・円）',
      }),
      vat: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 8000,
        description: '消費税額（円）',
      }),
      description: t.Union([t.String({ example: '備考', description: '備考' }), t.Null()]),
    }),
    { description: '振替伝票の貸借行一覧' },
  ),
  receipt_ids: t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }), {
    example: [1, 2, 3],
    description:
      '振替伝票に添付されているファイルボックス（証憑ファイル）IDの一覧。未添付の場合は空配列です。',
  }),
})

export const ManualJournalResponseSchema = t.Object({ manual_journal: ManualJournalSchema })

export const TagParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID。メモタグを作成・更新する対象の事業所を指定します。',
  }),
  name: t.String({
    maxLength: 30,
    example: 'プロジェクトA',
    description:
      'メモタグ名 (30文字以内)。事業所内で重複できません。既に同名のメモタグが存在する場合は 400 エラーになります。',
  }),
  shortcut1: t.Optional(
    t.String({
      maxLength: 20,
      example: 'PROJECTA',
      description:
        'ショートカット１ (20文字以内)。Web画面などでメモタグを検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
    }),
  ),
  shortcut2: t.Optional(
    t.String({
      maxLength: 20,
      example: '101',
      description:
        'ショートカット２ (20文字以内)。Web画面などでメモタグを検索する際のキーワードとして使用します。更新時に省略した場合は未設定（null）に更新されます。',
    }),
  ),
})

export const TagSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 101,
    description:
      'メモタグID。メモタグの取得・更新・削除 API のパスパラメータや、取引作成時の明細に指定します。',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: 'メモタグが属する事業所のID',
  }),
  name: t.String({
    maxLength: 30,
    example: 'プロジェクトA',
    description: 'メモタグ名 (30文字以内)。事業所内で重複しません。',
  }),
  update_date: t.Date({
    example: '2019-12-17',
    description:
      'メモタグの最終更新日 (yyyy-mm-dd, JST)。メモタグ一覧の取得 API の start_update_date / end_update_date による絞り込みの対象です。',
  }),
  shortcut1: t.Union([
    t.String({
      maxLength: 255,
      example: 'PROJECTA',
      description:
        'ショートカット１。Web画面などでメモタグを検索する際のキーワードとして使用します。未設定の場合は null が返ります。',
    }),
    t.Null(),
  ]),
  shortcut2: t.Union([
    t.String({
      maxLength: 255,
      example: '101',
      description:
        'ショートカット２。Web画面などでメモタグを検索する際のキーワードとして使用します。未設定の場合は null が返ります。',
    }),
    t.Null(),
  ]),
})

export const TagResponseSchema = t.Object({ tag: TagSchema })

export const CompanyIndexResponseSchema = t.Object({
  companies: t.Array(
    t.Object({
      id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '事業所ID。他のAPIで事業所を指定するパラメータ（company_id）にはこの値を使用する',
      }),
      name: t.Union([
        t.String({
          example: 'freee事務所',
          description: '事業所の正式名称 (100文字以内)。未設定の場合は null',
        }),
        t.Null(),
      ]),
      name_kana: t.Union([
        t.String({
          example: 'フリージムショ',
          description: '事業所の正式名称フリガナ (100文字以内)。未設定の場合は null',
        }),
        t.Null(),
      ]),
      display_name: t.Union([
        t.String({
          example: 'freee事務所',
          description: '事業所の表示名。freee上の画面表示に使用される名称',
        }),
        t.Null(),
      ]),
      company_number: t.String({
        example: '97e576421b',
        description: '事業所番号（ハイフン無し・半角英数字10桁）',
      }),
      role: t.UnionEnum(
        [
          'admin',
          'simple_accounting',
          'self_only',
          'read_only',
          'workflow',
          'product_linkage',
          'bookkeeping',
          'bookkeeping_report',
          'bookkeeping_simple',
          'bookkeeping_simple_report',
          'bookkeeping_prime',
          'bookkeeping_prime_report',
          'voucher_mgt',
          'voucher_mgt_report',
          'bank_accountant',
          'bank_accountant_report',
        ],
        {
          example: 'admin',
          description:
            'アクセストークンのユーザーがこの事業所で持つ権限\n\n* admin - 管理者\n* simple_accounting - 一般（経理）\n* self_only - 取引登録のみ\n* read_only - 閲覧のみ\n* workflow - 申請・承認',
          default: undefined,
        },
      ),
    }),
    { description: 'アクセストークンのユーザーが所属する事業所の一覧' },
  ),
})

export const FiscalYearsSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '会計年度ID',
  }),
  use_industry_template: t.Boolean({
    example: false,
    description: '製造業向け機能（true: 使用する、false: 使用しない）',
  }),
  indirect_write_off_method: t.Boolean({
    example: true,
    description: '固定資産の控除法（true: 間接控除法、false: 直接控除法）',
  }),
  start_date: t.String({ example: '2019-12-17', description: '期首日 (yyyy-mm-dd)' }),
  end_date: t.String({ example: '2019-12-17', description: '期末日 (yyyy-mm-dd)' }),
  depreciation_record_method: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 1,
    example: 0,
    description: '月次償却（0: しない、1: する）',
  }),
  tax_method: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 4,
    example: 0,
    description:
      '課税区分（0: 免税、1: 簡易課税、2: 本則課税（個別対応方式）、3: 本則課税（一括比例配分方式）、4: 本則課税（全額控除））',
  }),
  sales_tax_business_code: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 5,
    example: 0,
    description:
      '簡易課税用事業区分（0: 第一種：卸売業、1: 第二種：小売業、2: 第三種：農林水産業、工業、建設業、製造業など、3: 第四種：飲食店業など、4: 第五種：金融・保険業、運輸通信業、サービス業など、5: 第六種：不動産業など',
  }),
  tax_fraction: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 2,
    example: 0,
    description: '消費税端数処理方法（0: 切り捨て、1: 切り上げ、2: 四捨五入）',
  }),
  tax_account_method: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 2,
    example: 0,
    description: '消費税経理処理方法（0: 税込経理、1: 旧税抜経理、2: 税抜経理）',
  }),
  return_code: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 3,
    example: 0,
    description: '不動産所得使用区分（0: 一般、3: 一般/不動産） ※個人事業主のみ設定可能',
  }),
  is_closed: t.Boolean({
    example: false,
    description: '年度締め済みか（true: 年度締め済み、false: 未締め）',
  }),
  month_end_date: t.Union([
    t.String({
      example: '2020-03-20',
      description: '本締め日 (yyyy-mm-dd)。締めが未設定の場合は null',
    }),
    t.Null(),
  ]),
  temp_month_end_date: t.Union([
    t.String({
      example: '2020-03-25',
      description: '仮締め日 (yyyy-mm-dd)。仮締めが未設定の場合は null',
    }),
    t.Null(),
  ]),
})

export const CompanyResponseSchema = t.Object({
  company: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        '事業所ID。他のAPIで事業所を指定するパラメータ（company_id）にはこの値を使用する',
    }),
    name: t.Union([
      t.String({
        maxLength: 100,
        example: 'freee事務所',
        description: '事業所の正式名称 (100文字以内)。未設定の場合は null',
      }),
      t.Null(),
    ]),
    name_kana: t.Union([
      t.String({
        maxLength: 100,
        example: 'フリージムショ',
        description: '事業所の正式名称フリガナ (100文字以内)。未設定の場合は null',
      }),
      t.Null(),
    ]),
    display_name: t.Union([
      t.String({
        example: 'freee事務所',
        description: '事業所の表示名。freee上の画面表示に使用される名称',
      }),
      t.Null(),
    ]),
    tax_at_source_calc_type: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 1,
      example: 0,
      description: '源泉徴収税計算（0: 消費税を含める、1: 消費税を含めない）',
    }),
    contact_name: t.Union([
      t.String({
        maxLength: 50,
        example: 'user1',
        description: '担当者名 (50文字以内)。未設定の場合は null',
      }),
      t.Null(),
    ]),
    head_count: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 99,
        example: 1,
        description:
          '従業員数（0: 経営者のみ、1: 2〜5人、2: 6〜10人、3: 11〜20人、4: 21〜30人、5: 31〜40人、6: 41〜100人、7: 100人以上、13: 21〜50人、14: 51〜100人、15: 101〜300人、16: 501〜1000人、17: 1001人以上、18: 301〜500人）。未設定の場合は null',
      }),
      t.Null(),
    ]),
    corporate_number: t.String({
      example: '1234567890123',
      description: '法人番号 (半角数字13桁、法人のみ)。未設定の場合および個人事業主の場合は空文字',
    }),
    txn_number_format: t.UnionEnum(['not_used', 'digits', 'alnum'], {
      example: 'not_used',
      description:
        '仕訳番号形式（not_used: 使用しない、digits: 数字（例：5091824）、alnum: 英数字（例：59J0P））',
      default: undefined,
    }),
    default_wallet_account_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: 'デフォルトの決済口座が紐づく勘定科目ID。未設定の場合は null',
      }),
      t.Null(),
    ]),
    private_settlement: t.Boolean({
      example: true,
      description: 'プライベート資金/役員資金（false: 使用しない、true: 使用する）',
    }),
    minus_format: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 1,
      example: 0,
      description: 'マイナスの表示方法（0: -、 1: △）',
    }),
    org_code: t.Integer({
      minimum: 1,
      maximum: 2,
      example: 1,
      description: '事業所種別コード（1: 法人、 2: 個人事業主）',
    }),
    company_number: t.String({
      example: '97e576421b',
      description: '事業所番号（ハイフン無し・半角英数字10桁）',
    }),
    role: t.UnionEnum(
      [
        'admin',
        'simple_accounting',
        'self_only',
        'read_only',
        'workflow',
        'product_linkage',
        'bookkeeping',
        'bookkeeping_report',
        'bookkeeping_simple',
        'bookkeeping_simple_report',
        'bookkeeping_prime',
        'bookkeeping_prime_report',
        'voucher_mgt',
        'voucher_mgt_report',
        'bank_accountant',
        'bank_accountant_report',
      ],
      {
        example: 'admin',
        description:
          'アクセストークンのユーザーがこの事業所で持つ権限\n\n* admin - 管理者\n* simple_accounting - 一般（経理）\n* self_only - 取引登録のみ\n* read_only - 閲覧のみ\n* workflow - 申請・承認',
        default: undefined,
      },
    ),
    phone1: t.Union([
      t.String({ example: '03-1234-xxxx', description: '電話番号１。未設定の場合は null' }),
      t.Null(),
    ]),
    phone2: t.Union([
      t.String({ example: '090-1234-xxxx', description: '電話番号２。未設定の場合は null' }),
      t.Null(),
    ]),
    fax: t.Union([
      t.String({ example: '03-1234-xxxx', description: 'FAX番号。未設定の場合は null' }),
      t.Null(),
    ]),
    zipcode: t.Union([
      t.String({ example: '000-0000', description: '郵便番号。未設定の場合は null' }),
      t.Null(),
    ]),
    prefecture_code: t.Union([
      t.Integer({
        format: 'int64',
        minimum: -1,
        maximum: 46,
        example: 4,
        description:
          '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
      }),
      t.Null(),
    ]),
    street_name1: t.Union([
      t.String({
        example: 'ＸＸ区ＹＹ１−１−１',
        description: '市区町村・番地。未設定の場合は null',
      }),
      t.Null(),
    ]),
    street_name2: t.Union([
      t.String({ example: 'ビル１Ｆ', description: '建物名・部屋番号など。未設定の場合は null' }),
      t.Null(),
    ]),
    invoice_layout: t.UnionEnum(
      [
        'default_classic',
        'standard_classic',
        'envelope_classic',
        'carried_forward_standard_classic',
        'carried_forward_envelope_classic',
        'default_modern',
        'standard_modern',
        'envelope_modern',
      ],
      {
        example: 'default_classic',
        description:
          '請求書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `carried_forward_standard_classic` - レイアウト３（繰越金額欄あり）/クラシック\n\n* `carried_forward_envelope_classic` - 封筒２（繰越金額欄あり）/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
        default: undefined,
      },
    ),
    amount_fraction: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 2,
      example: 0,
      description: '金額端数処理方法（0: 切り捨て、1: 切り上げ、2: 四捨五入）',
    }),
    use_partner_code: t.Boolean({
      example: true,
      description: '取引先コードの利用設定（true: 有効、 false: 無効）',
    }),
    industry_class: t.Union([
      t.UnionEnum(
        [
          'agriculture_forestry_fisheries_ore',
          'construction',
          'manufacturing_processing',
          'it',
          'transportation_logistics',
          'retail_wholesale',
          'finance_insurance',
          'real_estate_rental',
          'profession',
          'design_production',
          'food',
          'leisure_entertainment',
          'lifestyle',
          'education',
          'medical_welfare',
          'other_services',
          'other_association',
          'other',
          '',
        ],
        {
          example: 'agriculture_forestry_fisheries_ore',
          description:
            '種別（agriculture_forestry_fisheries_ore: 農林水産業/鉱業,construction: 建設,manufacturing_processing: 製造/加工,it: IT,transportation_logistics: 運輸/物流,retail_wholesale: 小売/卸売,finance_insurance: 金融/保険,real_estate_rental: 不動産/レンタル,profession: 士業/学術/専門技術サービス,design_production: デザイン/制作,food: 飲食,leisure_entertainment: レジャー/娯楽,lifestyle: 生活関連サービス,education: 教育/学習支援,medical_welfare: 医療/福祉,other_services: その他サービス,other_association: NPO、一般社団法人等,other: その他, "": 未選択）',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
    industry_code: t.Union([
      t.UnionEnum(
        [
          '',
          'agriculture',
          'forestry',
          'fishing_industry',
          'mining',
          'civil_contractors',
          'pavement',
          'carpenter',
          'renovation',
          'electrical_plumbing',
          'grocery',
          'machinery_manufacturing',
          'printing',
          'other_manufacturing',
          'software_development',
          'system_development',
          'survey_analysis',
          'server_management',
          'website_production',
          'online_service_management',
          'online_advertising_agency',
          'online_advertising_planning_production',
          'online_media_management',
          'portal_site_management',
          'other_it_services',
          'transport_delivery',
          'delivery',
          'other_transportation_logistics',
          'other_wholesale',
          'clothing_wholesale_fiber',
          'food_wholesale',
          'entrusted_development_wholesale',
          'online_shop',
          'fashion_grocery_store',
          'food_store',
          'entrusted_store',
          'other_store',
          'financial_instruments_exchange',
          'commodity_futures_investment_advisor',
          'other_financial',
          'brokerage_insurance',
          'other_insurance',
          'real_estate_developer',
          'real_estate_brokerage',
          'rent_coin_parking_management',
          'rental_office_co_working_space',
          'rental_lease',
          'cpa_tax_accountant',
          'law_office',
          'judicial_and_administrative_scrivener',
          'labor_consultant',
          'other_profession',
          'business_consultant',
          'academic_research_development',
          'advertising_agency',
          'advertising_planning_production',
          'design_development',
          'apparel_industry_design',
          'website_design',
          'advertising_planning_design',
          'other_design',
          'restaurants_coffee_shops',
          'sale_of_lunch',
          'bread_confectionery_manufacture_sale',
          'delivery_catering_mobile_catering',
          'hotel_inn',
          'homestay',
          'travel_agency',
          'leisure_sports_facility_management',
          'show_event_management',
          'barber',
          'beauty_salon',
          'spa_sand_bath_sauna',
          'este_ail_salon',
          'bridal_planning_introduce_wedding',
          'memorial_ceremony_funeral',
          'moving',
          'courier_industry',
          'house_maid_cleaning_agency',
          're_tailoring_clothes',
          'training_institute_management',
          'tutoring_school',
          'music_calligraphy_abacus_classroom',
          'english_school',
          'tennis_yoga_judo_school',
          'culture_school',
          'seminar_planning_management',
          'hospital_clinic',
          'dental_clinic',
          'other_medical_services',
          'nursery',
          'nursing_home',
          'rehabilitation_support_services',
          'other_welfare',
          'visit_welfare_service',
          'recruitment_temporary_staffing',
          'life_related_recruitment_temporary_staffing',
          'car_maintenance_car_repair',
          'machinery_equipment_maintenance_repair',
          'cleaning_maintenance_building_management',
          'security',
          'other_services',
          'npo',
          'general_incorporated_association',
          'general_incorporated_foundation',
          'other_association',
          'manufacturing',
          'education',
          'medical',
          'ict',
          'food',
          'construction',
          'transportation',
          'trading',
          'retail',
          'finance',
          'real_estate',
          'travel',
          'accountant',
          'lawer',
          'consultant',
          'recruit',
          'publication',
          'design',
          'others',
          'company_employee',
          'others_side_business',
          'others_deduction',
          'default',
        ],
        {
          description:
            "### 業種 法人<br>\n  - '': 未選択\n  - agriculture: 農業\n  - forestry: 林業\n  - fishing_industry: 漁業、水産養殖業\n  - mining: 鉱業、採石業、砂利採取業\n  - civil_contractors: 土木工事業\n  - pavement: 舗装工事業\n  - carpenter: とび、大工、左官等の建設工事業\n  - renovation: リフォーム工事業\n  - electrical_plumbing: 電気、管工事等の設備工事業\n  - grocery: 食料品の製造加工業\n  - machinery_manufacturing: 機械器具の製造加工業\n  - printing: 印刷業\n  - other_manufacturing: その他の製造加工業\n  - software_development: 受託：ソフトウェア、アプリ開発業\n  - system_development: 受託：システム開発業\n  - survey_analysis: 受託：調査、分析等の情報処理業\n  - server_management: 受託：サーバー運営管理\n  - website_production: 受託：ウェブサイト制作\n  - online_service_management: オンラインサービス運営業\n  - online_advertising_agency: オンライン広告代理店業\n  - online_advertising_planning_production: オンライン広告企画・制作業\n  - online_media_management: オンラインメディア運営業\n  - portal_site_management: ポータルサイト運営業\n  - other_it_services: その他、IT サービス業\n  - transport_delivery: 輸送業、配送業\n  - delivery: バイク便等の配達業\n  - other_transportation_logistics: その他の運輸業、物流業\n  - other_wholesale: 卸売業：その他\n  - clothing_wholesale_fiber: 卸売業：衣類卸売／繊維\n  - food_wholesale: 卸売業：飲食料品\n  - entrusted_development_wholesale: 卸売業：機械器具\n  - online_shop: 小売業：無店舗　オンラインショップ\n  - fashion_grocery_store: 小売業：店舗あり　ファッション、雑貨\n  - food_store: 小売業：店舗あり　生鮮食品、飲食料品\n  - entrusted_store: 小売業：店舗あり　機械、器具\n  - other_store: 小売業：店舗あり　その他\n  - financial_instruments_exchange: 金融業：金融商品取引\n  - commodity_futures_investment_advisor: 金融業：商品先物取引、商品投資顧問\n  - other_financial: 金融業：その他\n  - brokerage_insurance: 保険業：仲介、代理\n  - other_insurance: 保険業：その他\n  - real_estate_developer: 不動産業：ディベロッパー\n  - real_estate_brokerage: 不動産業：売買、仲介\n  - rent_coin_parking_management: 不動産業：賃貸、コインパーキング、管理\n  - rental_office_co_working_space: 不動産業：レンタルオフィス、コワーキングスペース\n  - rental_lease: レンタル業、リース業\n  - cpa_tax_accountant: 士業：公認会計士事務所、税理士事務所\n  - law_office: 士業：法律事務所\n  - judicial_and_administrative_scrivener: 士業：司法書士事務所／行政書士事務所\n  - labor_consultant: 士業：社会保険労務士事務所\n  - other_profession: 士業：その他\n  - business_consultant: 経営コンサルタント\n  - academic_research_development: 学術・開発研究機関\n  - advertising_agency: 広告代理店\n  - advertising_planning_production: 広告企画／制作\n  - design_development: ソフトウェア、アプリ開発業（受託）\n  - apparel_industry_design: 服飾デザイン業、工業デザイン業\n  - website_design: ウェブサイト制作（受託）\n  - advertising_planning_design: 広告企画／制作業\n  - other_design: その他、デザイン／制作\n  - restaurants_coffee_shops: レストラン、喫茶店等の飲食店業\n  - sale_of_lunch: 弁当の販売業\n  - bread_confectionery_manufacture_sale: パン、菓子等の製造販売業\n  - delivery_catering_mobile_catering: デリバリー業、ケータリング業、移動販売業\n  - hotel_inn: 宿泊業：ホテル、旅館\n  - homestay: 宿泊業：民泊\n  - travel_agency: 旅行代理店業\n  - leisure_sports_facility_management: レジャー、スポーツ等の施設運営業\n  - show_event_management: ショー、イベント等の興行、イベント運営業\n  - barber: ビューティ、ヘルスケア業：床屋、理容室\n  - beauty_salon: ビューティ、ヘルスケア業：美容室\n  - spa_sand_bath_sauna: ビューティ、ヘルスケア業：スパ、砂風呂、サウナ等\n  - este_ail_salon: ビューティ、ヘルスケア業：その他、エステサロン、ネイルサロン等\n  - bridal_planning_introduce_wedding: 冠婚葬祭業：ブライダルプランニング、結婚式場紹介等\n  - memorial_ceremony_funeral: 冠婚葬祭業：メモリアルセレモニー、葬儀等\n  - moving: 引っ越し業\n  - courier_industry: 宅配業\n  - house_maid_cleaning_agency: 家事代行サービス業：無店舗　ハウスメイド、掃除代行等\n  - re_tailoring_clothes: 家事代行サービス業：店舗あり　衣類修理、衣類仕立て直し等\n  - training_institute_management: 研修所等の施設運営業\n  - tutoring_school: 学習塾、進学塾等の教育・学習支援業\n  - music_calligraphy_abacus_classroom: 音楽教室、書道教室、そろばん教室等の教育・学習支援業\n  - english_school: 英会話スクール等の語学学習支援業\n  - tennis_yoga_judo_school: テニススクール、ヨガ教室、柔道場等のスポーツ指導、支援業\n  - culture_school: その他、カルチャースクール等の教育・学習支援業\n  - seminar_planning_management: セミナー等の企画、運営業\n  - hospital_clinic: 医療業：病院、一般診療所、クリニック等\n  - dental_clinic: 医療業：歯科診療所\n  - other_medical_services: 医療業：その他、医療サービス等\n  - nursery: 福祉業：保育所等、児童向け施設型サービス\n  - nursing_home: 福祉業：老人ホーム等、老人向け施設型サービス\n  - rehabilitation_support_services: 福祉業：療育支援サービス等、障害者等向け施設型サービス\n  - other_welfare: 福祉業：その他、施設型福祉サービス\n  - visit_welfare_service: 福祉業：訪問型福祉サービス\n  - recruitment_temporary_staffing: 人材紹介業、人材派遣業\n  - life_related_recruitment_temporary_staffing: 生活関連サービスの人材紹介業、人材派遣業\n  - car_maintenance_car_repair: 自動車整備業、自動車修理業\n  - machinery_equipment_maintenance_repair: 機械機器類の整備業、修理業\n  - cleaning_maintenance_building_management: 清掃業、メンテナンス業、建物管理業\n  - security: 警備業\n  - other_services: その他のサービス業\n  - npo: 'NPO'\n  - general_incorporated_association: '一般社団法人'\n  - general_incorporated_foundation: '一般財団法人'\n  - other_association: 'その他組織'\n<br>\n<br>\n### 業種 個人<br>\n  - '': 未選択\n  - manufacturing: 製造業\n  - education: 教育\n  - medical: 医療/福祉\n  - ict: ソフトウェア・情報サービス業\n  - food: 飲食業\n  - construction: 建設業\n  - transportation: 運送業\n  - trading: 卸売業\n  - retail: 小売業\n  - finance: 金融/保険業\n  - real_estate: 不動産業\n  - agriculture: 農業\n  - travel: 旅行・宿泊業\n  - accountant: 専門業（税理士・会計士）\n  - lawer: その他専門業（法律など）\n  - consultant: サービス業（コンサルティング）\n  - recruit: サービス業（人材）\n  - publication: サービス業（出版）\n  - design: サービス業（デザイン）\n  - barber: サービス業（理容・美容）\n  - others: その他サービス業\n  - company_employee: 会社員\n  - others_side_business: その他(副業や株取引のみなど)\n  - others_deduction: その他(医療費などの控除のみ)\n  - default: 未定",
          default: undefined,
        },
      ),
      t.Null(),
    ]),
    workflow_setting: t.UnionEnum(['enable', 'disable'], {
      example: 'disable',
      description: '仕訳承認フロー（enable: 有効、 disable: 無効）',
      default: undefined,
    }),
    fiscal_years: t.Array(FiscalYearsSchema, {
      description: '会計年度の一覧（現在および過去の有効な会計年度）',
    }),
    account_items: t.Optional(
      t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '勘定科目ID',
          }),
          name: t.String({ example: 'ソフトウェア', description: '勘定科目名 (30文字以内)' }),
          shortcut: t.Optional(
            t.Union([
              t.String({
                maxLength: 255,
                example: 'SOFUTO',
                description: 'ショートカット1 (20文字以内)',
              }),
              t.Null(),
            ]),
          ),
          categories: t.Array(t.String({ example: '資産', description: '勘定科目カテゴリー' })),
        }),
        {
          description:
            '勘定科目の一覧。クエリパラメータ account_items または details に true を指定した場合のみ返る',
        },
      ),
    ),
    tax_codes: t.Optional(
      t.Array(
        t.Object({
          code: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 2147483647,
            example: 21,
            description: '税区分コード',
          }),
          name: t.String({ example: 'sales_with_tax', description: '税区分名' }),
          name_ja: t.String({ example: '課税売上', description: '税区分名（日本語表示用）' }),
        }),
        {
          description:
            '税区分コードの一覧。クエリパラメータ taxes または details に true を指定した場合のみ返る',
        },
      ),
    ),
    items: t.Optional(
      t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 101,
            description: '品目ID',
          }),
          name: t.String({
            maxLength: 255,
            example: 'タクシー代',
            description: '品目名 (255文字以内)',
          }),
          shortcut1: t.Optional(
            t.Union([
              t.String({ example: 'TAXI', description: 'ショートカット１ (20文字以内)' }),
              t.Null(),
            ]),
          ),
          shortcut2: t.Optional(
            t.Union([
              t.String({ example: 201, description: 'ショートカット２ (20文字以内)' }),
              t.Null(),
            ]),
          ),
        }),
        {
          description:
            '品目の一覧。クエリパラメータ items または details に true を指定した場合のみ返る',
        },
      ),
    ),
    partners: t.Optional(
      t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '取引先ID',
          }),
          code: t.Optional(
            t.Union([
              t.String({
                example: 'code001',
                description:
                  '取引先コード。取引先コードの利用設定（use_partner_code）が有効な事業所でのみ返る。未設定の場合は null',
              }),
              t.Null(),
            ]),
          ),
          name: t.String({ example: 'ABC商店', description: '取引先名' }),
          shortcut1: t.Optional(
            t.Union([
              t.String({
                maxLength: 255,
                example: 'ABC',
                description: 'ショートカット1 (255文字以内)',
              }),
              t.Null(),
            ]),
          ),
          shortcut2: t.Optional(
            t.Union([
              t.String({
                maxLength: 255,
                example: '501',
                description: 'ショートカット2 (255文字以内)',
              }),
              t.Null(),
            ]),
          ),
        }),
        {
          description:
            '取引先の一覧。クエリパラメータ partners または details に true を指定した場合のみ返る',
        },
      ),
    ),
    sections: t.Optional(
      t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '部門ID',
          }),
          name: t.String({
            maxLength: 30,
            example: '開発部門',
            description: '部門名 (30文字以内)',
          }),
          shortcut1: t.Optional(
            t.Union([
              t.String({
                maxLength: 20,
                example: 'DEVELOPER',
                description: 'ショートカット１ (20文字以内)',
              }),
              t.Null(),
            ]),
          ),
          shortcut2: t.Optional(
            t.Union([
              t.String({
                maxLength: 20,
                example: '123',
                description: 'ショートカット２ (20文字以内)',
              }),
              t.Null(),
            ]),
          ),
          indent_count: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 9007199254740991,
              example: 0,
              description:
                '<a target="_blank" href="https://support.freee.co.jp/hc/ja/articles/209093566">部門階層</a>\n<br>\n※ indent_count が 0 のときは第一階層の親部門です。\n<br>\n※ 部門階層機能が利用できるプラン（法人: ベーシックプラン以上、個人: プレミアムプラン）の場合のみ返ります。\n',
            }),
          ),
          parent_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description:
                  '<a target="_blank" href="https://support.freee.co.jp/hc/ja/articles/209093566">親部門ID</a>\n<br>\n※ parent_id が null のときは第一階層の親部門です。\n<br>\n※ 部門階層機能が利用できるプラン（法人: ベーシックプラン以上、個人: プレミアムプラン）の場合のみ返ります。\n',
              }),
              t.Null(),
            ]),
          ),
        }),
        {
          description:
            '部門の一覧。クエリパラメータ sections または details に true を指定した場合のみ返る',
        },
      ),
    ),
    tags: t.Optional(
      t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'タグID',
          }),
          name: t.String({ maxLength: 30, example: 'メモタグ', description: '名前(30文字以内)' }),
          shortcut1: t.Optional(
            t.Union([
              t.String({
                maxLength: 255,
                example: 'MEMOTAG',
                description: 'ショートカット1 (255文字以内)',
              }),
              t.Null(),
            ]),
          ),
          shortcut2: t.Optional(
            t.Union([
              t.String({
                maxLength: 255,
                example: '123',
                description: 'ショートカット2 (255文字以内)',
              }),
              t.Null(),
            ]),
          ),
        }),
        {
          description:
            'メモタグの一覧。クエリパラメータ tags または details に true を指定した場合のみ返る',
        },
      ),
    ),
    walletables: t.Optional(
      t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '口座ID',
          }),
          name: t.String({
            maxLength: 255,
            example: 'freee銀行',
            description: '口座名 (255文字以内)',
          }),
          type: t.UnionEnum(['bank_account', 'credit_card', 'wallet'], {
            example: 'bank_account',
            description:
              '口座区分\n\n* bank_account - 銀行口座\n* credit_card - クレジットカード\n* wallet - 現金',
            default: undefined,
          }),
        }),
        {
          description:
            '口座の一覧（操作ユーザーが利用可能な口座のみ）。クエリパラメータ walletables または details に true を指定した場合のみ返る',
        },
      ),
    ),
  }),
})

export const UnauthorizedErrorSchema = t.Union([
  t.Object(
    {
      message: t.Optional(t.String()),
      messages: t.Optional(t.String()),
      code: t.Optional(t.String({ example: 'not_available_plan_limited_app' })),
    },
    { description: 'アクセストークンやプラン限定アプリの判定で返るエラー' },
  ),
  t.Object(
    {
      status_code: t.Integer({ maximum: 9007199254740991, example: 401 }),
      errors: t.Array(
        t.Object({
          messages: t.Array(t.String({ example: 'ログインしたユーザーに権限がありません。' })),
          type: t.UnionEnum(['status', 'validation', 'error'], {
            example: 'status',
            default: undefined,
          }),
          codes: t.Optional(t.Array(t.String({ example: 'company_not_found' }))),
        }),
      ),
    },
    { description: '事業所・ユーザー・IP アドレスの判定で返るエラー' },
  ),
])

export const ForbiddenErrorSchema = t.Union([
  t.Object({ message: t.Optional(t.String()), messages: t.Optional(t.String()) }),
  t.Object(
    {
      status_code: t.Integer({ maximum: 9007199254740991, example: 403 }),
      errors: t.Array(
        t.Object({
          messages: t.Array(t.String({ example: 'アクセス権限がありません。' })),
          type: t.UnionEnum(['status', 'validation', 'error'], {
            example: 'status',
            default: undefined,
          }),
          codes: t.Optional(t.Array(t.String({ example: 'user_do_not_have_permission' }))),
        }),
      ),
    },
    { description: '事業所ロック等の判定で返るエラー' },
  ),
  t.Object(
    { error: t.String({ example: 'access_denied' }), message: t.String() },
    { description: 'アクセストークンのスコープ不足で返るエラー' },
  ),
  t.Object(
    { message: t.String(), error_code: t.String({ example: 'not_activated' }) },
    { description: '事業所の利用準備が完了していない場合に返るエラー' },
  ),
  t.Object(
    {
      result: t.String({ example: 'error' }),
      message: t.String(),
      info: t.Object({ result: t.String({ example: 'error' }), message: t.String() }),
    },
    { description: '管理者による代理ログイン中の操作制限で返るエラー' },
  ),
])

export const BadRequestErrorSchema = t.Object({
  status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 400 })),
  errors: t.Optional(
    t.Array(
      t.Object({
        messages: t.Array(t.String({ example: '不正なリクエストです。' })),
        type: t.UnionEnum(['status', 'validation', 'error'], {
          example: 'validation',
          default: undefined,
        }),
      }),
    ),
  ),
})

export const BadRequestNotFoundErrorSchema = t.Object({
  status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 404 })),
  errors: t.Optional(
    t.Array(
      t.Object({
        messages: t.Array(t.String({ example: 'リソースが見つかりません。' })),
        type: t.UnionEnum(['status', 'validation', 'error'], {
          example: 'validation',
          default: undefined,
        }),
      }),
    ),
  ),
})

export const ConflictErrorSchema = t.Object({
  status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 409 })),
  errors: t.Optional(
    t.Array(
      t.Object({
        messages: t.Array(t.String({ example: 'リクエストが競合しました。' })),
        type: t.UnionEnum(['status', 'validation', 'error'], {
          example: 'validation',
          default: undefined,
        }),
      }),
    ),
  ),
})

export const TooManyRequestsErrorSchema = t.Object({
  status_code: t.Integer({ maximum: 9007199254740991, example: 429 }),
  meta: t.Object({
    limit: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: '設定されている上限値',
    }),
    period: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: '使用回数をカウントする期間 (秒)',
      }),
    ),
    remaining: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: '上限に達するまでの使用可能回数',
    }),
    reset: t.String({
      example: '2019-12-17T18:30:24+09:00',
      description: '（上限値に達した場合）使用回数がリセットされる時刻',
    }),
  }),
})

export const InternalServerErrorSchema = t.Object({
  status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 500 })),
  errors: t.Optional(
    t.Array(
      t.Object({
        messages: t.Array(t.String({ example: 'エラーが発生しました。' })),
        type: t.UnionEnum(['status', 'validation', 'error'], {
          example: 'status',
          default: undefined,
        }),
      }),
    ),
  ),
})

export const ServiceUnavailableErrorSchema = t.Union([
  t.Object({
    status_code: t.Integer({ maximum: 9007199254740991, example: 503 }),
    errors: t.Array(
      t.Object({
        messages: t.Array(t.String({ example: 'このAPIは現在ご利用いただけません。' })),
        type: t.UnionEnum(['status', 'error'], { example: 'error', default: undefined }),
      }),
    ),
  }),
  t.Object(
    { message: t.String(), code: t.Optional(t.String({ example: 'temporarily_unavailable' })) },
    { description: '一時的な利用停止や年度締めの処理中に返るエラー' },
  ),
])

export const MessagesErrorSchema = t.Object({
  messages: t.Array(t.String({ example: '存在しないか既に削除された部門です。' })),
})

export const PartnersResponseSchema = t.Object(
  {
    partners: t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '取引先ID。事業所内でユニークな取引先の識別子。取引・請求書などで参照するためのキーになります。',
        }),
        code: t.Union([
          t.String({
            example: 'code001',
            description:
              '取引先コード。事業所設定で「取引先コードの利用」が有効な場合のみ実際の値が返り、無効な場合は null が返ります。取引先マスタを外部システムのコードと突合する用途で利用します。',
          }),
          t.Null(),
        ]),
        company_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '事業所ID。取引先が属する事業所の識別子。',
        }),
        name: t.String({
          example: 'ABC商店',
          description:
            '取引先名。事業所内で重複しない一意の名称。取引・請求書などで表示・検索に使われます。',
        }),
        update_date: t.String({
          example: '2024-12-17',
          description:
            '更新日 (yyyy-mm-dd, JST)。取引先情報が最後に更新された日付。start_update_date / end_update_date による絞り込みキーになります。',
        }),
        available: t.Boolean({
          description:
            '使用可能フラグ。取引先が入力候補として表示可能かを示します。\n<ul>\n  <li>true: 使用可能。Web 画面の取引登録時などに入力候補として表示されます。本 API で新規作成した取引先は常に true になります。</li>\n  <li>false: 使用停止。入力候補として表示されません（取引先自体は削除されず、取引作成 API で false の取引先を指定すれば利用可能）。</li>\n</ul>',
        }),
        shortcut1: t.Optional(
          t.Union([
            t.String({
              maxLength: 255,
              example: 'ABC',
              description:
                'ショートカット1 (255 文字以内)。取引先検索用の任意キーワード。Web 画面のショートカット入力で利用されます。',
            }),
            t.Null(),
          ]),
        ),
        shortcut2: t.Optional(
          t.Union([
            t.String({
              maxLength: 255,
              example: '501',
              description:
                'ショートカット2 (255 文字以内)。shortcut1 に加えて指定できる補助的な検索キーワード。',
            }),
            t.Null(),
          ]),
        ),
        org_code: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 2,
              example: 1,
              description:
                '事業所種別。\n<ul>\n  <li>null: 未設定</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
            }),
            t.Null(),
          ]),
        ),
        country_code: t.Optional(
          t.String({
            example: 'JP',
            description: '地域。\n<ul>\n  <li>JP: 国内</li>\n  <li>ZZ: 国外</li>\n</ul>\n',
          }),
        ),
        long_name: t.Optional(
          t.Union([
            t.String({
              maxLength: 255,
              example: '株式会社ABC商店',
              description:
                '正式名称（255 文字以内）。取引先の正式な法人・屋号名称。請求書などの帳票に印字される名称。',
            }),
            t.Null(),
          ]),
        ),
        name_kana: t.Optional(
          t.Union([
            t.String({
              maxLength: 255,
              example: 'エービーシーショウテン',
              description:
                'カナ名称（255 文字以内）。取引先名の全角カナ表記。Web 画面のカナ検索で利用されます。',
            }),
            t.Null(),
          ]),
        ),
        default_title: t.Optional(
          t.Union([
            t.String({
              example: '御中',
              description:
                '敬称。請求書などで取引先名の後ろに付与される敬称。御中、様、(空白) の 3 つから選択します。',
            }),
            t.Null(),
          ]),
        ),
        phone: t.Optional(
          t.Union([
            t.String({
              example: '03-1234-5678',
              description: '電話番号。取引先の連絡先電話番号。フォーマットの制約はありません。',
            }),
            t.Null(),
          ]),
        ),
        contact_name: t.Optional(
          t.Union([
            t.String({ example: 'freee太郎', description: '担当者 氏名。取引先窓口の担当者名。' }),
            t.Null(),
          ]),
        ),
        email: t.Optional(
          t.Union([
            t.String({
              example: 'contact@example.com',
              description: '担当者 メールアドレス。取引先窓口の担当者メールアドレス。',
            }),
            t.Null(),
          ]),
        ),
        payer_walletable_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description:
                '振込元口座ID（一括振込ファイル用）。この取引先への振込元として設定されている口座 ID。未設定の場合は null。法人スタータープラン（および旧法人プロフェッショナルプラン）未満の事業所ではキー自体が返却されません。',
            }),
            t.Null(),
          ]),
        ),
        transfer_fee_handling_side: t.Optional(
          t.UnionEnum(['payer', 'payee'], {
            example: 'payer',
            description:
              '振込手数料負担（一括振込ファイル用）。振込手数料をどちらが負担するかを示します。法人スタータープラン（および旧法人プロフェッショナルプラン）未満の事業所ではキー自体が返却されません。\n<ul>\n  <li>payer: 振込元（当方）負担</li>\n  <li>payee: 振込先（先方）負担</li>\n</ul>\n',
            default: undefined,
          }),
        ),
        qualified_invoice_issuer: t.Optional(
          t.Boolean({
            example: false,
            description:
              'インボイス制度適格請求書発行事業者フラグ。\n<ul>\n  <li>true: 適格請求書発行事業者</li>\n  <li>false: 非対象事業者</li>\n</ul>\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
          }),
        ),
        invoice_registration_number: t.Optional(
          t.Union([
            t.String({
              example: 'T1000000000001',
              description:
                'インボイス制度適格請求書発行事業者登録番号。先頭 T + 数字 13 桁の固定 14 文字。未登録の場合は null。\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
            }),
            t.Null(),
          ]),
        ),
        address_attributes: t.Optional(
          t.Object(
            {
              zipcode: t.Optional(
                t.Union([
                  t.String({ example: '000-0000', description: '郵便番号（ハイフン含む可）。' }),
                  t.Null(),
                ]),
              ),
              prefecture_code: t.Optional(
                t.Union([
                  t.Integer({
                    format: 'int64',
                    minimum: -1,
                    maximum: 46,
                    example: 4,
                    description:
                      '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
                  }),
                  t.Null(),
                ]),
              ),
              street_name1: t.Optional(
                t.Union([
                  t.String({ example: '千代田区丸の内1-1-1', description: '市区町村・番地。' }),
                  t.Null(),
                ]),
              ),
              street_name2: t.Optional(
                t.Union([
                  t.String({ example: 'freeeビル 10F', description: '建物名・部屋番号など。' }),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                '住所情報。取引先に住所が登録されていない場合はキー自体が返却されません。',
            },
          ),
        ),
        partner_doc_setting_attributes: t.Optional(
          t.Object(
            {
              sending_method: t.Optional(
                t.Union([
                  t.UnionEnum(
                    [
                      'email',
                      'posting',
                      'email_and_posting',
                      'pdf_delivery',
                      'pdf_delivery_and_posting',
                    ],
                    {
                      example: 'posting',
                      description:
                        '請求書送付方法。null の場合は未設定。\n<ul>\n  <li>email: メール</li>\n  <li>posting: 郵送</li>\n  <li>email_and_posting: メールと郵送</li>\n  <li>pdf_delivery: メール（PDFファイル添付）</li>\n  <li>pdf_delivery_and_posting: メール（PDFファイル添付）と郵送</li>\n</ul>\n',
                      default: undefined,
                    },
                  ),
                  t.Null(),
                ]),
              ),
            },
            { description: '請求書送付設定。設定されていない場合はキー自体が返却されません。' },
          ),
        ),
        partner_bank_account_attributes: t.Optional(
          t.Object(
            {
              bank_name: t.Optional(
                t.Union([t.String({ example: 'freee銀行', description: '銀行名。' }), t.Null()]),
              ),
              bank_name_kana: t.Optional(
                t.Union([
                  t.String({ example: 'フリーギンコウ', description: '銀行名（カナ）。' }),
                  t.Null(),
                ]),
              ),
              bank_code: t.Optional(
                t.Union([
                  t.String({
                    example: '0001',
                    description: '銀行コード（4 桁の統一金融機関コード）。',
                  }),
                  t.Null(),
                ]),
              ),
              branch_name: t.Optional(
                t.Union([t.String({ example: '銀座支店', description: '支店名。' }), t.Null()]),
              ),
              branch_kana: t.Optional(
                t.Union([
                  t.String({ example: 'ギンザシテン', description: '支店名（カナ）。' }),
                  t.Null(),
                ]),
              ),
              branch_code: t.Optional(
                t.Union([
                  t.String({ example: '999', description: '支店番号（3 桁）。' }),
                  t.Null(),
                ]),
              ),
              account_type: t.Optional(
                t.Union([
                  t.UnionEnum(['ordinary', 'checking', 'earmarked', 'savings', 'other'], {
                    example: 'ordinary',
                    description:
                      '口座種別。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
                    default: undefined,
                  }),
                  t.Null(),
                ]),
              ),
              account_number: t.Optional(
                t.Union([t.String({ example: '1010101', description: '口座番号。' }), t.Null()]),
              ),
              account_name: t.Optional(
                t.Union([
                  t.String({
                    example: 'フリータロウ',
                    description: '受取人名（カナ）。全銀フォーマットで送信する際に使用されます。',
                  }),
                  t.Null(),
                ]),
              ),
              long_account_name: t.Optional(
                t.Union([
                  t.String({ example: 'freee太郎', description: '受取人名。振込先の受取人名。' }),
                  t.Null(),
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
    description:
      '取引先一覧のレスポンス。GET /api/1/partners で返される、取引先の配列を包むオブジェクト。',
  },
)

export const PartnerResponseSchema = t.Object(
  {
    partner: t.Object({
      id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '取引先ID。事業所内でユニークな取引先の識別子。取引・請求書などで参照するためのキーになります。',
      }),
      code: t.Union([
        t.String({
          example: 'code001',
          description:
            '取引先コード。事業所設定で「取引先コードの利用」が有効な場合のみ実際の値が返り、無効な場合は null が返ります。取引先マスタを外部システムのコードと突合する用途で利用します。',
        }),
        t.Null(),
      ]),
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID。取引先が属する事業所の識別子。',
      }),
      name: t.String({
        example: 'ABC商店',
        description:
          '取引先名。事業所内で重複しない一意の名称。取引・請求書などで表示・検索に使われます。',
      }),
      update_date: t.String({
        example: '2024-12-17',
        description:
          '更新日 (yyyy-mm-dd, JST)。取引先情報が最後に更新された日付。start_update_date / end_update_date による絞り込みキーになります。',
      }),
      available: t.Boolean({
        description:
          '使用可能フラグ。取引先が入力候補として表示可能かを示します。\n<ul>\n  <li>true: 使用可能。Web 画面の取引登録時などに入力候補として表示されます。本 API で新規作成した取引先は常に true になります。</li>\n  <li>false: 使用停止。入力候補として表示されません（取引先自体は削除されず、取引作成 API で false の取引先を指定すれば利用可能）。</li>\n</ul>',
      }),
      shortcut1: t.Optional(
        t.Union([
          t.String({
            maxLength: 255,
            example: 'ABC',
            description:
              'ショートカット1 (255 文字以内)。取引先検索用の任意キーワード。Web 画面のショートカット入力で利用されます。',
          }),
          t.Null(),
        ]),
      ),
      shortcut2: t.Optional(
        t.Union([
          t.String({
            maxLength: 255,
            example: '501',
            description:
              'ショートカット2 (255 文字以内)。shortcut1 に加えて指定できる補助的な検索キーワード。',
          }),
          t.Null(),
        ]),
      ),
      org_code: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 2,
            example: 1,
            description:
              '事業所種別。\n<ul>\n  <li>null: 未設定</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
          }),
          t.Null(),
        ]),
      ),
      country_code: t.Optional(
        t.String({
          example: 'JP',
          description: '地域。\n<ul>\n  <li>JP: 国内</li>\n  <li>ZZ: 国外</li>\n</ul>\n',
        }),
      ),
      long_name: t.Optional(
        t.Union([
          t.String({
            maxLength: 255,
            example: '株式会社ABC商店',
            description:
              '正式名称（255 文字以内）。取引先の正式な法人・屋号名称。請求書などの帳票に印字される名称。',
          }),
          t.Null(),
        ]),
      ),
      name_kana: t.Optional(
        t.Union([
          t.String({
            maxLength: 255,
            example: 'エービーシーショウテン',
            description:
              'カナ名称（255 文字以内）。取引先名の全角カナ表記。Web 画面のカナ検索で利用されます。',
          }),
          t.Null(),
        ]),
      ),
      default_title: t.Optional(
        t.Union([
          t.String({
            example: '御中',
            description:
              '敬称。請求書などで取引先名の後ろに付与される敬称。御中、様、(空白) の 3 つから選択します。',
          }),
          t.Null(),
        ]),
      ),
      phone: t.Optional(
        t.Union([
          t.String({
            example: '03-1234-5678',
            description: '電話番号。取引先の連絡先電話番号。フォーマットの制約はありません。',
          }),
          t.Null(),
        ]),
      ),
      contact_name: t.Optional(
        t.Union([
          t.String({ example: 'freee太郎', description: '担当者 氏名。取引先窓口の担当者名。' }),
          t.Null(),
        ]),
      ),
      email: t.Optional(
        t.Union([
          t.String({
            example: 'contact@example.com',
            description: '担当者 メールアドレス。取引先窓口の担当者メールアドレス。',
          }),
          t.Null(),
        ]),
      ),
      payer_walletable_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description:
              '振込元口座ID（一括振込ファイル用）。この取引先への振込元として設定されている口座 ID。未設定の場合は null。法人スタータープラン（および旧法人プロフェッショナルプラン）未満の事業所ではキー自体が返却されません。',
          }),
          t.Null(),
        ]),
      ),
      transfer_fee_handling_side: t.Optional(
        t.UnionEnum(['payer', 'payee'], {
          example: 'payer',
          description:
            '振込手数料負担（一括振込ファイル用）。振込手数料をどちらが負担するかを示します。法人スタータープラン（および旧法人プロフェッショナルプラン）未満の事業所ではキー自体が返却されません。\n<ul>\n  <li>payer: 振込元（当方）負担</li>\n  <li>payee: 振込先（先方）負担</li>\n</ul>\n',
          default: undefined,
        }),
      ),
      qualified_invoice_issuer: t.Optional(
        t.Boolean({
          example: false,
          description:
            'インボイス制度適格請求書発行事業者フラグ。\n<ul>\n  <li>true: 適格請求書発行事業者</li>\n  <li>false: 非対象事業者</li>\n</ul>\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
        }),
      ),
      invoice_registration_number: t.Optional(
        t.Union([
          t.String({
            example: 'T1000000000001',
            description:
              'インボイス制度適格請求書発行事業者登録番号。先頭 T + 数字 13 桁の固定 14 文字。未登録の場合は null。\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
          }),
          t.Null(),
        ]),
      ),
      address_attributes: t.Optional(
        t.Object(
          {
            zipcode: t.Optional(
              t.Union([
                t.String({ example: '000-0000', description: '郵便番号（ハイフン含む可）。' }),
                t.Null(),
              ]),
            ),
            prefecture_code: t.Optional(
              t.Union([
                t.Integer({
                  format: 'int64',
                  minimum: -1,
                  maximum: 46,
                  example: 4,
                  description:
                    '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）',
                }),
                t.Null(),
              ]),
            ),
            street_name1: t.Optional(
              t.Union([
                t.String({ example: '千代田区丸の内1-1-1', description: '市区町村・番地。' }),
                t.Null(),
              ]),
            ),
            street_name2: t.Optional(
              t.Union([
                t.String({ example: 'freeeビル 10F', description: '建物名・部屋番号など。' }),
                t.Null(),
              ]),
            ),
          },
          {
            description: '住所情報。取引先に住所が登録されていない場合はキー自体が返却されません。',
          },
        ),
      ),
      partner_doc_setting_attributes: t.Optional(
        t.Object(
          {
            sending_method: t.Optional(
              t.Union([
                t.UnionEnum(
                  [
                    'email',
                    'posting',
                    'email_and_posting',
                    'pdf_delivery',
                    'pdf_delivery_and_posting',
                  ],
                  {
                    example: 'posting',
                    description:
                      '請求書送付方法。null の場合は未設定。\n<ul>\n  <li>email: メール</li>\n  <li>posting: 郵送</li>\n  <li>email_and_posting: メールと郵送</li>\n  <li>pdf_delivery: メール（PDFファイル添付）</li>\n  <li>pdf_delivery_and_posting: メール（PDFファイル添付）と郵送</li>\n</ul>\n',
                    default: undefined,
                  },
                ),
                t.Null(),
              ]),
            ),
          },
          { description: '請求書送付設定。設定されていない場合はキー自体が返却されません。' },
        ),
      ),
      partner_bank_account_attributes: t.Optional(
        t.Object(
          {
            bank_name: t.Optional(
              t.Union([t.String({ example: 'freee銀行', description: '銀行名。' }), t.Null()]),
            ),
            bank_name_kana: t.Optional(
              t.Union([
                t.String({ example: 'フリーギンコウ', description: '銀行名（カナ）。' }),
                t.Null(),
              ]),
            ),
            bank_code: t.Optional(
              t.Union([
                t.String({
                  example: '0001',
                  description: '銀行コード（4 桁の統一金融機関コード）。',
                }),
                t.Null(),
              ]),
            ),
            branch_name: t.Optional(
              t.Union([t.String({ example: '銀座支店', description: '支店名。' }), t.Null()]),
            ),
            branch_kana: t.Optional(
              t.Union([
                t.String({ example: 'ギンザシテン', description: '支店名（カナ）。' }),
                t.Null(),
              ]),
            ),
            branch_code: t.Optional(
              t.Union([t.String({ example: '999', description: '支店番号（3 桁）。' }), t.Null()]),
            ),
            account_type: t.Optional(
              t.Union([
                t.UnionEnum(['ordinary', 'checking', 'earmarked', 'savings', 'other'], {
                  example: 'ordinary',
                  description:
                    '口座種別。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
                  default: undefined,
                }),
                t.Null(),
              ]),
            ),
            account_number: t.Optional(
              t.Union([t.String({ example: '1010101', description: '口座番号。' }), t.Null()]),
            ),
            account_name: t.Optional(
              t.Union([
                t.String({
                  example: 'フリータロウ',
                  description: '受取人名（カナ）。全銀フォーマットで送信する際に使用されます。',
                }),
                t.Null(),
              ]),
            ),
            long_account_name: t.Optional(
              t.Union([
                t.String({ example: 'freee太郎', description: '受取人名。振込先の受取人名。' }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              '銀行口座情報（この取引先の受取口座）。口座が登録されていない場合はキー自体が返却されません。',
          },
        ),
      ),
      payment_term_attributes: t.Optional(
        t.Object(
          {
            cutoff_day: t.Optional(
              t.Union([
                t.Integer({
                  format: 'int64',
                  minimum: 1,
                  maximum: 32,
                  example: 15,
                  description:
                    '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を使います。',
                }),
                t.Null(),
              ]),
            ),
            additional_months: t.Optional(
              t.Union([
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 6,
                  example: 1,
                  description:
                    '支払月。締め日から数えて何ヶ月後に支払うか。当月を指定する場合は 0。',
                }),
                t.Null(),
              ]),
            ),
            fixed_day: t.Optional(
              t.Union([
                t.Integer({
                  format: 'int64',
                  minimum: 1,
                  maximum: 32,
                  example: 32,
                  description:
                    '支払日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を使います。',
                }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              '支払期日設定。取引先への支払日を締め日基準で計算するための設定。法人スタータープラン（および旧法人プロフェッショナルプラン）未満、または期日設定が登録されていない場合はキー自体が返却されません。',
          },
        ),
      ),
      invoice_payment_term_attributes: t.Optional(
        t.Object(
          {
            cutoff_day: t.Optional(
              t.Union([
                t.Integer({
                  format: 'int64',
                  minimum: 1,
                  maximum: 32,
                  example: 15,
                  description:
                    '締め日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を使います。',
                }),
                t.Null(),
              ]),
            ),
            additional_months: t.Optional(
              t.Union([
                t.Integer({
                  format: 'int64',
                  minimum: 0,
                  maximum: 6,
                  example: 1,
                  description:
                    '入金月。締め日から数えて何ヶ月後に入金されるか。当月を指定する場合は 0。',
                }),
                t.Null(),
              ]),
            ),
            fixed_day: t.Optional(
              t.Union([
                t.Integer({
                  format: 'int64',
                  minimum: 1,
                  maximum: 32,
                  example: 32,
                  description:
                    '入金日。1〜31 の日付を指定します。29, 30, 31 日の末日を指定する場合は 32 を使います。',
                }),
                t.Null(),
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
  { description: '単一の取引先を包むレスポンス。取得・作成・更新 API で共通に返されます。' },
)

export const TaxSchema = t.Object({
  code: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 2147483647,
    example: 21,
    description:
      '税区分コード。取引の作成（POST /api/1/deals）や振替伝票の作成（POST /api/1/manual_journals）などで税区分を指定する際に tax_code として利用します。',
  }),
  name: t.String({ example: 'sales_with_tax', description: '税区分名（システム識別名）' }),
  name_ja: t.String({
    example: '課税売上',
    description: '税区分名（日本語表示用）。freee会計の画面上で表示される名称です。',
  }),
})

export const TaxResponseSchema = t.Object({ tax: TaxSchema })

export const WalletableSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description:
      '口座ID。取引の作成（POST /api/1/deals）や口座振替（POST /api/1/transfers）などで from_walletable_type / to_walletable_type と併せて指定します。',
  }),
  name: t.String({ maxLength: 255, example: 'freee銀行', description: '口座名（255文字以内）' }),
  bank_id: t.Union([
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 3,
      description:
        '連携サービスID。銀行やクレジットカード等のサービス種別を表します。/api/1/banks（連携サービス一覧の取得）で取得できます。type が wallet で連携サービスに紐づかない口座（現金など）の場合は null になります。',
    }),
    t.Null(),
  ]),
  type: t.UnionEnum(['bank_account', 'credit_card', 'wallet'], {
    example: 'bank_account',
    description:
      '口座種別。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
    default: undefined,
  }),
  last_synced_at: t.Optional(
    t.Union([
      t.String({
        example: '2019-01-01T00:00:00+09:00',
        description:
          '最終同期成功日時（ISO 8601 形式）。リクエスト時に with_last_synced_at=true を指定した場合のみ返却されます。同期成功実績がない場合や、同期に対応しない口座の場合は null になります。',
      }),
      t.Null(),
    ]),
  ),
  sync_status: t.Optional(
    t.UnionEnum(
      ['success', 'disabled', 'syncing', 'token_refresh_error', 'unsupported', 'other_error'],
      {
        example: 'success',
        description:
          '口座の同期ステータス。リクエスト時に with_sync_status=true を指定した場合のみ返却されます。\n* `success` - 同期成功\n* `disabled` - 同期設定なし\n* `syncing` - 同期中\n* `token_refresh_error` - トークンリフレッシュエラー\n* `unsupported` - 同期非対応\n* `other_error` - その他のエラー（詳細はfreee会計画面上でご確認ください）',
        default: undefined,
      },
    ),
  ),
  last_balance: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1565583,
      description:
        '同期残高（円）。連携サービスから同期した残高です。リクエスト時に with_balance=true を指定した場合のみ返却されます。',
    }),
  ),
  walletable_balance: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1340261,
      description:
        '登録残高（円）。freee会計上の取引から計算される、借方を正とする残高です。リクエスト時に with_balance=true を指定した場合のみ返却されます。',
    }),
  ),
  update_date: t.String({
    example: '2020-06-15',
    description: '口座設定の最終更新日（yyyy-mm-dd、JST）',
  }),
})

export const WalletableCreateResponseSchema = t.Object({
  walletable: t.Object(
    {
      id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '口座ID',
      }),
      name: t.String({ maxLength: 255, example: '〇〇銀行', description: '口座名（255文字以内）' }),
      bank_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '連携サービスID。type が wallet で bank_id を省略して作成した場合は null になります。',
        }),
        t.Null(),
      ]),
      type: t.UnionEnum(['bank_account', 'credit_card', 'wallet'], {
        example: 'bank_account',
        description:
          '口座種別。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
        default: undefined,
      }),
    },
    { description: '作成された口座' },
  ),
})

export const WalletTxnSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '明細ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  date: t.String({ example: '2019-12-17', description: '取引日 (yyyy-mm-dd)' }),
  amount: t.Integer({
    format: 'int64',
    minimum: -9223372036854776000,
    maximum: 9223372036854776000,
    example: 5000,
    description: '取引金額（単位: 円）。入金・出金の区別は entry_side で表されます。',
  }),
  due_amount: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 0,
    description:
      '取引登録待ち金額（単位: 円）。明細に対してまだ取引が登録されていない金額を表します。取引が未登録（status が 1）の場合は取引金額と同額になり、取引登録が完了する（status が 2 になる）と 0 になります。',
  }),
  balance: t.Union([
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 10000,
      description:
        '残高（単位: 円）。銀行口座等の残高が入ります。Webで残高未設定で登録した場合や、口座明細の作成APIで balance を指定せずに登録した場合などは null になります。',
    }),
    t.Null(),
  ]),
  entry_side: t.UnionEnum(['income', 'expense'], {
    example: 'income',
    description: '入金・出金の区分\n* `income` - 入金\n* `expense` - 出金',
    default: undefined,
  }),
  walletable_type: t.UnionEnum(['bank_account', 'credit_card', 'wallet'], {
    example: 'bank_account',
    description:
      '口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - 現金・その他の決済口座',
    default: undefined,
  }),
  walletable_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description:
      '口座ID（walletable_type で示される口座のID）。口座の詳細は口座一覧の取得API（GET /api/1/walletables）で確認できます。',
  }),
  description: t.String({
    example: '振込 カ）ABC',
    description:
      '取引内容（銀行やクレジットカードの明細に記載された摘要等）。未設定の場合は空文字列になります。',
  }),
  status: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 6,
    example: 1,
    description:
      '明細のステータス\n* `1` - 消込待ち（明細に対する取引が未登録の状態）\n* `2` - 消込済み（明細に対する取引の登録が完了した状態）\n* `3` - 無視（取引を登録せず明細を無視した状態）\n* `4` - 消込中（明細の一部の金額のみ取引登録された状態）\n* `6` - 対象外（取引登録の対象外の明細）',
  }),
  rule_matched: t.Boolean({
    example: true,
    description:
      '登録時に<a href="https://support.freee.co.jp/hc/ja/articles/202848350-明細の自動登録ルールを設定する" target="_blank">自動登録ルールの設定</a>が適用され、登録処理が実行された場合、\ntrueになります。〜を推測する、〜の消込をするの条件の場合は一致してもfalseになります。\n',
  }),
})

export const WalletTxnResponseSchema = t.Object({ wallet_txn: WalletTxnSchema })

export const TransferSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '取引(振替)ID',
  }),
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  amount: t.Integer({
    format: 'int64',
    minimum: -9223372036854776000,
    maximum: 9223372036854776000,
    example: 5000,
    description:
      '振替金額（円）。振替先が複数ある場合は全行の合計金額を返します。支払手数料が設定されている場合は、支払手数料分を加算した金額を返します。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesの各行amountを利用してください。',
    deprecated: true,
  }),
  date: t.String({ example: '2019-12-17', description: '振替日 (yyyy-mm-dd)' }),
  from_walletable_type: t.Union([
    t.UnionEnum(['bank_account', 'wallet', 'credit_card'], {
      example: 'credit_card',
      description:
        '振替元口座の口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
      default: undefined,
    }),
    t.Null(),
  ]),
  from_walletable_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 101,
    description: '振替元口座ID。口座一覧の取得（GET /api/1/walletables）で取得できるIDです。',
  }),
  from_partner_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 201,
    description: '振替元口座行の取引先ID。取引先が設定されていない場合は0を返します。',
  }),
  from_partner_code: t.Union([
    t.String({
      example: 'code001',
      description:
        '振替元口座行の取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
    }),
    t.Null(),
  ]),
  from_section_id: t.Union([
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1,
      description: '振替元口座行の部門ID。部門が設定されていない場合はnullを返します。',
    }),
    t.Null(),
  ]),
  from_section_code: t.Union([
    t.String({
      example: 'code001',
      description:
        '振替元口座行の部門コード。事業所の設定で部門コードの利用が無効の場合、または部門が設定されていない場合はnullを返します。',
    }),
    t.Null(),
  ]),
  from_item_id: t.Union([
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 501,
      description: '振替元口座行の品目ID。品目が設定されていない場合はnullを返します。',
    }),
    t.Null(),
  ]),
  from_item_code: t.Union([
    t.String({
      example: 'code001',
      description:
        '振替元口座行の品目コード。事業所の設定で品目コードの利用が無効の場合、または品目が設定されていない場合はnullを返します。',
    }),
    t.Null(),
  ]),
  from_tag_ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
    example: [1, 2, 3],
    description: '振替元口座行のメモタグID',
  }),
  from_segment_1_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description:
          '振替元口座行のセグメント１タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント１タグが設定されていない場合はnullを返します。',
      }),
      t.Null(),
    ]),
  ),
  from_segment_1_tag_code: t.Optional(
    t.Union([
      t.String({
        example: 'code001',
        description:
          '振替元口座行のセグメント１タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント１タグが設定されていない場合はnullを返します。',
      }),
      t.Null(),
    ]),
  ),
  from_segment_2_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description:
          '振替元口座行のセグメント２タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント２タグが設定されていない場合はnullを返します。',
      }),
      t.Null(),
    ]),
  ),
  from_segment_2_tag_code: t.Optional(
    t.Union([
      t.String({
        example: 'code001',
        description:
          '振替元口座行のセグメント２タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント２タグが設定されていない場合はnullを返します。',
      }),
      t.Null(),
    ]),
  ),
  from_segment_3_tag_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description:
          '振替元口座行のセグメント３タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント３タグが設定されていない場合はnullを返します。',
      }),
      t.Null(),
    ]),
  ),
  from_segment_3_tag_code: t.Optional(
    t.Union([
      t.String({
        example: 'code001',
        description:
          '振替元口座行のセグメント３タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント３タグが設定されていない場合はnullを返します。',
      }),
      t.Null(),
    ]),
  ),
  to_walletable_type: t.Union([
    t.UnionEnum(['bank_account', 'wallet', 'credit_card'], {
      example: 'bank_account',
      description:
        '振替先口座の口座区分。振替先が複数ある場合は金額が最大の行の値を返します。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesを利用してください。\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
      deprecated: true,
      default: undefined,
    }),
    t.Null(),
  ]),
  to_walletable_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 201,
    description:
      '振替先口座ID。振替先が複数ある場合は金額が最大の行の値を返します。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesを利用してください。',
    deprecated: true,
  }),
  description: t.Union([
    t.String({
      example: '備考',
      description:
        '備考。振替先が複数ある場合は各行の備考を「, 」（カンマと半角スペース）で結合した文字列を返します。備考が未設定の場合はnullを返します。将来廃止予定。振替先の複数指定に対応していないため、to_walletablesの各行descriptionを利用してください。',
      deprecated: true,
    }),
    t.Null(),
  ]),
  to_walletables: t.Array(
    t.Object({
      type: t.UnionEnum(['bank_account', 'wallet', 'credit_card'], {
        example: 'bank_account',
        description:
          '振替先口座の口座区分\n* `bank_account` - 銀行口座\n* `credit_card` - クレジットカード\n* `wallet` - その他の決済口座（現金・電子マネー・売掛/買掛など）',
        default: undefined,
      }),
      id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 201,
        description: '振替先口座ID。口座一覧の取得（GET /api/1/walletables）で取得できるIDです。',
      }),
      amount: t.Integer({
        format: 'int64',
        minimum: -9223372036854776000,
        maximum: 9223372036854776000,
        example: 5000,
        description: '振替先口座への振替金額（円）',
      }),
      description: t.Union([
        t.String({
          example: '備考',
          description:
            '備考。振替先の複数指定に対応する以前に作成された取引（振替）では、行の備考が未設定の場合に取引（振替）全体の備考を返します。備考が未設定の場合はnullを返します。',
        }),
        t.Null(),
      ]),
      partner_id: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 201,
        description: '振替先口座行の取引先ID。取引先が設定されていない場合は0を返します。',
      }),
      partner_code: t.Union([
        t.String({
          example: 'code001',
          description:
            '振替先口座行の取引先コード。事業所の設定で取引先コードの利用が無効の場合、または取引先が設定されていない場合はnullを返します。',
        }),
        t.Null(),
      ]),
      section_id: t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: '振替先口座行の部門ID。部門が設定されていない場合はnullを返します。',
        }),
        t.Null(),
      ]),
      section_code: t.Union([
        t.String({
          example: 'code001',
          description:
            '振替先口座行の部門コード。事業所の設定で部門コードの利用が無効の場合、または部門が設定されていない場合はnullを返します。',
        }),
        t.Null(),
      ]),
      item_id: t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 501,
          description: '振替先口座行の品目ID。品目が設定されていない場合はnullを返します。',
        }),
        t.Null(),
      ]),
      item_code: t.Union([
        t.String({
          example: 'code001',
          description:
            '振替先口座行の品目コード。事業所の設定で品目コードの利用が無効の場合、または品目が設定されていない場合はnullを返します。',
        }),
        t.Null(),
      ]),
      tag_ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        example: [1, 2, 3],
        description: '振替先口座行のメモタグID',
      }),
      segment_1_tag_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description:
              '振替先口座行のセグメント１タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント１タグが設定されていない場合はnullを返します。',
          }),
          t.Null(),
        ]),
      ),
      segment_1_tag_code: t.Optional(
        t.Union([
          t.String({
            example: 'code001',
            description:
              '振替先口座行のセグメント１タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント１タグが設定されていない場合はnullを返します。',
          }),
          t.Null(),
        ]),
      ),
      segment_2_tag_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description:
              '振替先口座行のセグメント２タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント２タグが設定されていない場合はnullを返します。',
          }),
          t.Null(),
        ]),
      ),
      segment_2_tag_code: t.Optional(
        t.Union([
          t.String({
            example: 'code001',
            description:
              '振替先口座行のセグメント２タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント２タグが設定されていない場合はnullを返します。',
          }),
          t.Null(),
        ]),
      ),
      segment_3_tag_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description:
              '振替先口座行のセグメント３タグID。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。セグメント３タグが設定されていない場合はnullを返します。',
          }),
          t.Null(),
        ]),
      ),
      segment_3_tag_code: t.Optional(
        t.Union([
          t.String({
            example: 'code001',
            description:
              '振替先口座行のセグメント３タグコード。セグメントタグが利用できないプランの場合、キー自体がレスポンスに含まれません。事業所の設定でセグメントタグコードの利用が無効の場合、またはセグメント３タグが設定されていない場合はnullを返します。',
          }),
          t.Null(),
        ]),
      ),
    }),
    { description: '振替先口座行（複数）。各行に振替先口座・金額・備考を持つ。' },
  ),
})

export const TransferResponseSchema = t.Object({ transfer: TransferSchema })

export const UserParamsSchema = t.Object({
  display_name: t.Optional(
    t.String({
      maxLength: 20,
      example: '山田太郎',
      description:
        '表示名 (20文字以内)。キーを省略した場合は更新されません。空文字を指定すると未設定になります。',
    }),
  ),
  first_name: t.Optional(
    t.String({
      maxLength: 20,
      example: '太郎',
      description:
        '氏名（名） (20文字以内)。キーを省略した場合は更新されません。空文字を指定すると未設定になります。',
    }),
  ),
  last_name: t.Optional(
    t.String({
      maxLength: 20,
      example: '山田',
      description:
        '氏名（姓） (20文字以内)。キーを省略した場合は更新されません。空文字を指定すると未設定になります。',
    }),
  ),
  first_name_kana: t.Optional(
    t.String({
      maxLength: 20,
      example: 'タロウ',
      description:
        '氏名（カナ・名） (20文字以内)。キーを省略した場合は更新されません。空文字を指定すると未設定になります。',
    }),
  ),
  last_name_kana: t.Optional(
    t.String({
      maxLength: 20,
      example: 'ヤマダ',
      description:
        '氏名（カナ・姓） (20文字以内)。キーを省略した場合は更新されません。空文字を指定すると未設定になります。',
    }),
  ),
})

export const UserSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: 'ユーザーID',
  }),
  email: t.String({ example: 'user@example.com', description: 'メールアドレス' }),
  display_name: t.Union([
    t.String({ example: '山田太郎', description: '表示名。未設定の場合はnullになります。' }),
    t.Null(),
  ]),
  first_name: t.Union([
    t.String({ example: '太郎', description: '氏名（名）。未設定の場合はnullになります。' }),
    t.Null(),
  ]),
  last_name: t.Union([
    t.String({ example: '山田', description: '氏名（姓）。未設定の場合はnullになります。' }),
    t.Null(),
  ]),
  first_name_kana: t.Union([
    t.String({
      example: 'タロウ',
      description: '氏名（カナ・名）。未設定の場合はnullになります。',
    }),
    t.Null(),
  ]),
  last_name_kana: t.Union([
    t.String({
      example: 'ヤマダ',
      description: '氏名（カナ・姓）。未設定の場合はnullになります。',
    }),
    t.Null(),
  ]),
})

export const UserResponseSchema = t.Object({ user: UserSchema })

export const MeResponseSchema = t.Object({
  user: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: 'ユーザーID',
    }),
    email: t.String({ example: 'user@example.com', description: 'メールアドレス' }),
    display_name: t.Union([
      t.String({ example: 'フリー太郎', description: '表示名。未設定の場合はnullになります。' }),
      t.Null(),
    ]),
    first_name: t.Union([
      t.String({ example: '太郎', description: '氏名（名）。未設定の場合はnullになります。' }),
      t.Null(),
    ]),
    last_name: t.Union([
      t.String({ example: 'フリー', description: '氏名（姓）。未設定の場合はnullになります。' }),
      t.Null(),
    ]),
    first_name_kana: t.Union([
      t.String({
        example: 'タロウ',
        description: '氏名（カナ・名）。未設定の場合はnullになります。',
      }),
      t.Null(),
    ]),
    last_name_kana: t.Union([
      t.String({
        example: 'フリー',
        description: '氏名（カナ・姓）。未設定の場合はnullになります。',
      }),
      t.Null(),
    ]),
    companies: t.Optional(
      t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '事業所ID',
          }),
          display_name: t.String({ example: 'freee株式会社', description: '事業所の表示名' }),
          role: t.UnionEnum(
            [
              'admin',
              'simple_accounting',
              'self_only',
              'read_only',
              'workflow',
              'product_linkage',
              'bookkeeping',
              'bookkeeping_report',
              'bookkeeping_simple',
              'bookkeeping_simple_report',
              'bookkeeping_prime',
              'bookkeeping_prime_report',
              'voucher_mgt',
              'voucher_mgt_report',
              'bank_accountant',
              'bank_accountant_report',
            ],
            {
              example: 'admin',
              description:
                'ユーザーの権限\n<ul>\n<li>admin: 管理者</li>\n<li>simple_accounting: 一般（経理）</li>\n<li>self_only: 取引登録のみ</li>\n<li>read_only: 閲覧のみ</li>\n<li>workflow: 申請・承認</li>\n<li>product_linkage: 一般（経理以外）</li>\n</ul>\nカスタム権限を使用している場合は、複製元となったプリセット権限の値が返ります。カスタム権限かどうかはuse_custom_roleで判定できます。',
              default: undefined,
            },
          ),
          use_custom_role: t.Boolean({
            example: false,
            description: 'カスタム権限（true: 使用する、false: 使用しない）',
          }),
          advisor_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1234,
                description:
                  'アドバイザープロファイルID。リクエストでcompanies=trueとadvisor=trueを両方指定した場合のみ返ります。アドバイザー事業所でない場合はnullになります。',
              }),
              t.Null(),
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
})

export const UserCapabilitySchema = t.Object({
  read: t.Optional(t.Boolean({ example: true, description: '閲覧' })),
  create: t.Optional(t.Boolean({ example: true, description: '作成' })),
  update: t.Optional(t.Boolean({ example: true, description: '更新' })),
  destroy: t.Optional(t.Boolean({ example: true, description: '削除' })),
})

export const UserCapabilityJustConfirmSchema = t.Object({
  confirm: t.Optional(t.Boolean({ example: true, description: '操作' })),
})

export const UserCapabilityJustCreateSchema = t.Object({
  create: t.Optional(t.Boolean({ example: true, description: '作成' })),
})

export const UserCapabilityJustCreateReadSchema = t.Object({
  create: t.Optional(t.Boolean({ example: true, description: '作成' })),
  read: t.Optional(t.Boolean({ example: true, description: '閲覧' })),
})

export const UserCapabilityJustReadSchema = t.Object({
  read: t.Optional(t.Boolean({ example: true, description: '閲覧' })),
})

export const UserCapabilityJustReadUpdateSchema = t.Object({
  read: t.Optional(t.Boolean({ example: true, description: '閲覧' })),
  update: t.Optional(t.Boolean({ example: true, description: '更新' })),
})

export const UserCapabilityJustReadUpdateDestroySchema = t.Object({
  read: t.Optional(t.Boolean({ example: true, description: '閲覧' })),
  update: t.Optional(t.Boolean({ example: true, description: '更新' })),
  destroy: t.Optional(t.Boolean({ example: true, description: '削除' })),
})

export const UserCapabilityJustReadWriteSchema = t.Object({
  read: t.Optional(t.Boolean({ example: true, description: '閲覧' })),
  write: t.Optional(t.Boolean({ example: true, description: '操作' })),
})

export const UserCapabilityJustUpdateSchema = t.Object({
  update: t.Optional(t.Boolean({ example: true, description: '更新' })),
})

export const UserCapabilityJustWriteSchema = t.Object({
  write: t.Optional(t.Boolean({ example: true, description: '操作' })),
})

export const UserCapabilityWithSelfOnlySchema = t.Object({
  read: t.Optional(t.Boolean({ example: true, description: '閲覧' })),
  create: t.Optional(t.Boolean({ example: true, description: '作成' })),
  update: t.Optional(t.Boolean({ example: true, description: '更新' })),
  destroy: t.Optional(t.Boolean({ example: true, description: '削除' })),
  allowed_target: t.Optional(
    t.UnionEnum(['self_only', 'all'], {
      description:
        '「自分のみ」がonになっている場合はself_only、offになっている場合はallになります。',
      default: undefined,
    }),
  ),
})

export const UserCapabilityWithConfirmSchema = t.Object({
  confirm: t.Optional(t.Boolean({ example: true, description: '「自動で経理」の操作' })),
  read: t.Optional(t.Boolean({ example: true, description: '「取得した明細」の閲覧' })),
  create: t.Optional(t.Boolean({ example: true, description: '「取得した明細」の作成' })),
  update: t.Optional(t.Boolean({ example: true, description: '「取得した明細」の更新' })),
  destroy: t.Optional(t.Boolean({ example: true, description: '「取得した明細」の削除' })),
})

export const UserCapabilityWithSyncSchema = t.Object({
  read: t.Optional(t.Boolean({ example: true, description: '「口座」の閲覧' })),
  create: t.Optional(t.Boolean({ example: true, description: '「口座」の作成' })),
  update: t.Optional(t.Boolean({ example: true, description: '「口座」の更新' })),
  destroy: t.Optional(t.Boolean({ example: true, description: '「口座」の削除' })),
  sync: t.Optional(
    t.Boolean({ example: true, description: '「口座の同期」の実行（廃止予定）', deprecated: true }),
  ),
})

export const UserCapabilityWithWriteSchema = t.Object({
  read: t.Optional(t.Boolean({ example: true, description: '閲覧' })),
  create: t.Optional(t.Boolean({ example: true, description: '作成' })),
  update: t.Optional(t.Boolean({ example: true, description: '更新' })),
  destroy: t.Optional(t.Boolean({ example: true, description: '削除' })),
  write: t.Optional(t.Boolean({ example: true, description: '操作' })),
})

export const ReceiptSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: 'ファイルボックス（証憑ファイル）ID',
  }),
  status: t.UnionEnum(['confirmed', 'deleted', 'ignored'], {
    example: 'confirmed',
    description: 'ステータス（confirmed:確認済み, deleted:削除済み, ignored:無視）',
    default: undefined,
  }),
  description: t.Optional(
    t.String({ example: 'タクシー利用', description: 'メモ。未設定の場合は空文字を返します。' }),
  ),
  mime_type: t.String({
    example: 'image/png',
    description:
      'ファイルのMIMEタイプ（例：image/png, image/jpeg, application/pdf）。ダウンロードAPIのレスポンスのContent-Typeもこの値になります。',
  }),
  origin: t.UnionEnum(
    [
      'unknown',
      'web',
      'mobile_camera',
      'mobile_album',
      'scansnap',
      'scannable',
      'dropbox',
      'mail',
      'safety_contact_file',
      'public_api',
    ],
    { example: 'public_api', description: 'アップロード元種別', default: undefined },
  ),
  created_at: t.String({
    example: '2019-12-17T18:30:24+09:00',
    description: 'アップロード日時（ISO8601形式）',
  }),
  user: t.Union([
    t.Object(
      {
        id: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'ユーザーID',
        }),
        email: t.String({ example: 'contact@example.com', description: 'メールアドレス' }),
        display_name: t.Optional(
          t.Union([t.String({ example: 'フリー太郎', description: '表示名' }), t.Null()]),
        ),
      },
      { description: 'ファイルをアップロードしたユーザー' },
    ),
    t.Null(),
  ]),
  receipt_metadatum: t.Optional(
    t.Union([
      t.Object(
        {
          partner_name: t.Optional(
            t.Union([
              t.String({ maxLength: 255, example: 'freeeパートナー', description: '発行元' }),
              t.Null(),
            ]),
          ),
          issue_date: t.Optional(
            t.Union([
              t.String({ example: '2019-12-17', description: '発行日 (yyyy-mm-dd)' }),
              t.Null(),
            ]),
          ),
          amount: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: -9223372036854776000,
                maximum: 9223372036854776000,
                example: 5250,
                description: '金額（円）',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: '電子帳簿保存法の検索要件に対応するメタデータ（発行元・発行日・金額）' },
      ),
      t.Null(),
    ]),
  ),
  qualified_invoice: t.Optional(
    t.Union([
      t.UnionEnum(['qualified', 'not_qualified', 'unselected'], {
        example: 'qualified',
        description:
          '適格請求書等（qualified: 該当する、not_qualified: 該当しない、unselected: 未選択、null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  invoice_registration_number: t.Optional(
    t.Union([
      t.String({
        pattern: '^T[1-9][0-9]{12}$',
        minLength: 14,
        maxLength: 14,
        example: 'T1000000000001',
        description:
          'インボイス制度適格請求書発行事業者登録番号（null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）\n- 先頭T数字13桁の固定14桁の文字列\n<a target="_blank" href="https://www.invoice-kohyo.nta.go.jp/index.html">国税庁インボイス制度適格請求書発行事業者公表サイト</a>\n',
      }),
      t.Null(),
    ]),
  ),
  document_type: t.Optional(
    t.Union([
      t.UnionEnum(['receipt', 'invoice', 'other'], {
        example: 'receipt',
        description:
          '書類の種類（receipt: 領収書、invoice: 請求書、other: その他、null: OCR解析結果が保存されておらず、ユーザーによる手動保存もされていない場合）',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
})

export const ReceiptResponseSchema = t.Object({ receipt: ReceiptSchema })

export const ExpenseApplicationsIndexResponseSchema = t.Object({
  expense_applications: t.Array(
    t.Object({
      id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '経費申請ID',
      }),
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID',
      }),
      title: t.String({ example: '大阪出張', description: '申請タイトル' }),
      issue_date: t.Union([
        t.String({ example: '2019-12-17', description: '申請日 (yyyy-mm-dd)' }),
        t.Null(),
      ]),
      description: t.Optional(t.String({ example: '◯◯連携先ID: cx12345', description: '備考' })),
      total_amount: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 15200,
          description: '合計金額',
        }),
      ),
      status: t.UnionEnum(['draft', 'in_progress', 'approved', 'rejected', 'feedback'], {
        example: 'draft',
        description:
          '申請ステータス(draft:下書き, in_progress:申請中, approved:承認済, rejected:却下, feedback:差戻し)',
        default: undefined,
      }),
      section_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 101,
            description: '部門ID',
          }),
          t.Null(),
        ]),
      ),
      tag_ids: t.Optional(
        t.Array(
          t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 202 }),
          { description: 'メモタグID' },
        ),
      ),
      purchase_lines: t.Optional(
        t.Array(
          t.Object({
            id: t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '経費申請の申請行ID',
            }),
            transaction_date: t.Optional(
              t.Union([
                t.String({ example: '2019-12-17', description: '発生日 (yyyy-mm-dd)' }),
                t.Null(),
              ]),
            ),
            receipt_id: t.Optional(
              t.Union([
                t.Integer({
                  format: 'int64',
                  minimum: 1,
                  maximum: 9007199254740991,
                  example: 606,
                  description: 'ファイルボックス（証憑ファイル）ID',
                }),
                t.Null(),
              ]),
            ),
            sub_receipt_ids: t.Optional(
              t.Array(
                t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 606 }),
                {
                  description: '補足資料（配列）\n  receipt_id（証憑ファイル）を指定してください。',
                },
              ),
            ),
            use_currency: t.Optional(
              t.Boolean({ example: true, description: '外貨を利用しているか' }),
            ),
            expense_application_purchase_line_currency: t.Optional(
              t.Union([
                t.Object(
                  {
                    currency_id: t.Optional(
                      t.Integer({
                        format: 'int64',
                        minimum: 1,
                        maximum: 9007199254740991,
                        example: 1,
                        description: '通貨ID',
                      }),
                    ),
                    currency_code: t.Optional(
                      t.String({ example: 'USD', description: '通貨コード（ISO 4217）' }),
                    ),
                    exchange_rate: t.Optional(
                      t.Union([
                        t.String({
                          example: '150.25',
                          description: '為替レート（小数文字列）。未設定の場合はnullになります。',
                        }),
                        t.Null(),
                      ]),
                    ),
                  },
                  { description: '申請行の通貨情報。外貨を利用していない場合はnullになります。' },
                ),
                t.Null(),
              ]),
            ),
            expense_application_lines: t.Optional(
              t.Array(
                t.Object({
                  id: t.Integer({
                    format: 'int64',
                    minimum: 1,
                    maximum: 9007199254740991,
                    example: 1,
                    description: '明細行ID',
                  }),
                  description: t.Optional(
                    t.Union([
                      t.String({
                        example: '交通費：新幹線往復（東京〜大阪）',
                        description: '内容',
                      }),
                      t.Null(),
                    ]),
                  ),
                  amount: t.Optional(
                    t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 2147483647,
                      example: 15200,
                      description: '金額',
                    }),
                  ),
                  expense_application_line_template_id: t.Optional(
                    t.Union([
                      t.Integer({
                        format: 'int64',
                        minimum: 1,
                        maximum: 9007199254740991,
                        example: 505,
                        description: '経費科目ID',
                      }),
                      t.Null(),
                    ]),
                  ),
                  expense_application_line_currency_amount: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          currency_amount: t.Optional(
                            t.Union([
                              t.String({
                                example: '100.0',
                                description: '外貨額（小数文字列）。未設定の場合はnullになります。',
                              }),
                              t.Null(),
                            ]),
                          ),
                          system_calc_amount: t.Optional(
                            t.Integer({
                              format: 'int64',
                              maximum: 9007199254740991,
                              example: 15025,
                              description:
                                '外貨額と為替レートからシステムが計算した円換算額（参考値）。amountとは別に保存され、amountを指定した場合でもamountとは連動しません。',
                            }),
                          ),
                        },
                        {
                          description: '明細行の外貨額。外貨を利用していない場合はnullになります。',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  tag_assignment: t.Optional(
                    t.UnionEnum(['application', 'line'], {
                      example: 'line',
                      description:
                        '明細行の部門・メモタグ・セグメントの付与先\n* `application` - 申請全体に付与（画面の「申請全体に合わせる」）\n* `line` - 明細に個別付与（画面の「個別付与」）',
                      default: undefined,
                    }),
                  ),
                  section_id: t.Optional(
                    t.Union([
                      t.Integer({
                        format: 'int64',
                        minimum: 1,
                        maximum: 9007199254740991,
                        example: 101,
                        description:
                          '明細行の部門ID\ntag_assignmentがapplicationの場合は申請全体のsection_idと同じ値を返します。部門が設定されていない場合はnullになります。',
                      }),
                      t.Null(),
                    ]),
                  ),
                  tag_ids: t.Optional(
                    t.Array(
                      t.Integer({
                        format: 'int64',
                        minimum: 1,
                        maximum: 9007199254740991,
                        example: 202,
                      }),
                      {
                        description:
                          '明細行のメモタグID\ntag_assignmentがapplicationの場合は申請全体のtag_idsと同じ値を返します。',
                      },
                    ),
                  ),
                  segment_1_tag_id: t.Optional(
                    t.Union([
                      t.Integer({
                        format: 'int64',
                        minimum: 1,
                        maximum: 9007199254740991,
                        example: 1,
                        description:
                          '明細行のセグメント１タグID\ntag_assignmentがapplicationの場合は申請全体のsegment_1_tag_idと同じ値を返します。タグが設定されていない場合はnullになります。',
                      }),
                      t.Null(),
                    ]),
                  ),
                  segment_2_tag_id: t.Optional(
                    t.Union([
                      t.Integer({
                        format: 'int64',
                        minimum: 1,
                        maximum: 9007199254740991,
                        example: 2,
                        description:
                          '明細行のセグメント２タグID\ntag_assignmentがapplicationの場合は申請全体のsegment_2_tag_idと同じ値を返します。タグが設定されていない場合はnullになります。',
                      }),
                      t.Null(),
                    ]),
                  ),
                  segment_3_tag_id: t.Optional(
                    t.Union([
                      t.Integer({
                        format: 'int64',
                        minimum: 1,
                        maximum: 9007199254740991,
                        example: 3,
                        description:
                          '明細行のセグメント３タグID\ntag_assignmentがapplicationの場合は申請全体のsegment_3_tag_idと同じ値を返します。タグが設定されていない場合はnullになります。',
                      }),
                      t.Null(),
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
      deal_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '取引ID (申請ステータス:statusがapprovedで、取引が存在する時のみdeal_idが表示されます)',
        }),
        t.Null(),
      ]),
      deal_status: t.Union([
        t.UnionEnum(['settled', 'unsettled'], {
          example: 'settled',
          description:
            '取引ステータス (申請ステータス:statusがapprovedで、取引が存在する時のみdeal_statusが表示されます settled:精算済み, unsettled:清算待ち)',
          default: undefined,
        }),
        t.Null(),
      ]),
      applicant_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '申請者のユーザーID',
      }),
      proxy_applicant_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 2,
            description:
              '代理申請者のユーザーID。\n他のユーザーが申請者に代わって申請した場合に、その代理申請者のユーザーIDが入る。\n代理申請ではない場合は null。',
          }),
          t.Null(),
        ]),
      ),
      application_number: t.String({ example: '2', description: '申請No.' }),
      current_step_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '現在承認ステップID',
          }),
          t.Null(),
        ]),
      ),
      current_round: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 2147483647,
          example: 1,
          description:
            '現在のround。差し戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
        }),
      ),
      segment_1_tag_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'セグメント１タグID',
          }),
          t.Null(),
        ]),
      ),
      segment_2_tag_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 2,
            description: 'セグメント２タグID',
          }),
          t.Null(),
        ]),
      ),
      segment_3_tag_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 3,
            description: 'セグメント３タグID',
          }),
          t.Null(),
        ]),
      ),
    }),
  ),
})

export const ExpenseApplicationLineTemplateAmountCalculationConditionSchema = t.Union(
  [
    t.Object(
      {
        type: t.Literal('applicant_position', {
          example: 'applicant_position',
          description: '条件の種類 (applicant_position: 申請者の役職による条件)',
        }),
        match: t.UnionEnum(['any_of', 'none_of'], {
          example: 'any_of',
          description: '役職の比較方法 (any_of: いずれかに一致, none_of: いずれにも一致しない)',
          default: undefined,
        }),
        position_ids: t.Array(
          t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
          {
            minItems: 1,
            example: [3, 7],
            description:
              '条件に使用する役職IDの配列 (1件以上)。役職IDは人事労務の役職から取得します',
          },
        ),
      },
      { additionalProperties: false, description: '申請者の役職による条件' },
    ),
    t.Object(
      {
        type: t.Literal('unsupported', {
          example: 'unsupported',
          description: '条件の種類 (unsupported: 本APIで表現できない条件)',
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
)

export const ExpenseApplicationResponseSchema = t.Object({
  expense_application: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '経費申請ID',
    }),
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    title: t.String({ example: '大阪出張', description: '申請タイトル' }),
    issue_date: t.Union([
      t.String({ example: '2019-12-17', description: '申請日 (yyyy-mm-dd)' }),
      t.Null(),
    ]),
    description: t.Optional(
      t.Union([t.String({ example: '◯◯連携先ID: cx12345', description: '備考' }), t.Null()]),
    ),
    total_amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 15200,
        description: '合計金額',
      }),
    ),
    status: t.UnionEnum(['draft', 'in_progress', 'approved', 'rejected', 'feedback'], {
      example: 'draft',
      description:
        '申請ステータス(draft:下書き, in_progress:申請中, approved:承認済, rejected:却下, feedback:差戻し)',
      default: undefined,
    }),
    section_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 101,
          description: '部門ID',
        }),
        t.Null(),
      ]),
    ),
    tag_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 202 }), {
        description: 'メモタグID',
      }),
    ),
    purchase_lines: t.Optional(
      t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '経費申請の申請行ID',
          }),
          transaction_date: t.Optional(
            t.Union([
              t.String({ example: '2019-12-17', description: '発生日(yyyy-mm-dd)' }),
              t.Null(),
            ]),
          ),
          receipt_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 606,
                description: 'ファイルボックス（証憑ファイル）ID',
              }),
              t.Null(),
            ]),
          ),
          sub_receipt_ids: t.Optional(
            t.Array(
              t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 606 }),
              { description: '補足資料（配列）\n  receipt_id（証憑ファイル）を指定してください。' },
            ),
          ),
          use_currency: t.Optional(
            t.Boolean({ example: true, description: '外貨を利用しているか' }),
          ),
          expense_application_purchase_line_currency: t.Optional(
            t.Union([
              t.Object(
                {
                  currency_id: t.Optional(
                    t.Integer({
                      format: 'int64',
                      minimum: 1,
                      maximum: 9007199254740991,
                      example: 1,
                      description: '通貨ID',
                    }),
                  ),
                  currency_code: t.Optional(
                    t.String({ example: 'USD', description: '通貨コード（ISO 4217）' }),
                  ),
                  exchange_rate: t.Optional(
                    t.Union([
                      t.String({
                        example: '150.25',
                        description: '為替レート（小数文字列）。未設定の場合はnullになります。',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: '申請行の通貨情報。外貨を利用していない場合はnullになります。' },
              ),
              t.Null(),
            ]),
          ),
          expense_application_lines: t.Optional(
            t.Array(
              t.Object({
                id: t.Integer({
                  format: 'int64',
                  minimum: 1,
                  maximum: 9007199254740991,
                  example: 1,
                  description: '明細行ID',
                }),
                description: t.Optional(
                  t.Union([
                    t.String({ example: '交通費：新幹線往復（東京〜大阪）', description: '内容' }),
                    t.Null(),
                  ]),
                ),
                amount: t.Optional(
                  t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 2147483647,
                    example: 15200,
                    description: '金額',
                  }),
                ),
                expense_application_line_template_id: t.Optional(
                  t.Union([
                    t.Integer({
                      format: 'int64',
                      minimum: 1,
                      maximum: 9007199254740991,
                      example: 505,
                      description: '経費科目ID',
                    }),
                    t.Null(),
                  ]),
                ),
                expense_application_line_currency_amount: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        currency_amount: t.Optional(
                          t.Union([
                            t.String({
                              example: '100.0',
                              description: '外貨額（小数文字列）。未設定の場合はnullになります。',
                            }),
                            t.Null(),
                          ]),
                        ),
                        system_calc_amount: t.Optional(
                          t.Integer({
                            format: 'int64',
                            maximum: 9007199254740991,
                            example: 15025,
                            description:
                              '外貨額と為替レートからシステムが計算した円換算額（参考値）。amountとは別に保存され、amountを指定した場合でもamountとは連動しません。',
                          }),
                        ),
                      },
                      { description: '明細行の外貨額。外貨を利用していない場合はnullになります。' },
                    ),
                    t.Null(),
                  ]),
                ),
                custom_values: t.Optional(
                  t.Array(
                    t.Object({
                      key: t.String({
                        maxLength: 64,
                        example: 'travel_days',
                        description:
                          'カスタム申請項目のキー。経費科目API のカスタム申請項目が返すkeyと同じ値です。\n経費科目の中で一意で、経費申請の作成時にも同じキーで指定します。',
                      }),
                      type: t.UnionEnum(
                        [
                          'single_line_string',
                          'multi_line_string',
                          'date',
                          'date_range',
                          'datetime',
                          'pulldown',
                          'radio_button',
                          'checkbox',
                          'number',
                        ],
                        {
                          example: 'number',
                          description:
                            'カスタム申請項目の入力形式\n(single_line_string: 一行文字列, multi_line_string: 複数行文字列, date: 日付,\ndate_range: 期間, datetime: 日時, pulldown: プルダウン, radio_button: ラジオボタン,\ncheckbox: チェックボックス, number: 数値)',
                          default: undefined,
                        },
                      ),
                      value: t.Unknown(),
                    }),
                    {
                      description:
                        'カスタム申請項目の入力値（配列）\n経費科目に設定されたカスタム申請項目のうち、値が登録されているものを返します。',
                    },
                  ),
                ),
                amount_calculate_result: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        calculated_amount: t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          example: 15000,
                          description: '計算式によって算出された金額',
                        }),
                        applied_rule: t.Object(
                          {
                            condition:
                              ExpenseApplicationLineTemplateAmountCalculationConditionSchema,
                            formula: t.String({
                              example: '{travel_days}*5000',
                              description:
                                '適用された金額計算式。カスタム申請項目の参照は{key}で表します。\n経費科目APIのamount_calculation_setting.rules[].formulaと同じ公開文法です。',
                            }),
                          },
                          {
                            description:
                              '適用された金額計算ルール。\n経費科目APIのamount_calculation_setting.rulesと同じ構造なので、\nどのルールが適用されたかを突き合わせられます。',
                          },
                        ),
                        evaluated_as: t.Object(
                          {
                            group_id: t.Union([
                              t.Integer({
                                format: 'int64',
                                minimum: 1,
                                maximum: 9007199254740991,
                                example: 10,
                                description: '申請者の所属部門ID。未設定の場合はnull',
                              }),
                              t.Null(),
                            ]),
                            position_id: t.Union([
                              t.Integer({
                                format: 'int64',
                                minimum: 1,
                                maximum: 9007199254740991,
                                example: 3,
                                description: '申請者の役職ID。未設定の場合はnull',
                              }),
                              t.Null(),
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
                    t.Null(),
                  ]),
                ),
                tag_assignment: t.Optional(
                  t.UnionEnum(['application', 'line'], {
                    example: 'line',
                    description:
                      '明細行の部門・メモタグ・セグメントの付与先\n* `application` - 申請全体に付与（画面の「申請全体に合わせる」）\n* `line` - 明細に個別付与（画面の「個別付与」）',
                    default: undefined,
                  }),
                ),
                section_id: t.Optional(
                  t.Union([
                    t.Integer({
                      format: 'int64',
                      minimum: 1,
                      maximum: 9007199254740991,
                      example: 101,
                      description:
                        '明細行の部門ID\ntag_assignmentがapplicationの場合は申請全体のsection_idと同じ値を返します。部門が設定されていない場合はnullになります。',
                    }),
                    t.Null(),
                  ]),
                ),
                tag_ids: t.Optional(
                  t.Array(
                    t.Integer({
                      format: 'int64',
                      minimum: 1,
                      maximum: 9007199254740991,
                      example: 202,
                    }),
                    {
                      description:
                        '明細行のメモタグID\ntag_assignmentがapplicationの場合は申請全体のtag_idsと同じ値を返します。',
                    },
                  ),
                ),
                segment_1_tag_id: t.Optional(
                  t.Union([
                    t.Integer({
                      format: 'int64',
                      minimum: 1,
                      maximum: 9007199254740991,
                      example: 1,
                      description:
                        '明細行のセグメント１タグID\ntag_assignmentがapplicationの場合は申請全体のsegment_1_tag_idと同じ値を返します。タグが設定されていない場合はnullになります。',
                    }),
                    t.Null(),
                  ]),
                ),
                segment_2_tag_id: t.Optional(
                  t.Union([
                    t.Integer({
                      format: 'int64',
                      minimum: 1,
                      maximum: 9007199254740991,
                      example: 2,
                      description:
                        '明細行のセグメント２タグID\ntag_assignmentがapplicationの場合は申請全体のsegment_2_tag_idと同じ値を返します。タグが設定されていない場合はnullになります。',
                    }),
                    t.Null(),
                  ]),
                ),
                segment_3_tag_id: t.Optional(
                  t.Union([
                    t.Integer({
                      format: 'int64',
                      minimum: 1,
                      maximum: 9007199254740991,
                      example: 3,
                      description:
                        '明細行のセグメント３タグID\ntag_assignmentがapplicationの場合は申請全体のsegment_3_tag_idと同じ値を返します。タグが設定されていない場合はnullになります。',
                    }),
                    t.Null(),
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
    deal_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '取引ID (申請ステータス:statusがapprovedで、取引が存在する時のみdeal_idが表示されます)',
      }),
      t.Null(),
    ]),
    deal_status: t.Union([
      t.UnionEnum(['settled', 'unsettled'], {
        example: 'settled',
        description:
          '取引ステータス (申請ステータス:statusがapprovedで、取引が存在する時のみdeal_statusが表示されます settled:精算済み, unsettled:清算待ち)',
        default: undefined,
      }),
      t.Null(),
    ]),
    applicant_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '申請者のユーザーID',
    }),
    proxy_applicant_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 2,
          description:
            '代理申請者のユーザーID。\n他のユーザーが申請者に代わって申請した場合に、その代理申請者のユーザーIDが入る。\n代理申請ではない場合は null。',
        }),
        t.Null(),
      ]),
    ),
    approvers: t.Array(
      t.Object({
        step_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '承認ステップID',
        }),
        user_id: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description:
              '承認者のユーザーID\n下記の場合はnullになります。\n<ul>\n  <li>resource_type:selected_userの場合で承認者未指定時</li>\n  <li>resource_type:or_positionで前stepで部門未指定の場合</li>\n</ul>',
          }),
          t.Null(),
        ]),
        status: t.UnionEnum(['initial', 'approved', 'rejected', 'feedback'], {
          example: 'initial',
          description:
            '承認者の承認状態\n* `initial` - 初期状態\n* `approved` - 承認済\n* `rejected` - 却下\n* `feedback` - 差戻し',
          default: undefined,
        }),
        is_force_action: t.Boolean({ example: true, description: '特権承認済みかどうか' }),
        resource_type: t.UnionEnum(
          [
            'predefined_user',
            'selected_user',
            'unspecified',
            'and_resource',
            'or_resource',
            'and_position',
            'or_position',
            'switchable',
          ],
          {
            example: 'predefined_user',
            description:
              '承認ステップの承認方法\n* `predefined_user` - メンバー指定 (1人)\n* `selected_user` - 申請時にメンバー指定\n* `unspecified` - 指定なし\n* `and_resource` - メンバー指定 (複数、全員の承認)\n* `or_resource` - メンバー指定 (複数、1人の承認)\n* `and_position` - 役職指定 (複数、全員の承認)\n* `or_position` - 役職指定 (複数、1人の承認)\n* `switchable` - 経路分岐',
            default: undefined,
          },
        ),
      }),
      {
        description:
          '承認者（配列）\n  承認ステップのresource_typeがunspecified (指定なし)の場合はapproversはレスポンスに含まれません。\n  しかし、resource_typeがunspecifiedの承認ステップにおいて誰かが承認・却下・差し戻しのいずれかのアクションを取った後は、\n  approversはレスポンスに含まれるようになります。\n  その場合approversにはアクションを行ったステップのIDとアクションを行ったユーザーのIDが含まれます。',
      },
    ),
    application_number: t.String({ example: '2', description: '申請No.' }),
    approval_flow_route_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '申請経路ID',
    }),
    comments: t.Array(
      t.Object({
        comment: t.String({ example: '訂正をお願いします。', description: 'コメント内容' }),
        user_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'ユーザーID',
        }),
        posted_at: t.String({
          example: '2019-12-17T18:30:24+09:00',
          description: 'コメント日時(ISO8601形式)',
        }),
      }),
      { description: '経費申請のコメント一覧（配列）' },
    ),
    approval_flow_logs: t.Array(
      t.Object({
        action: t.UnionEnum(['apply', 'approve', 'force_approve', 'cancel', 'reject', 'feedback'], {
          example: 'approve',
          description:
            '操作(apply: 申請, approve: 承認, force_approve: 特権承認, cancel: 取消, reject: 却下, feedback: 差戻し)',
          default: undefined,
        }),
        user_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'ユーザーID',
        }),
        updated_at: t.String({
          example: '2019-12-17T18:30:24+09:00',
          description: '更新日時(ISO8601形式)',
        }),
      }),
      { description: '経費申請の承認履歴（配列）' },
    ),
    current_step_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '現在承認ステップID',
      }),
      t.Null(),
    ]),
    current_round: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 2147483647,
      example: 1,
      description:
        '現在のround。差し戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
    }),
    parent_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 2,
          description:
            '親申請ID。\n各種申請または購買申請が使用可能なプランの事業所でのみレスポンスに含まれる（キー自体が存在しない場合がある）。\n関連付けが解除されている場合や親申請が未設定の場合は null。',
        }),
        t.Null(),
      ]),
    ),
    parent_type: t.Optional(
      t.Union([
        t.UnionEnum(['ApprovalRequest', 'PurchaseRequest'], {
          example: 'ApprovalRequest',
          description:
            '親申請の種別。parent_id とペアで返却される。\n* `ApprovalRequest` - 各種申請\n* `PurchaseRequest` - 購買申請\n\n各種申請または購買申請が使用可能なプランの事業所でのみレスポンスに含まれる（キー自体が存在しない場合がある）。\n関連付けが解除されている場合や親申請が未設定の場合は null。',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    segment_1_tag_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'セグメント１タグID',
        }),
        t.Null(),
      ]),
    ),
    segment_2_tag_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 2,
          description: 'セグメント２タグID',
        }),
        t.Null(),
      ]),
    ),
    segment_3_tag_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 3,
          description: 'セグメント３タグID',
        }),
        t.Null(),
      ]),
    ),
  }),
})

export const ExpenseApplicationLineTemplateCustomFormPartSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          'カスタム申請項目ID。サーバーが採番し、レスポンスでは常に返します。\n更新時に既存の項目を指す場合だけ指定し、新規に追加する項目では省略します。\n作成時は指定しても無視され、新しいIDが採番されます。取得した経費科目の内容をそのまま送ると、その内容をコピーした経費科目を作成できます。\n経費科目の更新で経費科目が作り直されると振り直されるため、項目を安定して識別する用途にはkeyを使ってください。',
      }),
    ),
    key: t.String({
      pattern: '^[a-z][a-z0-9_]*$',
      minLength: 1,
      maxLength: 64,
      example: 'transport',
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる1〜64文字の半角英小文字・数字・アンダースコアで、経費科目内で一意です。\n金額計算式からはこのキーを {key} の形式で参照します。\nWeb版freee会計で作成した項目など、キーが未設定の項目にはシステムが custom_field_ の後ろにカスタム申請項目IDを付けたキー (例: custom_field_12) を補って返します。\ncustom_field_ で始まるキーはシステム採番に予約されているため、新しい項目には指定できません。既存の項目には取得した値をそのまま送り返せます。',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 255,
      example: '交通手段',
      description: 'カスタム申請項目名 (255文字以内)',
    }),
    type: t.UnionEnum(
      [
        'single_line_string',
        'multi_line_string',
        'date',
        'date_range',
        'datetime',
        'number',
        'pulldown',
        'checkbox',
        'radio_button',
      ],
      {
        example: 'pulldown',
        description:
          'カスタム申請項目の入力形式 (single_line_string: 一行文字列, multi_line_string: 複数行文字列, date: 日付, date_range: 期間, datetime: 日時, number: 数値, pulldown: プルダウン, checkbox: チェックボックス, radio_button: ラジオボタン)。\n金額計算式から参照できるのは number (入力された数値)、pulldown (選択された選択肢の calculation_value)、date_range (開始日から終了日までの日数) の項目です。',
        default: undefined,
      },
    ),
    required: t.Boolean({
      example: true,
      description: '経費申請の作成時にこの項目の入力を必須にするかどうか (true: 必須, false: 任意)',
    }),
    annotation: t.Union([
      t.String({
        maxLength: 65535,
        example: '利用した交通手段を選択してください',
        description: 'カスタム申請項目の補足説明。未設定の場合はnull',
      }),
      t.Null(),
    ]),
    default_value: t.Union([
      t.Union([t.Union([t.String({ maxLength: 10000 }), t.Null()]), t.Number()], {
        example: '電車',
        description:
          'カスタム申請項目の初期値。typeに応じた値で指定します (single_line_string: 255文字以内の文字列, multi_line_string: 10000文字以内の文字列, number: 整数部10桁・小数部3桁以内の数値)。\nそれ以外のtypeでは初期値を持てないためnullを指定します。未設定の場合はnull',
      }),
      t.Null(),
    ]),
    unit: t.Union([
      t.String({
        maxLength: 255,
        example: 'km',
        description:
          '数値の単位 (255文字以内)。typeがnumberの場合だけ指定できます。未設定の場合はnull',
      }),
      t.Null(),
    ]),
    options: t.Array(
      t.Object(
        {
          value: t.String({ minLength: 1, example: '電車', description: '選択肢の表示値' }),
          calculation_value: t.Union([
            t.Number({
              example: 100,
              description: '金額計算式から参照されたときの評価値。計算に使わない選択肢はnull',
            }),
            t.Null(),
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
  { additionalProperties: false },
)

export const ExpenseApplicationLineTemplateAmountCalculationSettingSchema = t.Union(
  [
    t.Object(
      {
        method: t.Literal('none', {
          example: 'none',
          description: '金額設定 (none: 金額設定なし)',
        }),
      },
      {
        additionalProperties: false,
        description: '金額設定なし。申請者が経費申請の作成時に金額を入力します',
      },
    ),
    t.Object(
      {
        method: t.Literal('fixed', { example: 'fixed', description: '金額設定 (fixed: 固定金額)' }),
        fixed_amount: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1200,
          description: '固定金額 (1以上の整数)',
        }),
      },
      {
        additionalProperties: false,
        description: '固定金額。経費申請の作成時にfixed_amountの金額が自動で入ります',
      },
    ),
    t.Object(
      {
        method: t.Literal('formula', {
          example: 'formula',
          description: '金額設定 (formula: 計算式から算出)',
        }),
        rounding: t.UnionEnum(['omit', 'round_up', 'round'], {
          example: 'round',
          description:
            '計算結果の端数処理 (omit: 切り捨て, round_up: 切り上げ, round: 四捨五入)。申請フォーム設定のauto_calculation_amount_fractionと同じ語彙です',
          default: undefined,
        }),
        rules: t.Array(
          t.Object(
            {
              condition: t.Union(
                [
                  t.Object(
                    {
                      type: t.Literal('applicant_position', {
                        example: 'applicant_position',
                        description: '条件の種類 (applicant_position: 申請者の役職による条件)',
                      }),
                      match: t.UnionEnum(['any_of', 'none_of'], {
                        example: 'any_of',
                        description:
                          '役職の比較方法 (any_of: いずれかに一致, none_of: いずれにも一致しない)',
                        default: undefined,
                      }),
                      position_ids: t.Array(
                        t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
                        {
                          minItems: 1,
                          example: [3, 7],
                          description:
                            '条件に使用する役職IDの配列 (1件以上)。役職IDは人事労務の役職から取得します',
                        },
                      ),
                    },
                    { additionalProperties: false, description: '申請者の役職による条件' },
                  ),
                  t.Object(
                    {
                      type: t.Literal('unsupported', {
                        example: 'unsupported',
                        description: '条件の種類 (unsupported: 本APIで表現できない条件)',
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
              formula: t.String({
                minLength: 1,
                maxLength: 65535,
                example: '{transport}*{travel_days}*2',
                description:
                  '条件に一致した場合の金額計算式。次の文法 (EBNF) で表記します。\n<pre>\nformula  = expr ;\nexpr     = term { ( "+" | "-" ) term } ;\nterm     = factor { ( "*" | "/" ) factor } ;\nfactor   = number | variable | "(" expr ")" ;\nvariable = "{" key "}" ;             key はカスタム申請項目の key\nnumber   = digit+ [ "." digit{1,3} ] ;  整数部10桁まで、負数は不可\n</pre>\n四則演算・括弧・符号なし数値・{key} 以外は指定できません。トークンの間の空白は無視し、レスポンスでは空白を除いた式を返します。\n参照できるカスタム申請項目と評価値は次のとおりです。\n- number: 入力された数値\n- pulldown: 選択された選択肢のcalculation_value (calculation_valueがnullの選択肢を持つ項目は参照できません)\n- date_range: 開始日から終了日までの日数\n- それ以外のtypeの項目は参照できません\n評価結果はroundingの指定で整数円に丸めます。\n式が文法に合わない場合は400エラーになり、エラーメッセージにエラーコード・原因のトークン・位置 (先頭を0とした文字位置) を含めます。\n除数が{key}を含まず定数として0になる式 ({amount}/0、{amount}/(1-1) など) も、同じ形式の400エラー (エラーコード division_by_zero、位置は該当する「/」) になります。除数に{key}を含む式は保存でき、申請時に0で割ることになった場合は経費申請の作成・更新が400エラーになります。',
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
        default_formula: t.Union([
          t.String({
            minLength: 1,
            maxLength: 65535,
            example: '{transport}*{travel_days}',
            description:
              'どのルールにも一致しない場合に適用する金額計算式。ルールを持たない場合はこの式で金額を算出します。\n式の文法は rules[].formula と同じです。既定の式を持たない場合はnull',
          }),
          t.Null(),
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
    description:
      '金額計算設定。methodの値によって指定できるフィールドが変わります。\n- none: 金額設定なし (申請者が金額を入力します)。他のフィールドは持ちません\n- fixed: 固定金額。fixed_amountを持ちます\n- formula: 計算式から算出。rounding、rules、default_formulaを持ちます',
  },
)

export const ExpenseApplicationLineTemplateSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '経費科目ID',
  }),
  source_line_template_id: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    example: 1,
    description:
      '経費科目の元となるテンプレートを識別するID。経費科目の設定（名前や勘定科目など）を変更しても変わらない固定値',
  }),
  name: t.String({ example: '交通費', description: '経費科目名' }),
  account_item_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '経費科目に紐づく勘定科目のID',
  }),
  account_item_name: t.String({
    example: '旅費交通費',
    description: '経費科目に紐づく勘定科目の名前',
  }),
  tax_code: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description: '経費科目に紐づく税区分コード',
  }),
  tax_name: t.String({ example: '課対仕入', description: '経費科目に紐づく税区分の名前' }),
  description: t.Union([
    t.String({
      example: '電車、バス、飛行機などの交通費',
      description: '経費科目の説明。未設定の場合はnull',
    }),
    t.Null(),
  ]),
  line_description: t.Union([
    t.String({
      example: '移動区間',
      description:
        '内容の補足。経費申請の作成時に内容欄へ何を入力すべきかを申請者に案内する文言。未設定の場合はnull',
    }),
    t.Null(),
  ]),
  required_receipt: t.Boolean({
    example: true,
    description:
      '添付ファイルの必須/任意（true: 経費申請の作成時に領収書などのファイル添付が必須, false: ファイル添付は任意）',
  }),
  line_content_setting: t.Optional(
    t.UnionEnum(['optional', 'required', 'disable'], {
      example: 'required',
      description:
        '内容の入力設定（optional: 経費申請の作成時に内容欄の入力が任意, required: 内容欄の入力が必須, disable: 内容欄を表示しない）',
      default: undefined,
    }),
  ),
  custom_form_parts: t.Optional(
    t.Array(ExpenseApplicationLineTemplateCustomFormPartSchema, {
      description:
        'カスタム申請項目。表示順に並びます。定義はリクエストと共通で、取得した内容をそのまま作成・更新へ送り返せます',
    }),
  ),
  amount_calculation_setting: t.Optional(
    ExpenseApplicationLineTemplateAmountCalculationSettingSchema,
  ),
})

export const ExpenseApplicationLineTemplateResponseSchema = t.Object({
  expense_application_line_template: ExpenseApplicationLineTemplateSchema,
})

export const ExpenseApplicationLineTemplateAmountCalculationSettingNoneSchema = t.Object(
  { method: t.Literal('none', { example: 'none', description: '金額設定 (none: 金額設定なし)' }) },
  {
    additionalProperties: false,
    description: '金額設定なし。申請者が経費申請の作成時に金額を入力します',
  },
)

export const ExpenseApplicationLineTemplateAmountCalculationSettingFixedSchema = t.Object(
  {
    method: t.Literal('fixed', { example: 'fixed', description: '金額設定 (fixed: 固定金額)' }),
    fixed_amount: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1200,
      description: '固定金額 (1以上の整数)',
    }),
  },
  {
    additionalProperties: false,
    description: '固定金額。経費申請の作成時にfixed_amountの金額が自動で入ります',
  },
)

export const ExpenseApplicationLineTemplateAmountCalculationSettingFormulaSchema = t.Object(
  {
    method: t.Literal('formula', {
      example: 'formula',
      description: '金額設定 (formula: 計算式から算出)',
    }),
    rounding: t.UnionEnum(['omit', 'round_up', 'round'], {
      example: 'round',
      description:
        '計算結果の端数処理 (omit: 切り捨て, round_up: 切り上げ, round: 四捨五入)。申請フォーム設定のauto_calculation_amount_fractionと同じ語彙です',
      default: undefined,
    }),
    rules: t.Array(
      t.Object(
        {
          condition: t.Union(
            [
              t.Object(
                {
                  type: t.Literal('applicant_position', {
                    example: 'applicant_position',
                    description: '条件の種類 (applicant_position: 申請者の役職による条件)',
                  }),
                  match: t.UnionEnum(['any_of', 'none_of'], {
                    example: 'any_of',
                    description:
                      '役職の比較方法 (any_of: いずれかに一致, none_of: いずれにも一致しない)',
                    default: undefined,
                  }),
                  position_ids: t.Array(
                    t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
                    {
                      minItems: 1,
                      example: [3, 7],
                      description:
                        '条件に使用する役職IDの配列 (1件以上)。役職IDは人事労務の役職から取得します',
                    },
                  ),
                },
                { additionalProperties: false, description: '申請者の役職による条件' },
              ),
              t.Object(
                {
                  type: t.Literal('unsupported', {
                    example: 'unsupported',
                    description: '条件の種類 (unsupported: 本APIで表現できない条件)',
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
          formula: t.String({
            minLength: 1,
            maxLength: 65535,
            example: '{transport}*{travel_days}*2',
            description:
              '条件に一致した場合の金額計算式。次の文法 (EBNF) で表記します。\n<pre>\nformula  = expr ;\nexpr     = term { ( "+" | "-" ) term } ;\nterm     = factor { ( "*" | "/" ) factor } ;\nfactor   = number | variable | "(" expr ")" ;\nvariable = "{" key "}" ;             key はカスタム申請項目の key\nnumber   = digit+ [ "." digit{1,3} ] ;  整数部10桁まで、負数は不可\n</pre>\n四則演算・括弧・符号なし数値・{key} 以外は指定できません。トークンの間の空白は無視し、レスポンスでは空白を除いた式を返します。\n参照できるカスタム申請項目と評価値は次のとおりです。\n- number: 入力された数値\n- pulldown: 選択された選択肢のcalculation_value (calculation_valueがnullの選択肢を持つ項目は参照できません)\n- date_range: 開始日から終了日までの日数\n- それ以外のtypeの項目は参照できません\n評価結果はroundingの指定で整数円に丸めます。\n式が文法に合わない場合は400エラーになり、エラーメッセージにエラーコード・原因のトークン・位置 (先頭を0とした文字位置) を含めます。\n除数が{key}を含まず定数として0になる式 ({amount}/0、{amount}/(1-1) など) も、同じ形式の400エラー (エラーコード division_by_zero、位置は該当する「/」) になります。除数に{key}を含む式は保存でき、申請時に0で割ることになった場合は経費申請の作成・更新が400エラーになります。',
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
    default_formula: t.Union([
      t.String({
        minLength: 1,
        maxLength: 65535,
        example: '{transport}*{travel_days}',
        description:
          'どのルールにも一致しない場合に適用する金額計算式。ルールを持たない場合はこの式で金額を算出します。\n式の文法は rules[].formula と同じです。既定の式を持たない場合はnull',
      }),
      t.Null(),
    ]),
  },
  {
    additionalProperties: false,
    description:
      '計算式から算出。rulesを先頭から評価し、条件に一致した最初のルールの計算式で金額を算出します。どのルールにも一致しない場合はdefault_formulaを適用します',
  },
)

export const ExpenseApplicationLineTemplateAmountCalculationRuleSchema = t.Object(
  {
    condition: t.Union(
      [
        t.Object(
          {
            type: t.Literal('applicant_position', {
              example: 'applicant_position',
              description: '条件の種類 (applicant_position: 申請者の役職による条件)',
            }),
            match: t.UnionEnum(['any_of', 'none_of'], {
              example: 'any_of',
              description: '役職の比較方法 (any_of: いずれかに一致, none_of: いずれにも一致しない)',
              default: undefined,
            }),
            position_ids: t.Array(
              t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
              {
                minItems: 1,
                example: [3, 7],
                description:
                  '条件に使用する役職IDの配列 (1件以上)。役職IDは人事労務の役職から取得します',
              },
            ),
          },
          { additionalProperties: false, description: '申請者の役職による条件' },
        ),
        t.Object(
          {
            type: t.Literal('unsupported', {
              example: 'unsupported',
              description: '条件の種類 (unsupported: 本APIで表現できない条件)',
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
    formula: t.String({
      minLength: 1,
      maxLength: 65535,
      example: '{transport}*{travel_days}*2',
      description:
        '条件に一致した場合の金額計算式。次の文法 (EBNF) で表記します。\n<pre>\nformula  = expr ;\nexpr     = term { ( "+" | "-" ) term } ;\nterm     = factor { ( "*" | "/" ) factor } ;\nfactor   = number | variable | "(" expr ")" ;\nvariable = "{" key "}" ;             key はカスタム申請項目の key\nnumber   = digit+ [ "." digit{1,3} ] ;  整数部10桁まで、負数は不可\n</pre>\n四則演算・括弧・符号なし数値・{key} 以外は指定できません。トークンの間の空白は無視し、レスポンスでは空白を除いた式を返します。\n参照できるカスタム申請項目と評価値は次のとおりです。\n- number: 入力された数値\n- pulldown: 選択された選択肢のcalculation_value (calculation_valueがnullの選択肢を持つ項目は参照できません)\n- date_range: 開始日から終了日までの日数\n- それ以外のtypeの項目は参照できません\n評価結果はroundingの指定で整数円に丸めます。\n式が文法に合わない場合は400エラーになり、エラーメッセージにエラーコード・原因のトークン・位置 (先頭を0とした文字位置) を含めます。\n除数が{key}を含まず定数として0になる式 ({amount}/0、{amount}/(1-1) など) も、同じ形式の400エラー (エラーコード division_by_zero、位置は該当する「/」) になります。除数に{key}を含む式は保存でき、申請時に0で割ることになった場合は経費申請の作成・更新が400エラーになります。',
    }),
  },
  { additionalProperties: false, description: '条件付きの金額計算ルール' },
)

export const ExpenseApplicationLineTemplateApplicantPositionConditionSchema = t.Object(
  {
    type: t.Literal('applicant_position', {
      example: 'applicant_position',
      description: '条件の種類 (applicant_position: 申請者の役職による条件)',
    }),
    match: t.UnionEnum(['any_of', 'none_of'], {
      example: 'any_of',
      description: '役職の比較方法 (any_of: いずれかに一致, none_of: いずれにも一致しない)',
      default: undefined,
    }),
    position_ids: t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }), {
      minItems: 1,
      example: [3, 7],
      description: '条件に使用する役職IDの配列 (1件以上)。役職IDは人事労務の役職から取得します',
    }),
  },
  { additionalProperties: false, description: '申請者の役職による条件' },
)

export const ExpenseApplicationLineTemplateUnsupportedConditionSchema = t.Object(
  {
    type: t.Literal('unsupported', {
      example: 'unsupported',
      description: '条件の種類 (unsupported: 本APIで表現できない条件)',
    }),
  },
  {
    additionalProperties: false,
    description: '本APIで表現できない条件。レスポンス専用で、リクエストには指定できません',
  },
)

export const PaymentRequestResponseSchema = t.Object({
  payment_request: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '支払依頼ID',
    }),
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    title: t.String({ example: '仕入代金支払い', description: '申請タイトル' }),
    application_date: t.String({ example: '2019-12-17', description: '申請日 (yyyy-mm-dd)' }),
    description: t.String({
      example: '◯◯連携先ID: cx12345',
      description: '備考。未入力の場合は空文字列になります。',
    }),
    total_amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 30000,
      description:
        '合計金額（円、税込）\n通常取引行 (deal_line) の合計金額から控除・マイナス行 (negative_line) と源泉所得税行 (withholding_tax) の合計金額を差し引いた値です。',
    }),
    status: t.UnionEnum(['draft', 'in_progress', 'approved', 'rejected', 'feedback'], {
      example: 'draft',
      description:
        '申請ステータス\n* `draft` - 下書き\n* `in_progress` - 申請中\n* `approved` - 承認済\n* `rejected` - 却下\n* `feedback` - 差戻し',
      default: undefined,
    }),
    payment_request_lines: t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '支払依頼の項目行ID',
        }),
        line_type: t.UnionEnum(['deal_line', 'negative_line', 'withholding_tax'], {
          example: 'deal_line',
          description:
            '行の種類\n* `deal_line` - 支払依頼の通常取引行\n* `negative_line` - 支払依頼の控除・マイナス行\n* `withholding_tax` - 源泉所得税行',
          default: undefined,
        }),
        description: t.String({ example: '原稿料', description: '内容' }),
        amount: t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 99999999999,
          example: 30000,
          description: '金額',
        }),
        account_item_id: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '勘定科目ID',
          }),
          t.Null(),
        ]),
        tax_code: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 2147483647,
            example: 1,
            description: '税区分コード',
          }),
          t.Null(),
        ]),
        item_id: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '品目ID',
          }),
          t.Null(),
        ]),
        section_id: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '部門ID',
          }),
          t.Null(),
        ]),
        tag_ids: t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }), {
          example: [1, 2, 3],
          description: 'メモタグID',
        }),
        segment_1_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'セグメント１タグID',
            }),
            t.Null(),
          ]),
        ),
        segment_2_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'セグメント２タグID',
            }),
            t.Null(),
          ]),
        ),
        segment_3_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'セグメント３タグID',
            }),
            t.Null(),
          ]),
        ),
      }),
      { description: '支払依頼の項目行一覧（配列）' },
    ),
    deal_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '取引ID\n申請ステータス (status) が `approved` (承認済) で、支払依頼から作成された取引が存在する場合のみ値が入ります。\nそれ以外の場合は null になります。',
      }),
      t.Null(),
    ]),
    deal_status: t.Union([
      t.UnionEnum(['settled', 'unsettled'], {
        example: 'settled',
        description:
          '取引ステータス\n* `settled` - 支払済み\n* `unsettled` - 支払待ち\n\n申請ステータス (status) が `approved` (承認済) で、支払依頼から作成された取引が存在する場合のみ値が入ります。\nそれ以外の場合は null になります。',
        default: undefined,
      }),
      t.Null(),
    ]),
    applicant_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '申請者のユーザーID（`/api/1/users` のレスポンス id と同じ値）',
    }),
    approvers: t.Array(
      t.Object({
        step_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '承認ステップID',
        }),
        user_id: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description:
              '承認者のユーザーID\n下記の場合はnullになります。\n<ul>\n  <li>resource_type:selected_userの場合で承認者未指定時</li>\n  <li>resource_type:or_positionで前stepで部門未指定の場合</li>\n</ul>',
          }),
          t.Null(),
        ]),
        status: t.UnionEnum(['initial', 'approved', 'rejected', 'feedback'], {
          example: 'initial',
          description:
            '承認者の承認状態\n* `initial` - 初期状態\n* `approved` - 承認済\n* `rejected` - 却下\n* `feedback` - 差戻し',
          default: undefined,
        }),
        is_force_action: t.Boolean({
          example: true,
          description:
            '特権承認済みかどうか（true の場合、特権承認によって承認されたことを示します）',
        }),
        resource_type: t.UnionEnum(
          [
            'predefined_user',
            'selected_user',
            'unspecified',
            'and_resource',
            'or_resource',
            'and_position',
            'or_position',
          ],
          {
            example: 'predefined_user',
            description:
              '承認ステップの承認方法\n* `predefined_user` - メンバー指定 (1人)\n* `selected_user` - 申請時にメンバー指定\n* `unspecified` - 指定なし\n* `and_resource` - メンバー指定 (複数、全員の承認)\n* `or_resource` - メンバー指定 (複数、1人の承認)\n* `and_position` - 役職指定 (複数、全員の承認)\n* `or_position` - 役職指定 (複数、1人の承認)',
            default: undefined,
          },
        ),
      }),
      {
        description:
          '承認者（配列）\n  承認ステップのresource_typeがunspecified (指定なし)の場合はapproversはレスポンスに含まれません。\n  しかし、resource_typeがunspecifiedの承認ステップにおいて誰かが承認・却下・差し戻しのいずれかのアクションを取った後は、\n  approversはレスポンスに含まれるようになります。\n  その場合approversにはアクションを行ったステップのIDとアクションを行ったユーザーのIDが含まれます。',
      },
    ),
    application_number: t.String({
      example: '2',
      description: '申請No.（事業所内で申請単位に自動採番される番号）',
    }),
    approval_flow_route_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '申請経路ID（`/api/1/approval_flow_routes` のレスポンス id と同じ値）',
    }),
    comments: t.Array(
      t.Object({
        comment: t.String({ example: '訂正をお願いします。', description: 'コメント内容' }),
        user_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'ユーザーID',
        }),
        posted_at: t.String({
          example: '2019-12-17T18:30:24+09:00',
          description: 'コメント日時(ISO8601形式)',
        }),
      }),
      { description: '支払依頼のコメント一覧（配列）。コメントが登録された順に並びます。' },
    ),
    approval_flow_logs: t.Array(
      t.Object({
        action: t.UnionEnum(['apply', 'approve', 'force_approve', 'cancel', 'reject', 'feedback'], {
          example: 'approve',
          description:
            '操作\n* `apply` - 申請\n* `approve` - 承認\n* `force_approve` - 特権承認\n* `cancel` - 取消\n* `reject` - 却下\n* `feedback` - 差戻し',
          default: undefined,
        }),
        user_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'ユーザーID',
        }),
        updated_at: t.String({
          example: '2019-12-17T18:30:24+09:00',
          description: '更新日時(ISO8601形式)',
        }),
      }),
      { description: '支払依頼の承認履歴（配列）。承認操作が行われた順に並びます。' },
    ),
    current_step_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '現在の承認ステップID（承認操作 API `POST /api/1/payment_requests/{id}/actions` の target_step_id に指定します）\n下書き・差戻し状態の場合は null になります。',
      }),
      t.Null(),
    ]),
    current_round: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 2147483647,
      example: 1,
      description:
        '現在の round（承認操作 API `POST /api/1/payment_requests/{id}/actions` の target_round に指定します）\n差戻し等により申請が step の最初からやり直しになると round の値が増えます。',
    }),
    parent_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 2,
          description:
            '親申請ID。\n各種申請または購買申請が使用可能なプランの事業所でのみレスポンスに含まれる（キー自体が存在しない場合がある）。\n関連付けが解除されている場合や親申請が未設定の場合は null。',
        }),
        t.Null(),
      ]),
    ),
    parent_type: t.Optional(
      t.Union([
        t.UnionEnum(['ApprovalRequest', 'PurchaseRequest'], {
          example: 'ApprovalRequest',
          description:
            '親申請の種別。parent_id とペアで返却される。\n* `ApprovalRequest` - 各種申請\n* `PurchaseRequest` - 購買申請\n\n各種申請または購買申請が使用可能なプランの事業所でのみレスポンスに含まれる（キー自体が存在しない場合がある）。\n関連付けが解除されている場合や親申請が未設定の場合は null。',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    document_code: t.String({
      example: '2',
      description: '請求書番号。未設定の場合は空文字列になります。',
    }),
    receipt_ids: t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }), {
      example: [1, 2, 3],
      description:
        'ファイルボックス（証憑ファイル）ID の配列\n添付されているファイルボックスの ID を返します。添付が無い場合は空配列になります。',
    }),
    issue_date: t.String({ example: '2019-12-17', description: '発生日 (yyyy-mm-dd)' }),
    payment_date: t.Union([
      t.String({
        example: '2019-12-17',
        description: '支払期限 (yyyy-mm-dd)。指定されていない場合は null になります。',
      }),
      t.Null(),
    ]),
    payment_method: t.UnionEnum(
      ['none', 'domestic_bank_transfer', 'abroad_bank_transfer', 'account_transfer', 'credit_card'],
      {
        example: 'none',
        description:
          '支払方法\n* `none` - 指定なし\n* `domestic_bank_transfer` - 国内振込\n* `abroad_bank_transfer` - 国外振込\n* `account_transfer` - 口座振替\n* `credit_card` - クレジットカード',
        default: undefined,
      },
    ),
    partner_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 201,
        description: '取引先ID（取引先が指定されていない支払依頼の場合は null になります）',
      }),
      t.Null(),
    ]),
    partner_code: t.Optional(
      t.Union([
        t.String({
          example: 'code001',
          description:
            '取引先コード\n取引先コードが設定されていない場合、および事業所が取引先コードを利用していない場合は null になります。',
        }),
        t.Null(),
      ]),
    ),
    partner_name: t.Union([
      t.String({
        example: 'freee',
        description: '取引先名（取引先が指定されていない支払依頼の場合は null になります）',
      }),
      t.Null(),
    ]),
    bank_name: t.String({
      example: 'freee銀行',
      description:
        '銀行名。支払先の取引先が指定されている場合は取引先の振込先口座から引用されます。未設定の場合は空文字列になります。',
    }),
    bank_name_kana: t.String({
      example: 'フリーギンコウ',
      description:
        '銀行名（カナ）。支払先の取引先が指定されている場合は取引先の振込先口座から引用されます。未設定の場合は空文字列になります。',
    }),
    bank_code: t.String({
      example: '0001',
      description:
        '銀行コード。支払先の取引先が指定されている場合は取引先の振込先口座から引用されます。未設定の場合は空文字列になります。',
    }),
    branch_name: t.String({
      example: '銀座支店',
      description:
        '支店名。支払先の取引先が指定されている場合は取引先の振込先口座から引用されます。未設定の場合は空文字列になります。',
    }),
    branch_kana: t.String({
      example: 'ギンザシテン',
      description:
        '支店名（カナ）。支払先の取引先が指定されている場合は取引先の振込先口座から引用されます。未設定の場合は空文字列になります。',
    }),
    branch_code: t.String({
      example: '101',
      description:
        '支店番号。支払先の取引先が指定されている場合は取引先の振込先口座から引用されます。未設定の場合は空文字列になります。',
    }),
    account_type: t.Union([
      t.UnionEnum(['ordinary', 'checking', 'earmarked', 'savings', 'other'], {
        example: 'ordinary',
        description:
          '口座種別\n* `ordinary` - 普通\n* `checking` - 当座\n* `earmarked` - 納税準備預金\n* `savings` - 貯蓄\n* `other` - その他',
        default: undefined,
      }),
      t.Null(),
    ]),
    account_number: t.String({
      example: '1010101',
      description:
        '口座番号。支払先の取引先が指定されている場合は取引先の振込先口座から引用されます。未設定の場合は空文字列になります。',
    }),
    account_name: t.String({
      example: 'フリータロウ',
      description:
        '受取人名（カナ）。支払先の取引先が指定されている場合は取引先の振込先口座から引用されます。未設定の場合は空文字列になります。',
    }),
    qualified_invoice_status: t.Optional(
      t.UnionEnum(['qualified', 'not_qualified', 'unspecified'], {
        example: 'qualified',
        description:
          '適格請求書発行事業者の区分\n* `qualified` - 該当する\n* `not_qualified` - 該当しない\n* `unspecified` - 未選択\n\n支払依頼をインボイス要件をみたす申請として扱うかどうかを表します。',
        default: undefined,
      }),
    ),
  }),
})

export const PaymentRequestsIndexResponseSchema = t.Object({
  payment_requests: t.Array(
    t.Object({
      id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '支払依頼ID',
      }),
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID',
      }),
      title: t.String({ example: '仕入代金支払い', description: '申請タイトル' }),
      application_date: t.String({ example: '2019-12-17', description: '申請日 (yyyy-mm-dd)' }),
      total_amount: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 30000,
        description:
          '合計金額（円、税込）\n通常取引行 (deal_line) の合計金額から控除・マイナス行 (negative_line) と源泉所得税行 (withholding_tax) の合計金額を差し引いた値です。',
      }),
      status: t.UnionEnum(['draft', 'in_progress', 'approved', 'rejected', 'feedback'], {
        example: 'draft',
        description:
          '申請ステータス\n* `draft` - 下書き\n* `in_progress` - 申請中\n* `approved` - 承認済\n* `rejected` - 却下\n* `feedback` - 差戻し',
        default: undefined,
      }),
      deal_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description:
              '取引ID\n申請ステータス (status) が `approved` (承認済) で、支払依頼から作成された取引が存在する場合のみ値が入ります。\nそれ以外の場合は null になります。',
          }),
          t.Null(),
        ]),
      ),
      deal_status: t.Optional(
        t.Union([
          t.UnionEnum(['settled', 'unsettled'], {
            example: 'settled',
            description:
              '取引ステータス\n* `settled` - 支払済み\n* `unsettled` - 支払待ち\n\n申請ステータス (status) が `approved` (承認済) で、支払依頼から作成された取引が存在する場合のみ値が入ります。\nそれ以外の場合は null になります。',
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
      applicant_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '申請者のユーザーID（`/api/1/users` のレスポンス id と同じ値）',
      }),
      approvers: t.Array(
        t.Object({
          step_id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '承認ステップID',
          }),
          user_id: t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description:
                '承認者のユーザーID\n下記の場合はnullになります。\n<ul>\n  <li>resource_type:selected_userの場合で承認者未指定時</li>\n  <li>resource_type:or_positionで前stepで部門未指定の場合</li>\n</ul>',
            }),
            t.Null(),
          ]),
          status: t.UnionEnum(['initial', 'approved', 'rejected', 'feedback'], {
            example: 'initial',
            description:
              '承認者の承認状態\n* `initial` - 初期状態\n* `approved` - 承認済\n* `rejected` - 却下\n* `feedback` - 差戻し',
            default: undefined,
          }),
          is_force_action: t.Boolean({
            example: true,
            description:
              '特権承認済みかどうか（true の場合、特権承認によって承認されたことを示します）',
          }),
          resource_type: t.UnionEnum(
            [
              'predefined_user',
              'selected_user',
              'unspecified',
              'and_resource',
              'or_resource',
              'and_position',
              'or_position',
            ],
            {
              example: 'predefined_user',
              description:
                '承認ステップの承認方法\n* `predefined_user` - メンバー指定 (1人)\n* `selected_user` - 申請時にメンバー指定\n* `unspecified` - 指定なし\n* `and_resource` - メンバー指定 (複数、全員の承認)\n* `or_resource` - メンバー指定 (複数、1人の承認)\n* `and_position` - 役職指定 (複数、全員の承認)\n* `or_position` - 役職指定 (複数、1人の承認)',
              default: undefined,
            },
          ),
        }),
        {
          description:
            '承認者（配列）\n  承認ステップのresource_typeがunspecified (指定なし)の場合はapproversはレスポンスに含まれません。\n  しかし、resource_typeがunspecifiedの承認ステップにおいて誰かが承認・却下・差し戻しのいずれかのアクションを取った後は、\n  approversはレスポンスに含まれるようになります。\n  その場合approversにはアクションを行ったステップのIDとアクションを行ったユーザーのIDが含まれます。',
        },
      ),
      application_number: t.String({
        example: '2',
        description: '申請No.（事業所内で申請単位に自動採番される番号）',
      }),
      current_step_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '現在の承認ステップID（承認操作 API `POST /api/1/payment_requests/{id}/actions` の target_step_id に指定します）\n下書き・差戻し状態の場合は null になります。',
        }),
        t.Null(),
      ]),
      current_round: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 2147483647,
        example: 1,
        description:
          '現在の round（承認操作 API `POST /api/1/payment_requests/{id}/actions` の target_round に指定します）\n差戻し等により申請が step の最初からやり直しになると round の値が増えます。',
      }),
      document_code: t.String({
        example: '2',
        description: '請求書番号。未設定の場合は空文字列になります。',
      }),
      issue_date: t.String({ example: '2019-12-17', description: '発生日 (yyyy-mm-dd)' }),
      payment_date: t.Union([
        t.String({
          example: '2019-12-17',
          description: '支払期限 (yyyy-mm-dd)。指定されていない場合は null になります。',
        }),
        t.Null(),
      ]),
      payment_method: t.UnionEnum(
        [
          'none',
          'domestic_bank_transfer',
          'abroad_bank_transfer',
          'account_transfer',
          'credit_card',
        ],
        {
          example: 'none',
          description:
            '支払方法\n* `none` - 指定なし\n* `domestic_bank_transfer` - 国内振込\n* `abroad_bank_transfer` - 国外振込\n* `account_transfer` - 口座振替\n* `credit_card` - クレジットカード',
          default: undefined,
        },
      ),
      partner_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 201,
          description: '取引先ID（取引先が指定されていない支払依頼の場合は null になります）',
        }),
        t.Null(),
      ]),
      partner_code: t.Union([
        t.String({
          example: 'code001',
          description:
            '取引先コード\n取引先コードが設定されていない場合、および事業所が取引先コードを利用していない場合は null になります。',
        }),
        t.Null(),
      ]),
      partner_name: t.Union([
        t.String({
          example: 'freee',
          description: '取引先名（取引先が指定されていない支払依頼の場合は null になります）',
        }),
        t.Null(),
      ]),
      qualified_invoice_status: t.Optional(
        t.UnionEnum(['qualified', 'not_qualified', 'unspecified'], {
          example: 'qualified',
          description:
            '適格請求書発行事業者の区分\n* `qualified` - 該当する\n* `not_qualified` - 該当しない\n* `unspecified` - 未選択\n\n支払依頼をインボイス要件をみたす申請として扱うかどうかを表します。',
          default: undefined,
        }),
      ),
      input_mode: t.Optional(
        t.UnionEnum(['inclusive', 'exclusive'], {
          example: 'inclusive',
          description:
            '内税/外税の区分\n* `inclusive` - 内税\n* `exclusive` - 外税\n\n外税の支払依頼は他のエンドポイント（`GET /api/1/payment_requests/{id}` / `PUT` / `DELETE`）で利用できないため、Web 画面からご確認ください。',
          default: undefined,
        }),
      ),
    }),
    {
      description:
        '支払依頼の一覧。詳細フィールド（description / payment_request_lines / approval_flow_route_id / comments / approval_flow_logs / receipt_ids / 振込先口座情報）は含まれません。詳細は `/api/1/payment_requests/{id}` で取得してください。',
    },
  ),
})

export const PaymentRequestActionCreateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  approval_action: t.UnionEnum(
    ['approve', 'force_approve', 'cancel', 'reject', 'feedback', 'force_feedback'],
    {
      example: 'approve',
      description:
        '承認操作\n* `approve` - 承認する\n* `force_approve` - 特権承認する\n* `cancel` - 申請を取り消す\n* `reject` - 却下する\n* `feedback` - 申請者へ差し戻す\n* `force_feedback` - 承認済み・却下済みを取り消す\n\n承認操作は申請ステータスが `in_progress` (申請中) / `approved` (承認済) / `rejected` (却下) のもののみが対象です。',
      default: undefined,
    },
  ),
  target_step_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description:
      '対象承認ステップID。支払依頼の取得API (`GET /api/1/payment_requests/{id}`) のレスポンス current_step_id を送信してください。',
  }),
  target_round: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description:
      '対象 round。支払依頼の取得API (`GET /api/1/payment_requests/{id}`) のレスポンス current_round を送信してください。\n差し戻し等により申請が step の最初からやり直しになると round の値が増えます。',
  }),
  next_approver_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '次ステップの承認者のユーザーID\n次の承認ステップが「申請時にメンバー指定」(resource_type: `selected_user`) の場合に、承認させるユーザーを指定してください。\n該当しない場合は null を指定するか省略できます。',
      }),
      t.Null(),
    ]),
  ),
  next_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '次ステップの承認部門ID<br>\n次の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
      }),
      t.Null(),
    ]),
  ),
})

export const ApprovalRequestCreateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  application_date: t.Optional(
    t.String({
      example: '2019-12-17',
      description: '申請日 (yyyy-mm-dd)<br>\n指定しない場合は当日の日付が登録されます。\n',
    }),
  ),
  approval_flow_route_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '申請経路ID',
  }),
  form_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '申請フォームID',
  }),
  approver_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '承認者のユーザーID',
    }),
  ),
  applicant_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
      }),
      t.Null(),
    ]),
  ),
  approval_flow_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
      }),
      t.Null(),
    ]),
  ),
  draft: t.Boolean({
    example: true,
    description:
      '各種申請のステータス<br>\nfalseを指定した時は申請中（in_progress）で各種申請を作成します。<br>\ntrueを指定した時は下書き（draft）で各種申請を作成します。\n',
  }),
  parent_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 2,
      description: '親申請ID(既存各種申請IDのみ指定可能です。)',
    }),
  ),
  request_items: t.Array(
    t.Object({
      id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '項目ID',
        }),
      ),
      type: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description:
              '項目タイプ(title: 申請タイトル, single_line: 自由記述形式 1行, multi_line: 自由記述形式 複数行, select: プルダウン, checkbox: 複数選択, date: 日付, amount: 金額, receipt: 添付ファイル, section: 部門ID, partner: 取引先ID)',
            default: undefined,
          },
        ),
      ),
      value: t.Optional(t.String({ example: '申請理由', description: '項目の値' })),
    }),
  ),
})

export const ApprovalRequestUpdateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  application_date: t.Optional(
    t.String({
      example: '2019-12-17',
      description: '申請日 (yyyy-mm-dd)<br>\n指定しない場合は当日の日付が登録されます。\n',
    }),
  ),
  approval_flow_route_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '申請経路ID',
  }),
  approver_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '承認者のユーザーID',
    }),
  ),
  applicant_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '申請者の所属部門ID<br>\n「部門役職」の承認ステップを含む申請経路で、申請者がどの所属部門として申請するかを指定します。<br>\n<ul>\n  <li>申請者が複数の部門に所属している場合は必須です。省略すると400エラーになります。</li>\n  <li>申請者の所属部門が1つだけの場合は、省略するとその部門が採用されます。</li>\n</ul>\n',
      }),
      t.Null(),
    ]),
  ),
  approval_flow_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '申請経路の承認部門ID<br>\n1段階目の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
      }),
      t.Null(),
    ]),
  ),
  draft: t.Boolean({
    example: true,
    description:
      '各種申請のステータス<br>\nfalseを指定した時は申請中（in_progress）で各種申請を更新します。<br>\ntrueを指定した時は下書き（draft）で各種申請を更新します。\n',
  }),
  request_items: t.Array(
    t.Object({
      id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '項目ID',
        }),
      ),
      type: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description:
              '項目タイプ(title: 申請タイトル, single_line: 自由記述形式 1行, multi_line: 自由記述形式 複数行, select: プルダウン, checkbox: 複数選択, date: 日付, amount: 金額, receipt: 添付ファイル, section: 部門ID, partner: 取引先ID)',
            default: undefined,
          },
        ),
      ),
      value: t.Optional(t.String({ example: '申請理由', description: '項目の値' })),
    }),
  ),
})

export const ApprovalRequestActionCreateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  approval_action: t.UnionEnum(
    ['approve', 'force_approve', 'cancel', 'reject', 'feedback', 'force_feedback'],
    {
      example: 'approve',
      description:
        '操作(approve: 承認する、force_approve: 特権承認する、cancel: 申請を取り消す、reject: 却下する、feedback: 申請者へ差し戻す、force_feedback: 承認済み・却下済みを取り消す)',
      default: undefined,
    },
  ),
  target_step_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description:
      '対象承認ステップID 各種申請の取得APIレスポンス.current_step_idを送信してください。',
  }),
  target_round: t.Integer({
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description:
      '対象round。差し戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。各種申請の取得APIレスポンス.current_roundを送信してください。',
  }),
  next_approver_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '次ステップの承認者のユーザーID',
      }),
      t.Null(),
    ]),
  ),
  next_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '次ステップの承認部門ID<br>\n次の承認ステップが部門選択型の場合に、承認させる部門を指定してください。\n',
      }),
      t.Null(),
    ]),
  ),
})

export const RenewCreateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  update_date: t.String({ example: '2019-12-17', description: '更新日 (yyyy-mm-dd)' }),
  renew_target_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description:
      '+更新対象行ID (details(取引の明細行), accruals(債権債務行), renewsのdetails(+更新の明細行)のIDを指定) ',
  }),
  details: t.Array(
    t.Object({
      account_item_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '勘定科目ID',
      }),
      tax_code: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 2147483647,
        example: 1,
        description: '税区分コード',
      }),
      amount: t.Integer({
        format: 'int64',
        minimum: -9223372036854776000,
        maximum: 9223372036854776000,
        example: 1080,
        description:
          '取引金額（円・税込で指定してください）<br>\nマイナスの値を指定した場合、控除・マイナス行として登録されます。<br>\n上記以外の値を指定した場合、通常行として登録されます。\n',
      }),
      vat: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: -9223372036854776000,
          maximum: 9223372036854776000,
          example: 80,
          description: '消費税額（円。指定しない場合は自動で計算されます）',
        }),
      ),
      item_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '品目ID',
        }),
      ),
      section_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '部門ID',
        }),
      ),
      partner_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            example: 1,
            description: '取引先ID',
          }),
          t.Null(),
        ]),
      ),
      tag_ids: t.Optional(
        t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }), {
          example: [1, 2, 3],
          description: 'メモタグID',
        }),
      ),
      segment_1_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'セグメント１タグID',
        }),
      ),
      segment_2_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'セグメント２タグID',
        }),
      ),
      segment_3_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'セグメント３タグID',
        }),
      ),
      description: t.Optional(t.String({ example: '備考', description: '備考' })),
    }),
    { description: '+更新の明細行' },
  ),
})

export const RenewUpdateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  update_date: t.String({ example: '2019-12-17', description: '更新日 (yyyy-mm-dd)' }),
  details: t.Array(
    t.Object({
      account_item_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '勘定科目ID',
      }),
      tax_code: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 2147483647,
        example: 1,
        description: '税区分コード',
      }),
      amount: t.Integer({
        format: 'int64',
        minimum: -9223372036854776000,
        maximum: 9223372036854776000,
        example: 1080,
        description:
          '取引金額（円・税込で指定してください）<br>\nマイナスの値を指定した場合、控除・マイナス行として登録されます。<br>\n上記以外の値を指定した場合、通常行として登録されます。\n',
      }),
      vat: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: -9223372036854776000,
          maximum: 9223372036854776000,
          example: 80,
          description: '消費税額（円。指定しない場合は自動で計算されます）',
        }),
      ),
      item_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '品目ID',
        }),
      ),
      section_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '部門ID',
        }),
      ),
      partner_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            example: 1,
            description: '取引先ID',
          }),
          t.Null(),
        ]),
      ),
      tag_ids: t.Optional(
        t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }), {
          example: [1, 2, 3],
          description: 'メモタグID',
        }),
      ),
      segment_1_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'セグメント１タグID',
        }),
      ),
      segment_2_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'セグメント２タグID',
        }),
      ),
      segment_3_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'セグメント３タグID',
        }),
      ),
      description: t.Optional(t.String({ example: '備考', description: '備考' })),
    }),
    { description: '+更新の明細行' },
  ),
})

export const ExpenseApplicationLineTemplateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  name: t.String({ maxLength: 1000, example: '交通費', description: '経費科目名 (1000文字以内)' }),
  account_item_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description:
      '経費科目に紐付ける勘定科目のID。指定した事業所に存在する勘定科目のIDのみ指定可能です（存在しない場合は400エラー）。勘定科目IDは /account_items のAPIから取得可能です。',
  }),
  item_id: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        '経費科目に紐付ける品目のID。指定した事業所に存在する品目のIDのみ指定可能です（存在しない場合は400エラー）。勘定科目と品目の紐付けが設定されている事業所では、指定した勘定科目に紐付く品目のみ指定可能です。品目IDは /items のAPIから取得可能です。なお、レスポンスに品目IDは含まれません。',
    }),
  ),
  tax_code: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 2147483647,
    example: 1,
    description:
      '経費科目に紐付ける税区分コード（税区分のdisplay_categoryがtax_5: 5%表示の税区分, tax_r8: 軽減税率8%表示の税区分に該当するtax_codeのみ利用可能です。それ以外のtax_codeを指定した場合は400エラーになります。税区分のdisplay_categoryは /taxes/companies/{company_id}のAPIから取得可能です。）',
  }),
  description: t.Optional(
    t.String({
      maxLength: 1000,
      example: '電車、バス、飛行機などの交通費',
      description: '経費科目の説明 (1000文字以内)',
    }),
  ),
  line_description: t.Optional(
    t.String({
      maxLength: 1000,
      example: '移動区間',
      description:
        '内容の補足 (1000文字以内)。経費申請の作成時に内容欄へ何を入力すべきかを申請者に案内する文言',
    }),
  ),
  required_receipt: t.Optional(
    t.Boolean({
      example: true,
      description:
        '添付ファイルの必須/任意<br>\nfalseを指定した時は申請時の領収書の添付を任意とします。<br>\ntrueを指定した時は申請時の領収書の添付を必須とします。<br>\n未指定の時は申請時の領収書の添付を任意とします。',
    }),
  ),
  line_content_setting: t.Optional(
    t.UnionEnum(['optional', 'required', 'disable'], {
      example: 'required',
      description:
        '内容の入力設定（optional: 経費申請の作成時に内容欄の入力が任意, required: 内容欄の入力が必須, disable: 内容欄を表示しない）<br>\n作成時に未指定の場合はrequiredになります。<br>\n更新時に省略した場合は変更しません（他の基本項目と異なり全置換の対象外です）。',
      default: undefined,
    }),
  ),
  available_section_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }), {
      maxItems: 500,
      example: [1, 2],
      description:
        '利用可能な部門IDの配列。経費申請の部門が指定した部門のいずれかの場合に、この経費科目を選択できます（申請者の所属部門ではなく、経費申請で指定した部門で判定します）。<br>\navailable_user_idsと両方を設定した場合は、どちらかの設定に該当すれば選択できます。両方が空の場合は制限なしとなり、全従業員が選択できます。<br>\n空配列を指定すると部門による制限を解除します。更新時に省略した場合は変更しません。',
    }),
  ),
  available_user_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }), {
      maxItems: 500,
      example: [10, 11],
      description:
        '利用可能な事業所メンバー (ユーザー) IDの配列。経費申請の申請者が指定したメンバーのいずれかの場合に、経費申請の部門に関わらずこの経費科目を選択できます。<br>\navailable_section_idsと両方を設定した場合は、どちらかの設定に該当すれば選択できます。両方が空の場合は制限なしとなり、全従業員が選択できます。<br>\n空配列を指定するとメンバーによる制限を解除します。更新時に省略した場合は変更しません。',
    }),
  ),
  custom_form_parts: t.Optional(
    t.Array(ExpenseApplicationLineTemplateCustomFormPartSchema, {
      maxItems: 20,
      description:
        'カスタム申請項目 (20件以内)。配列の並び順が経費申請の作成時の表示順になります。定義はレスポンスと共通で、取得した内容をそのまま送り返せます。\n作成時はidを指定しても無視され、すべて新しい項目として作成されます。\n更新時は指定した内容でカスタム申請項目を全置換します。既存の項目を残す場合はidとkeyを、新しく追加する項目はidを省略してkeyを指定します。\n更新時に省略した場合は変更しません。空配列を指定した場合はカスタム申請項目をすべて削除します。',
    }),
  ),
  amount_calculation_setting: t.Optional(
    ExpenseApplicationLineTemplateAmountCalculationSettingSchema,
  ),
})

export const ExpenseApplicationCurrencySchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 123,
      description: '外貨ID',
    }),
    name: t.String({ example: '米ドル', description: '外貨名 (30文字以内)' }),
    code: t.String({ example: 'USD', description: '通貨コード (半角英大文字3文字)' }),
    description: t.Union([t.String({ example: '海外出張で頻用', description: '備考' }), t.Null()]),
    search_status: t.UnionEnum(['usable', 'unusable'], {
      example: 'usable',
      description: '利用状態 (usable: 利用可能, unusable: 利用不可)',
      default: undefined,
    }),
    updated_at: t.String({
      example: '2024-05-10T14:23:11+09:00',
      description: '更新日時 (ISO8601形式)',
    }),
  },
  { additionalProperties: false },
)

export const ExpenseApplicationCurrencyParamsSchema = t.Object(
  {
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    name: t.String({
      maxLength: 30,
      example: 'ベトナム・ドン',
      description: '外貨名 (30文字以内、前後の空白を除去した上で事業所内で重複不可)',
    }),
    code: t.String({
      pattern: '^[A-Z]{3}$',
      example: 'VND',
      description: '通貨コード (半角英大文字3文字)',
    }),
    search_status: t.UnionEnum(['usable', 'unusable'], {
      example: 'usable',
      description: '利用状態 (usable: 利用可能, unusable: 利用不可)',
      default: undefined,
    }),
    description: t.Optional(
      t.Union([t.String({ example: 'ハノイ支社経費用', description: '備考' }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const ExpenseApplicationCurrenciesIndexResponseSchema = t.Object(
  { data: t.Array(ExpenseApplicationCurrencySchema, { description: '外貨一覧' }) },
  { additionalProperties: false },
)

export const ExpenseApplicationFormSchema = t.Object(
  {
    section_setting: t.UnionEnum(['optional', 'required'], {
      example: 'optional',
      description: '部門の入力設定 (optional: 任意入力, required: 必須入力)',
      default: undefined,
    }),
    tag_setting: t.UnionEnum(['optional', 'required', 'disable'], {
      example: 'optional',
      description: 'メモタグの入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
      default: undefined,
    }),
    line_template_setting: t.UnionEnum(['optional', 'required', 'disable'], {
      example: 'optional',
      description:
        '経費科目の入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)。経費科目は `/api/1/expense_application_line_templates` で取得できます。',
      default: undefined,
    }),
    segment_1_tag_setting: t.UnionEnum(['optional', 'required', 'disable'], {
      example: 'optional',
      description:
        'セグメント1タグの入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
      default: undefined,
    }),
    segment_2_tag_setting: t.UnionEnum(['optional', 'required', 'disable'], {
      example: 'optional',
      description:
        'セグメント2タグの入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
      default: undefined,
    }),
    segment_3_tag_setting: t.UnionEnum(['optional', 'required', 'disable'], {
      example: 'optional',
      description:
        'セグメント3タグの入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
      default: undefined,
    }),
    description_setting: t.UnionEnum(['optional', 'required'], {
      example: 'optional',
      description: '備考の入力設定 (optional: 任意入力, required: 必須入力)',
      default: undefined,
    }),
    commuter_pass_deduction: t.UnionEnum(['disable', 'enable'], {
      example: 'disable',
      description: '定期券区間控除の利用設定 (disable: 利用しない, enable: 利用する)',
      default: undefined,
    }),
    default_flow_route_src_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 101,
        description:
          'デフォルトで選択する申請経路のID (未設定の場合は null)。申請経路一覧の取得API (`/api/1/approval_flow_routes`) のレスポンス id と同じ値です。',
      }),
      t.Null(),
    ]),
    traffic_line_template_src_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description:
            '交通経路・交通系ICカードから作成した明細にデフォルトで選択する経費科目の source_line_template_id (未設定の場合は null)。経費科目一覧の取得API (`/api/1/expense_application_line_templates`) のレスポンス source_line_template_id と同じ値です。削除済みの経費科目を指していることがあります。更新では null と 0 のどちらも未設定に戻す指示になります。更新で省略した場合は現在の設定を変更しません。ただし更新で line_template_setting に disable を指定した場合は、省略しても未設定に戻します。',
        }),
        t.Null(),
      ]),
    ),
    observer_addition: t.UnionEnum(['disable', 'enable'], {
      example: 'disable',
      description: '承認者以外の閲覧者追加の利用設定 (disable: 利用しない, enable: 利用する)',
      default: undefined,
    }),
    receipt_partner_name_setting: t.UnionEnum(['optional', 'required', 'disable'], {
      example: 'disable',
      description: '支払先の入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
      default: undefined,
    }),
    default_title: t.String({
      maxLength: 255,
      example: '交通費精算',
      description: '申請タイトルの初期値 (255文字以内)',
    }),
    use_currency: t.Boolean({ example: true, description: '外貨の利用設定' }),
    auto_calculation_amount_fraction: t.UnionEnum(['omit', 'round_up', 'round'], {
      example: 'round_up',
      description:
        '金額の自動計算結果の端数処理 (omit: 切り捨て, round_up: 切り上げ, round: 四捨五入)',
      default: undefined,
    }),
    allow_modify_parent_application_by_applicant: t.Boolean({
      example: true,
      description: '申請者による親申請の変更を許可するか',
    }),
    allow_modify_parent_application_by_approver: t.Boolean({
      example: false,
      description: '承認者による親申請の変更を許可するか',
    }),
    allow_modify_parent_application_by_admin: t.Boolean({
      example: false,
      description: '管理者による親申請の変更を許可するか',
    }),
    require_parent_purchase_request: t.Boolean({
      example: false,
      description: '親となる購買申請を必須にするか',
    }),
    allow_modify_on_approval: t.Boolean({
      example: false,
      description: '承認中の申請の変更を許可するか',
    }),
  },
  { additionalProperties: false },
)

export const ExpenseApplicationFormParamsSchema = t.Object(
  {
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    section_setting: t.UnionEnum(['optional', 'required'], {
      example: 'optional',
      description: '部門の入力設定 (optional: 任意入力, required: 必須入力)',
      default: undefined,
    }),
    tag_setting: t.UnionEnum(['optional', 'required', 'disable'], {
      example: 'optional',
      description: 'メモタグの入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
      default: undefined,
    }),
    line_template_setting: t.UnionEnum(['optional', 'required', 'disable'], {
      example: 'optional',
      description:
        '経費科目の入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)。経費科目は `/api/1/expense_application_line_templates` で取得できます。',
      default: undefined,
    }),
    segment_1_tag_setting: t.UnionEnum(['optional', 'required', 'disable'], {
      example: 'optional',
      description:
        'セグメント1タグの入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
      default: undefined,
    }),
    segment_2_tag_setting: t.UnionEnum(['optional', 'required', 'disable'], {
      example: 'optional',
      description:
        'セグメント2タグの入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
      default: undefined,
    }),
    segment_3_tag_setting: t.UnionEnum(['optional', 'required', 'disable'], {
      example: 'optional',
      description:
        'セグメント3タグの入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
      default: undefined,
    }),
    description_setting: t.UnionEnum(['optional', 'required'], {
      example: 'optional',
      description: '備考の入力設定 (optional: 任意入力, required: 必須入力)',
      default: undefined,
    }),
    commuter_pass_deduction: t.UnionEnum(['disable', 'enable'], {
      example: 'disable',
      description: '定期券区間控除の利用設定 (disable: 利用しない, enable: 利用する)',
      default: undefined,
    }),
    default_flow_route_src_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 101,
        description:
          'デフォルトで選択する申請経路のID (未設定の場合は null)。申請経路一覧の取得API (`/api/1/approval_flow_routes`) のレスポンス id と同じ値です。',
      }),
      t.Null(),
    ]),
    traffic_line_template_src_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description:
            '交通経路・交通系ICカードから作成した明細にデフォルトで選択する経費科目の source_line_template_id (未設定の場合は null)。経費科目一覧の取得API (`/api/1/expense_application_line_templates`) のレスポンス source_line_template_id と同じ値です。削除済みの経費科目を指していることがあります。更新では null と 0 のどちらも未設定に戻す指示になります。更新で省略した場合は現在の設定を変更しません。ただし更新で line_template_setting に disable を指定した場合は、省略しても未設定に戻します。',
        }),
        t.Null(),
      ]),
    ),
    observer_addition: t.UnionEnum(['disable', 'enable'], {
      example: 'disable',
      description: '承認者以外の閲覧者追加の利用設定 (disable: 利用しない, enable: 利用する)',
      default: undefined,
    }),
    receipt_partner_name_setting: t.UnionEnum(['optional', 'required', 'disable'], {
      example: 'disable',
      description: '支払先の入力設定 (optional: 任意入力, required: 必須入力, disable: 非表示)',
      default: undefined,
    }),
    default_title: t.String({
      maxLength: 255,
      example: '交通費精算',
      description: '申請タイトルの初期値 (255文字以内)',
    }),
    use_currency: t.Boolean({ example: true, description: '外貨の利用設定' }),
    auto_calculation_amount_fraction: t.UnionEnum(['omit', 'round_up', 'round'], {
      example: 'round_up',
      description:
        '金額の自動計算結果の端数処理 (omit: 切り捨て, round_up: 切り上げ, round: 四捨五入)',
      default: undefined,
    }),
    allow_modify_parent_application_by_applicant: t.Boolean({
      example: true,
      description: '申請者による親申請の変更を許可するか',
    }),
    allow_modify_parent_application_by_approver: t.Boolean({
      example: false,
      description: '承認者による親申請の変更を許可するか',
    }),
    allow_modify_parent_application_by_admin: t.Boolean({
      example: false,
      description: '管理者による親申請の変更を許可するか',
    }),
    require_parent_purchase_request: t.Boolean({
      example: false,
      description: '親となる購買申請を必須にするか',
    }),
    allow_modify_on_approval: t.Boolean({
      example: false,
      description: '承認中の申請の変更を許可するか',
    }),
  },
  { additionalProperties: false },
)

export const ExpenseApplicationAmountCalculationCreateParamsSchema = t.Object(
  {
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    expense_application_line_template_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 101,
      description: '金額計算設定を持つ経費科目のID',
    }),
    custom_values: t.Array(
      t.Union(
        [
          t.Object(
            {
              key: t.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                example: 'travel_days',
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
              }),
              type: t.Literal('single_line_string', {
                example: 'single_line_string',
                description: '入力値の種別',
              }),
              value: t.Union([
                t.String({
                  maxLength: 255,
                  example: '東京出張',
                  description: '入力値 (255文字以内)',
                }),
                t.Null(),
              ]),
            },
            { additionalProperties: false, description: 'カスタム申請項目の入力値 (1行テキスト)' },
          ),
          t.Object(
            {
              key: t.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                example: 'travel_days',
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
              }),
              type: t.Literal('multi_line_string', {
                example: 'multi_line_string',
                description: '入力値の種別',
              }),
              value: t.Union([
                t.String({
                  maxLength: 10000,
                  example: '東京出張\n宿泊あり',
                  description: '入力値 (10000文字以内)',
                }),
                t.Null(),
              ]),
            },
            {
              additionalProperties: false,
              description: 'カスタム申請項目の入力値 (複数行テキスト)',
            },
          ),
          t.Object(
            {
              key: t.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                example: 'travel_days',
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
              }),
              type: t.Literal('date', { example: 'date', description: '入力値の種別' }),
              value: t.Union([
                t.String({
                  pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
                  example: '2026-04-01',
                  description: '入力値 (YYYY-MM-DD)',
                }),
                t.Null(),
              ]),
            },
            { additionalProperties: false, description: 'カスタム申請項目の入力値 (日付)' },
          ),
          t.Object(
            {
              key: t.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                example: 'travel_days',
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
              }),
              type: t.Literal('date_range', { example: 'date_range', description: '入力値の種別' }),
              value: t.Union([
                t.Object(
                  {
                    start_date: t.Union([
                      t.String({
                        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
                        example: '2026-04-01',
                        description: '開始日 (YYYY-MM-DD)',
                      }),
                      t.Null(),
                    ]),
                    end_date: t.Union([
                      t.String({
                        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
                        example: '2026-04-03',
                        description: '終了日 (YYYY-MM-DD)',
                      }),
                      t.Null(),
                    ]),
                  },
                  { additionalProperties: false, description: '期間' },
                ),
                t.Null(),
              ]),
            },
            { additionalProperties: false, description: 'カスタム申請項目の入力値 (期間)' },
          ),
          t.Object(
            {
              key: t.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                example: 'travel_days',
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
              }),
              type: t.Literal('datetime', { example: 'datetime', description: '入力値の種別' }),
              value: t.Union([
                t.String({
                  pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}$',
                  example: '2026-04-01 09:30',
                  description: '入力値 (YYYY-MM-DD hh:mm)',
                }),
                t.Null(),
              ]),
            },
            { additionalProperties: false, description: 'カスタム申請項目の入力値 (日時)' },
          ),
          t.Object(
            {
              key: t.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                example: 'travel_days',
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
              }),
              type: t.Literal('number', { example: 'number', description: '入力値の種別' }),
              value: t.Union([
                t.Number({
                  format: 'double',
                  minimum: -9999999999.999,
                  maximum: 9999999999.999,
                  example: 3,
                  description: '入力値 (整数部 10 桁以内、小数 3 桁まで)',
                }),
                t.Null(),
              ]),
            },
            { additionalProperties: false, description: 'カスタム申請項目の入力値 (数値)' },
          ),
          t.Object(
            {
              key: t.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                example: 'travel_days',
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
              }),
              type: t.Literal('pulldown', { example: 'pulldown', description: '入力値の種別' }),
              value: t.Union([
                t.String({ example: '新幹線', description: '入力値 (選択肢のいずれか)' }),
                t.Null(),
              ]),
            },
            { additionalProperties: false, description: 'カスタム申請項目の入力値 (プルダウン)' },
          ),
          t.Object(
            {
              key: t.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                example: 'travel_days',
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
              }),
              type: t.Literal('radio_button', {
                example: 'radio_button',
                description: '入力値の種別',
              }),
              value: t.Union([
                t.String({ example: '往復', description: '入力値 (選択肢のいずれか)' }),
                t.Null(),
              ]),
            },
            { additionalProperties: false, description: 'カスタム申請項目の入力値 (ラジオボタン)' },
          ),
          t.Object(
            {
              key: t.String({
                pattern: '^[a-z][a-z0-9_]*$',
                maxLength: 64,
                example: 'travel_days',
                description:
                  'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
              }),
              type: t.Literal('checkbox', { example: 'checkbox', description: '入力値の種別' }),
              value: t.Union([
                t.Array(t.String(), {
                  example: ['朝食', '夕食'],
                  description: '入力値 (選択肢のうち選択したもの)',
                }),
                t.Null(),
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
    applicant: t.Object(
      {
        group_id: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 2,
            description:
              '申請者 (アクセストークンのユーザー) の所属部門ID (部門に所属しない場合は null)。申請者が所属していない部門を指定した場合は 400 になります',
          }),
          t.Null(),
        ]),
      },
      {
        additionalProperties: false,
        description:
          '計算対象の申請者。申請者はアクセストークンのユーザーに固定され、指定できるのは所属部門だけです。所属部門と役職が金額計算ルールの条件判定に使われます',
      },
    ),
  },
  { additionalProperties: false, description: '金額の自動計算リクエスト' },
)

export const ExpenseApplicationAmountCalculationCustomValueSchema = t.Union(
  [
    t.Object(
      {
        key: t.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          example: 'travel_days',
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
        }),
        type: t.Literal('single_line_string', {
          example: 'single_line_string',
          description: '入力値の種別',
        }),
        value: t.Union([
          t.String({ maxLength: 255, example: '東京出張', description: '入力値 (255文字以内)' }),
          t.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (1行テキスト)' },
    ),
    t.Object(
      {
        key: t.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          example: 'travel_days',
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
        }),
        type: t.Literal('multi_line_string', {
          example: 'multi_line_string',
          description: '入力値の種別',
        }),
        value: t.Union([
          t.String({
            maxLength: 10000,
            example: '東京出張\n宿泊あり',
            description: '入力値 (10000文字以内)',
          }),
          t.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (複数行テキスト)' },
    ),
    t.Object(
      {
        key: t.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          example: 'travel_days',
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
        }),
        type: t.Literal('date', { example: 'date', description: '入力値の種別' }),
        value: t.Union([
          t.String({
            pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
            example: '2026-04-01',
            description: '入力値 (YYYY-MM-DD)',
          }),
          t.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (日付)' },
    ),
    t.Object(
      {
        key: t.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          example: 'travel_days',
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
        }),
        type: t.Literal('date_range', { example: 'date_range', description: '入力値の種別' }),
        value: t.Union([
          t.Object(
            {
              start_date: t.Union([
                t.String({
                  pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
                  example: '2026-04-01',
                  description: '開始日 (YYYY-MM-DD)',
                }),
                t.Null(),
              ]),
              end_date: t.Union([
                t.String({
                  pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
                  example: '2026-04-03',
                  description: '終了日 (YYYY-MM-DD)',
                }),
                t.Null(),
              ]),
            },
            { additionalProperties: false, description: '期間' },
          ),
          t.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (期間)' },
    ),
    t.Object(
      {
        key: t.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          example: 'travel_days',
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
        }),
        type: t.Literal('datetime', { example: 'datetime', description: '入力値の種別' }),
        value: t.Union([
          t.String({
            pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}$',
            example: '2026-04-01 09:30',
            description: '入力値 (YYYY-MM-DD hh:mm)',
          }),
          t.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (日時)' },
    ),
    t.Object(
      {
        key: t.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          example: 'travel_days',
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
        }),
        type: t.Literal('number', { example: 'number', description: '入力値の種別' }),
        value: t.Union([
          t.Number({
            format: 'double',
            minimum: -9999999999.999,
            maximum: 9999999999.999,
            example: 3,
            description: '入力値 (整数部 10 桁以内、小数 3 桁まで)',
          }),
          t.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (数値)' },
    ),
    t.Object(
      {
        key: t.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          example: 'travel_days',
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
        }),
        type: t.Literal('pulldown', { example: 'pulldown', description: '入力値の種別' }),
        value: t.Union([
          t.String({ example: '新幹線', description: '入力値 (選択肢のいずれか)' }),
          t.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (プルダウン)' },
    ),
    t.Object(
      {
        key: t.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          example: 'travel_days',
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
        }),
        type: t.Literal('radio_button', { example: 'radio_button', description: '入力値の種別' }),
        value: t.Union([
          t.String({ example: '往復', description: '入力値 (選択肢のいずれか)' }),
          t.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (ラジオボタン)' },
    ),
    t.Object(
      {
        key: t.String({
          pattern: '^[a-z][a-z0-9_]*$',
          maxLength: 64,
          example: 'travel_days',
          description:
            'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
        }),
        type: t.Literal('checkbox', { example: 'checkbox', description: '入力値の種別' }),
        value: t.Union([
          t.Array(t.String(), {
            example: ['朝食', '夕食'],
            description: '入力値 (選択肢のうち選択したもの)',
          }),
          t.Null(),
        ]),
      },
      { additionalProperties: false, description: 'カスタム申請項目の入力値 (チェックボックス)' },
    ),
  ],
  { description: 'カスタム申請項目の入力値' },
)

export const ExpenseApplicationAmountCalculationSingleLineStringCustomValueSchema = t.Object(
  {
    key: t.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      example: 'travel_days',
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
    }),
    type: t.Literal('single_line_string', {
      example: 'single_line_string',
      description: '入力値の種別',
    }),
    value: t.Union([
      t.String({ maxLength: 255, example: '東京出張', description: '入力値 (255文字以内)' }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, description: 'カスタム申請項目の入力値 (1行テキスト)' },
)

export const ExpenseApplicationAmountCalculationMultiLineStringCustomValueSchema = t.Object(
  {
    key: t.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      example: 'travel_days',
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
    }),
    type: t.Literal('multi_line_string', {
      example: 'multi_line_string',
      description: '入力値の種別',
    }),
    value: t.Union([
      t.String({
        maxLength: 10000,
        example: '東京出張\n宿泊あり',
        description: '入力値 (10000文字以内)',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, description: 'カスタム申請項目の入力値 (複数行テキスト)' },
)

export const ExpenseApplicationAmountCalculationDateCustomValueSchema = t.Object(
  {
    key: t.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      example: 'travel_days',
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
    }),
    type: t.Literal('date', { example: 'date', description: '入力値の種別' }),
    value: t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        example: '2026-04-01',
        description: '入力値 (YYYY-MM-DD)',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, description: 'カスタム申請項目の入力値 (日付)' },
)

export const ExpenseApplicationAmountCalculationDateRangeCustomValueSchema = t.Object(
  {
    key: t.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      example: 'travel_days',
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
    }),
    type: t.Literal('date_range', { example: 'date_range', description: '入力値の種別' }),
    value: t.Union([
      t.Object(
        {
          start_date: t.Union([
            t.String({
              pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
              example: '2026-04-01',
              description: '開始日 (YYYY-MM-DD)',
            }),
            t.Null(),
          ]),
          end_date: t.Union([
            t.String({
              pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
              example: '2026-04-03',
              description: '終了日 (YYYY-MM-DD)',
            }),
            t.Null(),
          ]),
        },
        { additionalProperties: false, description: '期間' },
      ),
      t.Null(),
    ]),
  },
  { additionalProperties: false, description: 'カスタム申請項目の入力値 (期間)' },
)

export const ExpenseApplicationAmountCalculationDatetimeCustomValueSchema = t.Object(
  {
    key: t.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      example: 'travel_days',
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
    }),
    type: t.Literal('datetime', { example: 'datetime', description: '入力値の種別' }),
    value: t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}$',
        example: '2026-04-01 09:30',
        description: '入力値 (YYYY-MM-DD hh:mm)',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, description: 'カスタム申請項目の入力値 (日時)' },
)

export const ExpenseApplicationAmountCalculationNumberCustomValueSchema = t.Object(
  {
    key: t.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      example: 'travel_days',
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
    }),
    type: t.Literal('number', { example: 'number', description: '入力値の種別' }),
    value: t.Union([
      t.Number({
        format: 'double',
        minimum: -9999999999.999,
        maximum: 9999999999.999,
        example: 3,
        description: '入力値 (整数部 10 桁以内、小数 3 桁まで)',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, description: 'カスタム申請項目の入力値 (数値)' },
)

export const ExpenseApplicationAmountCalculationPulldownCustomValueSchema = t.Object(
  {
    key: t.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      example: 'travel_days',
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
    }),
    type: t.Literal('pulldown', { example: 'pulldown', description: '入力値の種別' }),
    value: t.Union([
      t.String({ example: '新幹線', description: '入力値 (選択肢のいずれか)' }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, description: 'カスタム申請項目の入力値 (プルダウン)' },
)

export const ExpenseApplicationAmountCalculationRadioButtonCustomValueSchema = t.Object(
  {
    key: t.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      example: 'travel_days',
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
    }),
    type: t.Literal('radio_button', { example: 'radio_button', description: '入力値の種別' }),
    value: t.Union([
      t.String({ example: '往復', description: '入力値 (選択肢のいずれか)' }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, description: 'カスタム申請項目の入力値 (ラジオボタン)' },
)

export const ExpenseApplicationAmountCalculationCheckboxCustomValueSchema = t.Object(
  {
    key: t.String({
      pattern: '^[a-z][a-z0-9_]*$',
      maxLength: 64,
      example: 'travel_days',
      description:
        'カスタム申請項目を識別する永続キー。英小文字で始まる 1〜64 文字の半角英小文字・数字・アンダースコアで、\n経費科目内で一意です。経費科目 API (GET /api/1/expense_application_line_templates/{id}) が\ncustom_form_parts[].key として返す値をそのまま指定します。キーが未設定の項目には、システムが\ncustom_field_ の後ろにカスタム申請項目 ID を付けたキー (例: custom_field_12) を補って返すため、\nその値を指定します。指定した経費科目に存在しないキーを指定した場合は 400 になります。',
    }),
    type: t.Literal('checkbox', { example: 'checkbox', description: '入力値の種別' }),
    value: t.Union([
      t.Array(t.String(), {
        example: ['朝食', '夕食'],
        description: '入力値 (選択肢のうち選択したもの)',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, description: 'カスタム申請項目の入力値 (チェックボックス)' },
)

export const ExpenseApplicationAmountCalculationDateRangeSchema = t.Object(
  {
    start_date: t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        example: '2026-04-01',
        description: '開始日 (YYYY-MM-DD)',
      }),
      t.Null(),
    ]),
    end_date: t.Union([
      t.String({
        pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
        example: '2026-04-03',
        description: '終了日 (YYYY-MM-DD)',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, description: '期間' },
)

export const ExpenseApplicationAmountCalculationResponseSchema = t.Object(
  {
    calculated_amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 15000,
      description: '計算式によって算出された金額',
    }),
    applied_rule: t.Object(
      {
        condition: ExpenseApplicationLineTemplateAmountCalculationConditionSchema,
        formula: t.String({
          example: '{travel_days}*5000',
          description:
            '適用された金額計算式。カスタム申請項目の参照は {key} で表します。経費科目APIの amount_calculation_setting.rules[].formula と同じ公開文法です',
        }),
      },
      {
        additionalProperties: false,
        description:
          '適用された金額計算ルール。経費科目APIの amount_calculation_setting と同じ語彙です',
      },
    ),
    evaluated_as: t.Object(
      {
        group_id: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 10,
            description: '申請者の所属部門ID (リクエストで部門を指定しなかった場合は null)',
          }),
          t.Null(),
        ]),
        position_id: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 3,
            description: '申請者の役職ID (役職が設定されていない場合は null)',
          }),
          t.Null(),
        ]),
      },
      { additionalProperties: false, description: '金額計算の条件判定に用いた申請者の所属情報' },
    ),
  },
  { additionalProperties: false, description: '金額の自動計算結果' },
)

export const ApprovalRequestsIndexResponseSchema = t.Object({
  approval_requests: t.Array(
    t.Object({
      id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '各種申請ID',
      }),
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID',
      }),
      application_date: t.String({ example: '2019-12-17', description: '申請日 (yyyy-mm-dd)' }),
      title: t.String({ example: '大阪出張', description: '申請タイトル' }),
      applicant_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '申請者のユーザーID',
      }),
      application_number: t.String({ example: '2', description: '申請No.' }),
      status: t.UnionEnum(['draft', 'in_progress', 'approved', 'rejected', 'feedback'], {
        example: 'draft',
        description:
          '申請ステータス(draft:下書き, in_progress:申請中, approved:承認済, rejected:却下, feedback:差戻し)',
        default: undefined,
      }),
      request_items: t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '項目ID',
          }),
          type: t.UnionEnum(
            [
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
              'ninja_sign_document',
              'freee_sign_document',
            ],
            {
              example: 'single_line',
              description:
                '項目タイプ(title: 申請タイトル, single_line: 自由記述形式 1行, multi_line: 自由記述形式 複数行, select: プルダウン, checkbox: 複数選択, date: 日付, amount: 金額, receipt: 添付ファイル, section: 部門ID, partner: 取引先ID, ninja_sign_document: 契約書（freeeサイン連携・旧方式）, freee_sign_document: 契約書（freeeサイン連携）)',
              default: undefined,
            },
          ),
          value: t.String({ example: '取引先への営業のため', description: '項目の値' }),
        }),
        { description: '各種申請の項目一覧（配列）' },
      ),
      form_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '申請フォームID',
      }),
      current_step_id: t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: '現在承認ステップID',
        }),
        t.Null(),
      ]),
      current_round: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 2147483647,
        example: 1,
        description:
          '現在のround。差し戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
      }),
      deal_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '取引ID (申請ステータス:statusがapprovedで、取引が存在する時のみdeal_idが表示されます)',
        }),
        t.Null(),
      ]),
      manual_journal_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '振替伝票のID (申請ステータス:statusがapprovedで、関連する振替伝票が存在する時のみmanual_journal_idが表示されます)\n\n<a href="https://support.freee.co.jp/hc/ja/articles/115003827683-#5" target="_blank">承認された各種申請から支払依頼等を作成する</a>\n',
        }),
        t.Null(),
      ]),
      deal_status: t.Union([
        t.UnionEnum(['settled', 'unsettled'], {
          example: 'settled',
          description:
            '取引ステータス (申請ステータス:statusがapprovedで、取引が存在する時のみdeal_statusが表示されます settled:決済済み, unsettled:未決済)',
          default: undefined,
        }),
        t.Null(),
      ]),
    }),
  ),
})

export const ApprovalRequestResponseSchema = t.Object({
  approval_request: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '各種申請ID',
    }),
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    application_date: t.String({ example: '2019-12-17', description: '申請日 (yyyy-mm-dd)' }),
    title: t.String({ example: '大阪出張', description: '申請タイトル' }),
    applicant_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '申請者のユーザーID',
    }),
    approvers: t.Array(
      t.Object({
        step_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '承認ステップID',
        }),
        user_id: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description:
              '承認者のユーザーID\n下記の場合はnullになります。\n<ul>\n  <li>resource_type:selected_userの場合で承認者未指定時</li>\n  <li>resource_type:or_positionで前stepで部門未指定の場合</li>\n</ul>',
          }),
          t.Null(),
        ]),
        status: t.UnionEnum(['initial', 'approved', 'rejected', 'feedback'], {
          example: 'initial',
          description:
            '承認者の承認状態\n* `initial` - 初期状態\n* `approved` - 承認済\n* `rejected` - 却下\n* `feedback` - 差戻し',
          default: undefined,
        }),
        is_force_action: t.Boolean({ example: true, description: '特権承認済みかどうか' }),
        resource_type: t.UnionEnum(
          [
            'predefined_user',
            'selected_user',
            'unspecified',
            'and_resource',
            'or_resource',
            'and_position',
            'or_position',
          ],
          {
            example: 'predefined_user',
            description:
              '承認ステップの承認方法\n* ` predefined_user` - メンバー指定 (1人),\n* ` selected_user` - 申請時にメンバー指定\n* ` unspecified` - 指定なし\n* ` and_resource` - メンバー指定 (複数、全員の承認),\n* ` or_resource` - メンバー指定 (複数、1人の承認)\n* ` and_position` - 役職指定 (複数、全員の承認)\n* ` or_position` - 役職指定 (複数、1人の承認)',
            default: undefined,
          },
        ),
      }),
      {
        description:
          '承認者（配列）\n  承認ステップのresource_typeがunspecified (指定なし)の場合はapproversはレスポンスに含まれません。\n  しかし、resource_typeがunspecifiedの承認ステップにおいて誰かが承認・却下・差し戻しのいずれかのアクションを取った後は、\n  approversはレスポンスに含まれるようになります。\n  その場合approversにはアクションを行ったステップのIDとアクションを行ったユーザーのIDが含まれます。',
      },
    ),
    application_number: t.String({ example: '2', description: '申請No.' }),
    status: t.UnionEnum(['draft', 'in_progress', 'approved', 'rejected', 'feedback'], {
      example: 'draft',
      description:
        '申請ステータス(draft:下書き, in_progress:申請中, approved:承認済, rejected:却下, feedback:差戻し)',
      default: undefined,
    }),
    request_items: t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '項目ID',
        }),
        type: t.UnionEnum(
          [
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
            'ninja_sign_document',
            'freee_sign_document',
          ],
          {
            example: 'single_line',
            description:
              '項目タイプ(title: 申請タイトル, single_line: 自由記述形式 1行, multi_line: 自由記述形式 複数行, select: プルダウン, checkbox: 複数選択, date: 日付, amount: 金額, receipt: 添付ファイル, section: 部門ID, partner: 取引先ID, ninja_sign_document: 契約書（freeeサイン連携・旧方式）, freee_sign_document: 契約書（freeeサイン連携）)',
            default: undefined,
          },
        ),
        value: t.String({ example: '取引先への営業のため', description: '項目の値' }),
      }),
      { description: '各種申請の項目一覧（配列）' },
    ),
    form_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '申請フォームID',
    }),
    approval_flow_route_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '申請経路ID',
    }),
    comments: t.Array(
      t.Object({
        comment: t.String({ example: '訂正をお願いします。', description: 'コメント内容' }),
        user_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'ユーザーID',
        }),
        posted_at: t.String({
          example: '2019-12-17T18:30:24+09:00',
          description: 'コメント日時(ISO8601形式)',
        }),
      }),
      { description: '各種申請のコメント一覧（配列）' },
    ),
    approval_flow_logs: t.Array(
      t.Object({
        action: t.UnionEnum(['apply', 'approve', 'force_approve', 'cancel', 'reject', 'feedback'], {
          example: 'approve',
          description:
            '操作(apply: 申請, approve: 承認, force_approve: 特権承認, cancel: 取消, reject: 却下, feedback: 差戻し)',
          default: undefined,
        }),
        user_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'ユーザーID',
        }),
        updated_at: t.String({
          example: '2019-12-17T18:30:24+09:00',
          description: '更新日時(ISO8601形式)',
        }),
      }),
      { description: '各種申請の承認履歴（配列）' },
    ),
    current_step_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '現在承認ステップID',
      }),
      t.Null(),
    ]),
    current_round: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 2147483647,
      example: 1,
      description:
        '現在のround。差し戻し等により申請がstepの最初からやり直しになるとroundの値が増えます。',
    }),
    approval_request_form: t.Object({
      parts: t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '項目ID',
          }),
          order: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 2147483647,
              example: 1,
              description: '順序',
            }),
          ),
          type: t.Optional(
            t.UnionEnum(
              [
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
                'ninja_sign_document',
                'freee_sign_document',
              ],
              {
                example: 'single_line',
                description:
                  '項目種別 (title: 申請タイトル, single_line: 自由記述形式 1行, multi_line: 自由記述形式 複数行, select: プルダウン, checkbox: 複数選択, date: 日付, amount: 金額, receipt: 添付ファイル, section: 部門ID, partner: 取引先ID, ninja_sign_document: 契約書（freeeサイン連携・旧方式）, freee_sign_document: 契約書（freeeサイン連携）)',
                default: undefined,
              },
            ),
          ),
          label: t.Optional(t.String({ example: '項目名', description: '項目名' })),
          annotation: t.Optional(
            t.Union([t.String({ example: '追加説明', description: '追加説明' }), t.Null()]),
          ),
          required: t.Optional(
            t.Union([t.Boolean({ example: true, description: '必須かどうか' }), t.Null()]),
          ),
          values: t.Optional(
            t.Union([
              t.Array(
                t.Object({
                  name: t.String({ example: '選択項目名', description: '選択項目名' }),
                  order: t.Integer({
                    format: 'int64',
                    minimum: 1,
                    maximum: 2147483647,
                    example: 1,
                    description: '順序',
                  }),
                }),
                { description: '選択項目' },
              ),
              t.Null(),
            ]),
          ),
          max_amount: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 2147483647,
                example: 100000,
                description: '上限金額',
              }),
              t.Null(),
            ]),
          ),
          min_amount: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 2147483647,
                example: 1000,
                description: '下限金額',
              }),
              t.Null(),
            ]),
          ),
        }),
        { description: '申請フォームの項目' },
      ),
    }),
    deal_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '取引ID (申請ステータス:statusがapprovedで、取引が存在する時のみdeal_idが表示されます)',
      }),
      t.Null(),
    ]),
    manual_journal_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '振替伝票のID (申請ステータス:statusがapprovedで、関連する振替伝票が存在する時のみmanual_journal_idが表示されます)\n\n<a href="https://support.freee.co.jp/hc/ja/articles/115003827683-#5" target="_blank">承認された各種申請から支払依頼等を作成する</a>\n',
      }),
      t.Null(),
    ]),
    deal_status: t.Union([
      t.UnionEnum(['settled', 'unsettled'], {
        example: 'settled',
        description:
          '取引ステータス (申請ステータス:statusがapprovedで、取引が存在する時のみdeal_statusが表示されます settled:決済済み, unsettled:未決済)',
        default: undefined,
      }),
      t.Null(),
    ]),
  }),
})

export const ApprovalRequestFormIndexResponseSchema = t.Object({
  approval_request_forms: t.Array(
    t.Object({
      id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '申請フォームID',
      }),
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID',
      }),
      name: t.String({ example: '申請フォームの名前', description: '申請フォームの名前' }),
      description: t.String({ example: '申請フォームの説明', description: '申請フォームの説明' }),
      status: t.UnionEnum(['draft', 'active'], {
        example: 'active',
        description: 'ステータス(draft: 申請で使用しない、active: 申請で使用する)',
        default: undefined,
      }),
      created_date: t.String({ example: '2019-12-17T13:47:24+09:00', description: '作成日時' }),
      form_order: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 1000,
          example: 1,
          description:
            '表示順（申請者が選択する申請フォームの表示順を設定できます。小さい数ほど上位に表示されます。（0を除く整数のみ。マイナス不可）未入力の場合、表示順が後ろになります。同じ数字が入力された場合、登録順で表示されます。）',
        }),
        t.Null(),
      ]),
      route_setting_count: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 2147483647,
        example: 1,
        description: '適用された経路数（ユーザーが利用できない経路を除く）',
      }),
    }),
  ),
})

export const ApprovalRequestFormResponseSchema = t.Object({
  approval_request_form: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '申請フォームID',
    }),
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    name: t.String({ example: '申請フォームの名前', description: '申請フォームの名前' }),
    description: t.String({ example: '申請フォームの説明', description: '申請フォームの説明' }),
    status: t.UnionEnum(['draft', 'active'], {
      example: 'active',
      description: 'ステータス(draft: 申請で使用しない、active: 申請で使用する)',
      default: undefined,
    }),
    created_date: t.String({ example: '2019-12-17T13:47:24+09:00', description: '作成日時' }),
    form_order: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 1000,
        example: 1,
        description:
          '表示順（申請者が選択する申請フォームの表示順を設定できます。小さい数ほど上位に表示されます。（0を除く整数のみ。マイナス不可）未入力の場合、表示順が後ろになります。同じ数字が入力された場合、登録順で表示されます。）',
      }),
      t.Null(),
    ]),
    parts: t.Optional(
      t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '項目ID',
          }),
          order: t.Optional(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 2147483647,
              example: 1,
              description: '順序',
            }),
          ),
          type: t.Optional(
            t.UnionEnum(
              [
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
                'ninja_sign_document',
                'freee_sign_document',
              ],
              {
                example: 'single_line',
                description:
                  '項目種別 (title: 申請タイトル, single_line: 自由記述形式 1行, multi_line: 自由記述形式 複数行, select: プルダウン, checkbox: 複数選択, date: 日付, amount: 金額, receipt: 添付ファイル, section: 部門ID, partner: 取引先ID, ninja_sign_document: 契約書（freeeサイン連携・旧方式）, freee_sign_document: 契約書（freeeサイン連携）)',
                default: undefined,
              },
            ),
          ),
          label: t.Optional(t.String({ example: '項目名', description: '項目名' })),
          annotation: t.Optional(
            t.Union([t.String({ example: '追加説明', description: '追加説明' }), t.Null()]),
          ),
          required: t.Optional(
            t.Union([t.Boolean({ example: true, description: '必須かどうか' }), t.Null()]),
          ),
          values: t.Optional(
            t.Union([
              t.Array(
                t.Object({
                  name: t.String({ example: '選択項目名', description: '選択項目名' }),
                  order: t.Integer({
                    format: 'int64',
                    minimum: 1,
                    maximum: 2147483647,
                    example: 1,
                    description: '順序',
                  }),
                }),
                { description: '選択項目' },
              ),
              t.Null(),
            ]),
          ),
          max_amount: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 2147483647,
                example: 100000,
                description: '上限金額',
              }),
              t.Null(),
            ]),
          ),
          min_amount: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 2147483647,
                example: 1000,
                description: '下限金額',
              }),
              t.Null(),
            ]),
          ),
        }),
        { description: '申請フォームの項目' },
      ),
    ),
    route_setting_count: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 2147483647,
      example: 1,
      description: '適用された経路数（ユーザーが利用できない経路を除く）',
    }),
  }),
})

export const PurchaseRequestsIndexResponseSchema = t.Object({
  purchase_requests: t.Array(
    t.Object({
      id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '購買申請ID',
      }),
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID',
      }),
      application_date: t.String({ example: '2019-12-17', description: '申請日 (yyyy-mm-dd)' }),
      title: t.String({ example: '大阪出張', description: '申請タイトル' }),
      applicant_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '申請者のユーザーID',
      }),
      application_number: t.String({ example: '2', description: '申請No.' }),
      status: t.UnionEnum(['draft', 'in_progress', 'approved', 'rejected', 'feedback'], {
        example: 'draft',
        description:
          '申請ステータス(draft:下書き, in_progress:申請中, approved:承認済, rejected:却下, feedback:差戻し)',
        default: undefined,
      }),
      form_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '申請フォームID',
      }),
      amount: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1000,
        description: '金額（非推奨。budget_amount を使用してください）',
        deprecated: true,
      }),
      budget_amount: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 1000,
        description: '金額',
      }),
      applicant: t.Optional(
        t.Union([
          t.Object({
            id: t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '申請者のユーザーID',
            }),
            user_name: t.Optional(t.String({ description: '申請者のユーザー名' })),
          }),
          t.Null(),
        ]),
      ),
    }),
  ),
  total_count: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      example: 1,
      description: '検索結果の総件数',
    }),
  ),
})

export const PurchaseRequestDetailResponseSchema = t.Object({
  purchase_request: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '購買申請ID',
    }),
    user_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '申請者のユーザーID',
    }),
    title: t.String({ example: '大阪出張', description: '申請タイトル' }),
    application_date: t.String({ example: '2019-12-17', description: '申請日 (yyyy-mm-dd)' }),
    occurrence_start_date: t.Optional(
      t.Union([
        t.String({ example: '2019-12-17', description: '発生開始日 (yyyy-mm-dd)' }),
        t.Null(),
      ]),
    ),
    occurrence_end_date: t.Optional(
      t.Union([
        t.String({ example: '2019-12-20', description: '発生終了日 (yyyy-mm-dd)' }),
        t.Null(),
      ]),
    ),
    purchase_request_code: t.String({ example: '2', description: '申請No.' }),
    description: t.Optional(
      t.Union([t.String({ example: '出張に伴う備品購入', description: '申請の説明' }), t.Null()]),
    ),
    budget_amount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000,
          description: '金額',
        }),
        t.Null(),
      ]),
    ),
    current_step_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: '現在の承認ステップID',
        }),
        t.Null(),
      ]),
    ),
    status: t.UnionEnum(['draft', 'in_progress', 'approved', 'rejected', 'feedback'], {
      example: 'draft',
      description:
        '申請ステータス(draft:下書き, in_progress:申請中, approved:承認済, rejected:却下, feedback:差戻し)',
      default: undefined,
    }),
    approvable: t.Boolean({ example: false, description: '現在のユーザーが承認操作可能か' }),
    default_route_src_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'デフォルト申請経路のsrc ID',
        }),
        t.Null(),
      ]),
    ),
    from_resubmission_purchase_request_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: '再決裁元の購買申請ID',
        }),
        t.Null(),
      ]),
    ),
    to_resubmission_purchase_request_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: '再決裁先の購買申請ID',
        }),
        t.Null(),
      ]),
    ),
    purchase_request_lines: t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '明細行ID',
        }),
        purchase_request_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '購買申請ID',
        }),
        line_order: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 0,
          description: '行番号',
        }),
        amount: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1000,
              description: '金額',
            }),
            t.Null(),
          ]),
        ),
        selected_payment_methods: t.Optional(
          t.Union([t.Array(t.String(), { description: '選択された支払方法' }), t.Null()]),
        ),
        content: t.Optional(
          t.Union([t.String({ example: '備品購入', description: '内容' }), t.Null()]),
        ),
        scheduled_purchase_date: t.Optional(
          t.Union([
            t.String({ example: '2019-12-17', description: '購入予定日 (yyyy-mm-dd)' }),
            t.Null(),
          ]),
        ),
        scheduled_purchase_end_date: t.Optional(
          t.Union([
            t.String({ example: '2019-12-20', description: '購入予定終了日 (yyyy-mm-dd)' }),
            t.Null(),
          ]),
        ),
        section: t.Optional(
          t.Union([
            t.Object(
              {
                id: t.Optional(
                  t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
                ),
                name: t.Optional(t.String({ example: '開発部' })),
                category_name: t.Optional(t.String({ example: 'section' })),
              },
              { description: '部門タグ' },
            ),
            t.Null(),
          ]),
        ),
        partner: t.Optional(
          t.Union([
            t.Object(
              {
                id: t.Optional(
                  t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
                ),
                name: t.Optional(t.String({ example: 'freee' })),
                category_name: t.Optional(t.String({ example: 'partner' })),
              },
              { description: '取引先タグ' },
            ),
            t.Null(),
          ]),
        ),
        item: t.Optional(
          t.Union([
            t.Object(
              {
                id: t.Optional(
                  t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
                ),
                name: t.Optional(t.String({ example: '消耗品' })),
                category_name: t.Optional(t.String({ example: 'item' })),
              },
              { description: '品目タグ' },
            ),
            t.Null(),
          ]),
        ),
        segment_1_tag: t.Optional(
          t.Union([
            t.Object(
              {
                id: t.Optional(
                  t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
                ),
                name: t.Optional(t.String({ example: 'セグメント1' })),
                category_name: t.Optional(t.String({ example: 'segment_1' })),
              },
              { description: 'セグメント1タグ' },
            ),
            t.Null(),
          ]),
        ),
        segment_2_tag: t.Optional(
          t.Union([
            t.Object(
              {
                id: t.Optional(
                  t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
                ),
                name: t.Optional(t.String({ example: 'セグメント2' })),
                category_name: t.Optional(t.String({ example: 'segment_2' })),
              },
              { description: 'セグメント2タグ' },
            ),
            t.Null(),
          ]),
        ),
        segment_3_tag: t.Optional(
          t.Union([
            t.Object(
              {
                id: t.Optional(
                  t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
                ),
                name: t.Optional(t.String({ example: 'セグメント3' })),
                category_name: t.Optional(t.String({ example: 'segment_3' })),
              },
              { description: 'セグメント3タグ' },
            ),
            t.Null(),
          ]),
        ),
        tags: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
              name: t.Optional(t.String({ example: 'タグ' })),
              category_name: t.Optional(t.String({ example: 'default' })),
            }),
            { description: 'メモタグ' },
          ),
        ),
      }),
      { description: '購買申請明細行' },
    ),
    purchase_request_custom_values: t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'カスタム項目値ID',
        }),
        purchase_request_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '購買申請ID',
        }),
        custom_form_id: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'カスタムフォームID',
        }),
        custom_form_part_id: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'カスタムフォーム項目ID',
        }),
        json_value: t.Optional(t.Unknown()),
      }),
      { description: 'カスタム項目の値' },
    ),
    approval_flow_approvers: t.Array(
      t.Object({
        step_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: '承認ステップID',
            }),
            t.Null(),
          ]),
        ),
        user_id: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: '承認者のユーザーID',
          }),
        ),
        is_force_action: t.Optional(t.Boolean({ example: false, description: '強制承認かどうか' })),
        status: t.Optional(
          t.String({ example: 'approved', description: '承認者の承認ステータス' }),
        ),
      }),
      { description: '承認フローの承認者' },
    ),
  }),
})

export const PurchaseRequestFormIndexResponseSchema = t.Object({
  total_count: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    example: 1,
    description:
      '検索条件に合致する申請フォームの総数（limit / offset による絞り込みの影響を受けません）',
  }),
  purchase_request_forms: t.Array(
    t.Object({
      id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '申請フォームID',
      }),
      name: t.String({ example: '申請フォームの名前', description: '申請フォームの名前' }),
      description: t.Union([
        t.String({ example: '申請フォームの説明', description: '申請フォームの説明' }),
        t.Null(),
      ]),
      status: t.UnionEnum(['draft', 'active', 'deleted'], {
        example: 'active',
        description:
          'ステータス(draft: 申請で使用しない、active: 申請で使用する、deleted: 削除済み)',
        default: undefined,
      }),
      form_order: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 1000,
          example: 1,
          description:
            '表示順（申請者が選択する申請フォームの表示順を設定できます。小さい数ほど上位に表示されます。（0を除く整数のみ。マイナス不可）未入力の場合、表示順が後ろになります。同じ数字が入力された場合、登録順で表示されます。）',
        }),
        t.Null(),
      ]),
      route_setting_count: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 2147483647,
        example: 1,
        description: '申請フォームに設定された経路数',
      }),
    }),
  ),
})

export const PurchaseRequestFormDetailResponseSchema = t.Object({
  type: t.String({ example: 'PurchaseRequest', description: 'フォーム種別' }),
  purchase_request_setting: t.Object(
    {
      id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            description: '申請フォームID',
          }),
          t.Null(),
        ]),
      ),
      status: t.Optional(
        t.String({
          example: 'active',
          description: 'ステータス(draft: 申請で使用しない、active: 申請で使用する)',
        }),
      ),
      form_order: t.Optional(
        t.Union([
          t.Integer({ format: 'int64', maximum: 9007199254740991, description: '表示順' }),
          t.Null(),
        ]),
      ),
      default_flow_route_src_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'デフォルトの承認経路ID',
          }),
          t.Null(),
        ]),
      ),
      default_title: t.Optional(
        t.Union([t.String({ description: 'デフォルトのタイトル' }), t.Null()]),
      ),
      default_content: t.Optional(
        t.Union([t.String({ description: 'デフォルトの内容' }), t.Null()]),
      ),
      name: t.Optional(t.String({ description: '申請フォームの名前' })),
      title_annotation: t.Optional(
        t.Union([t.String({ description: 'タイトルの注釈' }), t.Null()]),
      ),
      description: t.Optional(t.Union([t.String({ description: '申請フォームの説明' }), t.Null()])),
      description_setting: t.Optional(t.String({ description: '説明の入力設定' })),
      content_setting: t.Optional(t.String({ description: '内容の入力設定' })),
      payment_method_setting: t.Optional(t.String({ description: '支払方法の入力設定' })),
      receipt_setting: t.Optional(t.String({ description: '証憑の入力設定' })),
      section_setting: t.Optional(t.String({ description: '部門の入力設定' })),
      section_annotation: t.Optional(t.Union([t.String({ description: '部門の注釈' }), t.Null()])),
      partner_setting: t.Optional(t.String({ description: '取引先の入力設定' })),
      partner_annotation: t.Optional(
        t.Union([t.String({ description: '取引先の注釈' }), t.Null()]),
      ),
      item_setting: t.Optional(t.String({ description: '品目の入力設定' })),
      item_annotation: t.Optional(t.Union([t.String({ description: '品目の注釈' }), t.Null()])),
      tag_setting: t.Optional(t.String({ description: 'メモタグの入力設定' })),
      tag_annotation: t.Optional(t.Union([t.String({ description: 'メモタグの注釈' }), t.Null()])),
      segment_1_tag_setting: t.Optional(t.String({ description: 'セグメント1の入力設定' })),
      segment_1_tag_annotation: t.Optional(
        t.Union([t.String({ description: 'セグメント1の注釈' }), t.Null()]),
      ),
      segment_2_tag_setting: t.Optional(t.String({ description: 'セグメント2の入力設定' })),
      segment_2_tag_annotation: t.Optional(
        t.Union([t.String({ description: 'セグメント2の注釈' }), t.Null()]),
      ),
      segment_3_tag_setting: t.Optional(t.String({ description: 'セグメント3の入力設定' })),
      segment_3_tag_annotation: t.Optional(
        t.Union([t.String({ description: 'セグメント3の注釈' }), t.Null()]),
      ),
      scheduled_purchase_date_setting: t.Optional(
        t.String({ description: '購入予定日の入力設定' }),
      ),
      observer_addition: t.Optional(t.String({ description: '観察者の追加設定' })),
      content_display_name: t.Optional(t.String({ description: '内容の表示名' })),
      content_annotation: t.Optional(t.Union([t.String({ description: '内容の注釈' }), t.Null()])),
      scheduled_purchase_date_display_name: t.Optional(
        t.String({ description: '購入予定日の表示名' }),
      ),
      scheduled_purchase_date_annotation: t.Optional(
        t.Union([t.String({ description: '購入予定日の注釈' }), t.Null()]),
      ),
      enable_scheduled_purchase_date_range: t.Optional(
        t.Boolean({ description: '購入予定日を期間で入力できるか' }),
      ),
      specified_payment_methods: t.Optional(
        t.Union([t.Array(t.String(), { description: '指定された支払方法' }), t.Null()]),
      ),
      payment_method_display_name: t.Optional(t.String({ description: '支払方法の表示名' })),
      payment_method_annotation: t.Optional(
        t.Union([t.String({ description: '支払方法の注釈' }), t.Null()]),
      ),
      receipt_display_name: t.Optional(t.String({ description: '証憑の表示名' })),
      receipt_annotation: t.Optional(t.Union([t.String({ description: '証憑の注釈' }), t.Null()])),
      description_annotation: t.Optional(
        t.Union([t.String({ description: '説明の注釈' }), t.Null()]),
      ),
      amount_display_name: t.Optional(t.String({ description: '金額の表示名' })),
      amount_annotation: t.Optional(t.Union([t.String({ description: '金額の注釈' }), t.Null()])),
      occurrence_date_setting: t.Optional(t.String({ description: '発生日の入力設定' })),
      occurrence_date_display_name: t.Optional(t.String({ description: '発生日の表示名' })),
      occurrence_date_annotation: t.Optional(
        t.Union([t.String({ description: '発生日の注釈' }), t.Null()]),
      ),
      enable_occurrence_date_range: t.Optional(
        t.Boolean({ description: '発生日を期間で入力できるか' }),
      ),
      receipt_fields: t.Optional(
        t.Union([
          t.Array(
            t.Object({
              id: t.Optional(
                t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
              ),
              display_name: t.Optional(t.String()),
              annotation: t.Optional(t.Union([t.String(), t.Null()])),
              line_order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              setting: t.Optional(t.String({ description: 'optional または required' })),
            }),
            { description: '証憑フィールドの設定' },
          ),
          t.Null(),
        ]),
      ),
      tax_exclusive_setting: t.Optional(t.String({ description: '税抜経理の設定' })),
      freee_card_issue_setting: t.Optional(t.String({ description: 'freeeカード発行の設定' })),
      default_observers: t.Optional(
        t.Array(
          t.Object({
            user_id: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            user_name: t.Optional(t.String()),
            user_deleted: t.Optional(t.Boolean()),
          }),
          { description: 'デフォルトの観察者' },
        ),
      ),
      virtual_card_issuance_setting: t.Optional(
        t.Union([
          t.Object(
            {
              card_name_annotation: t.Optional(t.Union([t.String(), t.Null()])),
              amount_limit_setting: t.Optional(t.String()),
              amount_limit_type_options: t.Optional(t.Union([t.String(), t.Null()])),
              monthly_amount_limit: t.Optional(
                t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
              ),
              total_amount_limit: t.Optional(
                t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
              ),
              total_amount_limit_annotation: t.Optional(t.Union([t.String(), t.Null()])),
              ends_at_setting: t.Optional(t.String()),
              ends_at_annotation: t.Optional(t.Union([t.String(), t.Null()])),
              memo_setting: t.Optional(t.String()),
              memo_annotation: t.Optional(t.Union([t.String(), t.Null()])),
              notification_setting: t.Optional(t.String()),
              notification_threshold_amount: t.Optional(
                t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
              ),
              use_usage_report: t.Optional(t.Boolean()),
            },
            { description: 'バーチャルカード発行設定' },
          ),
          t.Null(),
        ]),
      ),
    },
    { description: '申請フォームの設定' },
  ),
  custom_form: t.Union([
    t.Object(
      {
        id: t.Optional(
          t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
        ),
        parts: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(
                t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
              ),
              display_name: t.Optional(t.String()),
              setting: t.Optional(t.String({ description: 'optional または required' })),
              type_name: t.Optional(
                t.String({
                  description:
                    'single_line_string, multi_line_string, number, single_date, date_range, pulldown, checkbox, radio_button のいずれか',
                }),
              ),
              default_value: t.Optional(
                t.Union([
                  t.Object({}, { description: '項目の初期値（type_name により構造が異なる）' }),
                  t.Null(),
                ]),
              ),
              unit: t.Optional(t.Union([t.String(), t.Null()])),
              annotation: t.Optional(t.Union([t.String(), t.Null()])),
              line_order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              selectable_value: t.Optional(
                t.Union([
                  t.Array(t.String(), {
                    description: '選択肢（pulldown/checkbox/radio_button のとき）',
                  }),
                  t.Null(),
                ]),
              ),
            }),
            { description: 'カスタムフォームの項目' },
          ),
        ),
      },
      { description: 'カスタムフォーム（フォーム項目の定義）' },
    ),
    t.Null(),
  ]),
  flow_routes: t.Array(
    t.Object({
      id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: '承認経路ID（購買申請作成時の approval_flow_route_id に指定する値）',
        }),
      ),
      src_id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: '承認経路の元ID（`/api/1/approval_flow_routes` のレスポンス id と同じ値）',
        }),
      ),
      name: t.Optional(t.String({ description: '承認経路名' })),
    }),
    {
      description:
        '利用可能な承認経路（詳細は `/api/1/approval_flow_routes` を参照。同 API のレスポンス id は本レスポンスの src_id に対応）',
    },
  ),
})

export const PurchaseRequestActionCreateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  do_action: t.UnionEnum(['apply', 'approve', 'reject', 'feedback'], {
    example: 'approve',
    description:
      '操作(apply: 申請する、approve: 承認する、reject: 却下する、feedback: 申請者へ差し戻す)',
    default: undefined,
  }),
  next_approver_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '次の承認ステップの承認者のユーザーID',
      }),
      t.Null(),
    ]),
  ),
  next_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '次の承認ステップの承認グループID',
      }),
      t.Null(),
    ]),
  ),
})

export const PurchaseRequestCreateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  purchase_request_form_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '購買申請の申請フォームID',
  }),
  status: t.UnionEnum(['draft', 'in_progress'], {
    example: 'draft',
    description:
      '申請ステータス<br>\ndraft を指定した時は下書きで購買申請を作成します。<br>\nin_progress を指定した時は申請中で購買申請を作成します。\n',
    default: undefined,
  }),
  applicant_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '申請者グループID',
      }),
      t.Null(),
    ]),
  ),
  title: t.Optional(
    t.Union([t.String({ example: '大阪出張', description: '申請タイトル' }), t.Null()]),
  ),
  description: t.Optional(
    t.Union([t.String({ example: '出張に伴う備品購入', description: '申請の説明' }), t.Null()]),
  ),
  occurrence_start_date: t.Optional(
    t.Union([
      t.String({ example: '2019-12-17', description: '発生開始日 (yyyy-mm-dd)' }),
      t.Null(),
    ]),
  ),
  occurrence_end_date: t.Optional(
    t.Union([
      t.String({ example: '2019-12-20', description: '発生終了日 (yyyy-mm-dd)' }),
      t.Null(),
    ]),
  ),
  approval_flow_route_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '申請経路ID（申請フォーム詳細の取得APIのレスポンスの flow_routes の id を指定してください。申請経路一覧の取得API /api/1/approval_flow_routes のレスポンスの id とは異なる値です）',
      }),
      t.Null(),
    ]),
  ),
  approval_flow_approver_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '申請経路の承認者ユーザーID',
      }),
      t.Null(),
    ]),
  ),
  approval_flow_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '申請経路の承認グループID',
      }),
      t.Null(),
    ]),
  ),
  observer_user_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }), {
      description: '閲覧者のユーザーID',
    }),
  ),
  parent_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '親申請ID',
      }),
      t.Null(),
    ]),
  ),
  parent_type: t.Optional(
    t.Union([t.String({ example: 'PurchaseRequest', description: '親申請の種別' }), t.Null()]),
  ),
  resubmission_from_purchase_request_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '再決裁元の購買申請ID',
      }),
      t.Null(),
    ]),
  ),
  purchase_request_lines: t.Optional(
    t.Array(
      t.Object({
        line_order: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            example: 0,
            description: '行番号',
          }),
        ),
        amount: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000,
          description: '金額',
        }),
        content: t.Optional(t.String({ example: '備品購入', description: '内容' })),
        selected_payment_methods: t.Optional(
          t.Array(t.String({ example: 'cash' }), { description: '選択された支払方法' }),
        ),
        receipt_ids: t.Optional(
          t.Array(
            t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
            { description: 'ファイルボックス（証憑ファイル）ID（配列）' },
          ),
        ),
        receipt_field_values: t.Optional(
          t.Array(
            t.Object({
              field_id: t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description: 'ファイル添付項目ID',
              }),
              receipt_ids: t.Optional(
                t.Array(
                  t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
                  { description: 'ファイルボックス（証憑ファイル）ID（配列）' },
                ),
              ),
            }),
            { description: 'ファイル添付項目の値一覧（配列）' },
          ),
        ),
        section_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '部門ID',
            }),
            t.Null(),
          ]),
        ),
        partner_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '取引先ID',
            }),
            t.Null(),
          ]),
        ),
        item_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '品目ID',
            }),
            t.Null(),
          ]),
        ),
        tag_ids: t.Optional(
          t.Array(
            t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
            { description: 'メモタグID（配列）' },
          ),
        ),
        segment_1_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'セグメント1タグID',
            }),
            t.Null(),
          ]),
        ),
        segment_2_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'セグメント2タグID',
            }),
            t.Null(),
          ]),
        ),
        segment_3_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'セグメント3タグID',
            }),
            t.Null(),
          ]),
        ),
        scheduled_purchase_date: t.Optional(
          t.Union([
            t.String({ example: '2019-12-17', description: '購入予定日 (yyyy-mm-dd)' }),
            t.Null(),
          ]),
        ),
        scheduled_purchase_end_date: t.Optional(
          t.Union([
            t.String({ example: '2019-12-20', description: '購入予定終了日 (yyyy-mm-dd)' }),
            t.Null(),
          ]),
        ),
      }),
      { description: '購買申請の項目行一覧（配列）' },
    ),
  ),
  purchase_request_custom_values: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'カスタム項目値ID',
          }),
        ),
        custom_form_part_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'カスタムフォーム項目ID',
        }),
        json_value: t.Optional(
          t.Object(
            {
              single_line_string: t.Optional(
                t.Union([t.String({ description: '1行テキスト' }), t.Null()]),
              ),
              multi_line_string: t.Optional(
                t.Union([t.String({ description: '複数行テキスト' }), t.Null()]),
              ),
              single_date: t.Optional(
                t.Union([
                  t.String({ example: '2019-12-17', description: '日付 (yyyy-mm-dd)' }),
                  t.Null(),
                ]),
              ),
              date_range: t.Optional(
                t.Union([
                  t.Object(
                    {
                      start_date: t.Optional(
                        t.Union([
                          t.String({ example: '2019-12-17', description: '開始日 (yyyy-mm-dd)' }),
                          t.Null(),
                        ]),
                      ),
                      end_date: t.Optional(
                        t.Union([
                          t.String({ example: '2019-12-20', description: '終了日 (yyyy-mm-dd)' }),
                          t.Null(),
                        ]),
                      ),
                    },
                    { description: '日付期間' },
                  ),
                  t.Null(),
                ]),
              ),
              number: t.Optional(t.Union([t.Number({ description: '数値' }), t.Null()])),
              pulldown: t.Optional(t.Union([t.String({ description: 'プルダウン値' }), t.Null()])),
              checkbox: t.Optional(
                t.Array(t.String(), { description: 'チェックボックス値（配列）' }),
              ),
              radio_button: t.Optional(
                t.Union([t.String({ description: 'ラジオボタン値' }), t.Null()]),
              ),
            },
            { description: 'カスタム項目の値(項目種別により形式が異なる)' },
          ),
        ),
      }),
      { description: 'カスタム項目の値一覧（配列）' },
    ),
  ),
})

export const PurchaseRequestUpdateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  purchase_request_form_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '購買申請の申請フォームID',
  }),
  status: t.UnionEnum(['draft', 'in_progress'], {
    example: 'draft',
    description:
      '申請ステータス<br>\ndraft を指定した時は下書きで購買申請を更新します。<br>\nin_progress を指定した時は申請中で購買申請を更新します。\n',
    default: undefined,
  }),
  applicant_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '申請者グループID',
      }),
      t.Null(),
    ]),
  ),
  title: t.Optional(t.String({ example: '大阪出張', description: '申請タイトル' })),
  description: t.Optional(
    t.Union([t.String({ example: '出張に伴う備品購入', description: '申請の説明' }), t.Null()]),
  ),
  occurrence_start_date: t.Optional(
    t.Union([
      t.String({ example: '2019-12-17', description: '発生開始日 (yyyy-mm-dd)' }),
      t.Null(),
    ]),
  ),
  occurrence_end_date: t.Optional(
    t.Union([
      t.String({ example: '2019-12-20', description: '発生終了日 (yyyy-mm-dd)' }),
      t.Null(),
    ]),
  ),
  approval_flow_route_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '申請経路ID（申請フォーム詳細の取得APIのレスポンスの flow_routes の id を指定してください。申請経路一覧の取得API /api/1/approval_flow_routes のレスポンスの id とは異なる値です）',
      }),
      t.Null(),
    ]),
  ),
  approval_flow_approver_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '申請経路の承認者ユーザーID',
      }),
      t.Null(),
    ]),
  ),
  approval_flow_group_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '申請経路の承認グループID',
      }),
      t.Null(),
    ]),
  ),
  purchase_request_lines: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '購買申請の項目行ID（新規行の場合は指定しない）',
          }),
        ),
        line_order: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            example: 0,
            description: '行番号',
          }),
        ),
        amount: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000,
          description: '金額',
        }),
        content: t.Optional(t.String({ example: '備品購入', description: '内容' })),
        selected_payment_methods: t.Optional(
          t.Array(t.String({ example: 'cash' }), { description: '選択された支払方法' }),
        ),
        receipt_ids: t.Optional(
          t.Array(
            t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
            { description: 'ファイルボックス（証憑ファイル）ID（配列）' },
          ),
        ),
        receipt_field_values: t.Optional(
          t.Array(
            t.Object({
              field_id: t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description: 'ファイル添付項目ID',
              }),
              receipt_ids: t.Optional(
                t.Array(
                  t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
                  { description: 'ファイルボックス（証憑ファイル）ID（配列）' },
                ),
              ),
            }),
            { description: 'ファイル添付項目の値一覧（配列）' },
          ),
        ),
        section_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '部門ID',
            }),
            t.Null(),
          ]),
        ),
        partner_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '取引先ID',
            }),
            t.Null(),
          ]),
        ),
        item_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '品目ID',
            }),
            t.Null(),
          ]),
        ),
        tag_ids: t.Optional(
          t.Array(
            t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
            { description: 'メモタグID（配列）' },
          ),
        ),
        segment_1_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'セグメント1タグID',
            }),
            t.Null(),
          ]),
        ),
        segment_2_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'セグメント2タグID',
            }),
            t.Null(),
          ]),
        ),
        segment_3_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'セグメント3タグID',
            }),
            t.Null(),
          ]),
        ),
        scheduled_purchase_date: t.Optional(
          t.Union([
            t.String({ example: '2019-12-17', description: '購入予定日 (yyyy-mm-dd)' }),
            t.Null(),
          ]),
        ),
        scheduled_purchase_end_date: t.Optional(
          t.Union([
            t.String({ example: '2019-12-20', description: '購入予定終了日 (yyyy-mm-dd)' }),
            t.Null(),
          ]),
        ),
      }),
      { description: '購買申請の項目行一覧（配列）' },
    ),
  ),
  purchase_request_custom_values: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'カスタム項目値ID',
          }),
        ),
        custom_form_part_id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'カスタムフォーム項目ID',
        }),
        json_value: t.Optional(
          t.Object(
            {
              single_line_string: t.Optional(
                t.Union([t.String({ description: '1行テキスト' }), t.Null()]),
              ),
              multi_line_string: t.Optional(
                t.Union([t.String({ description: '複数行テキスト' }), t.Null()]),
              ),
              single_date: t.Optional(
                t.Union([
                  t.String({ example: '2019-12-17', description: '日付 (yyyy-mm-dd)' }),
                  t.Null(),
                ]),
              ),
              date_range: t.Optional(
                t.Union([
                  t.Object(
                    {
                      start_date: t.Optional(
                        t.Union([
                          t.String({ example: '2019-12-17', description: '開始日 (yyyy-mm-dd)' }),
                          t.Null(),
                        ]),
                      ),
                      end_date: t.Optional(
                        t.Union([
                          t.String({ example: '2019-12-20', description: '終了日 (yyyy-mm-dd)' }),
                          t.Null(),
                        ]),
                      ),
                    },
                    { description: '日付期間' },
                  ),
                  t.Null(),
                ]),
              ),
              number: t.Optional(t.Union([t.Number({ description: '数値' }), t.Null()])),
              pulldown: t.Optional(t.Union([t.String({ description: 'プルダウン値' }), t.Null()])),
              checkbox: t.Optional(
                t.Array(t.String(), { description: 'チェックボックス値（配列）' }),
              ),
              radio_button: t.Optional(
                t.Union([t.String({ description: 'ラジオボタン値' }), t.Null()]),
              ),
            },
            { description: 'カスタム項目の値(項目種別により形式が異なる)' },
          ),
        ),
      }),
      { description: 'カスタム項目の値一覧（配列）' },
    ),
  ),
})

export const PurchaseRequestPurchaseBudgetResponseSchema = t.Object(
  {
    tracking_status: t.UnionEnum(['in_progress', 'approved', 'not_tracked'], {
      example: 'approved',
      description:
        '予算追跡状態 (in_progress: 申請中, approved: 承認済み, not_tracked: 追跡対象外)',
      default: undefined,
    }),
    purchase_request_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 2001,
      description: '対象の購買申請ID',
    }),
    purchase_budget_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1001,
        description: '購買予算ID。tracking_status が not_tracked の場合は null です',
      }),
      t.Null(),
    ]),
    budget_amount: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100000,
        description: '購買予算額（円）。tracking_status が not_tracked の場合は null です',
      }),
      t.Null(),
    ]),
    consumed_amount: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 65000,
        description:
          '購買予算全体の税込消化額（円）。tracking_status が not_tracked の場合は null です',
      }),
      t.Null(),
    ]),
    consumed_tax_excluded_amount: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 59091,
        description:
          '購買予算全体の税抜消化額（円）。tracking_status が not_tracked の場合は null です',
      }),
      t.Null(),
    ]),
    consumed_tax_amount: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 5909,
        description:
          '購買予算全体の消費税額（円）。tracking_status が not_tracked の場合は null です',
      }),
      t.Null(),
    ]),
    budget_consumptions: t.Array(
      t.Object(
        {
          amount: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 40000,
            description: '税込消化額（円）。取消や調整により負数になり得ます',
          }),
          source: t.Object(
            {
              type: t.UnionEnum(
                [
                  'expense_application',
                  'payment_request',
                  'freee_card_statement_line',
                  'sweeep_document',
                  'sweeep_invoice',
                  'deal',
                ],
                {
                  example: 'expense_application',
                  description:
                    '消化元リソースの種別 (expense_application: 経費申請, payment_request: 支払依頼, freee_card_statement_line: freeeカード明細, sweeep_document: sweeep v2 の支払依頼, sweeep_invoice: sweeep v2 の請求書, deal: 取引)',
                  default: undefined,
                },
              ),
              id: t.Union([
                t.String({
                  example: '3001',
                  description:
                    '消化元サービスにおけるリソースID。リソース間で型が異なるため文字列で返します。取得できない場合は null です',
                }),
                t.Null(),
              ]),
              display_name: t.Union([
                t.String({
                  example: '備品購入の立替精算',
                  description: '消化元を人が識別するための表示名。取得できない場合は null です',
                }),
                t.Null(),
              ]),
              workflow_status: t.Union([
                t.UnionEnum(['in_progress', 'approved', 'feedback'], {
                  example: 'approved',
                  description:
                    'ワークフローを持つ消化元の状態 (in_progress: 申請中, approved: 承認済み, feedback: 差戻し)。対象外または取得できない場合は null です',
                  default: undefined,
                }),
                t.Null(),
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
  { additionalProperties: false, description: '購買申請に対する購買予算、および予算消化' },
)

export const ApprovalFlowRoutesIndexResponseSchema = t.Object({
  approval_flow_routes: t.Array(
    t.Object({
      id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '申請経路ID',
      }),
      name: t.String({ example: '申請経路', description: '申請経路名' }),
      description: t.String({
        example: '申請経路の説明',
        description: '申請経路の説明（未設定の場合は空文字列になります）',
      }),
      user_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description:
            '申請経路を作成したユーザーのユーザーID（削除済みのユーザーでもIDは返ります。作成ユーザーが記録されていない場合は null になります）',
        }),
        t.Null(),
      ]),
      definition_system: t.Boolean({
        example: true,
        description:
          'システムにより自動作成された申請経路かどうか（true の場合、freee が自動作成した申請経路であることを示します）',
      }),
      first_step_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '最初の承認ステップのID',
      }),
      usages: t.Array(
        t.UnionEnum(
          [
            'TxnApproval',
            'ExpenseApplication',
            'PaymentRequest',
            'ApprovalRequest',
            'DocApproval',
            'PurchaseRequest',
          ],
          { example: 'TxnApproval', default: undefined },
        ),
        {
          description:
            '申請種別（申請経路を使用できる申請種別を示します。例えば、ApprovalRequest の場合は、各種申請で使用できる申請経路です。）\n* `TxnApproval` - 仕訳承認\n* `ExpenseApplication` - 経費精算\n* `PaymentRequest` - 支払依頼\n* `ApprovalRequest` - 各種申請\n* `DocApproval` - 請求書等 (見積書・納品書・請求書・発注書)\n* `PurchaseRequest` - 購買申請',
        },
      ),
      request_form_ids: t.Array(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '申請フォームID',
        }),
        {
          description:
            '申請経路で利用できる申請フォームID配列（無効化・削除された申請フォームは含まれません）',
        },
      ),
      default_route: t.Boolean({
        example: true,
        description:
          '基本経路として設定されているかどうか<br><br>\nリクエストパラメータusageに下記のいずれかが指定され、かつ、基本経路の場合はtrueになります。\n* `TxnApproval` - 仕訳承認\n* `ExpenseApplication` - 経費精算\n* `PaymentRequest` - 支払依頼\n* `ApprovalRequest`(リクエストパラメータrequest_form_idを同時に指定) - 各種申請\n* `DocApproval` - 請求書等 (見積書・納品書・請求書・発注書)\n\n<a href="https://support.freee.co.jp/hc/ja/articles/900000507963" target="_blank">申請フォームの基本経路設定</a>\n',
      }),
    }),
    { description: '申請経路の一覧' },
  ),
})

export const ApprovalFlowRouteResponseSchema = t.Object({
  approval_flow_route: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '申請経路ID',
    }),
    name: t.String({ example: '申請経路', description: '申請経路名' }),
    description: t.String({
      example: '申請経路の説明',
      description: '申請経路の説明（未設定の場合は空文字列になります）',
    }),
    user_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '申請経路を作成したユーザーのユーザーID（削除済みのユーザーでもIDは返ります。作成ユーザーが記録されていない場合は null になります）',
      }),
      t.Null(),
    ]),
    definition_system: t.Boolean({
      example: true,
      description:
        'システムにより自動作成された申請経路かどうか（true の場合、freee が自動作成した申請経路であることを示します）',
    }),
    first_step_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '最初の承認ステップのID（steps に含まれる先頭の承認ステップのIDと一致します）',
    }),
    usages: t.Array(
      t.UnionEnum(
        [
          'TxnApproval',
          'ExpenseApplication',
          'PaymentRequest',
          'ApprovalRequest',
          'DocApproval',
          'PurchaseRequest',
        ],
        { example: 'TxnApproval', default: undefined },
      ),
      {
        description:
          '申請種別（申請経路を使用できる申請種別を示します。例えば、ApprovalRequest の場合は、各種申請で使用できる申請経路です。）\n* `TxnApproval` - 仕訳承認\n* `ExpenseApplication` - 経費精算\n* `PaymentRequest` - 支払依頼\n* `ApprovalRequest` - 各種申請\n* `DocApproval` - 請求書等 (見積書・納品書・請求書・発注書)\n* `PurchaseRequest` - 購買申請',
      },
    ),
    request_form_ids: t.Array(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '申請フォームID',
      }),
      {
        description:
          '申請経路で利用できる申請フォームID配列（無効化・削除された申請フォームは含まれません）',
      },
    ),
    steps: t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '承認ステップID',
        }),
        next_step_id: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 2,
            description: '次の承認ステップID（最後の承認ステップの場合は null になります）',
          }),
          t.Null(),
        ]),
        resource_type: t.UnionEnum(
          [
            'predefined_user',
            'selected_user',
            'unspecified',
            'and_resource',
            'or_resource',
            'and_position',
            'or_position',
            'switchable',
          ],
          {
            example: 'predefined_user',
            description:
              '承認方法\n* `predefined_user` - メンバー指定 (1人)\n* `selected_user` - 申請時にメンバー指定\n* `unspecified` - 指定なし\n* `and_resource` - メンバー指定 (複数、全員の承認)\n* `or_resource` - メンバー指定 (複数、1人の承認)\n* `and_position` - 役職指定 (複数、全員の承認)\n* `or_position` - 役職指定 (複数、1人の承認)\n* `switchable` - 条件分岐（金額・役職などの評価値で承認ステップが分岐する）',
            default: undefined,
          },
        ),
        users_ids: t.Array(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 3,
            description: '承認者のユーザーID',
          }),
          {
            description:
              '承認者のユーザーID (配列)。resource_type が predefined_user / and_resource / or_resource の場合に承認者のユーザーIDが入ります。申請経路上で承認者となるメンバーが確定しない resource_type（selected_user / unspecified / and_position / or_position / switchable）の場合は空の配列になります。',
          },
        ),
        approver_determination_type: t.Optional(
          t.Union([
            t.Literal('applicant_group', {
              example: 'applicant_group',
              description:
                '承認者の決定方法。役職指定（申請者の所属部門）の承認ステップの場合のみ設定され、それ以外はnullになります。\n* `applicant_group` - 申請者の所属部門に追従して承認者を決定する',
            }),
            t.Null(),
          ]),
        ),
        group: t.Optional(
          t.Union([
            t.Object(
              {
                id: t.Integer({
                  format: 'int64',
                  minimum: 1,
                  maximum: 9007199254740991,
                  example: 1,
                  description: '部門ID',
                }),
                name: t.String({
                  example: '営業部',
                  description: '部門名。削除済みの部門の場合は「削除済み部門」になります。',
                }),
              },
              {
                description:
                  '承認ステップの部門。役職指定（申請時に部門指定）または部門および役職指定の承認ステップで部門が指定されている場合のみ設定され、それ以外はnullになります。',
              },
            ),
            t.Null(),
          ]),
        ),
        position_types: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description: '役職ID',
              }),
              name: t.String({
                example: '部長',
                description: '役職名。削除済みの役職の場合は「削除済み役職」になります。',
              }),
            }),
            {
              description:
                '承認ステップの役職 (配列)。承認ステップのresource_typeがand_position、or_positionの場合に設定され、それ以外は空の配列になります。',
            },
          ),
        ),
        switching_rules: t.Optional(
          t.Array(
            t.Object({
              next_step_id: t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 3,
                description: '条件を満たした場合に分岐する承認ステップID',
              }),
              conditions: t.Array(
                t.Object({
                  switch_evaluation_key: t.Optional(
                    t.Union([
                      t.UnionEnum(
                        ['total_amount_jpy', 'applicant_position_type', 'no_approver_present'],
                        {
                          example: 'total_amount_jpy',
                          description:
                            '判定対象\n* `total_amount_jpy` - 申請金額 (円)\n* `applicant_position_type` - 申請者の役職 (valuesには役職IDが入ります。役職なしの場合はno_position)\n* `no_approver_present` - 承認者が不在かどうか',
                          default: undefined,
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  operator: t.UnionEnum(
                    [
                      'greater_than_or_equal',
                      'less_than_or_equal',
                      'contains',
                      'not_contains',
                      'of',
                    ],
                    {
                      example: 'greater_than_or_equal',
                      description:
                        '判定対象とvaluesを比較する演算子\n* `greater_than_or_equal` - valuesの値以上\n* `less_than_or_equal` - valuesの値以下\n* `contains` - valuesの値のいずれかに一致する\n* `not_contains` - valuesの値のいずれにも一致しない\n* `of` - valuesの値と一致する',
                      default: undefined,
                    },
                  ),
                  values: t.Array(t.String({ example: '100000', description: '判定値' }), {
                    description: '判定値 (配列)',
                  }),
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
})

export const SegmentTagSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 101,
    description:
      'セグメントタグID。更新・削除APIのパスパラメータや、取引・振替伝票の明細に指定します。',
  }),
  name: t.String({
    maxLength: 100,
    example: 'プロジェクトA',
    description: 'セグメントタグ名 (100文字以内)。事業所内の同じセグメント区分で重複しません。',
  }),
  description: t.Union([
    t.String({
      maxLength: 30,
      example: '新規事業の収支管理用',
      description: '備考 (30文字以内)。未設定の場合は null が返ります。',
    }),
    t.Null(),
  ]),
  shortcut1: t.Union([
    t.String({
      maxLength: 20,
      example: 'PROJECT',
      description:
        'ショートカット1 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。未設定の場合は null が返ります。',
    }),
    t.Null(),
  ]),
  shortcut2: t.Union([
    t.String({
      maxLength: 20,
      example: '123',
      description:
        'ショートカット2 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。未設定の場合は null が返ります。',
    }),
    t.Null(),
  ]),
  code: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9a-zA-Z_-]+$',
        maxLength: 20,
        example: 'code001',
        description:
          'セグメントタグコード (20文字以内)。事業所の設定でセグメントタグコードを使用する設定にしている場合のみレスポンスに含まれます。コードが未設定の場合は null が返ります。',
      }),
      t.Null(),
    ]),
  ),
  update_date: t.Date({
    example: '2026-07-15',
    description:
      'セグメントタグの最終更新日 (yyyy-mm-dd, JST)。一覧取得APIの start_update_date / end_update_date による絞り込みの対象です。',
  }),
})

export const SegmentTagResponseSchema = t.Object({ segment_tag: SegmentTagSchema })

export const SegmentTagParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: 'セグメントタグを作成・更新する対象の事業所ID',
  }),
  name: t.String({
    maxLength: 100,
    example: 'プロジェクトA',
    description: 'セグメントタグ名 (100文字以内)。事業所内の同じセグメント区分で重複できません。',
  }),
  description: t.Optional(
    t.Union([
      t.String({
        maxLength: 30,
        example: '新規事業の収支管理用',
        description: '備考 (30文字以内)。省略した場合は未設定（null）になります。',
      }),
      t.Null(),
    ]),
  ),
  shortcut1: t.Optional(
    t.Union([
      t.String({
        maxLength: 20,
        example: 'PROJECT',
        description:
          'ショートカット1 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。省略した場合は未設定（null）になります。',
      }),
      t.Null(),
    ]),
  ),
  shortcut2: t.Optional(
    t.Union([
      t.String({
        maxLength: 20,
        example: '123',
        description:
          'ショートカット2 (20文字以内)。Web画面などでセグメントタグを検索する際のキーワードとして使用します。省略した場合は未設定（null）になります。',
      }),
      t.Null(),
    ]),
  ),
  code: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9a-zA-Z_-]+$',
        maxLength: 20,
        example: 'code001',
        description:
          'セグメントタグコード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。事業所内の同じセグメント区分で重複できません。事業所の設定でセグメントタグコードを使用する設定にしている場合のみ保存され、設定が無効の場合は指定しても保存されません。省略した場合は未設定（null）になります。',
      }),
      t.Null(),
    ]),
  ),
})

export const InvoiceIndexResponseSchema = t.Object({
  invoices: t.Array(
    t.Object({
      id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 101,
        description: '請求書ID',
      }),
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID',
      }),
      issue_date: t.String({ example: '2019-12-17', description: '請求日 (yyyy-mm-dd)' }),
      partner_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 201,
          description: '取引先ID',
        }),
        t.Null(),
      ]),
      partner_code: t.Union([
        t.String({
          example: 'code001',
          description: '取引先コード（事業所で取引先コードの利用設定が有効な場合のみ値が入ります）',
        }),
        t.Null(),
      ]),
      invoice_number: t.String({ example: 'A001', description: '請求書番号' }),
      title: t.Union([t.String({ example: '請求書', description: 'タイトル' }), t.Null()]),
      due_date: t.Union([
        t.String({ example: '2019-12-17', description: '期日 (yyyy-mm-dd)' }),
        t.Null(),
      ]),
      total_amount: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 108000,
        description: '合計金額',
      }),
      total_vat: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 8000,
        description: '消費税',
      }),
      sub_total: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100000,
        description: '小計',
      }),
      booking_date: t.Union([
        t.String({ example: '2019-12-17', description: '売上計上日' }),
        t.Null(),
      ]),
      description: t.Union([t.String({ example: '８月分請求書', description: '概要' }), t.Null()]),
      invoice_status: t.UnionEnum(
        ['draft', 'applying', 'remanded', 'rejected', 'approved', 'submitted', 'unsubmitted'],
        {
          description:
            '請求書ステータス  (draft: 下書き, applying: 申請中, remanded: 差し戻し, rejected: 却下, approved: 承認済み, submitted: 送付済み, unsubmitted: 請求書の承認フローが無効の場合のみ、unsubmitted（送付待ち）の値をとります)',
          default: undefined,
        },
      ),
      payment_status: t.UnionEnum(['', 'unsettled', 'settled'], {
        description: '入金ステータス  (unsettled: 入金待ち, settled: 入金済み)',
        default: undefined,
      }),
      payment_date: t.Union([
        t.String({
          example: '2019-12-17',
          description:
            '入金日 (yyyy-mm-dd)。入金ステータス(payment_status)が settled の場合のみ日付が入ります',
        }),
        t.Null(),
      ]),
      web_published_at: t.Union([
        t.String({ example: '2019-12-17T19:00:00+09:00', description: 'Web共有日時(最新)' }),
        t.Null(),
      ]),
      web_downloaded_at: t.Union([
        t.String({
          example: '2019-12-17T19:00:00+09:00',
          description: 'Web共有ダウンロード日時(最新)',
        }),
        t.Null(),
      ]),
      web_confirmed_at: t.Union([
        t.String({
          example: '2019-12-17T19:00:00+09:00',
          description: 'Web共有取引先確認日時(最新)',
        }),
        t.Null(),
      ]),
      mail_sent_at: t.Union([
        t.String({ example: '2019-12-17T19:00:00+09:00', description: 'メール送信日時(最新)' }),
        t.Null(),
      ]),
      posting_status: t.UnionEnum(
        [
          '',
          'unrequested',
          'preview_registered',
          'preview_failed',
          'ordered',
          'order_failed',
          'printing',
          'canceled',
          'posted',
          'cancel',
          'ordering',
          'bounced',
        ],
        {
          example: 'unrequested',
          description:
            '郵送ステータス(unrequested: リクエスト前, preview_registered: プレビュー登録, preview_failed: プレビュー登録失敗, ordered: 注文中, order_failed: 注文失敗, printing: 印刷中, canceled: キャンセル, posted: 投函済み, cancel: 注文前キャンセル, ordering: 注文処理中, bounced: 郵送不達)',
          default: undefined,
        },
      ),
      partner_name: t.Union([
        t.String({ example: 'freeeパートナー', description: '取引先名' }),
        t.Null(),
      ]),
      partner_display_name: t.Union([
        t.String({ example: '株式会社freeeパートナー', description: '請求書に表示する取引先名' }),
        t.Null(),
      ]),
      partner_title: t.Union([
        t.String({ example: '御中', description: '敬称（御中、様、(空白)の3つから選択）' }),
        t.Null(),
      ]),
      partner_zipcode: t.Union([
        t.String({ example: '000-0000', description: '郵便番号' }),
        t.Null(),
      ]),
      partner_prefecture_code: t.Union([
        t.Integer({
          format: 'int64',
          minimum: -1,
          maximum: 46,
          example: 4,
          description:
            '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
        }),
        t.Null(),
      ]),
      partner_prefecture_name: t.Union([
        t.String({ example: '秋田県', description: '都道府県' }),
        t.Null(),
      ]),
      partner_address1: t.Union([
        t.String({ example: '湯沢市', description: '市区町村・番地' }),
        t.Null(),
      ]),
      partner_address2: t.Union([
        t.String({ example: 'Aビル', description: '建物名・部屋番号など' }),
        t.Null(),
      ]),
      partner_contact_info: t.Union([
        t.String({ example: '営業担当', description: '取引先担当者名' }),
        t.Null(),
      ]),
      company_name: t.String({ example: 'freee株式会社', description: '事業所名' }),
      company_zipcode: t.Union([
        t.String({ example: '000-0000', description: '郵便番号' }),
        t.Null(),
      ]),
      company_prefecture_code: t.Union([
        t.Integer({
          format: 'int64',
          minimum: -1,
          maximum: 46,
          example: 12,
          description:
            '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
        }),
        t.Null(),
      ]),
      company_prefecture_name: t.Union([
        t.String({ example: '東京都', description: '都道府県' }),
        t.Null(),
      ]),
      company_address1: t.Union([
        t.String({ example: 'ＸＸ区ＸＸ１−１−１', description: '市区町村・番地' }),
        t.Null(),
      ]),
      company_address2: t.Union([
        t.String({ example: 'ビル1F', description: '建物名・部屋番号など' }),
        t.Null(),
      ]),
      company_contact_info: t.Union([
        t.String({ example: '法人営業担当', description: '事業所担当者名' }),
        t.Null(),
      ]),
      payment_type: t.UnionEnum(['', 'transfer', 'direct_debit'], {
        example: 'transfer',
        description: '支払方法 (振込: transfer, 引き落とし: direct_debit)',
        default: undefined,
      }),
      payment_bank_info: t.Union([
        t.String({ example: 'ＸＸ銀行ＹＹ支店1111111', description: '支払口座' }),
        t.Null(),
      ]),
      message: t.Union([
        t.String({ example: '下記の通りご請求申し上げます。', description: 'メッセージ' }),
        t.Null(),
      ]),
      notes: t.Union([
        t.String({ example: '毎度ありがとうございます', description: '備考' }),
        t.Null(),
      ]),
      invoice_layout: t.UnionEnum(
        [
          'default_classic',
          'standard_classic',
          'envelope_classic',
          'carried_forward_standard_classic',
          'carried_forward_envelope_classic',
          'default_modern',
          'standard_modern',
          'envelope_modern',
        ],
        {
          example: 'default_classic',
          description:
            '請求書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `carried_forward_standard_classic` - レイアウト３（繰越金額欄あり）/クラシック\n\n* `carried_forward_envelope_classic` - 封筒２（繰越金額欄あり）/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
          default: undefined,
        },
      ),
      tax_entry_method: t.UnionEnum(['', 'inclusive', 'exclusive'], {
        example: 'exclusive',
        description: '請求書の消費税計算方法(inclusive: 内税, exclusive: 外税)',
        default: undefined,
      }),
      deal_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '取引ID (invoice_statusがsubmitted, unsubmittedの時IDが表示されます)',
        }),
        t.Null(),
      ]),
      invoice_contents: t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '請求内容ID',
          }),
          order: t.Union([
            t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 2147483647,
              example: 1,
              description: '順序',
            }),
            t.Null(),
          ]),
          type: t.UnionEnum(['normal', 'discount', 'text'], {
            example: 'normal',
            description: '行の種類',
            default: undefined,
          }),
          qty: t.Number({ example: 1, description: '数量' }),
          unit: t.Union([t.String({ example: '個', description: '単位' }), t.Null()]),
          unit_price: t.Number({ example: 1, description: '単価' }),
          amount: t.Integer({
            format: 'int64',
            minimum: -9223372036854776000,
            maximum: 9223372036854776000,
            example: 108000,
            description:
              '内税/外税の判別とamountの税込み、税抜きについて\n<ul>\n<li>tax_entry_methodがexclusive (外税)の場合</li>\n<ul>\n<li>amount: 消費税抜きの金額</li>\n<li>vat: 消費税の金額</li>\n</ul>\n<li>tax_entry_methodがinclusive (内税)の場合</li>\n<ul>\n<li>amount: 消費税込みの金額</li>\n<li>vat: 消費税の金額</li>\n</ul>\n</ul>\n',
          }),
          vat: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 8000,
            description: '消費税額',
          }),
          reduced_vat: t.Boolean({
            example: true,
            description: '軽減税率税区分（true: 対象、false: 対象外）',
          }),
          description: t.Union([t.String({ example: '備考', description: '備考' }), t.Null()]),
          account_item_id: t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '勘定科目ID',
            }),
            t.Null(),
          ]),
          account_item_name: t.Union([
            t.String({ example: '売上', description: '勘定科目名' }),
            t.Null(),
          ]),
          tax_code: t.Union([
            t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 2147483647,
              example: 1,
              description: '税区分コード',
            }),
            t.Null(),
          ]),
          item_id: t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '品目ID',
            }),
            t.Null(),
          ]),
          item_name: t.Union([t.String({ example: 'freee会計', description: '品目' }), t.Null()]),
          section_id: t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '部門ID',
            }),
            t.Null(),
          ]),
          section_name: t.Union([t.String({ example: '開発部', description: '部門' }), t.Null()]),
          tag_ids: t.Array(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'メモタグID',
            }),
          ),
          tag_names: t.Array(t.String({ example: 'メモタグ', description: 'メモタグ' })),
          segment_1_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description: 'セグメント１タグID',
              }),
              t.Null(),
            ]),
          ),
          segment_1_tag_name: t.Optional(
            t.Union([
              t.String({ example: 'セグメント１', description: 'セグメント１タグ名' }),
              t.Null(),
            ]),
          ),
          segment_2_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description: 'セグメント２タグID',
              }),
              t.Null(),
            ]),
          ),
          segment_2_tag_name: t.Optional(
            t.Union([
              t.String({ example: 'セグメント２', description: 'セグメント２タグ名' }),
              t.Null(),
            ]),
          ),
          segment_3_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description: 'セグメント３タグID',
              }),
              t.Null(),
            ]),
          ),
          segment_3_tag_name: t.Optional(
            t.Union([
              t.String({ example: 'セグメント３', description: 'セグメント３タグ名' }),
              t.Null(),
            ]),
          ),
        }),
        { description: '請求内容' },
      ),
      total_amount_per_vat_rate: t.Object({
        vat_5: t.Integer({
          format: 'int64',
          maximum: 9223372036854776000,
          example: 0,
          description: '税率5%の税込み金額合計',
        }),
        vat_8: t.Integer({
          format: 'int64',
          maximum: 9223372036854776000,
          example: 108000,
          description: '税率8%の税込み金額合計',
        }),
        reduced_vat_8: t.Integer({
          format: 'int64',
          maximum: 9223372036854776000,
          example: 0,
          description: '軽減税率8%の税込み金額合計',
        }),
        vat_10: t.Integer({
          format: 'int64',
          maximum: 9223372036854776000,
          example: 0,
          description: '税率10%の税込み金額合計',
        }),
      }),
    }),
  ),
})

export const InvoiceResponseSchema = t.Object({
  invoice: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 101,
      description: '請求書ID',
    }),
    company_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    issue_date: t.String({ example: '2019-12-17', description: '請求日 (yyyy-mm-dd)' }),
    partner_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 201,
        description: '取引先ID',
      }),
      t.Null(),
    ]),
    partner_code: t.Union([
      t.String({
        example: 'code001',
        description: '取引先コード（事業所で取引先コードの利用設定が有効な場合のみ値が入ります）',
      }),
      t.Null(),
    ]),
    invoice_number: t.String({ example: 'A001', description: '請求書番号' }),
    title: t.Union([t.String({ example: '請求書', description: 'タイトル' }), t.Null()]),
    due_date: t.Union([
      t.String({ example: '2019-12-17', description: '期日 (yyyy-mm-dd)' }),
      t.Null(),
    ]),
    total_amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 108000,
      description: '合計金額',
    }),
    total_vat: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 8000,
      description: '消費税',
    }),
    sub_total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 100000,
      description: '小計',
    }),
    booking_date: t.Union([
      t.String({ example: '2019-12-17', description: '売上計上日' }),
      t.Null(),
    ]),
    description: t.Union([t.String({ example: '８月分請求書', description: '概要' }), t.Null()]),
    invoice_status: t.UnionEnum(
      ['draft', 'applying', 'remanded', 'rejected', 'approved', 'submitted', 'unsubmitted'],
      {
        description:
          '請求書ステータス  (draft: 下書き, applying: 申請中, remanded: 差し戻し, rejected: 却下, approved: 承認済み, submitted: 送付済み, unsubmitted: 請求書の承認フローが無効の場合のみ、unsubmitted（送付待ち）の値をとります)',
        default: undefined,
      },
    ),
    payment_status: t.UnionEnum(['', 'unsettled', 'settled'], {
      description: '入金ステータス  (unsettled: 入金待ち, settled: 入金済み)',
      default: undefined,
    }),
    payment_date: t.Union([
      t.String({
        example: '2019-12-17',
        description:
          '入金日 (yyyy-mm-dd)。入金ステータス(payment_status)が settled の場合のみ日付が入ります',
      }),
      t.Null(),
    ]),
    web_published_at: t.Union([
      t.String({ example: '2019-12-17T19:00:00+09:00', description: 'Web共有日時(最新)' }),
      t.Null(),
    ]),
    web_downloaded_at: t.Union([
      t.String({
        example: '2019-12-17T19:00:00+09:00',
        description: 'Web共有ダウンロード日時(最新)',
      }),
      t.Null(),
    ]),
    web_confirmed_at: t.Union([
      t.String({
        example: '2019-12-17T19:00:00+09:00',
        description: 'Web共有取引先確認日時(最新)',
      }),
      t.Null(),
    ]),
    mail_sent_at: t.Union([
      t.String({ example: '2019-12-17T19:00:00+09:00', description: 'メール送信日時(最新)' }),
      t.Null(),
    ]),
    posting_status: t.UnionEnum(
      [
        '',
        'unrequested',
        'preview_registered',
        'preview_failed',
        'ordered',
        'order_failed',
        'printing',
        'canceled',
        'posted',
        'cancel',
        'ordering',
        'bounced',
      ],
      {
        example: 'unrequested',
        description:
          '郵送ステータス(unrequested: リクエスト前, preview_registered: プレビュー登録, preview_failed: プレビュー登録失敗, ordered: 注文中, order_failed: 注文失敗, printing: 印刷中, canceled: キャンセル, posted: 投函済み, cancel: 注文前キャンセル, ordering: 注文処理中, bounced: 郵送不達)',
        default: undefined,
      },
    ),
    partner_name: t.Union([
      t.String({ example: 'freeeパートナー', description: '取引先名' }),
      t.Null(),
    ]),
    partner_display_name: t.Union([
      t.String({ example: '株式会社freeeパートナー', description: '請求書に表示する取引先名' }),
      t.Null(),
    ]),
    partner_title: t.Union([
      t.String({ example: '御中', description: '敬称（御中、様、(空白)の3つから選択）' }),
      t.Null(),
    ]),
    partner_zipcode: t.Union([
      t.String({ example: '000-0000', description: '郵便番号' }),
      t.Null(),
    ]),
    partner_prefecture_code: t.Union([
      t.Integer({
        format: 'int64',
        minimum: -1,
        maximum: 46,
        example: 4,
        description:
          '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
      }),
      t.Null(),
    ]),
    partner_prefecture_name: t.Union([
      t.String({ example: '秋田県', description: '都道府県' }),
      t.Null(),
    ]),
    partner_address1: t.Union([
      t.String({ example: '湯沢市', description: '市区町村・番地' }),
      t.Null(),
    ]),
    partner_address2: t.Union([
      t.String({ example: 'Aビル', description: '建物名・部屋番号など' }),
      t.Null(),
    ]),
    partner_contact_info: t.Union([
      t.String({ example: '営業担当', description: '取引先担当者名' }),
      t.Null(),
    ]),
    company_name: t.String({ example: 'freee株式会社', description: '事業所名' }),
    company_zipcode: t.Union([
      t.String({ example: '000-0000', description: '郵便番号' }),
      t.Null(),
    ]),
    company_prefecture_code: t.Union([
      t.Integer({
        format: 'int64',
        minimum: -1,
        maximum: 46,
        example: 12,
        description:
          '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
      }),
      t.Null(),
    ]),
    company_prefecture_name: t.Union([
      t.String({ example: '東京都', description: '都道府県' }),
      t.Null(),
    ]),
    company_address1: t.Union([
      t.String({ example: 'ＸＸ区ＸＸ１−１−１', description: '市区町村・番地' }),
      t.Null(),
    ]),
    company_address2: t.Union([
      t.String({ example: 'ビル1F', description: '建物名・部屋番号など' }),
      t.Null(),
    ]),
    company_contact_info: t.Union([
      t.String({ example: '法人営業担当', description: '事業所担当者名' }),
      t.Null(),
    ]),
    payment_type: t.UnionEnum(['', 'transfer', 'direct_debit'], {
      example: 'transfer',
      description: '支払方法 (振込: transfer, 引き落とし: direct_debit)',
      default: undefined,
    }),
    payment_bank_info: t.Union([
      t.String({ example: 'ＸＸ銀行ＹＹ支店1111111', description: '支払口座' }),
      t.Null(),
    ]),
    message: t.Union([
      t.String({ example: '下記の通りご請求申し上げます。', description: 'メッセージ' }),
      t.Null(),
    ]),
    notes: t.Union([
      t.String({ example: '毎度ありがとうございます', description: '備考' }),
      t.Null(),
    ]),
    invoice_layout: t.UnionEnum(
      [
        'default_classic',
        'standard_classic',
        'envelope_classic',
        'carried_forward_standard_classic',
        'carried_forward_envelope_classic',
        'default_modern',
        'standard_modern',
        'envelope_modern',
      ],
      {
        example: 'default_classic',
        description:
          '請求書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `carried_forward_standard_classic` - レイアウト３（繰越金額欄あり）/クラシック\n\n* `carried_forward_envelope_classic` - 封筒２（繰越金額欄あり）/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
        default: undefined,
      },
    ),
    tax_entry_method: t.UnionEnum(['', 'inclusive', 'exclusive'], {
      example: 'exclusive',
      description: '請求書の消費税計算方法(inclusive: 内税, exclusive: 外税)',
      default: undefined,
    }),
    deal_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '取引ID (invoice_statusがsubmitted, unsubmittedの時IDが表示されます)',
      }),
      t.Null(),
    ]),
    invoice_contents: t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '請求内容ID',
        }),
        order: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 2147483647,
            example: 1,
            description: '順序',
          }),
          t.Null(),
        ]),
        type: t.UnionEnum(['normal', 'discount', 'text'], {
          example: 'normal',
          description: '行の種類',
          default: undefined,
        }),
        qty: t.Number({ example: 1, description: '数量' }),
        unit: t.Union([t.String({ example: '個', description: '単位' }), t.Null()]),
        unit_price: t.Number({ example: 1, description: '単価' }),
        amount: t.Integer({
          format: 'int64',
          minimum: -9223372036854776000,
          maximum: 9223372036854776000,
          example: 108000,
          description:
            '内税/外税の判別とamountの税込み、税抜きについて\n<ul>\n<li>tax_entry_methodがexclusive (外税)の場合</li>\n<ul>\n<li>amount: 消費税抜きの金額</li>\n<li>vat: 消費税の金額</li>\n</ul>\n<li>tax_entry_methodがinclusive (内税)の場合</li>\n<ul>\n<li>amount: 消費税込みの金額</li>\n<li>vat: 消費税の金額</li>\n</ul>\n</ul>\n',
        }),
        vat: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 8000,
          description: '消費税額',
        }),
        reduced_vat: t.Boolean({
          example: true,
          description: '軽減税率税区分（true: 対象、false: 対象外）',
        }),
        description: t.Union([t.String({ example: '備考', description: '備考' }), t.Null()]),
        account_item_id: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '勘定科目ID',
          }),
          t.Null(),
        ]),
        account_item_name: t.Union([
          t.String({ example: '売上', description: '勘定科目名' }),
          t.Null(),
        ]),
        tax_code: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 2147483647,
            example: 1,
            description: '税区分コード',
          }),
          t.Null(),
        ]),
        item_id: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '品目ID',
          }),
          t.Null(),
        ]),
        item_name: t.Union([t.String({ example: 'freee会計', description: '品目' }), t.Null()]),
        section_id: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '部門ID',
          }),
          t.Null(),
        ]),
        section_name: t.Union([t.String({ example: '開発部', description: '部門' }), t.Null()]),
        tag_ids: t.Array(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'メモタグID',
          }),
        ),
        tag_names: t.Array(t.String({ example: 'メモタグ', description: 'メモタグ' })),
        segment_1_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'セグメント１タグID',
            }),
            t.Null(),
          ]),
        ),
        segment_1_tag_name: t.Optional(
          t.Union([
            t.String({ example: 'セグメント１', description: 'セグメント１タグ名' }),
            t.Null(),
          ]),
        ),
        segment_2_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'セグメント２タグID',
            }),
            t.Null(),
          ]),
        ),
        segment_2_tag_name: t.Optional(
          t.Union([
            t.String({ example: 'セグメント２', description: 'セグメント２タグ名' }),
            t.Null(),
          ]),
        ),
        segment_3_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'セグメント３タグID',
            }),
            t.Null(),
          ]),
        ),
        segment_3_tag_name: t.Optional(
          t.Union([
            t.String({ example: 'セグメント３', description: 'セグメント３タグ名' }),
            t.Null(),
          ]),
        ),
      }),
      { description: '請求内容' },
    ),
    total_amount_per_vat_rate: t.Object({
      vat_5: t.Integer({
        format: 'int64',
        maximum: 9223372036854776000,
        example: 0,
        description: '税率5%の税込み金額合計',
      }),
      vat_8: t.Integer({
        format: 'int64',
        maximum: 9223372036854776000,
        example: 108000,
        description: '税率8%の税込み金額合計',
      }),
      reduced_vat_8: t.Integer({
        format: 'int64',
        maximum: 9223372036854776000,
        example: 0,
        description: '軽減税率8%の税込み金額合計',
      }),
      vat_10: t.Integer({
        format: 'int64',
        maximum: 9223372036854776000,
        example: 0,
        description: '税率10%の税込み金額合計',
      }),
    }),
    related_quotation_ids: t.Array(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 3,
        description: '関連する見積書ID',
      }),
      {
        description:
          '関連する見積書ID(配列)<br>\n下記で作成したものが該当します。\n\n<a href="https://support.freee.co.jp/hc/ja/articles/203318410#1-2" target="_blank">見積書・納品書を納品書・請求書に変換する</a><br>\n<a href="https://support.freee.co.jp/hc/ja/articles/209076226" target="_blank">複数の見積書・納品書から合算請求書を作成する</a><br>\n',
      },
    ),
  }),
})

export const InvoiceCreateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  issue_date: t.Optional(t.String({ example: '2019-12-17', description: '請求日 (yyyy-mm-dd)' })),
  partner_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 201,
        description: '取引先ID',
      }),
      t.Null(),
    ]),
  ),
  partner_code: t.Optional(
    t.Union([t.String({ example: 'code001', description: '取引先コード' }), t.Null()]),
  ),
  invoice_number: t.Optional(
    t.String({ example: 'A001', description: '請求書番号 (デフォルト: 自動採番されます)' }),
  ),
  title: t.Optional(t.String({ example: '請求書', description: 'タイトル (デフォルト: 請求書)' })),
  due_date: t.Optional(t.String({ example: '2019-12-17', description: '期日 (yyyy-mm-dd)' })),
  booking_date: t.Optional(t.String({ example: '2019-12-17', description: '売上計上日' })),
  description: t.Optional(t.String({ example: '８月分請求書', description: '概要' })),
  invoice_status: t.Optional(
    t.UnionEnum(['draft', 'issue', 'unsubmitted', 'submitted'], {
      description:
        '請求書ステータス<br>\n<ul>\n  <li>draft: 下書き (デフォルト)</li>\n  <li>(廃止予定) issue: 発行 (送付待ち (unsubmitted) と同じです。)</li>\n  <li>unsubmitted: 送付待ち</li>\n  <li>submitted: 送付済み</li>\n</ul>\nissue, unsubmitted, submitted は請求書承認ワークフローを利用している場合は指定できません。\n',
      default: undefined,
    }),
  ),
  partner_display_name: t.String({
    example: '株式会社freeeパートナー',
    description: '請求書に表示する取引先名',
  }),
  partner_title: t.Union([
    t.String({ example: '御中', description: '敬称（御中、様、(空白)の3つから選択）' }),
    t.Null(),
  ]),
  partner_contact_info: t.Optional(
    t.Union([t.String({ example: '営業担当', description: '取引先担当者名' }), t.Null()]),
  ),
  partner_zipcode: t.Optional(
    t.Union([
      t.String({
        example: '012-0009',
        description:
          '取引先郵便番号 (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
      }),
      t.Null(),
    ]),
  ),
  partner_prefecture_code: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 46,
        example: 4,
        description:
          '取引先都道府県コード（0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄) (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
      }),
      t.Null(),
    ]),
  ),
  partner_address1: t.Optional(
    t.Union([
      t.String({
        example: '湯沢市',
        description:
          '取引先市区町村・番地 (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
      }),
      t.Null(),
    ]),
  ),
  partner_address2: t.Optional(
    t.Union([
      t.String({
        example: 'Aビル',
        description:
          '取引先建物名・部屋番号など (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
      }),
      t.Null(),
    ]),
  ),
  company_name: t.Optional(
    t.String({
      example: 'freee株式会社',
      description: '事業所名 (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_zipcode: t.Optional(
    t.String({
      example: '000-0000',
      description: '郵便番号 (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_prefecture_code: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 46,
      example: 12,
      description:
        '都道府県コード（0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄) (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_address1: t.Optional(
    t.String({
      example: 'ＸＸ区ＹＹ１−１−１',
      description: '市区町村・番地 (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_address2: t.Optional(
    t.String({
      example: 'ビル 1F',
      description: '建物名・部屋番号など (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_contact_info: t.Optional(
    t.String({
      example: '法人営業担当',
      description: '事業所担当者名 (デフォルトは請求書テンプレート情報が補完されます)',
    }),
  ),
  payment_type: t.Optional(
    t.UnionEnum(['transfer', 'direct_debit'], {
      example: 'transfer',
      description: '支払方法 (振込: transfer, 引き落とし: direct_debit)',
      default: undefined,
    }),
  ),
  payment_bank_info: t.Optional(
    t.String({ example: 'ＸＸ銀行ＹＹ支店 1111111', description: '支払口座' }),
  ),
  use_virtual_transfer_account: t.Optional(
    t.UnionEnum(['not_use', 'use'], {
      example: 'use',
      description: '振込専用口座の利用(利用しない: not_use(デフォルト), 利用する: use)',
      default: undefined,
    }),
  ),
  message: t.Optional(
    t.String({
      example: '下記の通りご請求申し上げます。',
      description: 'メッセージ (デフォルト: 下記の通りご請求申し上げます。)',
    }),
  ),
  notes: t.Optional(t.String({ example: '毎度ありがとうございます', description: '備考' })),
  invoice_layout: t.Optional(
    t.UnionEnum(
      [
        'default_classic',
        'standard_classic',
        'envelope_classic',
        'carried_forward_standard_classic',
        'carried_forward_envelope_classic',
        'default_modern',
        'standard_modern',
        'envelope_modern',
      ],
      {
        example: 'default_classic',
        description:
          '請求書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `carried_forward_standard_classic` - レイアウト３（繰越金額欄あり）/クラシック\n\n* `carried_forward_envelope_classic` - 封筒２（繰越金額欄あり）/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
        default: undefined,
      },
    ),
  ),
  tax_entry_method: t.Optional(
    t.UnionEnum(['inclusive', 'exclusive'], {
      example: 'exclusive',
      description: '請求書の消費税計算方法(inclusive: 内税表示, exclusive: 外税表示 (デフォルト))',
      default: undefined,
    }),
  ),
  invoice_contents: t.Optional(
    t.Array(
      t.Object({
        order: t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 2147483647,
          example: 0,
          description: '順序',
        }),
        type: t.UnionEnum(['normal', 'discount', 'text'], {
          example: 'normal',
          description:
            '行の種類\n<ul>\n<li>normal、discountを指定する場合、account_item_id,tax_codeとunit_priceが必須となります。</li>\n<li>normalを指定した場合、qtyが必須となります。</li>\n</ul>',
          default: undefined,
        }),
        qty: t.Optional(
          t.Number({ minimum: 0, maximum: 99999999, example: 1, description: '数量' }),
        ),
        unit: t.Optional(t.String({ example: '個', description: '単位' })),
        unit_price: t.Optional(
          t.Number({
            minimum: -999999999999,
            maximum: 999999999999,
            example: 1,
            description:
              '単価 (tax_entry_method: inclusiveの場合は税込価格、tax_entry_method: exclusiveの場合は税抜価格となります)',
          }),
        ),
        vat: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 8000,
              description: '消費税額',
            }),
            t.Null(),
          ]),
        ),
        description: t.Optional(t.String({ example: '備考', description: '備考' })),
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '勘定科目ID',
          }),
        ),
        tax_code: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 2147483647,
            example: 1,
            description: '税区分コード',
          }),
        ),
        item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '品目ID',
          }),
        ),
        section_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '部門ID',
          }),
        ),
        tag_ids: t.Optional(
          t.Array(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'メモタグID',
            }),
          ),
        ),
        segment_1_tag_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'セグメント１タグID',
          }),
        ),
        segment_2_tag_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'セグメント２タグID',
          }),
        ),
        segment_3_tag_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'セグメント３タグID',
          }),
        ),
      }),
      { description: '請求内容' },
    ),
  ),
})

export const InvoiceUpdateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  issue_date: t.Optional(t.String({ example: '2019-12-17', description: '請求日 (yyyy-mm-dd)' })),
  partner_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 201,
        description: '取引先ID',
      }),
      t.Null(),
    ]),
  ),
  partner_code: t.Optional(
    t.Union([t.String({ example: 'code001', description: '取引先コード' }), t.Null()]),
  ),
  invoice_number: t.Optional(
    t.String({ example: 'A001', description: '請求書番号 (デフォルト: 自動採番されます)' }),
  ),
  title: t.Optional(t.String({ example: '請求書', description: 'タイトル (デフォルト: 請求書)' })),
  due_date: t.Optional(t.String({ example: '2019-12-17', description: '期日 (yyyy-mm-dd)' })),
  booking_date: t.Optional(t.String({ example: '2019-12-17', description: '売上計上日' })),
  description: t.Optional(t.String({ example: '８月分請求書', description: '概要' })),
  invoice_status: t.Optional(
    t.UnionEnum(['draft', 'issue', 'unsubmitted', 'submitted'], {
      description:
        '請求書ステータス<br>\n<ul>\n  <li>draft: 下書き (デフォルト)</li>\n  <li>(廃止予定) issue: 発行 (送付待ち (unsubmitted) と同じです。)</li>\n  <li>unsubmitted: 送付待ち</li>\n  <li>submitted: 送付済み</li>\n</ul>\nissue, unsubmitted は請求書承認ワークフローを利用している場合は、承認済みの請求書にのみ指定できます。<br>\nsubmitted は請求書承認ワークフローを利用している場合は、送付待ちの請求書にのみ指定できます。\n',
      default: undefined,
    }),
  ),
  partner_display_name: t.String({
    example: '株式会社freeeパートナー',
    description: '請求書に表示する取引先名',
  }),
  partner_title: t.Union([
    t.String({ example: '御中', description: '敬称（御中、様、(空白)の3つから選択）' }),
    t.Null(),
  ]),
  partner_contact_info: t.Optional(
    t.Union([t.String({ example: '営業担当', description: '取引先担当者名' }), t.Null()]),
  ),
  partner_zipcode: t.Optional(
    t.Union([
      t.String({
        example: '012-0009',
        description:
          '取引先郵便番号 (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
      }),
      t.Null(),
    ]),
  ),
  partner_prefecture_code: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 46,
        example: 4,
        description:
          '取引先都道府県コード（0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄) (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
      }),
      t.Null(),
    ]),
  ),
  partner_address1: t.Optional(
    t.Union([
      t.String({
        example: '湯沢市',
        description:
          '取引先市区町村・番地 (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
      }),
      t.Null(),
    ]),
  ),
  partner_address2: t.Optional(
    t.Union([
      t.String({
        example: 'Aビル',
        description:
          '取引先建物名・部屋番号など (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
      }),
      t.Null(),
    ]),
  ),
  company_name: t.Optional(
    t.String({
      example: 'freee株式会社',
      description: '事業所名 (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_zipcode: t.Optional(
    t.String({
      example: '000-0000',
      description: '郵便番号 (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_prefecture_code: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 46,
      example: 12,
      description:
        '都道府県コード（0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄) (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_address1: t.Optional(
    t.String({
      example: 'ＸＸ区ＹＹ１−１−１',
      description: '市区町村・番地 (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_address2: t.Optional(
    t.String({
      example: 'ビル 1F',
      description: '建物名・部屋番号など (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_contact_info: t.Optional(
    t.String({
      example: '法人営業担当',
      description: '事業所担当者名 (デフォルトは請求書テンプレート情報が補完されます)',
    }),
  ),
  payment_type: t.Optional(
    t.UnionEnum(['transfer', 'direct_debit'], {
      example: 'transfer',
      description: '支払方法 (振込: transfer, 引き落とし: direct_debit)',
      default: undefined,
    }),
  ),
  payment_bank_info: t.Optional(
    t.String({ example: 'ＸＸ銀行ＹＹ支店 1111111', description: '支払口座' }),
  ),
  use_virtual_transfer_account: t.Optional(
    t.UnionEnum(['not_use', 'use'], {
      example: 'use',
      description: '振込専用口座の利用(利用しない: not_use(デフォルト), 利用する: use)',
      default: undefined,
    }),
  ),
  message: t.Optional(
    t.String({
      example: '下記の通りご請求申し上げます。',
      description: 'メッセージ (デフォルト: 下記の通りご請求申し上げます。)',
    }),
  ),
  notes: t.Optional(t.String({ example: '毎度ありがとうございます', description: '備考' })),
  invoice_layout: t.Optional(
    t.UnionEnum(
      [
        'default_classic',
        'standard_classic',
        'envelope_classic',
        'carried_forward_standard_classic',
        'carried_forward_envelope_classic',
        'default_modern',
        'standard_modern',
        'envelope_modern',
      ],
      {
        example: 'default_classic',
        description:
          '請求書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `carried_forward_standard_classic` - レイアウト３（繰越金額欄あり）/クラシック\n\n* `carried_forward_envelope_classic` - 封筒２（繰越金額欄あり）/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
        default: undefined,
      },
    ),
  ),
  tax_entry_method: t.Optional(
    t.UnionEnum(['inclusive', 'exclusive'], {
      example: 'exclusive',
      description: '請求書の消費税計算方法(inclusive: 内税表示, exclusive: 外税表示 (デフォルト))',
      default: undefined,
    }),
  ),
  invoice_contents: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '請求内容ID',
          }),
        ),
        order: t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 2147483647,
          example: 0,
          description: '順序',
        }),
        type: t.UnionEnum(['normal', 'discount', 'text'], {
          example: 'normal',
          description:
            '行の種類\n<ul>\n<li>normal、discountを指定する場合、account_item_id,tax_codeとunit_priceが必須となります。</li>\n<li>normalを指定した場合、qtyが必須となります。</li>\n</ul>',
          default: undefined,
        }),
        qty: t.Optional(
          t.Number({ minimum: 0, maximum: 99999999, example: 1, description: '数量' }),
        ),
        unit: t.Optional(t.String({ example: '個', description: '単位' })),
        unit_price: t.Optional(
          t.Number({
            minimum: -999999999999,
            maximum: 999999999999,
            example: 1,
            description:
              '単価 (tax_entry_method: inclusiveの場合は税込価格、tax_entry_method: exclusiveの場合は税抜価格となります)',
          }),
        ),
        vat: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 8000,
              description: '消費税額',
            }),
            t.Null(),
          ]),
        ),
        description: t.Optional(t.String({ example: '備考', description: '備考' })),
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '勘定科目ID',
          }),
        ),
        tax_code: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 2147483647,
            example: 1,
            description: '税区分コード',
          }),
        ),
        item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '品目ID',
          }),
        ),
        section_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '部門ID',
          }),
        ),
        tag_ids: t.Optional(
          t.Array(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'メモタグID',
            }),
          ),
        ),
        segment_1_tag_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'セグメント１タグID',
          }),
        ),
        segment_2_tag_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'セグメント２タグID',
          }),
        ),
        segment_3_tag_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'セグメント３タグID',
          }),
        ),
      }),
      { description: '請求内容' },
    ),
  ),
})

export const QuotationIndexResponseSchema = t.Object({
  quotations: t.Array(
    t.Object({
      id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 101,
        description: '見積書ID',
      }),
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID',
      }),
      issue_date: t.String({ example: '2019-12-17', description: '見積日 (yyyy-mm-dd)' }),
      partner_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 201,
          description: '取引先ID',
        }),
        t.Null(),
      ]),
      partner_code: t.Union([
        t.String({
          example: 'code001',
          description: '取引先コード（事業所で取引先コードの利用設定が有効な場合のみ値が入ります）',
        }),
        t.Null(),
      ]),
      quotation_number: t.String({ example: 'A001', description: '見積書番号' }),
      title: t.Union([t.String({ example: '見積書', description: 'タイトル' }), t.Null()]),
      total_amount: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 108000,
        description: '合計金額',
      }),
      total_vat: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 8000,
        description: '消費税',
      }),
      sub_total: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100000,
        description: '小計',
      }),
      description: t.Union([t.String({ example: '８月分見積書', description: '概要' }), t.Null()]),
      quotation_status: t.UnionEnum(['unsubmitted', 'submitted'], {
        description: '見積書ステータス  (unsubmitted: 送付待ち, submitted: 送付済み)',
        default: undefined,
      }),
      web_published_at: t.Union([
        t.String({ example: '2019-12-17T19:00:00+09:00', description: 'Web共有日時(最新)' }),
        t.Null(),
      ]),
      web_downloaded_at: t.Union([
        t.String({
          example: '2019-12-17T19:00:00+09:00',
          description: 'Web共有ダウンロード日時(最新)',
        }),
        t.Null(),
      ]),
      web_confirmed_at: t.Union([
        t.String({
          example: '2019-12-17T19:00:00+09:00',
          description: 'Web共有取引先確認日時(最新)',
        }),
        t.Null(),
      ]),
      mail_sent_at: t.Union([
        t.String({ example: '2019-12-17T19:00:00+09:00', description: 'メール送信日時(最新)' }),
        t.Null(),
      ]),
      partner_name: t.Union([
        t.String({ example: 'freeeパートナー', description: '取引先名' }),
        t.Null(),
      ]),
      partner_display_name: t.Union([
        t.String({ example: '株式会社freeeパートナー', description: '見積書に表示する取引先名' }),
        t.Null(),
      ]),
      partner_title: t.Union([
        t.String({ example: '御中', description: '敬称（御中、様、(空白)の3つから選択）' }),
        t.Null(),
      ]),
      partner_zipcode: t.Union([
        t.String({ example: '000-0000', description: '郵便番号' }),
        t.Null(),
      ]),
      partner_prefecture_code: t.Union([
        t.Integer({
          format: 'int64',
          minimum: -1,
          maximum: 46,
          example: 4,
          description:
            '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
        }),
        t.Null(),
      ]),
      partner_prefecture_name: t.Union([
        t.String({ example: '秋田県', description: '都道府県' }),
        t.Null(),
      ]),
      partner_address1: t.Union([
        t.String({ example: '湯沢市', description: '市区町村・番地' }),
        t.Null(),
      ]),
      partner_address2: t.Union([
        t.String({ example: 'Aビル', description: '建物名・部屋番号など' }),
        t.Null(),
      ]),
      partner_contact_info: t.Union([
        t.String({ example: '営業担当', description: '取引先担当者名' }),
        t.Null(),
      ]),
      company_name: t.String({ example: 'freee株式会社', description: '事業所名' }),
      company_zipcode: t.Union([
        t.String({ example: '000-0000', description: '郵便番号' }),
        t.Null(),
      ]),
      company_prefecture_code: t.Union([
        t.Integer({
          format: 'int64',
          minimum: -1,
          maximum: 46,
          example: 12,
          description:
            '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
        }),
        t.Null(),
      ]),
      company_prefecture_name: t.Union([
        t.String({ example: '東京都', description: '都道府県' }),
        t.Null(),
      ]),
      company_address1: t.Union([
        t.String({ example: 'ＸＸ区ＸＸ１−１−１', description: '市区町村・番地' }),
        t.Null(),
      ]),
      company_address2: t.Union([
        t.String({ example: 'ビル1F', description: '建物名・部屋番号など' }),
        t.Null(),
      ]),
      company_contact_info: t.Union([
        t.String({ example: '法人営業担当', description: '事業所担当者名' }),
        t.Null(),
      ]),
      message: t.Union([
        t.String({ example: '下記の通り御見積もり申し上げます。', description: 'メッセージ' }),
        t.Null(),
      ]),
      notes: t.Union([
        t.String({ example: '毎度お世話になっております。', description: '備考' }),
        t.Null(),
      ]),
      quotation_layout: t.UnionEnum(
        [
          'default_classic',
          'standard_classic',
          'envelope_classic',
          'default_modern',
          'standard_modern',
          'envelope_modern',
        ],
        {
          example: 'default_classic',
          description:
            '見積書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
          default: undefined,
        },
      ),
      tax_entry_method: t.UnionEnum(['', 'inclusive', 'exclusive'], {
        example: 'exclusive',
        description: '見積書の消費税計算方法(inclusive: 内税, exclusive: 外税)',
        default: undefined,
      }),
      quotation_contents: t.Array(
        t.Object({
          id: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '見積内容ID',
          }),
          order: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: '順序',
          }),
          type: t.UnionEnum(['normal', 'discount', 'text'], {
            example: 'normal',
            description: '行の種類',
            default: undefined,
          }),
          qty: t.Number({ example: 1, description: '数量' }),
          unit: t.Union([t.String({ example: '個', description: '単位' }), t.Null()]),
          unit_price: t.Number({ example: 1, description: '単価' }),
          amount: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 108000,
            description:
              '内税/外税の判別とamountの税込み、税抜きについて\n<ul>\n<li>tax_entry_methodがexclusive (外税)の場合</li>\n<ul>\n<li>amount: 消費税抜きの金額</li>\n<li>vat: 消費税の金額</li>\n</ul>\n<li>tax_entry_methodがinclusive (内税)の場合</li>\n<ul>\n<li>amount: 消費税込みの金額</li>\n<li>vat: 消費税の金額</li>\n</ul>\n</ul>\n',
          }),
          vat: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 8000,
            description: '消費税額',
          }),
          reduced_vat: t.Boolean({
            example: true,
            description: '軽減税率税区分（true: 対象、false: 対象外）',
          }),
          description: t.Union([t.String({ example: '備考', description: '備考' }), t.Null()]),
          account_item_id: t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '勘定科目ID',
            }),
            t.Null(),
          ]),
          account_item_name: t.Union([
            t.String({ example: '売上', description: '勘定科目名' }),
            t.Null(),
          ]),
          tax_code: t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: '税区分コード',
            }),
            t.Null(),
          ]),
          item_id: t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '品目ID',
            }),
            t.Null(),
          ]),
          item_name: t.Union([t.String({ example: 'freee会計', description: '品目' }), t.Null()]),
          section_id: t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: '部門ID',
            }),
            t.Null(),
          ]),
          section_name: t.Union([t.String({ example: '開発部', description: '部門' }), t.Null()]),
          tag_ids: t.Array(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'メモタグID',
            }),
          ),
          tag_names: t.Array(t.String({ example: 'メモタグ', description: 'メモタグ' })),
          segment_1_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description: 'セグメント１タグID',
              }),
              t.Null(),
            ]),
          ),
          segment_1_tag_name: t.Optional(
            t.Union([
              t.String({ example: 'セグメント１', description: 'セグメント１タグ名' }),
              t.Null(),
            ]),
          ),
          segment_2_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description: 'セグメント２タグID',
              }),
              t.Null(),
            ]),
          ),
          segment_2_tag_name: t.Optional(
            t.Union([
              t.String({ example: 'セグメント２', description: 'セグメント２タグ名' }),
              t.Null(),
            ]),
          ),
          segment_3_tag_id: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 9007199254740991,
                example: 1,
                description: 'セグメント３タグID',
              }),
              t.Null(),
            ]),
          ),
          segment_3_tag_name: t.Optional(
            t.Union([
              t.String({ example: 'セグメント３', description: 'セグメント３タグ名' }),
              t.Null(),
            ]),
          ),
        }),
        { description: '見積内容' },
      ),
      total_amount_per_vat_rate: t.Object({
        vat_5: t.Integer({
          format: 'int64',
          maximum: 9223372036854776000,
          example: 0,
          description: '税率5%の税込み金額合計',
        }),
        vat_8: t.Integer({
          format: 'int64',
          maximum: 9223372036854776000,
          example: 108000,
          description: '税率8%の税込み金額合計',
        }),
        reduced_vat_8: t.Integer({
          format: 'int64',
          maximum: 9223372036854776000,
          example: 0,
          description: '軽減税率8%の税込み金額合計',
        }),
        vat_10: t.Integer({
          format: 'int64',
          maximum: 9223372036854776000,
          example: 0,
          description: '税率10%の税込み金額合計',
        }),
      }),
    }),
  ),
})

export const QuotationResponseSchema = t.Object({
  quotation: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 101,
      description: '見積書ID',
    }),
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID',
    }),
    issue_date: t.String({ example: '2019-12-17', description: '見積日 (yyyy-mm-dd)' }),
    partner_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 201,
        description: '取引先ID',
      }),
      t.Null(),
    ]),
    partner_code: t.Union([
      t.String({
        example: 'code001',
        description: '取引先コード（事業所で取引先コードの利用設定が有効な場合のみ値が入ります）',
      }),
      t.Null(),
    ]),
    quotation_number: t.String({ example: 'A001', description: '見積書番号' }),
    title: t.Union([t.String({ example: '見積書', description: 'タイトル' }), t.Null()]),
    total_amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 108000,
      description: '合計金額',
    }),
    total_vat: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 8000,
      description: '消費税',
    }),
    sub_total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 100000,
      description: '小計',
    }),
    description: t.Union([t.String({ example: '８月分見積書', description: '概要' }), t.Null()]),
    quotation_status: t.UnionEnum(['unsubmitted', 'submitted'], {
      description: '見積書ステータス  (unsubmitted: 送付待ち, submitted: 送付済み)',
      default: undefined,
    }),
    web_published_at: t.Union([
      t.String({ example: '2019-12-17T19:00:00+09:00', description: 'Web共有日時(最新)' }),
      t.Null(),
    ]),
    web_downloaded_at: t.Union([
      t.String({
        example: '2019-12-17T19:00:00+09:00',
        description: 'Web共有ダウンロード日時(最新)',
      }),
      t.Null(),
    ]),
    web_confirmed_at: t.Union([
      t.String({
        example: '2019-12-17T19:00:00+09:00',
        description: 'Web共有取引先確認日時(最新)',
      }),
      t.Null(),
    ]),
    mail_sent_at: t.Union([
      t.String({ example: '2019-12-17T19:00:00+09:00', description: 'メール送信日時(最新)' }),
      t.Null(),
    ]),
    partner_name: t.Union([
      t.String({ example: 'freeeパートナー', description: '取引先名' }),
      t.Null(),
    ]),
    partner_display_name: t.Union([
      t.String({ example: '株式会社freeeパートナー', description: '見積書に表示する取引先名' }),
      t.Null(),
    ]),
    partner_title: t.Union([
      t.String({ example: '御中', description: '敬称（御中、様、(空白)の3つから選択）' }),
      t.Null(),
    ]),
    partner_zipcode: t.Union([
      t.String({ example: '000-0000', description: '郵便番号' }),
      t.Null(),
    ]),
    partner_prefecture_code: t.Union([
      t.Integer({
        format: 'int64',
        minimum: -1,
        maximum: 46,
        example: 4,
        description:
          '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
      }),
      t.Null(),
    ]),
    partner_prefecture_name: t.Union([
      t.String({ example: '秋田県', description: '都道府県' }),
      t.Null(),
    ]),
    partner_address1: t.Union([
      t.String({ example: '湯沢市', description: '市区町村・番地' }),
      t.Null(),
    ]),
    partner_address2: t.Union([
      t.String({ example: 'Aビル', description: '建物名・部屋番号など' }),
      t.Null(),
    ]),
    partner_contact_info: t.Union([
      t.String({ example: '営業担当', description: '取引先担当者名' }),
      t.Null(),
    ]),
    company_name: t.String({ example: 'freee株式会社', description: '事業所名' }),
    company_zipcode: t.Union([
      t.String({ example: '000-0000', description: '郵便番号' }),
      t.Null(),
    ]),
    company_prefecture_code: t.Union([
      t.Integer({
        format: 'int64',
        minimum: -1,
        maximum: 46,
        example: 12,
        description:
          '都道府県コード（-1: 設定しない、0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
      }),
      t.Null(),
    ]),
    company_prefecture_name: t.Union([
      t.String({ example: '東京都', description: '都道府県' }),
      t.Null(),
    ]),
    company_address1: t.Union([
      t.String({ example: 'ＸＸ区ＸＸ１−１−１', description: '市区町村・番地' }),
      t.Null(),
    ]),
    company_address2: t.Union([
      t.String({ example: 'ビル1F', description: '建物名・部屋番号など' }),
      t.Null(),
    ]),
    company_contact_info: t.Union([
      t.String({ example: '法人営業担当', description: '事業所担当者名' }),
      t.Null(),
    ]),
    message: t.Union([
      t.String({ example: '下記の通り御見積もり申し上げます。', description: 'メッセージ' }),
      t.Null(),
    ]),
    notes: t.Union([
      t.String({ example: '毎度お世話になっております。', description: '備考' }),
      t.Null(),
    ]),
    quotation_layout: t.UnionEnum(
      [
        'default_classic',
        'standard_classic',
        'envelope_classic',
        'default_modern',
        'standard_modern',
        'envelope_modern',
      ],
      {
        example: 'default_classic',
        description:
          '見積書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
        default: undefined,
      },
    ),
    tax_entry_method: t.UnionEnum(['', 'inclusive', 'exclusive'], {
      example: 'exclusive',
      description: '見積書の消費税計算方法(inclusive: 内税, exclusive: 外税)',
      default: undefined,
    }),
    quotation_contents: t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '見積内容ID',
        }),
        order: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: '順序',
        }),
        type: t.UnionEnum(['normal', 'discount', 'text'], {
          example: 'normal',
          description: '行の種類',
          default: undefined,
        }),
        qty: t.Number({ example: 1, description: '数量' }),
        unit: t.Union([t.String({ example: '個', description: '単位' }), t.Null()]),
        unit_price: t.Number({ example: 1, description: '単価' }),
        amount: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 108000,
          description:
            '内税/外税の判別とamountの税込み、税抜きについて\n<ul>\n<li>tax_entry_methodがexclusive (外税)の場合</li>\n<ul>\n<li>amount: 消費税抜きの金額</li>\n<li>vat: 消費税の金額</li>\n</ul>\n<li>tax_entry_methodがinclusive (内税)の場合</li>\n<ul>\n<li>amount: 消費税込みの金額</li>\n<li>vat: 消費税の金額</li>\n</ul>\n</ul>\n',
        }),
        vat: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 8000,
          description: '消費税額',
        }),
        reduced_vat: t.Boolean({
          example: true,
          description: '軽減税率税区分（true: 対象、false: 対象外）',
        }),
        description: t.Union([t.String({ example: '備考', description: '備考' }), t.Null()]),
        account_item_id: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '勘定科目ID',
          }),
          t.Null(),
        ]),
        account_item_name: t.Union([
          t.String({ example: '売上', description: '勘定科目名' }),
          t.Null(),
        ]),
        tax_code: t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: '税区分コード',
          }),
          t.Null(),
        ]),
        item_id: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '品目ID',
          }),
          t.Null(),
        ]),
        item_name: t.Union([t.String({ example: 'freee会計', description: '品目' }), t.Null()]),
        section_id: t.Union([
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '部門ID',
          }),
          t.Null(),
        ]),
        section_name: t.Union([t.String({ example: '開発部', description: '部門' }), t.Null()]),
        tag_ids: t.Array(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'メモタグID',
          }),
        ),
        tag_names: t.Array(t.String({ example: 'メモタグ', description: 'メモタグ' })),
        segment_1_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'セグメント１タグID',
            }),
            t.Null(),
          ]),
        ),
        segment_1_tag_name: t.Optional(
          t.Union([
            t.String({ example: 'セグメント１', description: 'セグメント１タグ名' }),
            t.Null(),
          ]),
        ),
        segment_2_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'セグメント２タグID',
            }),
            t.Null(),
          ]),
        ),
        segment_2_tag_name: t.Optional(
          t.Union([
            t.String({ example: 'セグメント２', description: 'セグメント２タグ名' }),
            t.Null(),
          ]),
        ),
        segment_3_tag_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'セグメント３タグID',
            }),
            t.Null(),
          ]),
        ),
        segment_3_tag_name: t.Optional(
          t.Union([
            t.String({ example: 'セグメント３', description: 'セグメント３タグ名' }),
            t.Null(),
          ]),
        ),
      }),
      { description: '見積内容' },
    ),
    total_amount_per_vat_rate: t.Object({
      vat_5: t.Integer({
        format: 'int64',
        maximum: 9223372036854776000,
        example: 0,
        description: '税率5%の税込み金額合計',
      }),
      vat_8: t.Integer({
        format: 'int64',
        maximum: 9223372036854776000,
        example: 108000,
        description: '税率8%の税込み金額合計',
      }),
      reduced_vat_8: t.Integer({
        format: 'int64',
        maximum: 9223372036854776000,
        example: 0,
        description: '軽減税率8%の税込み金額合計',
      }),
      vat_10: t.Integer({
        format: 'int64',
        maximum: 9223372036854776000,
        example: 0,
        description: '税率10%の税込み金額合計',
      }),
    }),
    related_invoice_id: t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description:
          '関連する請求書ID<br>\n下記で作成したものが該当します。\n\n<a href="https://support.freee.co.jp/hc/ja/articles/203318410#1-2" target="_blank">見積書・納品書を納品書・請求書に変換する</a><br>\n<a href="https://support.freee.co.jp/hc/ja/articles/209076226" target="_blank">複数の見積書・納品書から合算請求書を作成する</a><br>\n',
      }),
      t.Null(),
    ]),
    related_quotation_ids: t.Array(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 3,
        description: '関連する見積書ID',
      }),
      {
        example: [1],
        description:
          '関連する見積書ID(配列)<br>\n下記で作成したものが該当します。\n\n<a href="https://support.freee.co.jp/hc/ja/articles/203318410#1-2" target="_blank">見積書・納品書を納品書・請求書に変換する</a><br>\n<a href="https://support.freee.co.jp/hc/ja/articles/209076226" target="_blank">複数の見積書・納品書から合算請求書を作成する</a><br>\n',
      },
    ),
  }),
})

export const QuotationCreateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  issue_date: t.Optional(t.String({ example: '2019-12-17', description: '見積日 (yyyy-mm-dd)' })),
  partner_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 201,
        description: '取引先ID',
      }),
      t.Null(),
    ]),
  ),
  partner_code: t.Optional(
    t.Union([t.String({ example: 'code001', description: '取引先コード' }), t.Null()]),
  ),
  quotation_number: t.Optional(
    t.String({ example: 'A001', description: '見積書番号 (デフォルト: 自動採番されます)' }),
  ),
  title: t.Optional(t.String({ example: '見積書', description: 'タイトル (デフォルト: 見積書)' })),
  description: t.Optional(t.String({ example: '８月分見積書', description: '概要' })),
  quotation_status: t.Optional(
    t.UnionEnum(['unsubmitted', 'submitted'], {
      description:
        '見積書ステータス  (unsubmitted: 送付待ち, submitted: 送付済み) (請求書承認ワークフローを利用している場合、unsubmitted を指定すると、下書きの見積書が作成されます)',
      default: undefined,
    }),
  ),
  partner_display_name: t.String({
    example: 'freeeパートナー株式会社',
    description: '見積書に表示する取引先名',
  }),
  partner_title: t.String({
    example: '御中',
    description: '敬称（御中、様、(空白)の3つから選択）',
  }),
  partner_contact_info: t.Optional(
    t.Union([t.String({ example: '営業担当', description: '取引先担当者名' }), t.Null()]),
  ),
  partner_zipcode: t.Optional(
    t.Union([
      t.String({
        example: '012-0009',
        description:
          '取引先郵便番号 (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
      }),
      t.Null(),
    ]),
  ),
  partner_prefecture_code: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 46,
        example: 4,
        description:
          '取引先都道府県コード（0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄) (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
      }),
      t.Null(),
    ]),
  ),
  partner_address1: t.Optional(
    t.Union([
      t.String({
        example: '湯沢市',
        description:
          '取引先市区町村・番地 (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
      }),
      t.Null(),
    ]),
  ),
  partner_address2: t.Optional(
    t.Union([
      t.String({
        example: 'Aビル',
        description:
          '取引先建物名・部屋番号など (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
      }),
      t.Null(),
    ]),
  ),
  company_name: t.Optional(
    t.String({
      example: 'freee株式会社',
      description: '事業所名 (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_zipcode: t.Optional(
    t.String({
      example: '000-0000',
      description: '郵便番号 (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_prefecture_code: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 46,
      example: 12,
      description:
        '都道府県コード（0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄) (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_address1: t.Optional(
    t.String({
      example: 'ＸＸ区ＹＹ１−１−１',
      description: '市区町村・番地 (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_address2: t.Optional(
    t.String({
      example: 'ビル1F',
      description: '建物名・部屋番号など (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_contact_info: t.Optional(
    t.String({
      example: '法人営業担当',
      description: '事業所担当者名 (デフォルトは見積書テンプレート情報が補完されます)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: '下記の通り御見積申し上げます。',
      description: 'メッセージ (デフォルト: 下記の通り御見積申し上げます。)',
    }),
  ),
  notes: t.Optional(t.String({ example: '毎度ありがとうございます', description: '備考' })),
  quotation_layout: t.Optional(
    t.UnionEnum(
      [
        'default_classic',
        'standard_classic',
        'envelope_classic',
        'default_modern',
        'standard_modern',
        'envelope_modern',
      ],
      {
        example: 'default_classic',
        description:
          '見積書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
        default: undefined,
      },
    ),
  ),
  tax_entry_method: t.Optional(
    t.UnionEnum(['inclusive', 'exclusive'], {
      example: 'exclusive',
      description: '見積書の消費税計算方法(inclusive: 内税表示, exclusive: 外税表示 (デフォルト))',
      default: undefined,
    }),
  ),
  quotation_contents: t.Optional(
    t.Array(
      t.Object({
        order: t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 2147483647,
          example: 0,
          description: '順序',
        }),
        type: t.UnionEnum(['normal', 'discount', 'text'], {
          example: 'normal',
          description:
            '行の種類\n<ul>\n<li>normal、discountを指定する場合、account_item_id,tax_codeとunit_priceが必須となります。</li>\n<li>normalを指定した場合、qtyが必須となります。</li>\n</ul>',
          default: undefined,
        }),
        qty: t.Optional(
          t.Number({ minimum: 0, maximum: 99999999, example: 1, description: '数量' }),
        ),
        unit: t.Optional(t.String({ example: '個', description: '単位' })),
        unit_price: t.Optional(
          t.Number({
            minimum: -999999999999,
            maximum: 999999999999,
            example: 1,
            description:
              '単価 (tax_entry_method: inclusiveの場合は税込価格、tax_entry_method: exclusiveの場合は税抜価格となります)',
          }),
        ),
        vat: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 8000,
              description: '消費税額',
            }),
            t.Null(),
          ]),
        ),
        description: t.Optional(t.String({ example: '備考', description: '備考' })),
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '勘定科目ID',
          }),
        ),
        tax_code: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 2147483647,
            example: 1,
            description: '税区分コード',
          }),
        ),
        item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '品目ID',
          }),
        ),
        section_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '部門ID',
          }),
        ),
        tag_ids: t.Optional(
          t.Array(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'メモタグID',
            }),
          ),
        ),
        segment_1_tag_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'セグメント１タグID',
          }),
        ),
        segment_2_tag_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'セグメント２タグID',
          }),
        ),
        segment_3_tag_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'セグメント３タグID',
          }),
        ),
      }),
      { description: '見積内容' },
    ),
  ),
})

export const QuotationUpdateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  issue_date: t.Optional(t.String({ example: '2019-12-17', description: '見積日 (yyyy-mm-dd)' })),
  partner_id: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 201,
        description: '取引先ID',
      }),
      t.Null(),
    ]),
  ),
  partner_code: t.Optional(
    t.Union([t.String({ example: 'code001', description: '取引先コード' }), t.Null()]),
  ),
  quotation_number: t.Optional(
    t.String({ example: 'A001', description: '見積書番号 (デフォルト: 自動採番されます)' }),
  ),
  title: t.Optional(t.String({ example: '見積書', description: 'タイトル (デフォルト: 見積書)' })),
  description: t.Optional(t.String({ example: '８月分見積書', description: '概要' })),
  quotation_status: t.Optional(
    t.UnionEnum(['unsubmitted', 'submitted'], {
      description:
        '見積書ステータス  (unsubmitted: 送付待ち, submitted: 送付済み) (請求書承認ワークフローを利用している場合、unsubmitted を指定すると、下書きの見積書が作成されます)',
      default: undefined,
    }),
  ),
  partner_display_name: t.String({
    example: 'freeeパートナー株式会社',
    description: '見積書に表示する取引先名',
  }),
  partner_title: t.String({
    example: '御中',
    description: '敬称（御中、様、(空白)の3つから選択）',
  }),
  partner_contact_info: t.Optional(
    t.Union([t.String({ example: '営業担当', description: '取引先担当者名' }), t.Null()]),
  ),
  partner_zipcode: t.Optional(
    t.Union([
      t.String({
        example: '012-0009',
        description:
          '取引先郵便番号 (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
      }),
      t.Null(),
    ]),
  ),
  partner_prefecture_code: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 46,
        example: 4,
        description:
          '取引先都道府県コード（0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄) (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
      }),
      t.Null(),
    ]),
  ),
  partner_address1: t.Optional(
    t.Union([
      t.String({
        example: '湯沢市',
        description:
          '取引先市区町村・番地 (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
      }),
      t.Null(),
    ]),
  ),
  partner_address2: t.Optional(
    t.Union([
      t.String({
        example: 'Aビル',
        description:
          '取引先建物名・部屋番号など (デフォルトはpartner_idもしくはpartner_codeで指定された取引先設定情報が補完されます)',
      }),
      t.Null(),
    ]),
  ),
  company_name: t.Optional(
    t.String({
      example: 'freee株式会社',
      description: '事業所名 (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_zipcode: t.Optional(
    t.String({
      example: '000-0000',
      description: '郵便番号 (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_prefecture_code: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 46,
      example: 12,
      description:
        '都道府県コード（0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄) (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_address1: t.Optional(
    t.String({
      example: 'ＸＸ区ＹＹ１−１−１',
      description: '市区町村・番地 (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_address2: t.Optional(
    t.String({
      example: 'ビル1F',
      description: '建物名・部屋番号など (デフォルトは事業所設定情報が補完されます)',
    }),
  ),
  company_contact_info: t.Optional(
    t.String({
      example: '法人営業担当',
      description: '事業所担当者名 (デフォルトは見積書テンプレート情報が補完されます)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: '下記の通り御見積申し上げます。',
      description: 'メッセージ (デフォルト: 下記の通り御見積申し上げます。)',
    }),
  ),
  notes: t.Optional(t.String({ example: '毎度ありがとうございます', description: '備考' })),
  quotation_layout: t.Optional(
    t.UnionEnum(
      [
        'default_classic',
        'standard_classic',
        'envelope_classic',
        'default_modern',
        'standard_modern',
        'envelope_modern',
      ],
      {
        example: 'default_classic',
        description:
          '見積書レイアウト\n* `default_classic` - レイアウト１/クラシック (デフォルト)\n\n* `standard_classic` - レイアウト２/クラシック\n\n* `envelope_classic` - 封筒１/クラシック\n\n* `default_modern` - レイアウト１/モダン\n\n* `standard_modern` - レイアウト２/モダン\n\n* `envelope_modern` - 封筒/モダン',
        default: undefined,
      },
    ),
  ),
  tax_entry_method: t.Optional(
    t.UnionEnum(['inclusive', 'exclusive'], {
      example: 'exclusive',
      description: '見積書の消費税計算方法(inclusive: 内税表示, exclusive: 外税表示 (デフォルト))',
      default: undefined,
    }),
  ),
  quotation_contents: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '見積内容ID',
          }),
        ),
        order: t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 2147483647,
          example: 0,
          description: '順序',
        }),
        type: t.UnionEnum(['normal', 'discount', 'text'], {
          example: 'normal',
          description:
            '行の種類\n<ul>\n<li>normal、discountを指定する場合、account_item_id,tax_codeとunit_priceが必須となります。</li>\n<li>normalを指定した場合、qtyが必須となります。</li>\n</ul>',
          default: undefined,
        }),
        qty: t.Optional(
          t.Number({ minimum: 0, maximum: 99999999, example: 1, description: '数量' }),
        ),
        unit: t.Optional(t.String({ example: '個', description: '単位' })),
        unit_price: t.Optional(
          t.Number({
            minimum: -999999999999,
            maximum: 999999999999,
            example: 1,
            description:
              '単価 (tax_entry_method: inclusiveの場合は税込価格、tax_entry_method: exclusiveの場合は税抜価格となります)',
          }),
        ),
        vat: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 8000,
              description: '消費税額',
            }),
            t.Null(),
          ]),
        ),
        description: t.Optional(t.String({ example: '備考', description: '備考' })),
        account_item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '勘定科目ID',
          }),
        ),
        tax_code: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 2147483647,
            example: 1,
            description: '税区分コード',
          }),
        ),
        item_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '品目ID',
          }),
        ),
        section_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: '部門ID',
          }),
        ),
        tag_ids: t.Optional(
          t.Array(
            t.Integer({
              format: 'int64',
              minimum: 1,
              maximum: 9007199254740991,
              example: 1,
              description: 'メモタグID',
            }),
          ),
        ),
        segment_1_tag_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'セグメント１タグID',
          }),
        ),
        segment_2_tag_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'セグメント２タグID',
          }),
        ),
        segment_3_tag_id: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'セグメント３タグID',
          }),
        ),
      }),
      { description: '見積内容' },
    ),
  ),
})

export const FixedAssetResponseSchema = t.Object({
  fixed_assets: t.Array(
    t.Object({
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID',
      }),
      id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '固定資産ID',
      }),
      name: t.String({ example: 'pc', description: '固定資産名' }),
      management_number: t.Union([
        t.String({
          example: 'pc-0001',
          description:
            '管理番号。事業所内で固定資産を識別するためにユーザーが任意に付与する番号です（未設定の場合はnull）',
        }),
        t.Null(),
      ]),
      account_item_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 22,
        description: '勘定科目ID。固定資産の取得を計上している勘定科目です',
      }),
      section_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '部門ID（未設定の場合はnull）',
        }),
        t.Null(),
      ]),
      item_id: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: '品目ID（未設定の場合はnull）',
        }),
        t.Null(),
      ]),
      depreciation_method: t.UnionEnum(
        [
          'small_sum_method',
          'lump_sum_method',
          'straight_line_method',
          'multiple_method',
          'old_multiple_method',
          'old_straight_line_method',
          'non_depreciate_method',
          'voluntary_method',
          'immediate_method',
          'equal_method',
        ],
        {
          example: 'straight_line_method',
          description:
            '償却方法 (少額償却: small_sum_method, 一括償却: lump_sum_method, 定額法: straight_line_method, 定率法: multiple_method, 旧定率法: old_multiple_method, 旧定額法: old_straight_line_method, 償却なし: non_depreciate_method, 任意償却: voluntary_method, 即時償却: immediate_method, 均等償却: equal_method)',
          default: undefined,
        },
      ),
      depreciation_account_item_id: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 99,
        description: '減価償却費の計上に使う勘定科目ID（未設定の場合は0）',
      }),
      prefecture_code: t.Union([
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 46,
          example: 4,
          description:
            '償却資産税の申告先の都道府県コード（未設定の場合はnull）。0:北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄',
        }),
        t.Null(),
      ]),
      city_name: t.Union([
        t.String({
          example: '港区',
          description: '償却資産税の申告先市区町村（未設定の場合はnull）',
        }),
        t.Null(),
      ]),
      depreciation_amount: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 18533,
        description: '本年分の償却費合計（円）。普通償却額と特別償却費の合計です',
      }),
      acquisition_cost: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 150000,
        description: '取得価額（円）',
      }),
      opening_balance: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 92000,
        description: '期首残高（円）。取得日が指定した会計期間に含まれる場合は0になります',
      }),
      undepreciated_balance: t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 46000,
          description: '未償却残高（円）。土地など償却しない固定資産の場合はnullになります',
        }),
        t.Null(),
      ]),
      opening_accumulated_depreciation: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 100000,
        description: '期首減価償却累計額（円）',
      }),
      closing_accumulated_depreciation: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 46000,
        description: '期末減価償却累計額（円）',
      }),
      life_years: t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 5,
          description: '耐用年数（年）（未設定の場合はnull）',
        }),
        t.Null(),
      ]),
      acquisition_date: t.Date({ example: '2021-07-13', description: '取得日 (yyyy-mm-dd)' }),
      created_at: t.String({
        example: '2021-07-15T18:30:24+09:00',
        description: '固定資産をfreeeに登録した日時（ISO8601形式）',
      }),
      depreciation_status: t.UnionEnum(
        ['sold', 'retired', 'depreciated', 'depreciation', 'non_depreciation'],
        {
          example: 'depreciation',
          description:
            '固定資産の状態 (売却済: sold, 除却済: retired, 償却済: depreciated, 償却中: depreciation, 償却なし: non_depreciation)',
          default: undefined,
        },
      ),
      retire_date: t.Union([
        t.Date({
          example: '2022-03-24',
          description: '除却日、もしくは売却日 (yyyy-mm-dd)。除却・売却されていない場合はnull',
        }),
        t.Null(),
      ]),
    }),
    {
      description:
        '固定資産の一覧（固定資産IDの昇順）。指定した会計期間に償却データが存在する固定資産のみが含まれます',
    },
  ),
  fiscal_year: t.Object(
    {
      start_date: t.String({ example: '2022-01-01', description: '会計期間の開始日 (yyyy-mm-dd)' }),
      end_date: t.String({ example: '2022-12-31', description: '会計期間の終了日 (yyyy-mm-dd)' }),
    },
    {
      description:
        'target_dateで指定した日付が含まれる会計期間。fixed_assetsの償却費や残高はこの会計期間で集計されています',
    },
  ),
  up_to_date: t.Boolean({
    example: true,
    description:
      '集計結果が最新かどうか。falseの場合は残高の集計が完了していないため、時間を空けて再度取得してください',
  }),
  up_to_date_reasons: t.Array(
    t.Object({
      code: t.UnionEnum(['depreciation_creating', 'depreciation_create_error'], {
        example: 'depreciation_creating',
        description:
          '要因コード (償却の作成処理が実行中: depreciation_creating, 償却の作成処理がエラー終了: depreciation_create_error)',
        default: undefined,
      }),
      message: t.String({
        example:
          '当期の固定資産の償却作成が完了していないため、正しい集計結果でない可能性があります。',
        description: '集計が最新でない理由の説明',
      }),
    }),
    {
      description:
        '集計が最新でない場合（up_to_dateがfalseの場合）の要因情報。最新の場合は空配列になります',
    },
  ),
})

export const GeneralLedgersResponseSchema = t.Object({
  general_ledgers: t.Array(
    t.Object({
      account_item_id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: '勘定科目ID',
        }),
      ),
      account_item_name: t.Optional(t.String({ example: '売掛金', description: '勘定科目名' })),
      total_amount: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 100,
          description: '発生額累計',
        }),
      ),
      final_balance: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 100,
          description: '残高',
        }),
      ),
      debit_amount: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 100,
          description: '借方発生額累計',
        }),
      ),
      credit_amount: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 100,
          description: '貸方発生額累計',
        }),
      ),
    }),
  ),
})

export const AccountGroupCreateParamsSchema = t.Object({
  company_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description: '事業所ID',
  }),
  name: t.String({
    maxLength: 20,
    example: '新しい決算書表示名',
    description:
      '決算書表示名 (20文字以内)。同一年度内で一意である必要があります。末尾に半角スペースは指定できません。',
  }),
  account_category_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description:
      '勘定科目カテゴリーID。決算書表示名を配下に作成できる勘定科目カテゴリーのみ指定できます。指定可能な値はSelectablesフォーム用選択項目情報エンドポイント(account_groups.account_category_id)で取得可能です。指定できないIDの場合は400エラーになります。',
  }),
  index: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1,
      description:
        '表示順 (同一勘定科目カテゴリー内の挿入位置、0始まり)。指定した位置に挿入され、同一勘定科目カテゴリー内の他の決算書表示名の表示順は自動で振り直されます。未指定の場合や既存の決算書表示名の数を超える値を指定した場合は末尾に追加されます。',
    }),
  ),
})

export const AccountGroupCreateResponseSchema = t.Object({
  account_group: t.Object(
    {
      company_id: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID',
      }),
      id: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: '決算書表示名(小カテゴリー)ID',
      }),
      name: t.String({ example: '新しい決算書表示名', description: '決算書表示名' }),
      account_structure_id: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: '年度ID',
      }),
      account_category_id: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: '勘定科目カテゴリーID',
      }),
      index: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: '表示順 (同一勘定科目カテゴリー内、0始まり)',
      }),
    },
    { description: '作成された決算書表示名（小カテゴリー）' },
  ),
})
