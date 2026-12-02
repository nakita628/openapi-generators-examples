import { t, type UnwrapSchema } from 'elysia'
import {
  BadRequestErrorSchema,
  BadRequestNotFoundErrorSchema,
  BankSchema,
  DealSchema,
  ExpenseApplicationLineTemplateSchema,
  ItemSchema,
  ManualJournalSchema,
  MessagesErrorSchema,
  ReceiptSchema,
  ReportJournalsAdjustmentOptionSchema,
  ReportJournalsApprovalStatusSchema,
  ReportJournalsCommentStatusOptionSchema,
  ReportJournalsCostAllocationOptionSchema,
  ReportJournalsDetailAmountBasisSchema,
  ReportJournalsDirectionOptionSchema,
  ReportJournalsJournalSchema,
  ReportJournalsOrderByOptionSchema,
  ReportJournalsReceiptsOptionSchema,
  ReportJournalsReverseJournalOptionSchema,
  SectionSchema,
  SegmentTagSchema,
  TagSchema,
  TaxSchema,
  TransferSchema,
  UserSchema,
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
  UserCapabilityWithConfirmSchema,
  UserCapabilityWithSelfOnlySchema,
  UserCapabilityWithSyncSchema,
  UserCapabilityWithWriteSchema,
  WalletTxnDealLineSchema,
  WalletTxnReconcileAdjustmentDealSchema,
  WalletTxnReconcileDealSchema,
  WalletTxnTransferChargeLineSchema,
  WalletTxnTransferFromLineSchema,
  WalletTxnTransferToLineSchema,
  WalletTxnSchema,
  WalletableSchema,
  WalletableUpdateResponseSchema,
} from '../../components/schemas'

export const ApiModel = {
  get_partnersQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
    start_update_date: t.Optional(t.String({ example: '2024-01-01' })),
    end_update_date: t.Optional(t.String({ example: '2024-01-31' })),
    offset: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000, example: 0 }),
    ),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 3000, example: 50 })),
    keyword: t.Optional(t.String({ example: 'ABC商店' })),
  }),
  get_partnerParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
  }),
  get_partnerQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
  }),
  update_partnerParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
  }),
  destroy_partnerParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
  }),
  destroy_partnerQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
  }),
  update_partner_by_codeParams: t.Object({ code: t.String({ example: 'code001' }) }),
  apiV1PartnersUpsertByCodeBody: t.Object(
    {
      code: t.String({
        maxLength: 255,
        example: 'code001',
        description:
          '取引先コード。upsert のキーになります。事業所内で重複不可。事業所設定で「取引先コードの利用」が有効になっている必要があります。',
      }),
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID。upsert 先の事業所を指定します。',
      }),
      partner: t.Object(
        {
          name: t.String({
            maxLength: 255,
            example: '新しい取引先',
            description: '取引先名 (255 文字以内、事業所内で重複不可)。',
          }),
          available: t.Optional(
            t.Boolean({
              example: false,
              description:
                '使用可能フラグ。更新経路でのみ有効。\n<ul>\n  <li>true: 使用可能</li>\n  <li>false: 使用停止</li>\n</ul>\n',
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
                  '事業所種別。null を指定すると未設定になります。\n<ul>\n  <li>null: 未設定</li>\n  <li>1: 法人</li>\n  <li>2: 個人</li>\n</ul>\n',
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
            t.String({
              example: '御中',
              description: '敬称。御中、様、(空白) の 3 つから選択します。',
            }),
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
              {
                description:
                  '住所情報。更新経路では指定した属性のみ上書きし、省略した属性は既存値を維持します。',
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
                  t.String({
                    example: '0001',
                    description: '銀行コード（4 桁の統一金融機関コード）。',
                  }),
                ),
                branch_name: t.Optional(t.String({ example: '銀座支店', description: '支店名。' })),
                branch_kana: t.Optional(
                  t.String({ example: 'ギンザシテン', description: '支店名（カナ）。' }),
                ),
                branch_code: t.Optional(
                  t.String({ example: '101', description: '支店番号（3 桁）。' }),
                ),
                account_type: t.Optional(
                  t.UnionEnum(['ordinary', 'checking', 'earmarked', 'savings', 'other'], {
                    example: 'ordinary',
                    description:
                      '口座種別。指定しない場合は ordinary になります（更新経路では既存値を維持、空文字は ordinary で置き換わり）。\n<ul>\n  <li>ordinary: 普通</li>\n  <li>checking: 当座</li>\n  <li>earmarked: 納税準備預金</li>\n  <li>savings: 貯蓄</li>\n  <li>other: その他</li>\n</ul>\n',
                    default: undefined,
                  }),
                ),
                account_number: t.Optional(
                  t.String({ example: '1010101', description: '口座番号。' }),
                ),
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
                  '銀行口座情報（この取引先の受取口座）。更新経路では指定した属性のみ上書きし、省略した属性は既存値を維持します。account_type に空文字を指定した場合は ordinary で置き換わる点に注意してください。',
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
                    '支払期日設定。更新経路では null を指定すると期日設定を未設定に戻せます。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります。',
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
                    '請求の入金期日設定。更新経路では null を指定すると期日設定を未設定に戻せます。法人スタータープラン（および旧法人プロフェッショナルプラン）以上でのみ設定可能。cutoff_day / additional_months / fixed_day はまとめて指定する必要があります。',
                },
              ),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            '取引先の属性。更新経路では PATCH 相当の挙動で、指定した属性のみ既存値を上書きします（payment_term_attributes / invoice_payment_term_attributes のみ null 指定で未設定に戻せます）。作成経路（該当 code が存在しない場合）では、name 以外の属性は省略時にデフォルト値になります。',
        },
      ),
    },
    {
      description:
        '取引先 upsert のリクエストパラメータ。PUT /api/1/partners/upsert_by_code のリクエストボディ。code をキーに既存レコードを更新し、存在しない場合は新規作成します。partner オブジェクト内で code を指定することはできず、URL 直下の code のみが有効です。',
    },
  ),
  get_forms_selectablesQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    includes: t.Optional(t.Literal('account_item')),
  }),
  get_account_itemParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_account_itemQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_account_itemParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_account_itemParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_account_itemQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_account_itemsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    base_date: t.Optional(t.String()),
    start_update_date: t.Optional(t.String()),
    end_update_date: t.Optional(t.String()),
    keyword: t.Optional(t.String({ maxLength: 255 })),
  }),
  apiV1AccountItemsUpsertByCodeBody: t.Object({
    code: t.String({
      pattern: '^[0-9a-zA-Z_-]+$',
      maxLength: 20,
      example: '999',
      description:
        '勘定科目コード (20文字以内)。半角英数字・ハイフン・アンダースコアのみ利用できます。このコードをキーに勘定科目を検索し、一致する勘定科目が存在すれば更新、存在しなければ作成します。',
    }),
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
  }),
  get_tagsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
    start_update_date: t.Optional(t.String({ example: '2024-01-01' })),
    end_update_date: t.Optional(t.String({ example: '2024-01-31' })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 2147483647, example: 0 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 3000, example: 50 })),
  }),
  get_tagsResponse200: t.Object({ tags: t.Array(TagSchema, { description: 'メモタグの一覧' }) }),
  get_tagParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 101 }),
  }),
  get_tagQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
  }),
  update_tagParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 101 }),
  }),
  destroy_tagParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 101 }),
  }),
  destroy_tagQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
  }),
  get_sectionsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
    start_update_date: t.Optional(t.String({ example: '2024-01-01' })),
    end_update_date: t.Optional(t.String({ example: '2024-01-31' })),
  }),
  get_sectionsResponse200: t.Object({
    sections: t.Array(SectionSchema, { description: '部門の一覧' }),
  }),
  create_sectionResponse400: t.Union([BadRequestErrorSchema, MessagesErrorSchema]),
  create_sectionResponse404: t.Union([BadRequestNotFoundErrorSchema, MessagesErrorSchema]),
  get_sectionParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 101 }),
  }),
  get_sectionQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
  }),
  update_sectionParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 101 }),
  }),
  update_sectionResponse400: t.Union([BadRequestErrorSchema, MessagesErrorSchema]),
  update_sectionResponse404: t.Union([BadRequestNotFoundErrorSchema, MessagesErrorSchema]),
  destroy_sectionParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 101 }),
  }),
  destroy_sectionQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
  }),
  destroy_sectionResponse400: t.Union([BadRequestErrorSchema, MessagesErrorSchema]),
  destroy_sectionResponse404: t.Union([BadRequestNotFoundErrorSchema, MessagesErrorSchema]),
  apiV1SectionsUpsertByCodeBody: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID。部門を更新・作成する対象の事業所を指定します。',
    }),
    code: t.String({
      pattern: '^[0-9a-zA-Z_-]+$',
      maxLength: 20,
      example: 'code001',
      description:
        '部門コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。更新・作成対象の部門を特定するキーです。このコードを持つ部門が存在する場合は更新し、存在しない場合は新規作成します。',
    }),
    section: t.Object(
      {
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
                '部門の正式名称 (255文字以内)。更新時に省略した場合は現在の値を維持し、null を指定した場合は未設定に更新します。',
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
        parent_code: t.Optional(
          t.Union([
            t.String({
              pattern: '^[0-9a-zA-Z_-]+$',
              maxLength: 20,
              example: 'parent001',
              description:
                '親部門コード。部門階層を利用できるプランでのみ反映されます。更新時に省略した場合は現在の親子関係を維持し、null を指定した場合は親部門との関係を解除します。',
            }),
            t.Null(),
          ]),
        ),
      },
      {
        description:
          '部門に設定する内容。code（部門コード）はこのオブジェクト内には指定できません（部門コードは変更不可のため、指定すると 400 エラーになります）。',
      },
    ),
  }),
  apiV1SectionsUpsertByCodeResponse400: t.Union([BadRequestErrorSchema, MessagesErrorSchema]),
  get_invoicesQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    start_issue_date: t.Optional(t.String()),
    end_issue_date: t.Optional(t.String()),
    start_due_date: t.Optional(t.String()),
    end_due_date: t.Optional(t.String()),
    invoice_number: t.Optional(t.String()),
    description: t.Optional(t.String()),
    invoice_status: t.Optional(
      t.UnionEnum(
        ['draft', 'applying', 'remanded', 'rejected', 'approved', 'unsubmitted', 'submitted'],
        { default: undefined },
      ),
    ),
    payment_status: t.Optional(t.UnionEnum(['unsettled', 'settled'], { default: undefined })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100 })),
  }),
  get_invoiceParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_invoiceQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_quotationsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    start_issue_date: t.Optional(t.String()),
    end_issue_date: t.Optional(t.String()),
    quotation_number: t.Optional(t.String()),
    description: t.Optional(t.String()),
    quotation_status: t.Optional(
      t.UnionEnum(['all', 'unsubmitted', 'submitted'], { default: undefined }),
    ),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100 })),
  }),
  get_quotationParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_quotationQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_dealsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 })),
    account_item_id: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    ),
    partner_code: t.Optional(t.String()),
    status: t.Optional(t.UnionEnum(['unsettled', 'settled'], { default: undefined })),
    type: t.Optional(t.UnionEnum(['income', 'expense'], { default: undefined })),
    start_issue_date: t.Optional(t.String()),
    end_issue_date: t.Optional(t.String()),
    start_due_date: t.Optional(t.String()),
    end_due_date: t.Optional(t.String()),
    start_renew_date: t.Optional(t.String()),
    end_renew_date: t.Optional(t.String()),
    min_due_amount: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000 }),
    ),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100 })),
    accruals: t.Optional(t.UnionEnum(['without', 'with'], { default: undefined })),
  }),
  get_dealsResponse200: t.Object({
    deals: t.Array(DealSchema),
    meta: t.Object({
      total_count: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        example: 100,
        description: '検索条件に合致する取引の総数',
      }),
    }),
  }),
  get_dealParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_dealQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    accruals: t.Optional(t.UnionEnum(['without', 'with'], { default: undefined })),
  }),
  update_dealParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_dealParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_dealQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  create_deal_renewParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  update_deal_renewParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    renew_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  delete_deal_renewParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    renew_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  delete_deal_renewQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  create_deal_paymentParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_deal_paymentParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    payment_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_deal_paymentParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    payment_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_deal_paymentQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_manual_journalsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    start_issue_date: t.Optional(t.String()),
    end_issue_date: t.Optional(t.String()),
    entry_side: t.Optional(t.UnionEnum(['credit', 'debit'], { default: undefined })),
    account_item_id: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    ),
    min_amount: t.Optional(
      t.Integer({ format: 'int64', minimum: -9223372036854776000, maximum: 9223372036854776000 }),
    ),
    max_amount: t.Optional(
      t.Integer({ format: 'int64', minimum: -9223372036854776000, maximum: 9223372036854776000 }),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    segment_1_tag_id: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
    ),
    segment_2_tag_id: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
    ),
    segment_3_tag_id: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
    ),
    comment_status: t.Optional(
      t.UnionEnum(
        [
          'posted_with_mention',
          'raised_with_mention',
          'resolved_with_mention',
          'posted',
          'raised',
          'resolved',
          'none',
        ],
        { default: undefined },
      ),
    ),
    comment_important: t.Optional(t.Boolean()),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    txn_number: t.Optional(t.String()),
    ref_number: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 500 })),
  }),
  get_manual_journalsResponse200: t.Object({ manual_journals: t.Array(ManualJournalSchema) }),
  get_manual_journalParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_manual_journalQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_manual_journalParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_manual_journalParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_manual_journalQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_usersQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 3000, default: 50 })),
  }),
  get_usersResponse200: t.Object({ users: t.Array(UserSchema) }),
  get_users_meQuery: t.Object({
    companies: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('true'), t.Literal('false')]),
            t.Union([t.Literal(true), t.Literal(false)]),
          ]),
        )
        .Decode((v): true | false => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    advisor: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('true'), t.Literal('false')]),
            t.Union([t.Literal(true), t.Literal(false)]),
          ]),
        )
        .Decode((v): true | false => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  get_users_capabilitiesQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_users_capabilitiesResponse200: t.Object({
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
  get_companyParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  get_companyQuery: t.Object({
    details: t.Optional(
      t
        .Transform(t.Union([t.Literal('true'), t.Literal(true)]))
        .Decode((v): true => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    account_items: t.Optional(
      t
        .Transform(t.Union([t.Literal('true'), t.Literal(true)]))
        .Decode((v): true => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    taxes: t.Optional(
      t
        .Transform(t.Union([t.Literal('true'), t.Literal(true)]))
        .Decode((v): true => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    items: t.Optional(
      t
        .Transform(t.Union([t.Literal('true'), t.Literal(true)]))
        .Decode((v): true => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    partners: t.Optional(
      t
        .Transform(t.Union([t.Literal('true'), t.Literal(true)]))
        .Decode((v): true => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    sections: t.Optional(
      t
        .Transform(t.Union([t.Literal('true'), t.Literal(true)]))
        .Decode((v): true => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    tags: t.Optional(
      t
        .Transform(t.Union([t.Literal('true'), t.Literal(true)]))
        .Decode((v): true => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    walletables: t.Optional(
      t
        .Transform(t.Union([t.Literal('true'), t.Literal(true)]))
        .Decode((v): true => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  get_itemsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
    start_update_date: t.Optional(t.String({ example: '2024-01-01' })),
    end_update_date: t.Optional(t.String({ example: '2024-01-31' })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 2147483647, example: 0 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 3000, example: 50 })),
  }),
  get_itemsResponse200: t.Object({ items: t.Array(ItemSchema, { description: '品目の一覧' }) }),
  get_itemParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 101 }),
  }),
  get_itemQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
  }),
  update_itemParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 101 }),
  }),
  destroy_itemParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 101 }),
  }),
  destroy_itemQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
  }),
  apiV1ItemsUpsertByCodeBody: t.Object({
    code: t.String({
      pattern: '^[0-9a-zA-Z_-]+$',
      maxLength: 20,
      example: 'code001',
      description:
        '品目コード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。更新・作成対象の品目を特定するキーです。このコードを持つ品目が存在する場合は更新し、存在しない場合は新規作成します。',
    }),
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: '事業所ID。品目を更新・作成する対象の事業所を指定します。',
    }),
    item: t.Object(
      {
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
      },
      {
        description:
          '品目に設定する内容。code（品目コード）はこのオブジェクト内には指定できません（品目コードは変更不可のため、指定すると 400 エラーになります）。',
      },
    ),
  }),
  get_tax_codesResponse200: t.Object({ taxes: t.Array(TaxSchema) }),
  get_tax_codeParams: t.Object({ code: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  get_taxes_companiesParams: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_taxes_companiesQuery: t.Object({
    display_category: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    available: t.Optional(t.Boolean()),
  }),
  get_taxes_companiesResponse200: t.Object({
    taxes: t.Array(
      t.Object({
        code: t.Integer({
          format: 'int64',
          minimum: 0,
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
        display_category: t.Union([
          t.UnionEnum(
            [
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
            ],
            {
              example: 'tax_8',
              description:
                '税区分の表示カテゴリ（ tax_5: 5%表示の税区分、 tax_8: 8%表示の税区分、 tax_r8: 軽減税率8%表示の税区分、 tax_10: 10%表示の税区分、 tax_5_e80: インボイス経過措置5%表示80%控除の税区分、 tax_5_e70: インボイス経過措置5%表示70%控除の税区分、 tax_5_e50: インボイス経過措置5%表示50%控除の税区分、 tax_5_e30: インボイス経過措置5%表示30%控除の税区分、 tax_8_e80: インボイス経過措置8%表示80%控除の税区分、 tax_8_e70: インボイス経過措置8%表示70%控除の税区分、 tax_8_e50: インボイス経過措置8%表示50%控除の税区分、 tax_8_e30: インボイス経過措置8%表示30%控除の税区分、 tax_r8_e80: インボイス経過措置軽減税率8%表示80%控除の税区分、 tax_r8_e70: インボイス経過措置軽減税率8%表示70%控除の税区分、 tax_r8_e50: インボイス経過措置軽減税率8%表示50%控除の税区分、 tax_r8_e30: インボイス経過措置軽減税率8%表示30%控除の税区分、 tax_10_e80: インボイス経過措置10%表示80%控除の税区分、 tax_10_e70: インボイス経過措置10%表示70%控除の税区分、 tax_10_e50: インボイス経過措置10%表示50%控除の税区分、 tax_10_e30: インボイス経過措置10%表示30%控除の税区分、 null: 税率未設定税区分）',
              default: undefined,
            },
          ),
          t.Null(),
        ]),
        available: t.Boolean({
          example: true,
          description:
            '税区分の使用設定（true: 使用する、false: 使用しない）。事業所の設定（税区分の使用設定および税率別の表示設定）を反映します。false の税区分はfreee会計の画面上の税区分の選択肢に表示されません。',
        }),
      }),
    ),
  }),
  get_walletablesQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    type: t.Optional(
      t.UnionEnum(['bank_account', 'credit_card', 'wallet'], { default: undefined }),
    ),
    with_balance: t.Optional(t.Boolean({ default: false })),
    with_last_synced_at: t.Optional(t.Boolean({ default: false })),
    with_sync_status: t.Optional(t.Boolean({ default: false })),
    start_update_date: t.Optional(t.String()),
    end_update_date: t.Optional(t.String()),
  }),
  get_walletablesResponse200: t.Object({
    walletables: t.Array(WalletableSchema, { description: '口座一覧' }),
    meta: t.Optional(
      t.Object(
        {
          up_to_date: t.Optional(
            t.Boolean({
              example: true,
              description:
                '集計結果が最新かどうか。false の場合、直近の取引が残高計算に反映されていない可能性があります。',
            }),
          ),
        },
        { description: 'メタ情報' },
      ),
    ),
  }),
  get_walletableParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    type: t.UnionEnum(['bank_account', 'credit_card', 'wallet'], { default: undefined }),
  }),
  get_walletableQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    with_last_synced_at: t.Optional(t.Boolean({ default: false })),
    with_sync_status: t.Optional(t.Boolean({ default: false })),
  }),
  get_walletableResponse200: t.Object({
    walletable: WalletableSchema,
    meta: t.Optional(
      t.Object(
        {
          up_to_date: t.Optional(
            t.Boolean({
              example: true,
              description:
                '集計結果が最新かどうか。false の場合、直近の取引が残高計算に反映されていない可能性があります。',
            }),
          ),
        },
        { description: 'メタ情報' },
      ),
    ),
  }),
  update_walletableParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    type: t.UnionEnum(['bank_account', 'credit_card', 'wallet'], { default: undefined }),
  }),
  update_walletableResponse200: t.Object({
    walletable: WalletableUpdateResponseSchema,
    meta: t.Optional(
      t.Object(
        {
          up_to_date: t.Optional(
            t.Boolean({
              example: true,
              description:
                '集計結果が最新かどうか。false の場合、直近の取引が残高計算に反映されていない可能性があります。',
            }),
          ),
        },
        { description: 'メタ情報' },
      ),
    ),
  }),
  destroy_walletableParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    type: t.UnionEnum(['bank_account', 'credit_card', 'wallet'], { default: undefined }),
  }),
  destroy_walletableQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_banksQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 500 })),
    type: t.Optional(
      t.UnionEnum(['bank_account', 'credit_card', 'wallet'], { default: undefined }),
    ),
  }),
  get_banksResponse200: t.Object({ banks: t.Array(BankSchema) }),
  get_bankParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_transfersQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100 })),
  }),
  get_transfersResponse200: t.Object({
    transfers: t.Array(TransferSchema, { description: '取引（振替）の一覧' }),
  }),
  get_transferParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_transferQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_transferParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_transferParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_transferQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_wallet_txnsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    walletable_type: t.Optional(
      t.UnionEnum(['bank_account', 'credit_card', 'wallet'], { default: undefined }),
    ),
    walletable_id: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    ),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    entry_side: t.Optional(t.UnionEnum(['income', 'expense'], { default: undefined })),
    sort_type: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100 })),
  }),
  get_wallet_txnsResponse200: t.Object({ wallet_txns: t.Array(WalletTxnSchema) }),
  get_wallet_txnParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_wallet_txnQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_wallet_txnParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_wallet_txnQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  reconcile_wallet_txnParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  reconcile_wallet_txnBody: t.Object(
    {
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID',
      }),
      deals: t.Array(WalletTxnReconcileDealSchema, {
        minItems: 1,
        description: '紐づけ対象の取引のリスト',
      }),
      adjustment_deal: t.Optional(WalletTxnReconcileAdjustmentDealSchema),
    },
    { additionalProperties: false },
  ),
  reconcile_wallet_txnResponse200: t.Object(
    {
      wallet_txn_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '明細ID',
      }),
      deal_ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'リクエストで指定した既存取引のIDのリスト',
      }),
      new_deal_id: t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 101,
          description:
            'adjustment_deal から新規作成された取引のID。adjustment_deal を指定しなかった場合は null になります。',
        }),
        t.Null(),
      ]),
    },
    { additionalProperties: false },
  ),
  create_wallet_txn_dealParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  create_wallet_txn_dealBody: t.Object(
    {
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID',
      }),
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
      deal_lines: t.Array(WalletTxnDealLineSchema, { minItems: 1, description: '取引の内訳行' }),
    },
    { additionalProperties: false },
  ),
  create_wallet_txn_dealResponse200: t.Object(
    {
      deal_ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: '作成された取引のIDのリスト',
      }),
    },
    { additionalProperties: false },
  ),
  create_wallet_txn_transferParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  create_wallet_txn_transferBody: t.Object(
    {
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID',
      }),
      transfer_from_line: WalletTxnTransferFromLineSchema,
      transfer_to_lines: t.Array(WalletTxnTransferToLineSchema, {
        minItems: 1,
        description: '振替先。同一口座の重複は指定できません。',
      }),
      charge_lines: t.Optional(
        t.Array(WalletTxnTransferChargeLineSchema, {
          description: '手数料等の行。省略時は手数料等なしとして扱われます。',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  create_wallet_txn_transferResponse200: t.Object(
    {
      wallet_txn_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '口座振替として登録した明細のID',
      }),
      transfer_ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: '作成された口座振替のIDのリスト',
      }),
    },
    { additionalProperties: false },
  ),
  create_wallet_txn_private_dealParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  create_wallet_txn_private_dealBody: t.Object(
    {
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID',
      }),
    },
    { additionalProperties: false },
  ),
  create_wallet_txn_private_dealResponse200: t.Object(
    {
      deal_id: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 101,
        description: '作成された取引のID',
      }),
    },
    { additionalProperties: false },
  ),
  ignore_wallet_txnParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  ignore_wallet_txnBody: t.Object(
    {
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID',
      }),
    },
    { additionalProperties: false },
  ),
  reset_wallet_txnParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  reset_wallet_txnBody: t.Object(
    {
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID',
      }),
    },
    { additionalProperties: false },
  ),
  get_journalsQuery: t.Object({
    download_type: t.UnionEnum(['generic', 'generic_v2', 'csv', 'pdf'], { default: undefined }),
    encoding: t.Optional(t.UnionEnum(['sjis', 'utf-8'], { default: undefined })),
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    'visible_tags[]': t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      ),
    ),
    'visible_ids[]': t.Optional(
      t.Array(t.UnionEnum(['deal_id', 'transfer_id', 'manual_journal_id'], { default: undefined })),
    ),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
  }),
  get_journal_statusParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_journal_statusQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  download_journalParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  download_journalQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  search_report_journalsBody: t.Object(
    {
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        description: '事業所ID',
      }),
      start_issue_date: t.Optional(
        t.Date({
          description:
            '発生日 開始 (YYYY-MM-DD、両端含む)。deal_ids が指定されていない場合は必須。',
        }),
      ),
      end_issue_date: t.Optional(
        t.Date({
          description:
            '発生日 終了 (YYYY-MM-DD、両端含む)。deal_ids が指定されていない場合は必須。',
        }),
      ),
      deal_ids: t.Optional(
        t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
          description:
            '取引ID配列。最大 500 件で、超えた場合は 400。複数指定は OR。指定時は発生日範囲を省略可能。両方指定した場合は取引の仕訳のうち発生日範囲内のものだけが返る。',
        }),
      ),
      start_created_date: t.Optional(
        t.Date({
          description:
            '作成日 開始 (YYYY-MM-DD、両端含む)。仕訳の作成日時 (created_at) を日付単位で絞り込む。',
        }),
      ),
      end_created_date: t.Optional(
        t.Date({
          description:
            '作成日 終了 (YYYY-MM-DD、両端含む)。仕訳の作成日時 (created_at) を日付単位で絞り込む。',
        }),
      ),
      account_item_id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            '勘定科目ID (単数)。仕訳帳画面と同様に単数指定のみ。指定した勘定科目が仮払消費税等 / 仮受消費税等の場合、税抜経理の期間は消費税行の元になる明細行 (税額があるもの) も検索対象に含まれます。',
        }),
      ),
      partner_id: t.Optional(
        t.Integer({ format: 'int64', maximum: 9007199254740991, description: '取引先ID (単数)。' }),
      ),
      item_id: t.Optional(
        t.Integer({ format: 'int64', maximum: 9007199254740991, description: '品目ID (単数)。' }),
      ),
      section_id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            '部門ID (単数)。指定した部門が事業所に存在しない場合は 400。閲覧不可な部門を指定した場合は 0 件を返す。',
        }),
      ),
      memo_tag_id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'メモタグID (単数)。',
        }),
      ),
      segment_tag_1_id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'セグメント1タグID (単数)。事業所で当該セグメントが未契約の場合に指定すると 400。',
        }),
      ),
      segment_tag_2_id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'セグメント2タグID (単数)。事業所で当該セグメントが未契約の場合に指定すると 400。',
        }),
      ),
      segment_tag_3_id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'セグメント3タグID (単数)。事業所で当該セグメントが未契約の場合に指定すると 400。',
        }),
      ),
      tax_code: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: '税区分コード。仕訳内のいずれかの明細行がこの税区分に一致する仕訳を返す。',
        }),
      ),
      detail_amount_min: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: '明細金額の下限。基準は detail_amount_basis で指定。',
        }),
      ),
      detail_amount_max: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: '明細金額の上限。基準は detail_amount_basis で指定。',
        }),
      ),
      detail_amount_basis: t.Optional(ReportJournalsDetailAmountBasisSchema),
      adjustment: t.Optional(ReportJournalsAdjustmentOptionSchema),
      approval_status: t.Optional(ReportJournalsApprovalStatusSchema),
      receipts: t.Optional(ReportJournalsReceiptsOptionSchema),
      cost_allocation: t.Optional(ReportJournalsCostAllocationOptionSchema),
      reverse_journal: t.Optional(ReportJournalsReverseJournalOptionSchema),
      create_user_id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: '作成者ユーザーID。',
        }),
      ),
      current_approver_user_id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: '現在の承認待ちユーザーID (承認申請中のものが対象)。',
        }),
      ),
      last_approver_user_id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: '最終承認者ユーザーID (承認済みのものが対象)。',
        }),
      ),
      comment_status: t.Optional(ReportJournalsCommentStatusOptionSchema),
      comment_important: t.Optional(
        t.Boolean({
          description:
            '重要コメントで絞り込む。true のときのみ意味を持つ。false は指定なしと同義。',
        }),
      ),
      comment_details: t.Optional(t.String({ description: 'コメント本文の部分一致検索。' })),
      comment_poster_user_id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'コメント投稿者ユーザーID。',
        }),
      ),
      comment_recipient_user_id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'コメント宛先ユーザーID。',
        }),
      ),
      receipt_partner_name: t.Optional(
        t.String({ description: '証憑の発行元名で検索 (部分一致)。' }),
      ),
      ref_number: t.Optional(
        t.String({ description: '管理番号 (ref_number) による前方一致検索。' }),
      ),
      txn_number: t.Optional(
        t.String({ description: '仕訳番号 (txn_number) による完全一致検索。' }),
      ),
      description: t.Optional(
        t.String({ description: '明細行の備考による部分一致検索。行単位ではなく仕訳単位で返る。' }),
      ),
      wallet_txn_description: t.Optional(
        t.String({
          description: '口座明細の取引内容による部分一致検索。口座明細から作られた仕訳のみが対象。',
        }),
      ),
      order_by: t.Optional(ReportJournalsOrderByOptionSchema),
      direction: t.Optional(ReportJournalsDirectionOptionSchema),
      page_size: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 1000,
          description: '最大取得件数。既定 100、範囲 1〜1000。',
        }),
      ),
      page_token: t.Optional(
        t.String({
          description:
            'ページネーションのトークン。前レスポンスの next_page_token をそのまま渡す。不透明文字列。',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  search_report_journalsResponse200: t.Object(
    {
      data: t.Array(ReportJournalsJournalSchema, { description: '仕訳のリスト。' }),
      next_page_token: t.Union([
        t.String({ description: '次ページ取得のためのトークン。null の場合が最終ページ。' }),
        t.Null(),
      ]),
    },
    { additionalProperties: false },
  ),
  get_trial_bsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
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
        { default: undefined },
      ),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_trial_bs_two_yearsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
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
        { default: undefined },
      ),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_trial_bs_three_yearsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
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
        { default: undefined },
      ),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_trial_plQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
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
        { default: undefined },
      ),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    cost_allocation: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_trial_pl_two_yearsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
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
        { default: undefined },
      ),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    cost_allocation: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_trial_pl_three_yearsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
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
        { default: undefined },
      ),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    cost_allocation: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_trial_pl_sectionsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    section_ids: t.String(),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(
        ['partner', 'item', 'account_item', 'segment_1_tag', 'segment_2_tag', 'segment_3_tag'],
        { default: undefined },
      ),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    cost_allocation: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_trial_pl_segment_1_tagsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    segment_1_tag_ids: t.String(),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(['partner', 'item', 'section', 'account_item'], { default: undefined }),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    cost_allocation: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_trial_pl_segment_2_tagsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    segment_2_tag_ids: t.String(),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(['partner', 'item', 'section', 'account_item'], { default: undefined }),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    cost_allocation: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_trial_pl_segment_3_tagsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    segment_3_tag_ids: t.String(),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(['partner', 'item', 'section', 'account_item'], { default: undefined }),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    cost_allocation: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_trial_crQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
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
        { default: undefined },
      ),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    cost_allocation: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_trial_cr_two_yearsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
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
        { default: undefined },
      ),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    cost_allocation: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_trial_cr_three_yearsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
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
        { default: undefined },
      ),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    cost_allocation: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_trial_cr_sectionsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    section_ids: t.String(),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(
        ['partner', 'item', 'account_item', 'segment_1_tag', 'segment_2_tag', 'segment_3_tag'],
        { default: undefined },
      ),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    cost_allocation: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_trial_cr_segment_1_tagsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    segment_1_tag_ids: t.String(),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(['partner', 'item', 'section', 'account_item'], { default: undefined }),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    cost_allocation: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_trial_cr_segment_2_tagsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    segment_2_tag_ids: t.String(),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(['partner', 'item', 'section', 'account_item'], { default: undefined }),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    cost_allocation: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_trial_cr_segment_3_tagsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    segment_3_tag_ids: t.String(),
    fiscal_year: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    start_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    end_month: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 12 })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    account_item_display_type: t.Optional(
      t.UnionEnum(['account_item', 'group'], { default: undefined }),
    ),
    breakdown_display_type: t.Optional(
      t.UnionEnum(['partner', 'item', 'section', 'account_item'], { default: undefined }),
    ),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    cost_allocation: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    approval_flow_status: t.Optional(
      t.UnionEnum(['without_in_progress', 'all'], { default: undefined }),
    ),
  }),
  get_general_ledgersQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    start_date: t.Date(),
    end_date: t.Date(),
    account_item_name: t.Optional(t.String()),
    tax_name: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    tax_rate: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    adjustment: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    cost_allocation: t.Optional(t.UnionEnum(['only', 'without'], { default: undefined })),
    partner_name: t.Optional(t.String()),
    item_name: t.Optional(t.String()),
    section_name: t.Optional(t.String()),
    tag_name: t.Optional(t.String()),
    segment_tag_1_name: t.Optional(t.String()),
    segment_tag_2_name: t.Optional(t.String()),
    segment_tag_3_name: t.Optional(t.String()),
    approval_flow_status: t.Optional(
      t.UnionEnum(['all', 'without_in_progress'], { default: undefined }),
    ),
  }),
  get_receiptsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    start_date: t.String(),
    end_date: t.String(),
    user_name: t.Optional(t.String()),
    number: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 })),
    comment_type: t.Optional(t.UnionEnum(['posted', 'raised', 'resolved'], { default: undefined })),
    comment_important: t.Optional(t.Boolean()),
    category: t.Optional(
      t.UnionEnum(
        ['all', 'without_deal', 'with_expense_application_line', 'with_deal', 'ignored'],
        { default: undefined },
      ),
    ),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 3000 })),
  }),
  get_receiptsResponse200: t.Object({ receipts: t.Array(ReceiptSchema) }),
  create_receiptBody: t.Form({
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
      t
        .Transform(
          t.Union([
            t.Literal('null'),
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
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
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
  }),
  get_receiptParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_receiptQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_receiptParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_receiptParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_receiptQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  download_receiptParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  download_receiptQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_expense_applicationsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    status: t.Optional(
      t.UnionEnum(
        ['draft', 'in_progress', 'approved', 'rejected', 'feedback', 'unsettled', 'settled'],
        { default: undefined },
      ),
    ),
    payroll_attached: t.Optional(t.Boolean()),
    start_transaction_date: t.Optional(t.String()),
    end_transaction_date: t.Optional(t.String()),
    application_number: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    ),
    title: t.Optional(t.String({ maxLength: 250 })),
    start_issue_date: t.Optional(t.String()),
    end_issue_date: t.Optional(t.String()),
    applicant_id: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 })),
    approver_id: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 })),
    min_amount: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 2147483647 })),
    max_amount: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 500 })),
  }),
  get_expense_applicationParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_expense_applicationQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_expense_applicationParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_expense_applicationParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_expense_applicationQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_expense_application_actionParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_expense_application_parent_approvable_requestsParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  list_expense_application_currenciesQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    search_status: t.Optional(t.UnionEnum(['usable', 'unusable'], { default: undefined })),
  }),
  get_expense_application_currencyParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_expense_application_currencyQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_expense_application_currencyParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  delete_expense_application_currencyParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  delete_expense_application_currencyQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_expense_application_formQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_expense_application_line_templatesQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100 })),
    'section_ids[]': t.Optional(
      t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 })),
    ),
  }),
  get_expense_application_line_templatesResponse200: t.Object({
    expense_application_line_templates: t.Array(ExpenseApplicationLineTemplateSchema),
  }),
  get_expense_application_line_templateParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_expense_application_line_templateQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_expense_application_line_templateParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_expense_application_line_templateParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_expense_application_line_templateQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_payment_requestsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    status: t.Optional(
      t.UnionEnum(
        ['draft', 'in_progress', 'approved', 'rejected', 'feedback', 'unsettled', 'settled'],
        { default: undefined },
      ),
    ),
    start_application_date: t.Optional(t.String()),
    end_application_date: t.Optional(t.String()),
    start_last_approval_date: t.Optional(t.String()),
    end_last_approval_date: t.Optional(t.String()),
    start_issue_date: t.Optional(t.String()),
    end_issue_date: t.Optional(t.String()),
    application_number: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    ),
    title: t.Optional(t.String({ maxLength: 250 })),
    applicant_id: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 })),
    approver_id: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 })),
    min_amount: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 2147483647 })),
    max_amount: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 2147483647 })),
    partner_id: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 })),
    partner_code: t.Optional(t.String()),
    payment_method: t.Optional(
      t.UnionEnum(
        [
          'none',
          'domestic_bank_transfer',
          'abroad_bank_transfer',
          'account_transfer',
          'credit_card',
        ],
        { default: undefined },
      ),
    ),
    start_payment_date: t.Optional(t.String()),
    end_payment_date: t.Optional(t.String()),
    document_code: t.Optional(t.String()),
    section_id: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    partner_name: t.Optional(t.String()),
    approval_flow_route_id: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    ),
    observing: t.Optional(
      t.UnionEnum(['ignore_observing', 'only_observing'], { default: undefined }),
    ),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 500 })),
  }),
  get_payment_requestParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_payment_requestQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_payment_requestParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_payment_requestParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_payment_requestQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_payment_request_actionParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_approval_requestsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    status: t.Optional(
      t.UnionEnum(['draft', 'in_progress', 'approved', 'rejected', 'feedback'], {
        default: undefined,
      }),
    ),
    application_number: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    ),
    title: t.Optional(t.String()),
    form_id: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 })),
    start_application_date: t.Optional(t.String()),
    end_application_date: t.Optional(t.String()),
    applicant_id: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 })),
    min_amount: t.Optional(
      t.Integer({ format: 'int64', minimum: -9223372036854776000, maximum: 9223372036854776000 }),
    ),
    max_amount: t.Optional(
      t.Integer({ format: 'int64', minimum: -9223372036854776000, maximum: 9223372036854776000 }),
    ),
    approver_id: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 500 })),
  }),
  get_approval_requestParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_approval_requestQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_approval_requestParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_approval_requestParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_approval_requestQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_approval_request_actionParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_approval_request_formsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_approval_request_formParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_approval_request_formQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_purchase_requestsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 500 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
  }),
  get_purchase_requestParams: t.Object({
    purchase_request_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_purchase_requestQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_purchase_requestParams: t.Object({
    purchase_request_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_purchase_requestParams: t.Object({
    purchase_request_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_purchase_requestQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_purchase_requests_formsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    status: t.Optional(t.UnionEnum(['draft', 'active', 'deleted'], { default: undefined })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 500 })),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
  }),
  get_purchase_requests_formParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_purchase_requests_formQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  create_purchase_request_actionParams: t.Object({
    purchase_request_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_purchase_request_purchase_budgetParams: t.Object({
    purchase_request_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_purchase_request_purchase_budgetQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_approval_flow_routesQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    included_user_id: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    ),
    usage: t.Optional(
      t.UnionEnum(
        ['TxnApproval', 'ExpenseApplication', 'PaymentRequest', 'ApprovalRequest', 'DocApproval'],
        { default: undefined },
      ),
    ),
    request_form_id: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    ),
  }),
  get_approval_flow_routeParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_approval_flow_routeQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_segment_tagsParams: t.Object({
    segment_id: t.Integer({ format: 'int64', minimum: 1, maximum: 3, example: 1 }),
  }),
  get_segment_tagsQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
    offset: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000, example: 0 }),
    ),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 500, example: 20 })),
    start_update_date: t.Optional(t.String({ example: '2026-07-01' })),
    end_update_date: t.Optional(t.String({ example: '2026-07-31' })),
  }),
  get_segment_tagsResponse200: t.Object({
    segment_tags: t.Array(SegmentTagSchema, { description: 'セグメントタグの一覧' }),
  }),
  create_segment_tagParams: t.Object({
    segment_id: t.Integer({ format: 'int64', minimum: 1, maximum: 3, example: 1 }),
  }),
  update_segment_tagParams: t.Object({
    segment_id: t.Integer({ format: 'int64', minimum: 1, maximum: 3, example: 1 }),
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 101 }),
  }),
  destroy_segments_tagParams: t.Object({
    segment_id: t.Integer({ format: 'int64', minimum: 1, maximum: 3, example: 1 }),
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 101 }),
  }),
  destroy_segments_tagQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, example: 1 }),
  }),
  upsert_segment_tagParams: t.Object({
    segment_id: t.Integer({ format: 'int64', minimum: 1, maximum: 3, example: 1 }),
  }),
  upsert_segment_tagBody: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: 'セグメントタグを更新・作成する対象の事業所ID',
    }),
    code: t.String({
      pattern: '^[0-9a-zA-Z_-]+$',
      maxLength: 20,
      example: 'code001',
      description:
        'セグメントタグコード (20文字以内、半角英数字・ハイフン・アンダースコアのみ)。更新・作成対象を特定するキーであり、このコード自体は変更できません。',
    }),
    segment_tag: t.Object(
      {
        name: t.String({
          maxLength: 100,
          example: 'プロジェクトA',
          description:
            'セグメントタグ名 (100文字以内)。事業所内の同じセグメント区分で重複できません。',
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
      },
      {
        description:
          'セグメントタグに設定する内容。code（セグメントタグコード）はこのオブジェクト内には指定できません。',
      },
    ),
  }),
  get_fixed_assetsQuery: t.Object({
    company_id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1000001,
    }),
    target_date: t.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' }),
    offset: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 200 })),
  }),
  get_user_matchersQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100, default: 30 })),
    offset: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, default: 0 }),
    ),
    walletable: t.Optional(t.String()),
    description: t.Optional(t.String()),
    active: t.Optional(t.UnionEnum(['active', 'inactive', 'all'], { default: 'active' })),
    act: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
              t.Literal('7'),
              t.Literal('8'),
              t.Literal('9'),
              t.Literal('10'),
              t.Literal('11'),
              t.Literal('12'),
            ]),
            t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    created_by: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    min_amount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    max_amount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    min_priority: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    max_priority: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    min_corrected_wallet_txn_count: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    max_corrected_wallet_txn_count: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    min_corrected_wallet_txn_count_percentage: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    max_corrected_wallet_txn_count_percentage: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    card_label_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    entry_side_str: t.Optional(t.UnionEnum(['income', 'expense'], { default: undefined })),
  }),
  get_user_matchersResponse200: t.Object({
    data: t.Array(
      t.Object({
        id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          example: 101,
          description: '自動登録ルールID',
        }),
        entry_side_str: t.UnionEnum(['income', 'expense'], {
          example: 'expense',
          description: '入金/出金\n* income: 入金\n* expense: 出金\n',
          default: undefined,
        }),
        description: t.Union([
          t.String({
            example: 'スターバックス',
            description:
              '説明文。明細の取引内容とのマッチングに使用される文字列です。condition=4(指定なし)の場合は空文字列が返ります。',
          }),
          t.Null(),
        ]),
        condition: t.UnionEnum([0, 1, 2, 3, 4], {
          example: 0,
          description:
            'マッチ条件\n* 0: 部分一致(partial)\n* 1: 前方一致(forward)\n* 2: 後方一致(backward)\n* 3: 完全一致(exact)\n* 4: 指定なし(wildcard)\n',
          default: undefined,
        }),
        priority: t.Integer({ maximum: 9007199254740991, example: 10, description: '優先度' }),
        act: t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], {
          example: 1,
          description:
            '登録タイプ\n* 0: 取引を推測する(manual_standard)\n* 1: 取引を登録する(auto_standard)\n* 2: 振替を推測する(manual_transfer)\n* 3: 振替を登録する(auto_transfer)\n* 4: 無視する取引を登録する(auto_ignore)\n* 5: 取引テンプレートを推測する(manual_template)\n* 6: 未決済取引の消込を推測する(manual_scrub)\n* 7: 未決済取引の消込を登録する(auto_scrub)\n* 8: 一括振込ファイル消込を推測する(manual_output_zengin_scrub)\n* 9: 一括振込ファイル消込を登録する(auto_output_zengin_scrub)\n* 10: 無視する取引を推測する(manual_ignore)\n* 11: プライベート取引を推測する(manual_private)\n* 12: プライベート取引を登録する(auto_private)\n\nactの種類により、返されるフィールド（tax_name、account_item_name、deal_description等）が異なります。\n',
          default: undefined,
        }),
        tax_name: t.Optional(
          t.Union([
            t.String({
              example: '課対仕入10%',
              description: '税区分名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
            }),
            t.Null(),
          ]),
        ),
        min_amount: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1000,
              description: '最小金額 (単位: 円)。ルールが未設定の場合はnullが返ります。',
            }),
            t.Null(),
          ]),
        ),
        max_amount: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 10000,
              description: '最大金額 (単位: 円)。ルールが未設定の場合はnullが返ります。',
            }),
            t.Null(),
          ]),
        ),
        deal_description: t.Optional(
          t.Union([
            t.String({
              example: '打ち合わせ用コーヒー代',
              description:
                '取引の備考\nact=0,1,2,3の場合のみ値が返ります。act=4,10,11,12では常にnullです。\n',
            }),
            t.Null(),
          ]),
        ),
        walletable: t.Optional(
          t.Union([t.String({ example: '事業用口座', description: '口座名' }), t.Null()]),
        ),
        transfer_walletable: t.Optional(
          t.Union([
            t.String({
              example: '事業用クレジットカード',
              description: '振替先口座名\nact=2,3(振替を推測/登録)の場合のみ値が返ります。\n',
            }),
            t.Null(),
          ]),
        ),
        account_item_name: t.Optional(
          t.Union([
            t.String({
              example: '会議費',
              description: '勘定科目名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
            }),
            t.Null(),
          ]),
        ),
        partner_name: t.Optional(
          t.Union([
            t.String({
              example: 'スターバックス',
              description: '取引先名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
            }),
            t.Null(),
          ]),
        ),
        item_name: t.Optional(
          t.Union([
            t.String({
              example: 'コーヒー豆',
              description: '品目名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
            }),
            t.Null(),
          ]),
        ),
        section_name: t.Optional(
          t.Union([
            t.String({
              example: '営業部',
              description: '部門名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
            }),
            t.Null(),
          ]),
        ),
        division_tag_1_name: t.Optional(
          t.Union([
            t.String({
              example: '東日本',
              description: 'セグメント1タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
            }),
            t.Null(),
          ]),
        ),
        division_tag_2_name: t.Optional(
          t.Union([
            t.String({
              example: '小売事業',
              description: 'セグメント2タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
            }),
            t.Null(),
          ]),
        ),
        division_tag_3_name: t.Optional(
          t.Union([
            t.String({
              example: '第一営業所',
              description: 'セグメント3タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
            }),
            t.Null(),
          ]),
        ),
        default_tag_names: t.Optional(
          t.Union([
            t.Array(t.String(), {
              example: ['出張', '会議'],
              description:
                'メモタグ名の配列\nact=0,1(取引を推測/登録)の場合のみ値が返ります。メモタグが1つも設定されていない場合はnullが返ります。\n',
            }),
            t.Null(),
          ]),
        ),
        last_updated_user_id: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: '最終更新ユーザーID\n* 0: freeeシステムによる更新\n',
            }),
            t.Null(),
          ]),
        ),
        user_name: t.Optional(
          t.Union([
            t.String({
              example: 'freee 太郎',
              description:
                '最終更新ユーザー名。表示名が未設定の場合はメールアドレスが返ります。freeeシステムによる更新の場合は「freee」、ユーザー情報を取得できない場合は「-」が返ります。',
            }),
            t.Null(),
          ]),
        ),
        updated_at: t.Optional(
          t.Union([
            t.String({ example: '2026-08-01', description: '更新日 (yyyy-mm-dd)' }),
            t.Null(),
          ]),
        ),
        corrected_wallet_txn_count: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              example: 10,
              description: '適用明細数(正答件数)。統計情報が存在しない場合はnullが返ります。',
            }),
            t.Null(),
          ]),
        ),
        corrected_wallet_txn_count_percentage: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              example: 80,
              description: '適用率(正答率、パーセント)。統計情報が存在しない場合はnullが返ります。',
            }),
            t.Null(),
          ]),
        ),
        qualified_invoice_setting: t.Optional(
          t.Union([
            t.UnionEnum(['non_qualified', 'qualified', 'depends_on_partner'], {
              example: 'qualified',
              description:
                '適格請求書等\n* non_qualified: 該当しない\n* qualified: 該当する\n* depends_on_partner: 取引先情報に準拠\n',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        suggest_tax_from_walletable_invoice: t.Optional(
          t.Union([
            t.Boolean({
              example: false,
              description: '購入データ原本に準拠\n* true: 準拠する\n* false: 準拠しない\n',
            }),
            t.Null(),
          ]),
        ),
        card_label: t.Optional(
          t.Union([t.String({ example: '本人', description: 'カードラベル' }), t.Null()]),
        ),
        card_label_id: t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: 'カードラベルID',
            }),
            t.Null(),
          ]),
        ),
        active: t.Boolean({
          example: true,
          description: '有効/無効\n* true: 有効\n* false: 無効\n',
        }),
      }),
    ),
  }),
  create_user_matcherQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  create_user_matcherBody: t.Object({
    act: t.UnionEnum([0, 1, 2, 3, 4, 10, 11, 12], {
      example: 1,
      description:
        '登録タイプ\n* 0: 取引を推測する(manual_standard)\n* 1: 取引を登録する(auto_standard)\n* 2: 振替を推測する(manual_transfer)\n* 3: 振替を登録する(auto_transfer)\n* 4: 無視する取引を登録する(auto_ignore)\n* 10: 無視する取引を推測する(manual_ignore)\n* 11: プライベート取引を推測する(manual_private)\n* 12: プライベート取引を登録する(auto_private)\n\nこのAPIでは以下のactは非対応です:\n5(manual_template), 6(manual_scrub), 7(auto_scrub), 8(manual_output_zengin_scrub), 9(auto_output_zengin_scrub)\n',
      default: undefined,
    }),
    active: t.Boolean({ example: true, description: '有効/無効\n* true: 有効\n* false: 無効\n' }),
    condition: t.UnionEnum([0, 1, 2, 3, 4], {
      example: 0,
      description:
        'マッチ条件\n* 0: 部分一致(partial)\n* 1: 前方一致(forward)\n* 2: 後方一致(backward)\n* 3: 完全一致(exact)\n* 4: 指定なし(wildcard)\n',
      default: undefined,
    }),
    description: t.String({
      example: 'スターバックス',
      description:
        '説明文。明細の取引内容とマッチングする文字列を指定します。condition=4(指定なし)の場合は無視されます。',
    }),
    entry_side_str: t.UnionEnum(['income', 'expense'], {
      example: 'expense',
      description: '入金/出金\n* income: 入金\n* expense: 出金\n',
      default: undefined,
    }),
    priority: t.Integer({ maximum: 9007199254740991, example: 10, description: '優先度' }),
    tax_name: t.Optional(
      t.Union([
        t.String({
          example: '課対仕入10%',
          description:
            '税区分名\nact=0,1(取引を推測/登録)の場合は必須。他のactでは指定しても無視されます。\n',
        }),
        t.Null(),
      ]),
    ),
    walletable: t.Optional(
      t.Union([
        t.String({
          example: '事業用口座',
          description: '口座名。事業所に登録されている口座の名前を指定します。',
        }),
        t.Null(),
      ]),
    ),
    card_label: t.Optional(
      t.Union([t.String({ example: '本人', description: 'カードラベル' }), t.Null()]),
    ),
    card_label_id: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, example: 1, description: 'カードラベルID' }),
        t.Null(),
      ]),
    ),
    transfer_walletable: t.Optional(
      t.Union([
        t.String({
          example: '事業用クレジットカード',
          description:
            '振替先口座名\nact=2,3(振替を推測/登録)の場合に使用。他のactでは指定しても無視されます。\n',
        }),
        t.Null(),
      ]),
    ),
    min_amount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000,
          description: '最小金額 (単位: 円)',
        }),
        t.Null(),
      ]),
    ),
    max_amount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description: '最大金額 (単位: 円)',
        }),
        t.Null(),
      ]),
    ),
    deal_description: t.Optional(
      t.Union([
        t.String({
          example: '打ち合わせ用コーヒー代',
          description:
            '取引の備考\nact=4,10,11,12(無視/プライベート)では指定しても無視されます。\n',
        }),
        t.Null(),
      ]),
    ),
    qualified_invoice_setting: t.Optional(
      t.Union([
        t.UnionEnum(['non_qualified', 'qualified', 'depends_on_partner'], {
          example: 'qualified',
          description:
            '適格請求書等\n* non_qualified: 該当しない\n* qualified: 該当する\n* depends_on_partner: 取引先情報に準拠\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\ndepends_on_partnerを指定する場合は、partner_nameの指定が必要です。\n',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    suggest_tax_from_walletable_invoice: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            '購入データ原本に準拠\n* true: 準拠する\n* false: 準拠しない\nact=0,1(取引を推測/登録)かつ購入データ原本に対応した口座を指定した場合のみ使用可能。それ以外では指定しても無視されます。\n',
        }),
        t.Null(),
      ]),
    ),
    account_item_name: t.Optional(
      t.Union([
        t.String({
          example: '会議費',
          description:
            '勘定科目名\nact=0,1(取引を推測/登録)の場合は必須。他のactでは指定しても無視されます。\n',
        }),
        t.Null(),
      ]),
    ),
    partner_name: t.Optional(
      t.Union([
        t.String({
          example: 'スターバックス',
          description:
            '取引先名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        }),
        t.Null(),
      ]),
    ),
    item_name: t.Optional(
      t.Union([
        t.String({
          example: 'コーヒー豆',
          description:
            '品目名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        }),
        t.Null(),
      ]),
    ),
    section_name: t.Optional(
      t.Union([
        t.String({
          example: '営業部',
          description:
            '部門名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        }),
        t.Null(),
      ]),
    ),
    division_tag_1_name: t.Optional(
      t.Union([
        t.String({
          example: '東日本',
          description:
            'セグメント1タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        }),
        t.Null(),
      ]),
    ),
    division_tag_2_name: t.Optional(
      t.Union([
        t.String({
          example: '小売事業',
          description:
            'セグメント2タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        }),
        t.Null(),
      ]),
    ),
    division_tag_3_name: t.Optional(
      t.Union([
        t.String({
          example: '第一営業所',
          description:
            'セグメント3タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        }),
        t.Null(),
      ]),
    ),
    default_tag_names: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['出張', '会議'],
          description:
            'メモタグ名の配列\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        }),
        t.Null(),
      ]),
    ),
  }),
  create_user_matcherResponse201: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 101,
      description: '自動登録ルールID',
    }),
    entry_side_str: t.UnionEnum(['income', 'expense'], {
      example: 'expense',
      description: '入金/出金\n* income: 入金\n* expense: 出金\n',
      default: undefined,
    }),
    description: t.Union([
      t.String({
        example: 'スターバックス',
        description:
          '説明文。明細の取引内容とのマッチングに使用される文字列です。condition=4(指定なし)の場合は空文字列が返ります。',
      }),
      t.Null(),
    ]),
    condition: t.UnionEnum([0, 1, 2, 3, 4], {
      example: 0,
      description:
        'マッチ条件\n* 0: 部分一致(partial)\n* 1: 前方一致(forward)\n* 2: 後方一致(backward)\n* 3: 完全一致(exact)\n* 4: 指定なし(wildcard)\n',
      default: undefined,
    }),
    priority: t.Integer({ maximum: 9007199254740991, example: 10, description: '優先度' }),
    act: t.UnionEnum([0, 1, 2, 3, 4, 10, 11, 12], {
      example: 1,
      description:
        '登録タイプ\n* 0: 取引を推測する(manual_standard)\n* 1: 取引を登録する(auto_standard)\n* 2: 振替を推測する(manual_transfer)\n* 3: 振替を登録する(auto_transfer)\n* 4: 無視する取引を登録する(auto_ignore)\n* 10: 無視する取引を推測する(manual_ignore)\n* 11: プライベート取引を推測する(manual_private)\n* 12: プライベート取引を登録する(auto_private)\n\nこのAPIでは以下のactは非対応です(show時は400エラー、create/update時は指定不可):\n5(manual_template), 6(manual_scrub), 7(auto_scrub), 8(manual_output_zengin_scrub), 9(auto_output_zengin_scrub)\n\nactの種類により、返されるフィールド（tax_name、account_item_name、deal_description等）が異なります。\n',
      default: undefined,
    }),
    tax_name: t.Optional(
      t.Union([
        t.String({
          example: '課対仕入10%',
          description: '税区分名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    tax_code: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 136,
          description: '税区分コード。税区分名(tax_name)に対応するコードです。',
        }),
        t.Null(),
      ]),
    ),
    suggested_tax_name: t.Optional(
      t.Union([
        t.String({
          example: '課対仕入10%',
          description:
            '勘定科目の設定に基づいてシステムが推測した税区分名。画面には表示されません。',
        }),
        t.Null(),
      ]),
    ),
    min_amount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000,
          description: '最小金額 (単位: 円)。ルールが未設定の場合はnullが返ります。',
        }),
        t.Null(),
      ]),
    ),
    max_amount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description: '最大金額 (単位: 円)。ルールが未設定の場合はnullが返ります。',
        }),
        t.Null(),
      ]),
    ),
    deal_description: t.Optional(
      t.Union([
        t.String({
          example: '打ち合わせ用コーヒー代',
          description:
            '取引の備考\nact=0,1,2,3の場合のみ値が返ります。act=4,10,11,12では常にnullです。\n',
        }),
        t.Null(),
      ]),
    ),
    walletable: t.Optional(
      t.Union([t.String({ example: '事業用口座', description: '口座名' }), t.Null()]),
    ),
    transfer_walletable: t.Optional(
      t.Union([
        t.String({
          example: '事業用クレジットカード',
          description: '振替先口座名\nact=2,3(振替を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    origin_deal_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 501,
          description:
            '元取引ID。このルールの作成元となった取引のIDです。freeeが自動作成したルールの場合のみ値が返ります。',
        }),
        t.Null(),
      ]),
    ),
    origin_deal_code: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, example: 12, description: '元取引コード' }),
        t.Null(),
      ]),
    ),
    last_updated_user_id: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: '最終更新ユーザーID\n* 0: freeeシステムによる更新\n',
      }),
      t.Null(),
    ]),
    user_name: t.String({
      example: 'freee 太郎',
      description:
        '最終更新ユーザー名。表示名が未設定の場合はメールアドレスが返ります。freeeシステムによる更新の場合は「freee」、ユーザー情報を取得できない場合は「-」が返ります。',
    }),
    updated_at: t.Optional(
      t.Union([t.String({ example: '2026-08-01', description: '更新日 (yyyy-mm-dd)' }), t.Null()]),
    ),
    corrected_wallet_txn_count: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description: '適用明細数(正答件数)。統計情報が存在しない場合はnullが返ります。',
        }),
        t.Null(),
      ]),
    ),
    corrected_wallet_txn_count_percentage: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 80,
          description: '適用率(正答率、パーセント)。統計情報が存在しない場合はnullが返ります。',
        }),
        t.Null(),
      ]),
    ),
    qualified_invoice_setting: t.Union([
      t.UnionEnum(['non_qualified', 'qualified', 'depends_on_partner'], {
        example: 'qualified',
        description:
          '適格請求書等\n* non_qualified: 該当しない\n* qualified: 該当する\n* depends_on_partner: 取引先情報に準拠\n',
        default: undefined,
      }),
      t.Null(),
    ]),
    suggest_tax_from_walletable_invoice: t.Union([
      t.Boolean({
        example: false,
        description: '購入データ原本に準拠\n* true: 準拠する\n* false: 準拠しない\n',
      }),
      t.Null(),
    ]),
    walletable_bank_name: t.Optional(
      t.Union([t.String({ example: 'freee銀行', description: '口座の銀行名' }), t.Null()]),
    ),
    card_label: t.Optional(
      t.Union([t.String({ example: '本人', description: 'カードラベル' }), t.Null()]),
    ),
    card_label_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'カードラベルID',
        }),
        t.Null(),
      ]),
    ),
    account_item_name: t.Optional(
      t.Union([
        t.String({
          example: '会議費',
          description: '勘定科目名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    partner_name: t.Optional(
      t.Union([
        t.String({
          example: 'スターバックス',
          description: '取引先名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    item_name: t.Optional(
      t.Union([
        t.String({
          example: 'コーヒー豆',
          description: '品目名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    section_name: t.Optional(
      t.Union([
        t.String({
          example: '営業部',
          description: '部門名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    division_tag_1_name: t.Optional(
      t.Union([
        t.String({
          example: '東日本',
          description: 'セグメント1タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    division_tag_2_name: t.Optional(
      t.Union([
        t.String({
          example: '小売事業',
          description: 'セグメント2タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    division_tag_3_name: t.Optional(
      t.Union([
        t.String({
          example: '第一営業所',
          description: 'セグメント3タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    default_tag_names: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['出張', '会議'],
          description:
            'メモタグ名の配列\nact=0,1(取引を推測/登録)の場合のみ値が返ります。メモタグが1つも設定されていない場合はnullが返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    active: t.Boolean({ example: true, description: '有効/無効\n* true: 有効\n* false: 無効\n' }),
  }),
  get_user_matcherParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_user_matcherQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  get_user_matcherResponse200: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 101,
      description: '自動登録ルールID',
    }),
    entry_side_str: t.UnionEnum(['income', 'expense'], {
      example: 'expense',
      description: '入金/出金\n* income: 入金\n* expense: 出金\n',
      default: undefined,
    }),
    description: t.Union([
      t.String({
        example: 'スターバックス',
        description:
          '説明文。明細の取引内容とのマッチングに使用される文字列です。condition=4(指定なし)の場合は空文字列が返ります。',
      }),
      t.Null(),
    ]),
    condition: t.UnionEnum([0, 1, 2, 3, 4], {
      example: 0,
      description:
        'マッチ条件\n* 0: 部分一致(partial)\n* 1: 前方一致(forward)\n* 2: 後方一致(backward)\n* 3: 完全一致(exact)\n* 4: 指定なし(wildcard)\n',
      default: undefined,
    }),
    priority: t.Integer({ maximum: 9007199254740991, example: 10, description: '優先度' }),
    act: t.UnionEnum([0, 1, 2, 3, 4, 10, 11, 12], {
      example: 1,
      description:
        '登録タイプ\n* 0: 取引を推測する(manual_standard)\n* 1: 取引を登録する(auto_standard)\n* 2: 振替を推測する(manual_transfer)\n* 3: 振替を登録する(auto_transfer)\n* 4: 無視する取引を登録する(auto_ignore)\n* 10: 無視する取引を推測する(manual_ignore)\n* 11: プライベート取引を推測する(manual_private)\n* 12: プライベート取引を登録する(auto_private)\n\nこのAPIでは以下のactは非対応です(show時は400エラー、create/update時は指定不可):\n5(manual_template), 6(manual_scrub), 7(auto_scrub), 8(manual_output_zengin_scrub), 9(auto_output_zengin_scrub)\n\nactの種類により、返されるフィールド（tax_name、account_item_name、deal_description等）が異なります。\n',
      default: undefined,
    }),
    tax_name: t.Optional(
      t.Union([
        t.String({
          example: '課対仕入10%',
          description: '税区分名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    tax_code: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 136,
          description: '税区分コード。税区分名(tax_name)に対応するコードです。',
        }),
        t.Null(),
      ]),
    ),
    suggested_tax_name: t.Optional(
      t.Union([
        t.String({
          example: '課対仕入10%',
          description:
            '勘定科目の設定に基づいてシステムが推測した税区分名。画面には表示されません。',
        }),
        t.Null(),
      ]),
    ),
    min_amount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000,
          description: '最小金額 (単位: 円)。ルールが未設定の場合はnullが返ります。',
        }),
        t.Null(),
      ]),
    ),
    max_amount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description: '最大金額 (単位: 円)。ルールが未設定の場合はnullが返ります。',
        }),
        t.Null(),
      ]),
    ),
    deal_description: t.Optional(
      t.Union([
        t.String({
          example: '打ち合わせ用コーヒー代',
          description:
            '取引の備考\nact=0,1,2,3の場合のみ値が返ります。act=4,10,11,12では常にnullです。\n',
        }),
        t.Null(),
      ]),
    ),
    walletable: t.Optional(
      t.Union([t.String({ example: '事業用口座', description: '口座名' }), t.Null()]),
    ),
    transfer_walletable: t.Optional(
      t.Union([
        t.String({
          example: '事業用クレジットカード',
          description: '振替先口座名\nact=2,3(振替を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    origin_deal_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 501,
          description:
            '元取引ID。このルールの作成元となった取引のIDです。freeeが自動作成したルールの場合のみ値が返ります。',
        }),
        t.Null(),
      ]),
    ),
    origin_deal_code: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, example: 12, description: '元取引コード' }),
        t.Null(),
      ]),
    ),
    last_updated_user_id: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: '最終更新ユーザーID\n* 0: freeeシステムによる更新\n',
      }),
      t.Null(),
    ]),
    user_name: t.String({
      example: 'freee 太郎',
      description:
        '最終更新ユーザー名。表示名が未設定の場合はメールアドレスが返ります。freeeシステムによる更新の場合は「freee」、ユーザー情報を取得できない場合は「-」が返ります。',
    }),
    updated_at: t.Optional(
      t.Union([t.String({ example: '2026-08-01', description: '更新日 (yyyy-mm-dd)' }), t.Null()]),
    ),
    corrected_wallet_txn_count: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description: '適用明細数(正答件数)。統計情報が存在しない場合はnullが返ります。',
        }),
        t.Null(),
      ]),
    ),
    corrected_wallet_txn_count_percentage: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 80,
          description: '適用率(正答率、パーセント)。統計情報が存在しない場合はnullが返ります。',
        }),
        t.Null(),
      ]),
    ),
    qualified_invoice_setting: t.Union([
      t.UnionEnum(['non_qualified', 'qualified', 'depends_on_partner'], {
        example: 'qualified',
        description:
          '適格請求書等\n* non_qualified: 該当しない\n* qualified: 該当する\n* depends_on_partner: 取引先情報に準拠\n',
        default: undefined,
      }),
      t.Null(),
    ]),
    suggest_tax_from_walletable_invoice: t.Union([
      t.Boolean({
        example: false,
        description: '購入データ原本に準拠\n* true: 準拠する\n* false: 準拠しない\n',
      }),
      t.Null(),
    ]),
    walletable_bank_name: t.Optional(
      t.Union([t.String({ example: 'freee銀行', description: '口座の銀行名' }), t.Null()]),
    ),
    card_label: t.Optional(
      t.Union([t.String({ example: '本人', description: 'カードラベル' }), t.Null()]),
    ),
    card_label_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'カードラベルID',
        }),
        t.Null(),
      ]),
    ),
    account_item_name: t.Optional(
      t.Union([
        t.String({
          example: '会議費',
          description: '勘定科目名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    partner_name: t.Optional(
      t.Union([
        t.String({
          example: 'スターバックス',
          description: '取引先名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    item_name: t.Optional(
      t.Union([
        t.String({
          example: 'コーヒー豆',
          description: '品目名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    section_name: t.Optional(
      t.Union([
        t.String({
          example: '営業部',
          description: '部門名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    division_tag_1_name: t.Optional(
      t.Union([
        t.String({
          example: '東日本',
          description: 'セグメント1タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    division_tag_2_name: t.Optional(
      t.Union([
        t.String({
          example: '小売事業',
          description: 'セグメント2タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    division_tag_3_name: t.Optional(
      t.Union([
        t.String({
          example: '第一営業所',
          description: 'セグメント3タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    default_tag_names: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['出張', '会議'],
          description:
            'メモタグ名の配列\nact=0,1(取引を推測/登録)の場合のみ値が返ります。メモタグが1つも設定されていない場合はnullが返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    active: t.Boolean({ example: true, description: '有効/無効\n* true: 有効\n* false: 無効\n' }),
  }),
  update_user_matcherParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_user_matcherQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  update_user_matcherBody: t.Object({
    act: t.UnionEnum([0, 1, 2, 3, 4, 10, 11, 12], {
      example: 1,
      description:
        '登録タイプ\n* 0: 取引を推測する(manual_standard)\n* 1: 取引を登録する(auto_standard)\n* 2: 振替を推測する(manual_transfer)\n* 3: 振替を登録する(auto_transfer)\n* 4: 無視する取引を登録する(auto_ignore)\n* 10: 無視する取引を推測する(manual_ignore)\n* 11: プライベート取引を推測する(manual_private)\n* 12: プライベート取引を登録する(auto_private)\n\nこのAPIでは以下のactは非対応です:\n5(manual_template), 6(manual_scrub), 7(auto_scrub), 8(manual_output_zengin_scrub), 9(auto_output_zengin_scrub)\n',
      default: undefined,
    }),
    active: t.Boolean({ example: true, description: '有効/無効\n* true: 有効\n* false: 無効\n' }),
    condition: t.UnionEnum([0, 1, 2, 3, 4], {
      example: 0,
      description:
        'マッチ条件\n* 0: 部分一致(partial)\n* 1: 前方一致(forward)\n* 2: 後方一致(backward)\n* 3: 完全一致(exact)\n* 4: 指定なし(wildcard)\n',
      default: undefined,
    }),
    description: t.String({
      example: 'スターバックス',
      description:
        '説明文。明細の取引内容とマッチングする文字列を指定します。condition=4(指定なし)の場合は無視されます。',
    }),
    entry_side_str: t.UnionEnum(['income', 'expense'], {
      example: 'expense',
      description: '入金/出金\n* income: 入金\n* expense: 出金\n',
      default: undefined,
    }),
    priority: t.Integer({ maximum: 9007199254740991, example: 10, description: '優先度' }),
    tax_name: t.Optional(
      t.Union([
        t.String({
          example: '課対仕入10%',
          description:
            '税区分名\nact=0,1(取引を推測/登録)の場合は必須。他のactでは指定しても無視されます。\n',
        }),
        t.Null(),
      ]),
    ),
    walletable: t.Optional(
      t.Union([
        t.String({
          example: '事業用口座',
          description: '口座名。事業所に登録されている口座の名前を指定します。',
        }),
        t.Null(),
      ]),
    ),
    card_label: t.Optional(
      t.Union([t.String({ example: '本人', description: 'カードラベル' }), t.Null()]),
    ),
    card_label_id: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, example: 1, description: 'カードラベルID' }),
        t.Null(),
      ]),
    ),
    transfer_walletable: t.Optional(
      t.Union([
        t.String({
          example: '事業用クレジットカード',
          description:
            '振替先口座名\nact=2,3(振替を推測/登録)の場合に使用。他のactでは指定しても無視されます。\n',
        }),
        t.Null(),
      ]),
    ),
    min_amount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000,
          description: '最小金額 (単位: 円)',
        }),
        t.Null(),
      ]),
    ),
    max_amount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description: '最大金額 (単位: 円)',
        }),
        t.Null(),
      ]),
    ),
    deal_description: t.Optional(
      t.Union([
        t.String({
          example: '打ち合わせ用コーヒー代',
          description:
            '取引の備考\nact=4,10,11,12(無視/プライベート)では指定しても無視されます。\n',
        }),
        t.Null(),
      ]),
    ),
    qualified_invoice_setting: t.Optional(
      t.Union([
        t.UnionEnum(['non_qualified', 'qualified', 'depends_on_partner'], {
          example: 'qualified',
          description:
            '適格請求書等\n* non_qualified: 該当しない\n* qualified: 該当する\n* depends_on_partner: 取引先情報に準拠\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\ndepends_on_partnerを指定する場合は、partner_nameの指定が必要です。\n',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    suggest_tax_from_walletable_invoice: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            '購入データ原本に準拠\n* true: 準拠する\n* false: 準拠しない\nact=0,1(取引を推測/登録)かつ購入データ原本に対応した口座を指定した場合のみ使用可能。それ以外では指定しても無視されます。\n',
        }),
        t.Null(),
      ]),
    ),
    account_item_name: t.Optional(
      t.Union([
        t.String({
          example: '会議費',
          description:
            '勘定科目名\nact=0,1(取引を推測/登録)の場合は必須。他のactでは指定しても無視されます。\n',
        }),
        t.Null(),
      ]),
    ),
    partner_name: t.Optional(
      t.Union([
        t.String({
          example: 'スターバックス',
          description:
            '取引先名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        }),
        t.Null(),
      ]),
    ),
    item_name: t.Optional(
      t.Union([
        t.String({
          example: 'コーヒー豆',
          description:
            '品目名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        }),
        t.Null(),
      ]),
    ),
    section_name: t.Optional(
      t.Union([
        t.String({
          example: '営業部',
          description:
            '部門名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        }),
        t.Null(),
      ]),
    ),
    division_tag_1_name: t.Optional(
      t.Union([
        t.String({
          example: '東日本',
          description:
            'セグメント1タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        }),
        t.Null(),
      ]),
    ),
    division_tag_2_name: t.Optional(
      t.Union([
        t.String({
          example: '小売事業',
          description:
            'セグメント2タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        }),
        t.Null(),
      ]),
    ),
    division_tag_3_name: t.Optional(
      t.Union([
        t.String({
          example: '第一営業所',
          description:
            'セグメント3タグ名\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        }),
        t.Null(),
      ]),
    ),
    default_tag_names: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['出張', '会議'],
          description:
            'メモタグ名の配列\nact=0,1(取引を推測/登録)の場合のみ使用可能。他のactでは指定しても無視されます。\n指定した名前が登録されていない場合、新規にタグとして作成されます。\n',
        }),
        t.Null(),
      ]),
    ),
  }),
  update_user_matcherResponse200: t.Object({
    id: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 101,
      description: '自動登録ルールID',
    }),
    entry_side_str: t.UnionEnum(['income', 'expense'], {
      example: 'expense',
      description: '入金/出金\n* income: 入金\n* expense: 出金\n',
      default: undefined,
    }),
    description: t.Union([
      t.String({
        example: 'スターバックス',
        description:
          '説明文。明細の取引内容とのマッチングに使用される文字列です。condition=4(指定なし)の場合は空文字列が返ります。',
      }),
      t.Null(),
    ]),
    condition: t.UnionEnum([0, 1, 2, 3, 4], {
      example: 0,
      description:
        'マッチ条件\n* 0: 部分一致(partial)\n* 1: 前方一致(forward)\n* 2: 後方一致(backward)\n* 3: 完全一致(exact)\n* 4: 指定なし(wildcard)\n',
      default: undefined,
    }),
    priority: t.Integer({ maximum: 9007199254740991, example: 10, description: '優先度' }),
    act: t.UnionEnum([0, 1, 2, 3, 4, 10, 11, 12], {
      example: 1,
      description:
        '登録タイプ\n* 0: 取引を推測する(manual_standard)\n* 1: 取引を登録する(auto_standard)\n* 2: 振替を推測する(manual_transfer)\n* 3: 振替を登録する(auto_transfer)\n* 4: 無視する取引を登録する(auto_ignore)\n* 10: 無視する取引を推測する(manual_ignore)\n* 11: プライベート取引を推測する(manual_private)\n* 12: プライベート取引を登録する(auto_private)\n\nこのAPIでは以下のactは非対応です(show時は400エラー、create/update時は指定不可):\n5(manual_template), 6(manual_scrub), 7(auto_scrub), 8(manual_output_zengin_scrub), 9(auto_output_zengin_scrub)\n\nactの種類により、返されるフィールド（tax_name、account_item_name、deal_description等）が異なります。\n',
      default: undefined,
    }),
    tax_name: t.Optional(
      t.Union([
        t.String({
          example: '課対仕入10%',
          description: '税区分名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    tax_code: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 136,
          description: '税区分コード。税区分名(tax_name)に対応するコードです。',
        }),
        t.Null(),
      ]),
    ),
    suggested_tax_name: t.Optional(
      t.Union([
        t.String({
          example: '課対仕入10%',
          description:
            '勘定科目の設定に基づいてシステムが推測した税区分名。画面には表示されません。',
        }),
        t.Null(),
      ]),
    ),
    min_amount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000,
          description: '最小金額 (単位: 円)。ルールが未設定の場合はnullが返ります。',
        }),
        t.Null(),
      ]),
    ),
    max_amount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description: '最大金額 (単位: 円)。ルールが未設定の場合はnullが返ります。',
        }),
        t.Null(),
      ]),
    ),
    deal_description: t.Optional(
      t.Union([
        t.String({
          example: '打ち合わせ用コーヒー代',
          description:
            '取引の備考\nact=0,1,2,3の場合のみ値が返ります。act=4,10,11,12では常にnullです。\n',
        }),
        t.Null(),
      ]),
    ),
    walletable: t.Optional(
      t.Union([t.String({ example: '事業用口座', description: '口座名' }), t.Null()]),
    ),
    transfer_walletable: t.Optional(
      t.Union([
        t.String({
          example: '事業用クレジットカード',
          description: '振替先口座名\nact=2,3(振替を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    origin_deal_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 501,
          description:
            '元取引ID。このルールの作成元となった取引のIDです。freeeが自動作成したルールの場合のみ値が返ります。',
        }),
        t.Null(),
      ]),
    ),
    origin_deal_code: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, example: 12, description: '元取引コード' }),
        t.Null(),
      ]),
    ),
    last_updated_user_id: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: '最終更新ユーザーID\n* 0: freeeシステムによる更新\n',
      }),
      t.Null(),
    ]),
    user_name: t.String({
      example: 'freee 太郎',
      description:
        '最終更新ユーザー名。表示名が未設定の場合はメールアドレスが返ります。freeeシステムによる更新の場合は「freee」、ユーザー情報を取得できない場合は「-」が返ります。',
    }),
    updated_at: t.Optional(
      t.Union([t.String({ example: '2026-08-01', description: '更新日 (yyyy-mm-dd)' }), t.Null()]),
    ),
    corrected_wallet_txn_count: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description: '適用明細数(正答件数)。統計情報が存在しない場合はnullが返ります。',
        }),
        t.Null(),
      ]),
    ),
    corrected_wallet_txn_count_percentage: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 80,
          description: '適用率(正答率、パーセント)。統計情報が存在しない場合はnullが返ります。',
        }),
        t.Null(),
      ]),
    ),
    qualified_invoice_setting: t.Union([
      t.UnionEnum(['non_qualified', 'qualified', 'depends_on_partner'], {
        example: 'qualified',
        description:
          '適格請求書等\n* non_qualified: 該当しない\n* qualified: 該当する\n* depends_on_partner: 取引先情報に準拠\n',
        default: undefined,
      }),
      t.Null(),
    ]),
    suggest_tax_from_walletable_invoice: t.Union([
      t.Boolean({
        example: false,
        description: '購入データ原本に準拠\n* true: 準拠する\n* false: 準拠しない\n',
      }),
      t.Null(),
    ]),
    walletable_bank_name: t.Optional(
      t.Union([t.String({ example: 'freee銀行', description: '口座の銀行名' }), t.Null()]),
    ),
    card_label: t.Optional(
      t.Union([t.String({ example: '本人', description: 'カードラベル' }), t.Null()]),
    ),
    card_label_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'カードラベルID',
        }),
        t.Null(),
      ]),
    ),
    account_item_name: t.Optional(
      t.Union([
        t.String({
          example: '会議費',
          description: '勘定科目名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    partner_name: t.Optional(
      t.Union([
        t.String({
          example: 'スターバックス',
          description: '取引先名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    item_name: t.Optional(
      t.Union([
        t.String({
          example: 'コーヒー豆',
          description: '品目名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    section_name: t.Optional(
      t.Union([
        t.String({
          example: '営業部',
          description: '部門名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    division_tag_1_name: t.Optional(
      t.Union([
        t.String({
          example: '東日本',
          description: 'セグメント1タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    division_tag_2_name: t.Optional(
      t.Union([
        t.String({
          example: '小売事業',
          description: 'セグメント2タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    division_tag_3_name: t.Optional(
      t.Union([
        t.String({
          example: '第一営業所',
          description: 'セグメント3タグ名\nact=0,1(取引を推測/登録)の場合のみ値が返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    default_tag_names: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['出張', '会議'],
          description:
            'メモタグ名の配列\nact=0,1(取引を推測/登録)の場合のみ値が返ります。メモタグが1つも設定されていない場合はnullが返ります。\n',
        }),
        t.Null(),
      ]),
    ),
    active: t.Boolean({ example: true, description: '有効/無効\n* true: 有効\n* false: 無効\n' }),
  }),
  destroy_user_matcherParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  destroy_user_matcherQuery: t.Object({
    company_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  apply_user_matchersBody: t.Object(
    {
      company_id: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: '事業所ID',
      }),
      wallet_txn_ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        minItems: 1,
        maxItems: 1000,
        example: [123456789, 123456790],
        description: '自動登録ルールを適用する明細IDのリスト',
      }),
    },
    { additionalProperties: false },
  ),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
