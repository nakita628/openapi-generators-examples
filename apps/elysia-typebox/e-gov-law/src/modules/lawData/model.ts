import { t, type UnwrapSchema } from 'elysia'

export const LawDataModel = {
  getLawDataParams: t.Object({ law_id_or_num_or_revision_id: t.String() }),
  getLawDataQuery: t.Object({
    law_full_text_format: t.Optional(
      t.Union([
        t.UnionEnum(['json', 'xml'], {
          title: 'response_format',
          description: 'レスポンス形式（`json` 又は `xml`）',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    asof: t.Optional(t.Date()),
    elm: t.Optional(
      t.String({
        title: 'elm',
        description:
          '指定した法令XMLの要素に該当する法令本文を取得することができます。<br>\n* 要素を組み合わせる場合は、`-`（半角ハイフン）で要素を結合してください。<br>\n> （例：本則第１項 `MainProvision-Paragraph_1`）\n* 下記の表に要素毎の一覧と指定方法を記載しております。\n* 表に掲載している要素は一例であり、elmで取得可能な要素の詳細は<a href="https://laws.e-gov.go.jp/docs/" target="_blank">法令データ ドキュメンテーション</a>を参照してください。<br>\n\n<font color="red">\n補足：<br>\n&nbsp;&nbsp;指定した要素内に他要素がある場合は、他要素の情報も取得されます。<br>\n&nbsp;&nbsp;例えば、`MainProvision-Paragraph[1]`を指定した場合は、指定された`Paragraph`要素内に`FigStruct`要素が存在していると`FigStruct`情報も含めて取得されます。\n</font>\n\n<table bgcolor="white" border="1">\n     <tr bgcolor="#DDFFFF">\n       <th width="20%">法令XML要素</th>\n       <th width="20%">要素の意味</th>\n       <th width="20%">指定例</th>\n     </tr>\n     <tr>\n       <td>&nbsp; LawNum </td>\n       <td>&nbsp; 法令番号 </td>\n       <td>&nbsp; LawNum[1]</td>\n     </tr>\n     <tr>\n       <td>&nbsp; LawTitle </td>\n       <td>&nbsp; 題名 </td>\n       <td>&nbsp; LawTitle[1]</td>\n     </tr>\n     <tr>\n       <td>&nbsp; EnactStatement </td>\n       <td>&nbsp; 制定文 </td>\n       <td>&nbsp; EnactStatement[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; TOC </td>\n       <td>&nbsp; 目次 </td>\n       <td>&nbsp; TOC[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Preamble </td>\n       <td>&nbsp; 前文 </td>\n       <td>&nbsp; Preamble[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; MainProvision </td>\n       <td>&nbsp; 本則 </td>\n       <td>&nbsp; MainProvision[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Part </td>\n       <td>&nbsp; 編 </td>\n       <td>&nbsp; Part_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Chapter </td>\n       <td>&nbsp; 章 </td>\n       <td>&nbsp; Chapter_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Section </td>\n       <td>&nbsp; 節 </td>\n       <td>&nbsp; Section_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Subsection </td>\n       <td>&nbsp; 款 </td>\n       <td>&nbsp; Subsection_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Division </td>\n       <td>&nbsp; 目 </td>\n       <td>&nbsp; Division_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Article </td>\n       <td>&nbsp; 条 </td>\n       <td>&nbsp; Article_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Paragraph </td>\n       <td>&nbsp; 項 </td>\n       <td>&nbsp; Paragraph_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Item </td>\n       <td>&nbsp; 号 </td>\n       <td>&nbsp; Item_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Subitem1 </td>\n       <td>&nbsp; 号細分 </td>\n       <td>&nbsp; Subitem1_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; SupplProvision </td>\n       <td>&nbsp; 附則 </td>\n       <td>&nbsp; SupplProvision[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; AppdxTable </td>\n       <td>&nbsp; 別表 </td>\n       <td>&nbsp; AppdxTable[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; AppdxStyle </td>\n       <td>&nbsp; 別記様式 </td>\n       <td>&nbsp; AppdxStyle[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; AppdxFormat </td>\n       <td>&nbsp; 別記書式 </td>\n       <td>&nbsp; AppdxFormat[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Appdx </td>\n       <td>&nbsp; 付録 </td>\n       <td>&nbsp; Appdx[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; AppdxFig </td>\n       <td>&nbsp; 別図 </td>\n       <td>&nbsp; AppdxFig[1] </td>\n     </tr>\n   </table>\n',
      }),
    ),
    json_format: t.Optional(
      t.Union([t.UnionEnum(['full', 'light'], { default: undefined }), t.Null()]),
    ),
    omit_amendment_suppl_provision: t.Optional(t.Boolean()),
    include_attached_file_content: t.Optional(t.Boolean()),
    response_format: t.Optional(
      t.Union([
        t.UnionEnum(['json', 'xml'], {
          title: 'response_format',
          description: 'レスポンス形式（`json` 又は `xml`）',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
  }),
} as const

export type LawDataModel = {
  [k in keyof typeof LawDataModel]: UnwrapSchema<(typeof LawDataModel)[k]>
}
