import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ApiKeyIdSchema = Type.String({
  ref: 'ApiKeyId',
  description: 'API key ID. Consists of two valid GUIDs separated by a colon.',
  examples: ['ca7d5694-96eb-4263-a9a4-7f7e4211529e:20c2abcf-4c3c-4cd6-8ae8-8bd2a7d4da38'],
})

export type ApiKeyId = Static<typeof ApiKeyIdSchema>

export const ApiKeyLabelSchema = Type.String({
  ref: 'ApiKeyLabel',
  description: 'API key label. The default value is `DeepL API Key`.',
  examples: ['developer key prod'],
})

export type ApiKeyLabel = Static<typeof ApiKeyLabelSchema>

export const ApiKeyUsageCharactersSchema = Type.Number({
  ref: 'ApiKeyUsageCharacters',
  description:
    'Restricts the number of total characters (across text translation, document translation, and text improvement) that can be consumed by an API key in a one-month usage period.\n\nSetting the limit to `0` means the API key will not be able to consume characters.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
  examples: [5000],
})

export type ApiKeyUsageCharacters = Static<typeof ApiKeyUsageCharactersSchema>

export const ApiKeyUsageSpeechToTextMillisecondsSchema = Type.Number({
  ref: 'ApiKeyUsageSpeechToTextMilliseconds',
  description:
    'Restricts the number of milliseconds of speech-to-text that can be consumed by an API key in a one-month usage period.\nSetting the limit to `0` means the API key will not be able to consume speech-to-text milliseconds.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
  examples: [3600000],
})

export type ApiKeyUsageSpeechToTextMilliseconds = Static<
  typeof ApiKeyUsageSpeechToTextMillisecondsSchema
>

export const ApiKeyUsageSpeechToSpeechMillisecondsSchema = Type.Number({
  ref: 'ApiKeyUsageSpeechToSpeechMilliseconds',
  description:
    'Restricts the number of milliseconds of speech-to-speech that can be consumed by an API key in a one-month usage period.\nSetting the limit to `0` means the API key will not be able to consume speech-to-speech milliseconds.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
  examples: [3600000],
})

export type ApiKeyUsageSpeechToSpeechMilliseconds = Static<
  typeof ApiKeyUsageSpeechToSpeechMillisecondsSchema
>

export const ApiKeySchema = Type.Object(
  {
    key_id: Type.Optional(ApiKeyIdSchema),
    label: Type.Optional(ApiKeyLabelSchema),
    creation_time: Type.Optional(
      Type.String({
        description: 'Timestamp when the key was created (ISO 8601 format)',
        examples: ['2025-07-08T08:15:29.362Z'],
      }),
    ),
    deactivated_time: Type.Optional(
      Type.String({
        description:
          'Timestamp when the key was deactivated (ISO 8601 format). The default value is `null`.',
        examples: ['2025-07-09T08:15:29.362Z'],
      }),
    ),
    is_deactivated: Type.Optional(
      Type.Boolean({
        description:
          'Flag indicating whether the API key is deactivated. The default value is `false`.',
        examples: [true],
      }),
    ),
    usage_limits: Type.Optional(
      Type.Object(
        {
          characters: Type.Optional(ApiKeyUsageCharactersSchema),
          speech_to_text_milliseconds: Type.Optional(ApiKeyUsageSpeechToTextMillisecondsSchema),
          speech_to_speech_milliseconds: Type.Optional(ApiKeyUsageSpeechToSpeechMillisecondsSchema),
        },
        { description: 'Usage limits for the API key.' },
      ),
    ),
  },
  { ref: 'ApiKey', description: 'The API key.' },
)

export type ApiKey = Static<typeof ApiKeySchema>

export const ConfiguredRulesSchema = Type.Object(
  {
    dates_and_times: Type.Optional(
      Type.Object({
        calendar_era: Type.Optional(
          Type.Union([Type.Literal('use_bc_and_ad'), Type.Literal('use_bce_and_ce')], {
            description: 'Formatting options for Calendar Era',
          }),
        ),
        centuries: Type.Optional(
          Type.Union(
            [
              Type.Literal('spell_out'),
              Type.Literal('use_arabic_numerals'),
              Type.Literal('use_numerals'),
              Type.Literal('use_roman_numerals'),
            ],
            { description: 'Formatting options for Centuries' },
          ),
        ),
        date_format: Type.Optional(
          Type.Union(
            [
              Type.Literal(
                'use_dd_period_mm_period_yy_with_leading_zeros_for_single_digit_days_and_months',
              ),
              Type.Literal('use_dd_period_mm_period_yyyy'),
              Type.Literal(
                'use_dd_period_mm_period_yyyy_with_leading_zeros_for_single_digit_days_and_months',
              ),
              Type.Literal(
                'use_dd_period_space_abbreviated_month_yyyy_with_abbreviations_jan_period_feb_period_mrz_period_apr_period_mai_jun_period_jul_period_aug_period_sep_period_okt_period_nov_period_dez_period_without_leading_zeros_for_single_digit_days',
              ),
              Type.Literal(
                'use_dd_period_space_abbreviated_month_yyyy_with_abbreviations_jan_period_febr_period_maerz_apr_period_mai_juni_juli_aug_period_sept_period_okt_period_nov_period_dez_period_without_leading_zeros_for_single_digit_days',
              ),
              Type.Literal(
                'use_dd_period_space_month_yyyy_without_leading_zeros_for_single_digit_days',
              ),
              Type.Literal('use_dd_slash_mm_slash_yyyy'),
              Type.Literal(
                'use_dd_slash_mm_slash_yyyy_with_leading_zeros_for_single_digit_days_and_months',
              ),
              Type.Literal('use_dd_space_spelled_out_month_space_yyyy'),
              Type.Literal(
                'use_dd_space_spelled_out_month_space_yyyy_and_use_spanish_word_septiembre_for_ninth_month',
              ),
              Type.Literal(
                'use_dd_space_spelled_out_month_space_yyyy_and_use_spanish_word_setiembre_for_ninth_month',
              ),
              Type.Literal(
                'use_dd_space_spelled_out_month_space_yyyy_without_leading_zeros_for_single_digit_days',
              ),
              Type.Literal(
                'use_historical_eras_and_write_numbers_in_chinese_followed_by_chinese_word_公元前_or_公元后_with_arabic_numerals_in_parentheses',
              ),
              Type.Literal(
                'use_mm_slash_dd_slash_yyyy_with_leading_zeros_for_single_digit_days_and_months',
              ),
              Type.Literal('use_numerals_only_with_leading_zero_for_single_digits'),
              Type.Literal('use_numerals_only_without_leading_zero_for_single_digits'),
              Type.Literal(
                'use_spelled_out_month_space_dd_comma_space_yyyy_and_use_spanish_word_septiembre_for_ninth_month',
              ),
              Type.Literal(
                'use_spelled_out_month_space_dd_comma_space_yyyy_without_leading_zeros_for_single_digit_days',
              ),
              Type.Literal('use_traditional_calendar_system_with_chinese_numbers'),
              Type.Literal(
                'use_yyyy_chinese_word_年_mm_chinese_word_月_dd_chinese_word_日_with_chinese_numbers',
              ),
              Type.Literal(
                'use_yyyy_chinese_word_年_mm_chinese_word_月_dd_chinese_word_日_without_leading_zero_for_single_digit_months_and_days',
              ),
              Type.Literal(
                'use_yyyy_hyphen_mm_hyphen_dd_with_leading_zero_for_single_digit_days_and_months',
              ),
              Type.Literal(
                'use_yyyy_hyphen_mm_hyphen_dd_with_leading_zeros_for_single_digit_days_and_months',
              ),
              Type.Literal(
                'use_yyyy_korean word_년_space_mm_korean word_월_space_dd_korean word_일_without_leading_zero_for_single_digit_days_and_months',
              ),
              Type.Literal('use_yyyy_period_mm_period_dd'),
              Type.Literal(
                'use_yyyy_period_space_mm_period_space_dd_period_space_without_leading_zero_for_single_digit_days_and_months',
              ),
              Type.Literal('use_yyyy_slash_mm_slash_dd'),
              Type.Literal(
                'use_yyyy_slash_mm_slash_dd_with_leading_zero_for_single_digit_days_and_months',
              ),
            ],
            { description: 'Formatting options for Date Format' },
          ),
        ),
        dates_in_numerical_form: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_dd_hyphen_mm_hyphen_yyyy'),
              Type.Literal('use_dd_period_mm_period_yyyy'),
              Type.Literal('use_dd_slash_mm_slash_yyyy'),
            ],
            { description: 'Formatting options for Dates In Numerical Form' },
          ),
        ),
        decades: Type.Optional(
          Type.Union(
            [
              Type.Literal('spell_out'),
              Type.Literal('use_apostrophe_yy'),
              Type.Literal('use_yy_for_20th_century_but_yyyy_for_other_centuries'),
              Type.Literal('use_yy_without_apostrophe'),
              Type.Literal('use_yyyy'),
            ],
            { description: 'Formatting options for Decades' },
          ),
        ),
        hours_minutes_seconds_separator: Type.Optional(
          Type.Union([Type.Literal('use_colon'), Type.Literal('use_period')], {
            description: 'Formatting options for Hours Minutes Seconds Separator',
          }),
        ),
        hours_minutes_separator: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_colon_without_spaces'),
              Type.Literal('use_letter_h_with_regular_space_on_either_side'),
              Type.Literal('use_letter_h_without_spaces'),
            ],
            { description: 'Formatting options for Hours Minutes Separator' },
          ),
        ),
        midnight_in_numerals: Type.Optional(
          Type.Union([Type.Literal('use_00_00'), Type.Literal('use_24_00')], {
            description: 'Formatting options for Midnight In Numerals',
          }),
        ),
        single_digit_days_and_months: Type.Optional(
          Type.Union([Type.Literal('do_not_use_leading_zero'), Type.Literal('use_leading_zero')], {
            description: 'Formatting options for Single Digit Days And Months',
          }),
        ),
        single_digit_hours: Type.Optional(
          Type.Union([Type.Literal('do_not_use_leading_zero'), Type.Literal('use_leading_zero')], {
            description: 'Formatting options for Single Digit Hours',
          }),
        ),
        time_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('spell_out_time_in_words'),
              Type.Literal('use_12_hour_clock_and_do_not_specify_morning_or_evening'),
              Type.Literal('use_12_hour_clock_and_lowercase_am_or_pm_with_periods'),
              Type.Literal(
                'use_12_hour_clock_and_lowercase_am_or_pm_with_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
              ),
              Type.Literal('use_12_hour_clock_and_lowercase_am_or_pm_without_periods'),
              Type.Literal(
                'use_12_hour_clock_and_lowercase_am_or_pm_without_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
              ),
              Type.Literal('use_12_hour_clock_and_specify_morning_or_evening'),
              Type.Literal('use_12_hour_clock_and_uppercase_am_or_pm_with_periods'),
              Type.Literal(
                'use_12_hour_clock_and_uppercase_am_or_pm_with_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
              ),
              Type.Literal('use_12_hour_clock_and_uppercase_am_or_pm_without_periods'),
              Type.Literal(
                'use_12_hour_clock_and_uppercase_am_or_pm_without_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
              ),
              Type.Literal(
                'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_arabic_numerals',
              ),
              Type.Literal(
                'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_arabic_numerals_with_chinese_word_点_for_hours',
              ),
              Type.Literal(
                'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_arabic_numerals_with_chinese_words_时_and_分_for_hours_and_minutes',
              ),
              Type.Literal(
                'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_chinese_numbers_with_chinese_words_时_and_分_for_hours_and_minutes',
              ),
              Type.Literal('use_12_hour_clock_with_arabic_numerals_and_colon'),
              Type.Literal('use_12_hour_clock_with_korean_words_시_and_분'),
              Type.Literal(
                'use_12_hour_clock_without_leading_zero_or_minutes_for_full_hours_use_colon_as_separator_and_lowercase_am_or_pm_without_periods',
              ),
              Type.Literal(
                'use_12_hour_clock_without_leading_zero_or_minutes_for_full_hours_use_colon_as_separator_and_uppercase_am_or_pm_without_periods',
              ),
              Type.Literal(
                'use_12_hour_clock_without_leading_zero_use_period_as_separator_and_lowercase_am_or_pm_with_periods_and_spaces',
              ),
              Type.Literal('use_24_hour_clock'),
              Type.Literal('use_24_hour_clock_with_arabic_numerals_and_colon'),
              Type.Literal('use_24_hour_clock_with_colon_as_separator'),
              Type.Literal('use_24_hour_clock_with_korean_words_시_and_분'),
              Type.Literal('use_24_hour_clock_with_period_as_separator'),
              Type.Literal(
                'use_hh_colon_mm_german_word_uhr_with_leading_zeros_for_single_digit_hours',
              ),
              Type.Literal(
                'use_hh_colon_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours',
              ),
              Type.Literal(
                'use_hh_period_mm_german_word_uhr_with_leading_zeros_for_single_digit_hours',
              ),
              Type.Literal(
                'use_hh_period_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours',
              ),
              Type.Literal(
                'use_hh_period_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours_and_for_full_hours_state_hour_only',
              ),
            ],
            { description: 'Formatting options for Time Format' },
          ),
        ),
        writing_dates: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_dd_space_spelled_out_month_space_yyyy'),
              Type.Literal('use_numerals'),
            ],
            { description: 'Formatting options for Writing Dates' },
          ),
        ),
        years: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_apostrophe_yy'),
              Type.Literal('use_common_era'),
              Type.Literal('use_japanese_imperial_era'),
              Type.Literal('use_yyyy'),
            ],
            { description: 'Formatting options for Years' },
          ),
        ),
      }),
    ),
    formatting: Type.Optional(
      Type.Object({
        email_address_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('place_domain_in_parentheses'),
              Type.Literal(
                'replace_at_symbol_with_english_word_at_in_brackets_and_replace_periods_with_english_word_dot_in_brackets',
              ),
              Type.Literal(
                'replace_at_symbol_with_english_word_at_in_brackets_with_space_on_either_side',
              ),
              Type.Literal(
                'replace_at_symbol_with_english_word_at_in_parentheses_with_space_on_either_side',
              ),
              Type.Literal('replace_at_symbol_with_english_word_at_with_space_on_either_side'),
              Type.Literal('use_standard_format'),
            ],
            { description: 'Formatting options for Email Address Format' },
          ),
        ),
        phone_number_country_code_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_00_before_country_code'),
              Type.Literal('use_plus_sign_before_country_code'),
            ],
            { description: 'Formatting options for Phone Number Country Code Format' },
          ),
        ),
        phone_number_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('do_not_use_spaces'),
              Type.Literal(
                'do_not_use_spaces_or_special_characters_between_digits_of_phone_number',
              ),
              Type.Literal('keep_original_format'),
              Type.Literal('place_area_code_in_parentheses_followed_by_space'),
              Type.Literal('separate_area_code_and_phone_number_with_slash'),
              Type.Literal('separate_area_code_and_phone_number_with_space'),
              Type.Literal(
                'separate_country_code_area_code_local_prefix_and_last_four_digits_with_hyphens',
              ),
              Type.Literal(
                'separate_country_code_area_code_local_prefix_and_last_four_digits_with_periods',
              ),
              Type.Literal(
                'separate_country_code_area_code_local_prefix_and_last_four_digits_with_spaces',
              ),
              Type.Literal('use_north_american_numbering_plan_format'),
              Type.Literal('use_space_after_country_code'),
            ],
            { description: 'Formatting options for Phone Number Format' },
          ),
        ),
        space_between_arabic_numerals_and_unit: Type.Optional(
          Type.Literal('do_not_use', {
            description: 'Formatting options for Space Between Arabic Numerals And Unit',
          }),
        ),
        space_between_chinese_and_english: Type.Optional(
          Type.Literal('do_not_use', {
            description: 'Formatting options for Space Between Chinese And English',
          }),
        ),
        space_between_chinese_characters_and_arabic_numerals: Type.Optional(
          Type.Literal('do_not_use', {
            description:
              'Formatting options for Space Between Chinese Characters And Arabic Numerals',
          }),
        ),
      }),
    ),
    numbers: Type.Optional(
      Type.Object({
        approximate_numbers: Type.Optional(
          Type.Literal('use_kanji_numbers', {
            description: 'Formatting options for Approximate Numbers',
          }),
        ),
        currency_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('spell_out'),
              Type.Literal(
                'spell_out_currency_name_followed_by_amount_in_arabic_numerals_without_space',
              ),
              Type.Literal('spell_out_currency_name_followed_by_amount_in_chinese'),
              Type.Literal('use_amount_followed_by_currency_symbol_without_space'),
              Type.Literal('use_amount_followed_by_space_then_currency_symbol'),
              Type.Literal('use_amount_followed_by_space_then_iso_code'),
              Type.Literal('use_amount_followed_by_space_then_spell_out_currency_name'),
              Type.Literal(
                'use_amount_followed_by_space_then_spell_out_currency_name_in_lowercase',
              ),
              Type.Literal(
                'use_amount_followed_by_spelled_out_currency_name_in_japanese_without_space',
              ),
              Type.Literal('use_amount_followed_by_spelled_out_currency_name_without_space'),
              Type.Literal('use_currency_symbol_but_spell_out_if_no_symbol_exists'),
              Type.Literal('use_currency_symbol_but_use_iso_code_if_no_symbol_exists'),
              Type.Literal(
                'use_currency_symbol_followed_by_amount_in_arabic_numerals_without_space',
              ),
              Type.Literal('use_currency_symbol_followed_by_amount_without_space'),
              Type.Literal('use_currency_symbol_followed_by_space_then_amount'),
              Type.Literal('use_currency_symbol_followed_by_space_then_amount_in_arabic_numerals'),
              Type.Literal('use_full_width_currency_symbol_followed_by_amount_without_space'),
              Type.Literal('use_half_width_currency_symbol_followed_by_amount_without_space'),
              Type.Literal('use_half_width_currency_symbol_followed_by_space_then_amount'),
              Type.Literal('use_iso_code'),
              Type.Literal('use_iso_code_followed_by_space_then_amount'),
              Type.Literal('use_iso_code_followed_by_space_then_amount_in_arabic_numerals'),
            ],
            { description: 'Formatting options for Currency Format' },
          ),
        ),
        decimal_numbers_less_than_one: Type.Optional(
          Type.Literal('always_use_0_before_decimal_separator', {
            description: 'Formatting options for Decimal Numbers Less Than One',
          }),
        ),
        decimal_separator: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_comma_and_do_not_use_thousands_separator'),
              Type.Literal('use_comma_as_decimal_separator'),
              Type.Literal(
                'use_comma_do_not_use_thousands_separator_and_use_period_only_for_radio_stations',
              ),
              Type.Literal('use_period_and_do_not_use_thousands_separator'),
              Type.Literal('use_period_as_decimal_separator'),
            ],
            { description: 'Formatting options for Decimal Separator' },
          ),
        ),
        dimensions_separator: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_multiplication_sign_between_dimensions_with_space_on_either_side'),
              Type.Literal(
                'use_multiplication_sign_between_dimensions_without_space_on_either_side',
              ),
              Type.Literal('use_x_between_dimensions_with_space_on_either_side'),
              Type.Literal('use_x_between_dimensions_without_space_on_either_side'),
            ],
            { description: 'Formatting options for Dimensions Separator' },
          ),
        ),
        equation_formula_reference: Type.Optional(
          Type.Literal(
            'always_use_arabic_numerals_to_number_equations_or_formulas_referenced_in_text',
            { description: 'Formatting options for Equation Formula Reference' },
          ),
        ),
        kanji_numbers: Type.Optional(
          Type.Literal(
            'use_kanji_numbers_for_numbers_in_phrases_and_counting_method_based_on_native_japanese_readings',
            { description: 'Formatting options for Kanji Numbers' },
          ),
        ),
        large_number_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('always_use_arabic_numerals'),
              Type.Literal('spell_out_large_numbers'),
              Type.Literal('use_abbreviations_for_large_numbers'),
              Type.Literal('use_chinese_characters_for_ten_thousands_and_hundred_millions'),
              Type.Literal(
                'use_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years',
              ),
              Type.Literal('use_kanji_for_trillions_hundred_millions_and_ten_thousands'),
              Type.Literal('use_korean_words_만_억_조_with_space'),
              Type.Literal('use_korean_words_만_억_조_without_space'),
            ],
            { description: 'Formatting options for Large Number Format' },
          ),
        ),
        large_sums_of_money: Type.Optional(
          Type.Union(
            [
              Type.Literal('spell_out_italian_words_milione_and_miliardo'),
              Type.Literal(
                'use_italian_words_mio_and_mrd_instead_of_italian_words_milione_and_miliardo',
              ),
            ],
            { description: 'Formatting options for Large Sums Of Money' },
          ),
        ),
        large_sums_of_money_format: Type.Optional(
          Type.Union(
            [
              Type.Literal(
                'use_amount_followed_by_abbreviation_for_million_or_billion_without_space',
              ),
              Type.Literal('use_amount_followed_by_space_then_abbreviation_for_million_or_billion'),
              Type.Literal('use_amount_followed_by_space_then_english_word_million_or_billion'),
            ],
            { description: 'Formatting options for Large Sums Of Money Format' },
          ),
        ),
        list_of_measurements_with_units: Type.Optional(
          Type.Literal('repeat_unit_for_each_measurement_in_list', {
            description: 'Formatting options for List Of Measurements With Units',
          }),
        ),
        mathematical_expression_spacing: Type.Optional(
          Type.Literal('use_space_between_elements_of_mathematical_expression_or_equation', {
            description: 'Formatting options for Mathematical Expression Spacing',
          }),
        ),
        number_format: Type.Optional(
          Type.Literal(
            'use_half_width_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years_and_use_half_width_period_as_decimal_separator',
            { description: 'Formatting options for Number Format' },
          ),
        ),
        number_separator: Type.Optional(
          Type.Union(
            [
              Type.Literal(
                'do_not_use_chinese_comma_to_separate_numbers_indicating_approximate_value',
              ),
              Type.Literal('use_chinese_comma_to_separate_numbers_in_abbreviations'),
            ],
            { description: 'Formatting options for Number Separator' },
          ),
        ),
        numbers_of_5_digits_or_more: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_comma_as_decimal_separator_and_period_as_thousands_separator'),
              Type.Literal('use_comma_as_decimal_separator_and_space_as_thousands_separator'),
              Type.Literal(
                'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations',
              ),
              Type.Literal(
                'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations',
              ),
              Type.Literal('use_period_as_decimal_separator_and_comma_as_thousands_separator'),
              Type.Literal('use_period_as_decimal_separator_and_space_as_thousands_separator'),
            ],
            { description: 'Formatting options for Numbers Of 5 Digits Or More' },
          ),
        ),
        numbers_up_to_4_digits: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_comma_as_decimal_separator_and_period_as_thousands_separator'),
              Type.Literal('use_comma_as_decimal_separator_and_space_as_thousands_separator'),
              Type.Literal(
                'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations',
              ),
              Type.Literal(
                'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations',
              ),
              Type.Literal('use_period_as_decimal_separator_and_comma_as_thousands_separator'),
              Type.Literal('use_period_as_decimal_separator_and_space_as_thousands_separator'),
            ],
            { description: 'Formatting options for Numbers Up To 4 Digits' },
          ),
        ),
        percentage_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_arabic_numerals_followed_by_percent_symbol_without_space'),
              Type.Literal('use_chinese_numbers_followed_by_chinese_word_百分之'),
              Type.Literal('use_numerals_followed_by_full_width_percent_symbol_without_space'),
              Type.Literal('use_numerals_followed_by_japanese_word_パーセント_without_space'),
              Type.Literal('use_numerals_followed_by_korean_word_퍼센트'),
              Type.Literal('use_numerals_followed_by_percent_symbol'),
              Type.Literal('use_numerals_followed_by_space_then_german_word_prozent'),
              Type.Literal('use_numerals_followed_by_space_then_half_width_percent_symbol'),
              Type.Literal('use_numerals_followed_by_space_then_italian_word_per_cento'),
              Type.Literal('use_numerals_followed_by_space_then_italian_word_percento'),
              Type.Literal('use_numerals_followed_by_space_then_korean_word_퍼센트'),
              Type.Literal('use_numerals_followed_by_space_then_percent_symbol'),
              Type.Literal('use_numerals_followed_by_space_then_spell_out_per_cent'),
              Type.Literal('use_numerals_followed_by_space_then_spell_out_percent'),
              Type.Literal('use_spanish_word_por_cien'),
              Type.Literal('use_spanish_word_por_ciento'),
            ],
            { description: 'Formatting options for Percentage Format' },
          ),
        ),
        reference_to_symbol: Type.Optional(
          Type.Literal('spell_out_symbol_name_followed_by_symbol_in_parentheses', {
            description: 'Formatting options for Reference To Symbol',
          }),
        ),
        spelling_out_units: Type.Optional(
          Type.Union(
            [
              Type.Literal(
                'abbreviate_units_of_measure_when_used_with_numeral_but_spell_out_when_used_without_numeral',
              ),
              Type.Literal('always_abbreviate_units_of_measure'),
              Type.Literal('always_spell_out_units_of_measure'),
              Type.Literal('spell_out_units_in_korean'),
              Type.Literal(
                'spell_out_units_of_measure_when_used_with_spelled_out_numbers_but_abbreviate_when_used_with_numeral',
              ),
              Type.Literal('spell_out_units_of_measure_with_katakana_or_katakana_and_kanji'),
              Type.Literal('use_si_symbols'),
              Type.Literal('use_unit_symbols'),
            ],
            { description: 'Formatting options for Spelling Out Units' },
          ),
        ),
        temperature_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('spell_out_unit'),
              Type.Literal('spell_out_unit_followed_by_numerals_then_korean_word_도'),
              Type.Literal('use_arabic_numerals_followed_by_space_then_spell_out_unit'),
              Type.Literal('use_arabic_numerals_followed_by_unit_symbol_without_space'),
              Type.Literal('use_arabic_numerals_then_spell_out_unit'),
              Type.Literal('use_chinese_numbers_then_spell_out_unit'),
              Type.Literal('use_italian_word_grado_and_do_not_specify_temperature_scale'),
              Type.Literal('use_numerals_followed_by_japanese_word_度_without_space'),
              Type.Literal('use_numerals_followed_by_korean_word_도'),
              Type.Literal('use_numerals_followed_by_space_then_spell_out_unit'),
              Type.Literal('use_numerals_followed_by_space_then_unit_symbol'),
              Type.Literal('use_numerals_followed_by_unit_symbol_without_space'),
              Type.Literal('use_spanish_word_grado_and_do_not_specify_temperature_scale'),
            ],
            { description: 'Formatting options for Temperature Format' },
          ),
        ),
        thousands_separator: Type.Optional(
          Type.Union(
            [
              Type.Literal('do_not_use'),
              Type.Literal('do_not_use_thousands_separator'),
              Type.Literal('use_comma'),
              Type.Literal('use_comma_to_separate_large_numbers_into_units_of_three'),
              Type.Literal('use_period'),
              Type.Literal('use_period_as_thousands_separator'),
              Type.Literal('use_space'),
              Type.Literal('use_space_as_thousands_separator'),
              Type.Literal('use_space_to_separate_large_numbers_into_units_of_three'),
              Type.Literal('use_straight_apostrophe_as_thousands_separator'),
            ],
            { description: 'Formatting options for Thousands Separator' },
          ),
        ),
        units_of_measure_spacing: Type.Optional(
          Type.Union(
            [
              Type.Literal('do_not_use_space_between_numeral_and_unit_of_measure'),
              Type.Literal('use_space_between_numeral_and_unit_of_measure'),
            ],
            { description: 'Formatting options for Units Of Measure Spacing' },
          ),
        ),
        use_of_hiragana_and_kanji: Type.Optional(
          Type.Literal(
            'use_hiragana_japanese_word_か所_or_か月_when_using_arabic_numerals_in_horizontal_writing_but_use_kanji_japanese_word_箇所_or_箇月_when_using_kanji_numbers',
            { description: 'Formatting options for Use Of Hiragana And Kanji' },
          ),
        ),
        writing_numbers: Type.Optional(
          Type.Union(
            [
              Type.Literal('always_use_kanji_numbers'),
              Type.Literal('use_arabic_numerals'),
              Type.Literal(
                'use_full_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural',
              ),
              Type.Literal(
                'use_half_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural',
              ),
            ],
            { description: 'Formatting options for Writing Numbers' },
          ),
        ),
        zero_format: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_chinese_word_〇_for_numbering'),
              Type.Literal('use_chinese_word_零_for_measurement'),
            ],
            { description: 'Formatting options for Zero Format' },
          ),
        ),
      }),
    ),
    punctuation: Type.Optional(
      Type.Object({
        abbreviations: Type.Optional(
          Type.Union(
            [
              Type.Literal('do_not_separate_abbreviated_words'),
              Type.Literal('separate_each_abbreviated_word_with_period_and_space'),
              Type.Literal('separate_each_abbreviated_word_with_period_without_space'),
              Type.Literal('separate_each_abbreviated_word_with_space_without_period'),
            ],
            { description: 'Formatting options for Abbreviations' },
          ),
        ),
        acronyms: Type.Optional(
          Type.Literal('do_not_use_periods', { description: 'Formatting options for Acronyms' }),
        ),
        ampersand_abbreviation_spacing: Type.Optional(
          Type.Union(
            [
              Type.Literal('do_not_use_spaces_before_and_after_ampersand_as_part_of_abbreviation'),
              Type.Literal('use_spaces_before_and_after_ampersand_as_part_of_abbreviation'),
            ],
            { description: 'Formatting options for Ampersand Abbreviation Spacing' },
          ),
        ),
        ampersand_usage: Type.Optional(
          Type.Union(
            [
              Type.Literal(
                'use_english_word_and_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations',
              ),
              Type.Literal('use_full_width_ampersand'),
              Type.Literal(
                'use_german_word_und_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations',
              ),
              Type.Literal('use_half_width_ampersand'),
            ],
            { description: 'Formatting options for Ampersand Usage' },
          ),
        ),
        apostrophe: Type.Optional(
          Type.Union(
            [Type.Literal('use_curly_apostrophes'), Type.Literal('use_straight_apostrophes')],
            { description: 'Formatting options for Apostrophe' },
          ),
        ),
        bracket: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_hexagonal_brackets'),
              Type.Literal('use_lenticular_brackets'),
              Type.Literal('use_parentheses'),
              Type.Literal(
                'use_square_brackets_for_nationality_and_hexagonal_brackets_for_historical_period',
              ),
            ],
            { description: 'Formatting options for Bracket' },
          ),
        ),
        chinese_mixed_with_english: Type.Optional(
          Type.Union(
            [
              Type.Literal('do_not_place_english_in_quotation_marks'),
              Type.Literal('place_english_in_quotation_marks'),
            ],
            { description: 'Formatting options for Chinese Mixed With English' },
          ),
        ),
        colon: Type.Optional(
          Type.Union([Type.Literal('use_full_width_colon'), Type.Literal('use_half_width_colon')], {
            description: 'Formatting options for Colon',
          }),
        ),
        colon_between_hours_and_minutes_or_chapters_and_verses: Type.Optional(
          Type.Literal('do_not_use_space_before_or_after_colon', {
            description:
              'Formatting options for Colon Between Hours And Minutes Or Chapters And Verses',
          }),
        ),
        colon_in_heading: Type.Optional(
          Type.Literal('use_space_after_colon_not_before', {
            description: 'Formatting options for Colon In Heading',
          }),
        ),
        colon_to_replace_versus_or_to: Type.Optional(
          Type.Literal('do_not_use_space_before_or_after_colon', {
            description: 'Formatting options for Colon To Replace Versus Or To',
          }),
        ),
        comma_after_conjunctive_adverbs: Type.Optional(
          Type.Union([Type.Literal('do_not_use'), Type.Literal('use')], {
            description: 'Formatting options for Comma After Conjunctive Adverbs',
          }),
        ),
        comma_after_i_e_and_e_g: Type.Optional(
          Type.Union([Type.Literal('do_not_use'), Type.Literal('use')], {
            description: 'Formatting options for Comma After I E And E G',
          }),
        ),
        comma_after_short_introductory_phrase: Type.Optional(
          Type.Union([Type.Literal('do_not_use'), Type.Literal('use')], {
            description: 'Formatting options for Comma After Short Introductory Phrase',
          }),
        ),
        comma_and_semicolon: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_comma_between_clauses'),
              Type.Literal('use_semicolon_between_clauses'),
            ],
            { description: 'Formatting options for Comma And Semicolon' },
          ),
        ),
        corner_bracket_and_periods: Type.Optional(
          Type.Literal('add_period_after_closing_corner_bracket_at_end_of_sentence', {
            description: 'Formatting options for Corner Bracket And Periods',
          }),
        ),
        corner_brackets_and_periods: Type.Optional(
          Type.Literal('do_not_add_period_before_closing_corner_bracket_when_sentence_continues', {
            description: 'Formatting options for Corner Brackets And Periods',
          }),
        ),
        dash: Type.Optional(
          Type.Union(
            [Type.Literal('use_em_dash'), Type.Literal('use_hyphen'), Type.Literal('use_tilde')],
            { description: 'Formatting options for Dash' },
          ),
        ),
        ellipsis: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_ellipsis_character'),
              Type.Literal('use_one_ellipsis_character'),
              Type.Literal('use_six_dots_at_the_bottom'),
              Type.Literal('use_six_dots_in_the_center'),
              Type.Literal('use_three_dots_at_the_bottom'),
              Type.Literal('use_three_dots_in_the_center'),
              Type.Literal('use_three_ellipsis_characters'),
              Type.Literal('use_three_periods'),
              Type.Literal('use_three_periods_without_spaces'),
              Type.Literal('use_three_spaced_periods'),
              Type.Literal('use_two_ellipsis_characters'),
            ],
            { description: 'Formatting options for Ellipsis' },
          ),
        ),
        em_dash: Type.Optional(
          Type.Literal('use_double_em_dash', { description: 'Formatting options for Em Dash' }),
        ),
        emphasis: Type.Optional(
          Type.Literal('use_double_corner_brackets', {
            description: 'Formatting options for Emphasis',
          }),
        ),
        exclamation_marks: Type.Optional(
          Type.Literal('do_not_use', { description: 'Formatting options for Exclamation Marks' }),
        ),
        explanatory_note_indicator: Type.Optional(
          Type.Union([Type.Literal('use_double_em_dash'), Type.Literal('use_parentheses')], {
            description: 'Formatting options for Explanatory Note Indicator',
          }),
        ),
        full_sentence_in_round_brackets: Type.Optional(
          Type.Literal('add_period_before_closing_round_bracket', {
            description: 'Formatting options for Full Sentence In Round Brackets',
          }),
        ),
        highlighting_specific_expressions: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_single_curly_quotation_marks'),
              Type.Literal('use_single_straight_quotation_marks'),
            ],
            { description: 'Formatting options for Highlighting Specific Expressions' },
          ),
        ),
        japanese_reference_materials: Type.Optional(
          Type.Literal('use_double_corner_brackets', {
            description: 'Formatting options for Japanese Reference Materials',
          }),
        ),
        parentheses_for_supplementary_information: Type.Optional(
          Type.Literal('use_parentheses_without_space_on_either_side', {
            description: 'Formatting options for Parentheses For Supplementary Information',
          }),
        ),
        passage_of_time_and_movement_between_locations: Type.Optional(
          Type.Literal('use_double_em_dash', {
            description: 'Formatting options for Passage Of Time And Movement Between Locations',
          }),
        ),
        periods_and_commas: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_full_width_japanese_periods_and_full_width_japanese_commas'),
              Type.Literal('use_full_width_japanese_periods_and_full_width_non_japanese_commas'),
              Type.Literal('use_full_width_non_japanese_periods_and_full_width_japanese_commas'),
              Type.Literal(
                'use_full_width_non_japanese_periods_and_full_width_non_japanese_commas',
              ),
            ],
            { description: 'Formatting options for Periods And Commas' },
          ),
        ),
        periods_in_academic_degrees: Type.Optional(
          Type.Union([Type.Literal('do_not_use'), Type.Literal('use')], {
            description: 'Formatting options for Periods In Academic Degrees',
          }),
        ),
        periods_in_direct_quotes: Type.Optional(
          Type.Union([Type.Literal('do_not_use'), Type.Literal('use')], {
            description: 'Formatting options for Periods In Direct Quotes',
          }),
        ),
        periods_in_uppercase_initialisms_and_acronyms: Type.Optional(
          Type.Literal('do_not_use', {
            description: 'Formatting options for Periods In Uppercase Initialisms And Acronyms',
          }),
        ),
        plus_sign_usage: Type.Optional(
          Type.Literal(
            'do_not_use_plus_sign_to_symbolize_english_word_and_unless_it_is_part_of_a_proper_noun',
            { description: 'Formatting options for Plus Sign Usage' },
          ),
        ),
        possessives_of_proper_names_ending_in_s_style: Type.Optional(
          Type.Union([Type.Literal('add_apostrophe_only'), Type.Literal('add_apostrophe_s')], {
            description: 'Formatting options for Possessives Of Proper Names Ending In S Style',
          }),
        ),
        quotation_mark: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_curly_quotation_marks'),
              Type.Literal('use_double_curly_quotation_marks'),
              Type.Literal('use_double_straight_quotation_marks'),
              Type.Literal('use_guillemets'),
              Type.Literal('use_straight_quotation_marks'),
            ],
            { description: 'Formatting options for Quotation Mark' },
          ),
        ),
        quotation_mark_and_apostrophe: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_curly_quotation_marks_and_apostrophes'),
              Type.Literal('use_double_and_single_curly_quotation_marks_and_curly_apostrophes'),
              Type.Literal(
                'use_double_and_single_straight_quotation_marks_and_straight_apostrophes',
              ),
              Type.Literal('use_guillemets_and_curly_apostrophes'),
              Type.Literal('use_guillemets_and_straight_apostrophes'),
              Type.Literal('use_straight_quotation_marks_and_apostrophes'),
            ],
            { description: 'Formatting options for Quotation Mark And Apostrophe' },
          ),
        ),
        quotation_style: Type.Optional(
          Type.Union(
            [
              Type.Literal(
                'use_corner_brackets_for_primary_quotations_and_double_corner_brackets_for_secondary_quotations',
              ),
              Type.Literal(
                'use_double_curly_quotation_marks_for_primary_quotations_and_single_curly_quotation_marks_for_secondary_quotations',
              ),
              Type.Literal(
                'use_double_curly_quotation_marks_for_primary_quotations_then_alternate_with_single_curly_quotation_marks_for_nested_quotations',
              ),
              Type.Literal(
                'use_double_german_quotation_marks_for_primary_quotations_and_single_german_quotation_marks_for_secondary_quotations',
              ),
              Type.Literal(
                'use_double_quotation_marks_for_primary_quotations_and_single_quotation_marks_for_secondary_quotations',
              ),
              Type.Literal(
                'use_double_straight_quotation_marks_for_primary_quotations_and_single_straight_quotation_marks_for_secondary_quotations',
              ),
              Type.Literal(
                'use_double_straight_quotation_marks_for_primary_quotations_then_alternate_with_single_straight_quotation_marks_for_nested_quotations',
              ),
              Type.Literal(
                'use_guillemets_for_primary_quotations_and_double_curly_quotation_marks_for_secondary_quotations',
              ),
              Type.Literal(
                'use_guillemets_for_primary_quotations_and_double_straight_quotation_marks_for_secondary_quotations',
              ),
              Type.Literal(
                'use_guillemets_for_primary_quotations_and_single_guillemets_for_secondary_quotations',
              ),
              Type.Literal(
                'use_guillemets_for_primary_quotations_double_curly_quotation_marks_for_secondary_quotations_and_single_curly_quotation_marks_for_further_nested_quotations',
              ),
              Type.Literal(
                'use_reversed_guillemets_for_primary_quotations_and_single_reversed_guillemets_for_secondary_quotations',
              ),
              Type.Literal(
                'use_single_quotation_marks_for_primary_quotations_and_double_quotation_marks_for_secondary_quotations',
              ),
            ],
            { description: 'Formatting options for Quotation Style' },
          ),
        ),
        range_indicator: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_en_dash_with_spaces'),
              Type.Literal('use_en_dash_without_space_on_either_side'),
              Type.Literal('use_en_dash_without_spaces'),
              Type.Literal('use_english_word_to'),
              Type.Literal('use_full_width_dash'),
              Type.Literal('use_full_width_wave_dash'),
              Type.Literal('use_german_word_bis'),
              Type.Literal('use_half_width_dash'),
              Type.Literal('use_hyphen'),
              Type.Literal('use_hyphen_with_space_on_either_side'),
              Type.Literal('use_hyphen_with_spaces'),
              Type.Literal('use_hyphen_without_space_on_either_side'),
              Type.Literal('use_hyphen_without_spaces'),
              Type.Literal('use_italian_words_da_a'),
              Type.Literal('use_japanese_word_から'),
              Type.Literal('use_korean_words_부터_까지'),
              Type.Literal('use_spanish_words_de_a'),
              Type.Literal('use_tilde'),
            ],
            { description: 'Formatting options for Range Indicator' },
          ),
        ),
        related_phrases_indicator: Type.Optional(
          Type.Union(
            [Type.Literal('use_comma'), Type.Literal('use_hyphen'), Type.Literal('use_middle_dot')],
            { description: 'Formatting options for Related Phrases Indicator' },
          ),
        ),
        round_brackets: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_full_width_round_brackets'),
              Type.Literal('use_half_width_round_brackets'),
            ],
            { description: 'Formatting options for Round Brackets' },
          ),
        ),
        salutation: Type.Optional(
          Type.Union(
            [
              Type.Literal('do_not_use_comma_after_salutation_capitalize_following_word'),
              Type.Literal('use_colon_after_salutation'),
              Type.Literal('use_comma_after_salutation'),
              Type.Literal('use_exclamation_mark_after_salutation'),
            ],
            { description: 'Formatting options for Salutation' },
          ),
        ),
        sentence_break_indicator: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_em_dash_with_space_on_either_side'),
              Type.Literal('use_em_dash_without_space_on_either_side'),
              Type.Literal('use_en_dash_with_space_on_either_side'),
            ],
            { description: 'Formatting options for Sentence Break Indicator' },
          ),
        ),
        serial_comma: Type.Optional(
          Type.Union(
            [
              Type.Literal('do_not_use'),
              Type.Literal('do_not_use_serial_comma_when_using_chinese_comma'),
              Type.Literal('use'),
              Type.Literal('use_serial_comma_when_using_comma'),
            ],
            { description: 'Formatting options for Serial Comma' },
          ),
        ),
        setting_off_non_quoted_phrases: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_full_width_quotation_marks'),
              Type.Literal('use_half_width_quotation_marks'),
            ],
            { description: 'Formatting options for Setting Off Non Quoted Phrases' },
          ),
        ),
        slash: Type.Optional(
          Type.Union(
            [
              Type.Literal('do_not_use_spaces_before_and_after_slashes'),
              Type.Literal('use_spaces_before_and_after_slashes'),
              Type.Literal(
                'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_and_after_slash',
              ),
              Type.Literal(
                'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_or_after_slash',
              ),
            ],
            { description: 'Formatting options for Slash' },
          ),
        ),
        slash_usage: Type.Optional(
          Type.Literal('do_not_use_slash_to_symbolize_english_word_or', {
            description: 'Formatting options for Slash Usage',
          }),
        ),
        spacing_and_punctuation: Type.Optional(
          Type.Union([Type.Literal('do_not_use_space'), Type.Literal('use_regular_space')], {
            description: 'Formatting options for Spacing And Punctuation',
          }),
        ),
        text_in_round_brackets_referring_to_previous_sentence: Type.Optional(
          Type.Union(
            [
              Type.Literal('add_period_after_closing_round_bracket'),
              Type.Literal('add_period_before_closing_round_bracket'),
            ],
            {
              description:
                'Formatting options for Text In Round Brackets Referring To Previous Sentence',
            },
          ),
        ),
        text_in_round_brackets_supplementing_preceding_text: Type.Optional(
          Type.Literal('add_period_after_closing_round_bracket', {
            description:
              'Formatting options for Text In Round Brackets Supplementing Preceding Text',
          }),
        ),
        titles_of_books_and_newspapers: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_double_angle_brackets'),
              Type.Literal('use_double_corner_brackets'),
              Type.Literal('use_double_straight_quotation_marks'),
            ],
            { description: 'Formatting options for Titles Of Books And Newspapers' },
          ),
        ),
        titles_of_creative_works_trade_names_laws_and_regulations: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_single_angle_brackets'),
              Type.Literal('use_single_corner_brackets'),
              Type.Literal('use_single_straight_quotation_marks'),
            ],
            {
              description:
                'Formatting options for Titles Of Creative Works Trade Names Laws And Regulations',
            },
          ),
        ),
        uppercase_acronyms: Type.Optional(
          Type.Union([Type.Literal('do_not_use_spaces'), Type.Literal('use_spaces')], {
            description: 'Formatting options for Uppercase Acronyms',
          }),
        ),
      }),
    ),
    spelling_and_grammar: Type.Optional(
      Type.Object({
        abbreviating_french_word_numero: Type.Optional(
          Type.Union(
            [
              Type.Literal('abbreviate_as_n_then_degree_symbol'),
              Type.Literal('abbreviate_as_n_then_o_in_superscript'),
              Type.Literal('abbreviate_as_no'),
            ],
            { description: 'Formatting options for Abbreviating French Word Numero' },
          ),
        ),
        abbreviation_usage: Type.Optional(
          Type.Union(
            [
              Type.Literal('do_not_use_abbreviations'),
              Type.Literal('do_not_use_abbreviations_unless_necessary'),
              Type.Literal('use_abbreviations'),
              Type.Literal('use_abbreviations_as_needed'),
            ],
            { description: 'Formatting options for Abbreviation Usage' },
          ),
        ),
        accents_and_cedillas: Type.Optional(
          Type.Union(
            [
              Type.Literal('do_not_use_on_capital_letters'),
              Type.Literal('never_use'),
              Type.Literal('use_even_on_capital_letters'),
            ],
            { description: 'Formatting options for Accents And Cedillas' },
          ),
        ),
        accents_in_verbs_conjugated_like_french_word_céder: Type.Optional(
          Type.Union([Type.Literal('use_acute_accent'), Type.Literal('use_grave_accent')], {
            description:
              'Formatting options for Accents In Verbs Conjugated Like French Word Céder',
          }),
        ),
        accents_with_subject_verb_inversion: Type.Optional(
          Type.Union([Type.Literal('use_acute_accent'), Type.Literal('use_grave_accent')], {
            description: 'Formatting options for Accents With Subject Verb Inversion',
          }),
        ),
        active_passive_voice: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_active_voice_if_subject_is_prominent_and_agent_is_clear'),
              Type.Literal('use_active_voice_to_describe_operations_with_user_as_subject'),
              Type.Literal('use_active_voice_unless_agent_is_unknown_or_irrelevant'),
              Type.Literal('use_passive_voice_as_needed'),
              Type.Literal('use_passive_voice_for_automatic_operations_from_user_perspective'),
              Type.Literal('use_passive_voice_if_agent_is_unknown_or_irrelevant'),
            ],
            { description: 'Formatting options for Active Passive Voice' },
          ),
        ),
        all_caps: Type.Optional(
          Type.Union(
            [
              Type.Literal('do_not_use_all_caps_except_for_acronyms_initialisms_or_proper_nouns'),
              Type.Literal('do_not_use_all_caps_except_for_acronyms_or_brand_names'),
            ],
            { description: 'Formatting options for All Caps' },
          ),
        ),
        complete_sentences: Type.Optional(
          Type.Literal('always_write_complete_sentences', {
            description: 'Formatting options for Complete Sentences',
          }),
        ),
        compound_nouns: Type.Optional(
          Type.Union([Type.Literal('write_as_one_word'), Type.Literal('write_with_hyphen')], {
            description: 'Formatting options for Compound Nouns',
          }),
        ),
        conjunctions: Type.Optional(
          Type.Literal('never_start_sentence_with_coordinating_conjunction', {
            description: 'Formatting options for Conjunctions',
          }),
        ),
        contractions: Type.Optional(
          Type.Union(
            [
              Type.Literal('do_not_use_contractions'),
              Type.Literal('use_contractions'),
              Type.Literal('use_contractions_but_avoid_negative_contractions'),
            ],
            { description: 'Formatting options for Contractions' },
          ),
        ),
        established_loanwords: Type.Optional(
          Type.Union(
            [Type.Literal('use_as_is'), Type.Literal('use_native_or_sino_korean_equivalents')],
            { description: 'Formatting options for Established Loanwords' },
          ),
        ),
        eszett: Type.Optional(
          Type.Literal('replace_eszett_with_ss', { description: 'Formatting options for Eszett' }),
        ),
        foreign_word_translation: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_equivalent_expressions_in_chinese'),
              Type.Literal('use_foreign_forms_or_abbreviations_for_technical_terms_or_brand_names'),
              Type.Literal('use_literal_translation'),
              Type.Literal('use_localized_names_for_brands_with_official_chinese_translations'),
              Type.Literal('use_mixture_of_transliteration_and_translation'),
              Type.Literal('use_transliteration'),
            ],
            { description: 'Formatting options for Foreign Word Translation' },
          ),
        ),
        french_verbs_ending_in_eler_and_eter: Type.Optional(
          Type.Union(
            [
              Type.Literal('transcribe_open_e_sound_by_doubling_next_consonant'),
              Type.Literal('transcribe_open_e_sound_with_grave_accent'),
            ],
            { description: 'Formatting options for French Verbs Ending In Eler And Eter' },
          ),
        ),
        i_and_u_with_circumflex_accents: Type.Optional(
          Type.Union(
            [
              Type.Literal(
                'do_not_use_circumflex_accents_except_in_verbs_and_to_distinguish_homophones',
              ),
              Type.Literal('use_circumflex_accents'),
            ],
            { description: 'Formatting options for I And U With Circumflex Accents' },
          ),
        ),
        informal_address_pronouns: Type.Optional(
          Type.Union(
            [
              Type.Literal('capitalize_informal_address_pronouns'),
              Type.Literal('do_not_capitalize_informal_address_pronouns'),
            ],
            { description: 'Formatting options for Informal Address Pronouns' },
          ),
        ),
        latin_abbreviations: Type.Optional(
          Type.Literal('do_not_use_latin_abbreviations', {
            description: 'Formatting options for Latin Abbreviations',
          }),
        ),
        passive_voice: Type.Optional(
          Type.Literal('avoid_passive_voice_when_agent_is_known', {
            description: 'Formatting options for Passive Voice',
          }),
        ),
        past_participle_of_french_word_laisser_followed_by_infinitive: Type.Optional(
          Type.Union(
            [
              Type.Literal(
                'make_french_word_laisser_agree_with_direct_object_complement_if_it_appears_before_verb',
              ),
              Type.Literal('use_invariable_form_french_word_laissé'),
            ],
            {
              description:
                'Formatting options for Past Participle Of French Word Laisser Followed By Infinitive',
            },
          ),
        ),
        personal_titles: Type.Optional(
          Type.Union([Type.Literal('abbreviate'), Type.Literal('do_not_abbreviate')], {
            description: 'Formatting options for Personal Titles',
          }),
        ),
        pluralizing_foreign_words: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_french_spelling_rules'),
              Type.Literal('use_original_language_spelling'),
            ],
            { description: 'Formatting options for Pluralizing Foreign Words' },
          ),
        ),
        quotation_modification: Type.Optional(
          Type.Union(
            [
              Type.Literal('do_not_modify_text_in_quotation_marks'),
              Type.Literal('modify_text_in_quotation_marks_according_to_custom_rules'),
            ],
            { description: 'Formatting options for Quotation Modification' },
          ),
        ),
        spanish_word_solo: Type.Optional(
          Type.Union(
            [
              Type.Literal('never_use_acute_accent'),
              Type.Literal('use_acute_accent_when_used_as_adverb'),
            ],
            { description: 'Formatting options for Spanish Word Solo' },
          ),
        ),
        special_characters: Type.Optional(
          Type.Literal('never_use_symbols', {
            description: 'Formatting options for Special Characters',
          }),
        ),
        spelled_out_numbers: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_hyphens'),
              Type.Literal(
                'use_hyphens_between_elements_under_100_and_not_separated_by_french_word_et',
              ),
            ],
            { description: 'Formatting options for Spelled Out Numbers' },
          ),
        ),
        umlauts: Type.Optional(
          Type.Literal('replace_umlauts_with_ae_oe_ue', {
            description: 'Formatting options for Umlauts',
          }),
        ),
        unestablished_loanwords: Type.Optional(
          Type.Union(
            [
              Type.Literal('paraphrase_in_korean'),
              Type.Literal('use_as_is'),
              Type.Literal('use_as_is_with_explanation_in_parentheses'),
            ],
            { description: 'Formatting options for Unestablished Loanwords' },
          ),
        ),
      }),
    ),
    style_and_tone: Type.Optional(
      Type.Object({
        abbreviations: Type.Optional(
          Type.Union(
            [
              Type.Literal('avoid_abbreviations_and_symbols_that_can_be_spelled_out_easily'),
              Type.Literal('use_abbreviations_and_symbols'),
            ],
            { description: 'Formatting options for Abbreviations' },
          ),
        ),
        addressing_non_binary_people: Type.Optional(
          Type.Union(
            [Type.Literal('use_spanish_word_elle'), Type.Literal('use_spanish_word_ellx')],
            { description: 'Formatting options for Addressing Non Binary People' },
          ),
        ),
        addressing_the_reader: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_formal_french_word_vous'),
              Type.Literal('use_formal_italian_word_lei'),
              Type.Literal('use_informal_french_word_tu'),
              Type.Literal('use_informal_italian_word_tu'),
            ],
            { description: 'Formatting options for Addressing The Reader' },
          ),
        ),
        anglicisms: Type.Optional(
          Type.Literal('avoid_anglicisms_when_there_is_a_french_equivalent', {
            description: 'Formatting options for Anglicisms',
          }),
        ),
        binary_representation_of_gender: Type.Optional(
          Type.Union(
            [
              Type.Literal(
                'avoid_binary_representation_of_gender_when_gender_neutral_language_can_be_used',
              ),
              Type.Literal('replace_binary_representations_of_gender_with_gender_neutral_language'),
              Type.Literal('use_neutral_pronouns'),
            ],
            { description: 'Formatting options for Binary Representation Of Gender' },
          ),
        ),
        complex_sentences: Type.Optional(
          Type.Literal('avoid_unnecessarily_complex_sentences', {
            description: 'Formatting options for Complex Sentences',
          }),
        ),
        country_names: Type.Optional(
          Type.Union([Type.Literal('use_long_form'), Type.Literal('use_short_form')], {
            description: 'Formatting options for Country Names',
          }),
        ),
        declarative_endings: Type.Optional(
          Type.Union(
            [
              Type.Literal('mix_hapsho_and_haeyo_styles'),
              Type.Literal('use_hae_style'),
              Type.Literal('use_haeyo_style'),
              Type.Literal('use_hapsho_style'),
              Type.Literal('use_hara_style'),
            ],
            { description: 'Formatting options for Declarative Endings' },
          ),
        ),
        default_first_person_pronoun: Type.Optional(
          Type.Union(
            [
              Type.Literal('do_not_use_first_person_pronouns'),
              Type.Literal('omit_first_person_subject_when_clear_from_context'),
              Type.Literal('use_first_person_pronouns'),
            ],
            { description: 'Formatting options for Default First Person Pronoun' },
          ),
        ),
        default_second_person_pronoun: Type.Optional(
          Type.Union(
            [
              Type.Literal('do_not_use_second_person_pronouns'),
              Type.Literal('use_second_person_pronouns'),
            ],
            { description: 'Formatting options for Default Second Person Pronoun' },
          ),
        ),
        directional_language: Type.Optional(
          Type.Literal('do_not_use_directional_language', {
            description: 'Formatting options for Directional Language',
          }),
        ),
        double_negatives: Type.Optional(
          Type.Union(
            [Type.Literal('do_not_use_double_negatives'), Type.Literal('use_double_negatives')],
            { description: 'Formatting options for Double Negatives' },
          ),
        ),
        formality: Type.Optional(
          Type.Union([Type.Literal('use_casual_tone'), Type.Literal('use_formal_tone')], {
            description: 'Formatting options for Formality',
          }),
        ),
        gender_neutral_language_readability: Type.Optional(
          Type.Literal(
            'use_generic_masculine_for_common_compound_nouns_if_it_increases_readability',
            { description: 'Formatting options for Gender Neutral Language Readability' },
          ),
        ),
        gender_unspecified: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_both_masculine_and_feminine_forms'),
              Type.Literal('use_gender_neutral_terms'),
              Type.Literal('use_masculine_form_only'),
              Type.Literal('use_middle_dots'),
              Type.Literal('use_parentheses'),
              Type.Literal('use_periods'),
            ],
            { description: 'Formatting options for Gender Unspecified' },
          ),
        ),
        gender_unspecified_or_mixed: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_both_feminine_and_masculine_forms'),
              Type.Literal('use_feminine_form_only'),
              Type.Literal('use_inclusive_nouns_and_adjectives'),
              Type.Literal('use_masculine_form_only'),
              Type.Literal('use_neutral_nouns_and_adjectives'),
            ],
            { description: 'Formatting options for Gender Unspecified Or Mixed' },
          ),
        ),
        idioms_colloquialisms_and_culture_specific_references: Type.Optional(
          Type.Literal('do_not_use', {
            description:
              'Formatting options for Idioms Colloquialisms And Culture Specific References',
          }),
        ),
        inflected_words_masculine_noun_agreement: Type.Optional(
          Type.Literal('place_masculine_nouns_closest_to_inflected_words', {
            description: 'Formatting options for Inflected Words Masculine Noun Agreement',
          }),
        ),
        instructions_style: Type.Optional(
          Type.Union(
            [
              Type.Literal('use_imperative'),
              Type.Literal('use_indicative'),
              Type.Literal('use_infinitive'),
              Type.Literal('use_modal_verbs'),
              Type.Literal('use_passive_voice'),
            ],
            { description: 'Formatting options for Instructions Style' },
          ),
        ),
        mixing_styles: Type.Optional(
          Type.Literal('do_not_mix_desu_masu_style_and_dearu_style', {
            description: 'Formatting options for Mixing Styles',
          }),
        ),
        modal_verbs: Type.Optional(
          Type.Literal('avoid_modal_verbs', { description: 'Formatting options for Modal Verbs' }),
        ),
        personal_vs_impersonal_style: Type.Optional(
          Type.Union([Type.Literal('use_impersonal_style'), Type.Literal('use_personal_style')], {
            description: 'Formatting options for Personal Vs Impersonal Style',
          }),
        ),
        positive_vs_negative_language: Type.Optional(
          Type.Literal('use_positive_language', {
            description: 'Formatting options for Positive Vs Negative Language',
          }),
        ),
        proximity_agreement: Type.Optional(
          Type.Literal('use', { description: 'Formatting options for Proximity Agreement' }),
        ),
        reader_action_required: Type.Optional(
          Type.Literal('use_you_must_when_action_is_required_from_reader', {
            description: 'Formatting options for Reader Action Required',
          }),
        ),
        redundant_introductory_phrases: Type.Optional(
          Type.Union(
            [
              Type.Literal('avoid_redundant_introductory_phrases'),
              Type.Literal('do_not_use_redundant_phrases_that_refer_to_current_text'),
            ],
            { description: 'Formatting options for Redundant Introductory Phrases' },
          ),
        ),
        redundant_phrases: Type.Optional(
          Type.Union(
            [
              Type.Literal('avoid_relativizing_and_redundant_phrases'),
              Type.Literal('do_not_use_redundant_phrases'),
            ],
            { description: 'Formatting options for Redundant Phrases' },
          ),
        ),
        referring_to_non_binary_people: Type.Optional(
          Type.Literal('use_the_singular_and_plural_schwa', {
            description: 'Formatting options for Referring To Non Binary People',
          }),
        ),
        short_vs_long_words: Type.Optional(
          Type.Literal('use_short_words', {
            description: 'Formatting options for Short Vs Long Words',
          }),
        ),
        simple_words_and_sentences: Type.Optional(
          Type.Literal(
            'use_simple_words_and_sentences_avoid_hard_to_translate_words_and_figures_of_speech',
            { description: 'Formatting options for Simple Words And Sentences' },
          ),
        ),
        text_position_references: Type.Optional(
          Type.Literal(
            'avoid_directional_terms_as_only_reference_to_position_in_text_specify_exact_position_instead',
            { description: 'Formatting options for Text Position References' },
          ),
        ),
        tone: Type.Optional(
          Type.Union(
            [
              Type.Literal(
                'use_dearu_style_to_give_impression_content_is_accurate_and_rigorous_or_to_convey_sense_of_confidence_and_reliability',
              ),
              Type.Literal(
                'use_desu_masu_style_to_give_impression_content_is_plain_and_straightforward_or_to_give_reader_reassuring_or_soft_impression',
              ),
            ],
            { description: 'Formatting options for Tone' },
          ),
        ),
        verbal_vs_nominal_style: Type.Optional(
          Type.Union([Type.Literal('use_nominal_style'), Type.Literal('use_verbal_style')], {
            description: 'Formatting options for Verbal Vs Nominal Style',
          }),
        ),
      }),
    ),
    vocabulary: Type.Optional(
      Type.Object({
        abbreviations: Type.Optional(
          Type.Literal('write_original_term_then_abbreviation_and_explanation', {
            description: 'Formatting options for Abbreviations',
          }),
        ),
        loanwords: Type.Optional(
          Type.Union(
            [
              Type.Literal('add_explanation_to_loanword_if_difficult_to_rephrase'),
              Type.Literal('rephrase_loanword_in_daily_use_chinese_or_japanese_words_if_possible'),
              Type.Literal('rephrase_loanword_with_another_expression_if_not_established'),
              Type.Literal('use_loanword_as_is_if_well_established'),
            ],
            { description: 'Formatting options for Loanwords' },
          ),
        ),
      }),
    ),
  },
  {
    ref: 'ConfiguredRules',
    description:
      'The enabled rules for the style rule list including what option was selected for each rule. This schema combines rules from all supported languages.',
    examples: [
      {
        style_and_tone: {
          abbreviations: 'use_abbreviations_and_symbols',
          short_vs_long_words: 'use_short_words',
        },
        punctuation: { apostrophe: 'use_curly_apostrophes' },
      },
    ],
  },
)

export type ConfiguredRules = Static<typeof ConfiguredRulesSchema>

export const ContextSchema = Type.String({
  ref: 'Context',
  description:
    'Additional context that can influence a translation but is not translated itself.\n\nCharacters included in the `context` parameter will not be counted toward billing.',
  examples: ['This is context.'],
})

export type Context = Static<typeof ContextSchema>

export const GlossarySourceLanguageSchema = Type.Union(
  [
    Type.Literal('ar'),
    Type.Literal('bg'),
    Type.Literal('cs'),
    Type.Literal('da'),
    Type.Literal('de'),
    Type.Literal('el'),
    Type.Literal('en'),
    Type.Literal('es'),
    Type.Literal('et'),
    Type.Literal('fi'),
    Type.Literal('fr'),
    Type.Literal('he'),
    Type.Literal('hu'),
    Type.Literal('id'),
    Type.Literal('it'),
    Type.Literal('ja'),
    Type.Literal('ko'),
    Type.Literal('lt'),
    Type.Literal('lv'),
    Type.Literal('nb'),
    Type.Literal('nl'),
    Type.Literal('pl'),
    Type.Literal('pt'),
    Type.Literal('ro'),
    Type.Literal('ru'),
    Type.Literal('sk'),
    Type.Literal('sl'),
    Type.Literal('sv'),
    Type.Literal('tr'),
    Type.Literal('uk'),
    Type.Literal('vi'),
    Type.Literal('zh'),
  ],
  {
    ref: 'GlossarySourceLanguage',
    description: 'The language in which the source texts in the glossary are specified.',
    examples: ['en'],
  },
)

export type GlossarySourceLanguage = Static<typeof GlossarySourceLanguageSchema>

export const GlossaryTargetLanguageSchema = Type.Union(
  [
    Type.Literal('ar'),
    Type.Literal('bg'),
    Type.Literal('cs'),
    Type.Literal('da'),
    Type.Literal('de'),
    Type.Literal('el'),
    Type.Literal('en'),
    Type.Literal('es'),
    Type.Literal('et'),
    Type.Literal('fi'),
    Type.Literal('fr'),
    Type.Literal('he'),
    Type.Literal('hu'),
    Type.Literal('id'),
    Type.Literal('it'),
    Type.Literal('ja'),
    Type.Literal('ko'),
    Type.Literal('lt'),
    Type.Literal('lv'),
    Type.Literal('nb'),
    Type.Literal('nl'),
    Type.Literal('pl'),
    Type.Literal('pt'),
    Type.Literal('ro'),
    Type.Literal('ru'),
    Type.Literal('sk'),
    Type.Literal('sl'),
    Type.Literal('sv'),
    Type.Literal('tr'),
    Type.Literal('uk'),
    Type.Literal('vi'),
    Type.Literal('zh'),
  ],
  {
    ref: 'GlossaryTargetLanguage',
    description: 'The language in which the target texts in the glossary are specified.',
    examples: ['de'],
  },
)

export type GlossaryTargetLanguage = Static<typeof GlossaryTargetLanguageSchema>

export const CreateGlossaryParametersSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name to be associated with the glossary.',
      examples: ['My Glossary'],
    }),
    source_lang: GlossarySourceLanguageSchema,
    target_lang: GlossaryTargetLanguageSchema,
    entries: Type.String({
      description:
        'The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter.',
      examples: ['Hello\tGuten Tag'],
    }),
    entries_format: Type.Optional(
      Type.Union([Type.Literal('tsv'), Type.Literal('csv')], {
        description:
          'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
        examples: ['tsv'],
        default: 'tsv',
      }),
    ),
  },
  { ref: 'CreateGlossaryParameters' },
)

export type CreateGlossaryParameters = Static<typeof CreateGlossaryParametersSchema>

export const MultilingualGlossaryTargetLanguageSchema = Type.Union(
  [
    Type.Literal('ar'),
    Type.Literal('bg'),
    Type.Literal('cs'),
    Type.Literal('da'),
    Type.Literal('de'),
    Type.Literal('de-CH'),
    Type.Literal('de-DE'),
    Type.Literal('el'),
    Type.Literal('en'),
    Type.Literal('en-GB'),
    Type.Literal('en-US'),
    Type.Literal('es'),
    Type.Literal('es-419'),
    Type.Literal('es-ES'),
    Type.Literal('et'),
    Type.Literal('fi'),
    Type.Literal('fr'),
    Type.Literal('fr-CA'),
    Type.Literal('fr-FR'),
    Type.Literal('he'),
    Type.Literal('hu'),
    Type.Literal('id'),
    Type.Literal('it'),
    Type.Literal('ja'),
    Type.Literal('ko'),
    Type.Literal('lt'),
    Type.Literal('lv'),
    Type.Literal('nb'),
    Type.Literal('nl'),
    Type.Literal('pl'),
    Type.Literal('pt'),
    Type.Literal('pt-BR'),
    Type.Literal('pt-PT'),
    Type.Literal('ro'),
    Type.Literal('ru'),
    Type.Literal('sk'),
    Type.Literal('sl'),
    Type.Literal('sv'),
    Type.Literal('tr'),
    Type.Literal('uk'),
    Type.Literal('vi'),
    Type.Literal('zh'),
    Type.Literal('zh-Hans'),
    Type.Literal('zh-Hant'),
  ],
  {
    ref: 'MultilingualGlossaryTargetLanguage',
    description:
      'The language in which the target texts in the dictionary are specified. Besides the base languages, the\ntarget can be one of these variants: `de-CH`, `de-DE`, `en-GB`, `en-US`, `es-419`, `es-ES`, `fr-CA`,\n`fr-FR`, `pt-BR`, `pt-PT`, `zh-Hans`, or `zh-Hant`. Source languages are always base languages. The current\nlist is returned by `GET /v3/languages?resource=glossary`.\n\nA dictionary with a base target, such as `de`, applies when translating into that language and any of its\nvariants. A dictionary with a variant target, such as `de-CH`, applies only when translating into that\nexact variant.\n\nWithin one glossary, each language family uses either the base language or its variants as targets, not\nboth. For example, `de-CH` and `de-DE` can be combined, but `de` and `de-DE` cannot. Adding a dictionary\nthat breaks this rule returns a 400 error.',
    examples: ['de'],
  },
)

export type MultilingualGlossaryTargetLanguage = Static<
  typeof MultilingualGlossaryTargetLanguageSchema
>

export const GlossaryEntriesSchema = Type.String({
  ref: 'GlossaryEntries',
  description:
    'The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter.',
  examples: ['Hello\tGuten Tag'],
})

export type GlossaryEntries = Static<typeof GlossaryEntriesSchema>

export const GlossaryEntriesFormatSchema = Type.Optional(
  Type.Union([Type.Literal('tsv'), Type.Literal('csv')], {
    ref: 'GlossaryEntriesFormat',
    description:
      'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
    examples: ['tsv'],
    default: 'tsv',
  }),
)

export type GlossaryEntriesFormat = Static<typeof GlossaryEntriesFormatSchema>

export const GlossaryEntryCountSchema = Type.Integer({
  ref: 'GlossaryEntryCount',
  description: 'The number of entries in the glossary.',
})

export type GlossaryEntryCount = Static<typeof GlossaryEntryCountSchema>

export const GlossaryDictionarySchema = Type.Object(
  {
    source_lang: Type.Optional(GlossarySourceLanguageSchema),
    target_lang: Type.Optional(MultilingualGlossaryTargetLanguageSchema),
    entries: Type.Optional(GlossaryEntriesSchema),
    entries_format: Type.Optional(GlossaryEntriesFormatSchema),
    entry_count: Type.Optional(GlossaryEntryCountSchema),
  },
  {
    ref: 'GlossaryDictionary',
    description:
      'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
  },
)

export type GlossaryDictionary = Static<typeof GlossaryDictionarySchema>

export const CreateMultilingualGlossaryParametersSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name to be associated with the glossary.',
      examples: ['My Glossary'],
    }),
    dictionaries: Type.Array(GlossaryDictionarySchema, {
      description: 'Dictionaries to populate the glossary with.',
    }),
  },
  { ref: 'CreateMultilingualGlossaryParameters' },
)

export type CreateMultilingualGlossaryParameters = Static<
  typeof CreateMultilingualGlossaryParametersSchema
>

export const CustomInstructionSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the custom instruction',
      examples: ['68fdb803-c013-4e67-b62e-1aad0ab519cd'],
    }),
    label: Type.String({
      description: 'Name associated with the custom instruction',
      examples: ['Currency custom instruction'],
    }),
    prompt: Type.String({
      description: 'Prompt of the custom instruction',
      examples: ['Have currency symbols before the numerical value (e.g. $100, €100)'],
    }),
    source_language: Type.Optional(
      Type.String({
        description: 'Optional source language of the custom instruction',
        examples: ['en'],
      }),
    ),
  },
  {
    ref: 'CustomInstruction',
    description: 'All enabled custom instructions for the style rule list',
  },
)

export type CustomInstruction = Static<typeof CustomInstructionSchema>

export const StyleProfileIdSchema = Type.String({
  ref: 'StyleProfileId',
  format: 'uuid',
  description: 'A unique ID assigned to a style profile.',
  examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
})

export type StyleProfileId = Static<typeof StyleProfileIdSchema>

export const StyleProfileSchema = Type.Object(
  {
    style_profile_id: StyleProfileIdSchema,
    name: Type.String({
      description: 'Name associated with the style profile. At most 255 characters.',
      examples: ['Legal, German'],
    }),
    description: Type.Optional(
      Type.String({
        description:
          'Free-text description of the style profile. At most 1000 characters. Omitted from the response\nwhen the style profile has no description.',
        examples: ['Contract wording for the German market.'],
      }),
    ),
    industry: Type.Optional(
      Type.String({
        description:
          'The industry the style profile is written for. At most 255 characters. Omitted from the response\nwhen the style profile has no industry.',
        examples: ['Legal'],
      }),
    ),
    glossary_ids: Type.Array(Type.String({ format: 'uuid' }), {
      description:
        'The IDs of the glossaries linked to the style profile, highest priority first. The order only\ntakes effect with `glossary_priority_order_enabled`.',
      examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
    }),
    style_rule_ids: Type.Array(Type.String({ format: 'uuid' }), {
      description:
        'The IDs of the style rule lists linked to the style profile. A style profile links at most one\nstyle rule list per target language.',
      examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
    }),
    translation_memory_ids: Type.Array(Type.String({ format: 'uuid' }), {
      description:
        'The IDs of the translation memories linked to the style profile. A style profile links at most\none translation memory per source language.',
      examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
    }),
    glossary_priority_order_enabled: Type.Boolean({
      description:
        'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the same\nsource term, the one listed first wins. When `false`, the order has no effect.',
      examples: [true],
    }),
    creation_time: Type.String({
      format: 'date-time',
      description:
        'The creation time of the style profile in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
      examples: ['2026-04-01T16:34:25.223Z'],
    }),
    updated_time: Type.String({
      format: 'date-time',
      description:
        'The time of the last update to the style profile in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
      examples: ['2026-08-06T09:12:44.108Z'],
    }),
  },
  { ref: 'StyleProfile' },
)

export type StyleProfile = Static<typeof StyleProfileSchema>

export const StyleIdSchema = Type.String({
  ref: 'StyleId',
  description: 'A unique ID assigned to a style rule list.',
  examples: ['bd0a38f3-1831-440b-a8dd-2c702e2325ab'],
})

export type StyleId = Static<typeof StyleIdSchema>

export const StyleRuleNameSchema = Type.String({
  ref: 'StyleRuleName',
  description: 'Name associated with the style rule list.',
})

export type StyleRuleName = Static<typeof StyleRuleNameSchema>

export const StyleRuleLanguageSchema = Type.Union(
  [
    Type.Literal('ar'),
    Type.Literal('bg'),
    Type.Literal('cs'),
    Type.Literal('da'),
    Type.Literal('de'),
    Type.Literal('de-CH'),
    Type.Literal('de-DE'),
    Type.Literal('el'),
    Type.Literal('en'),
    Type.Literal('en-GB'),
    Type.Literal('en-US'),
    Type.Literal('es'),
    Type.Literal('es-419'),
    Type.Literal('es-ES'),
    Type.Literal('et'),
    Type.Literal('fi'),
    Type.Literal('fr'),
    Type.Literal('fr-CA'),
    Type.Literal('fr-FR'),
    Type.Literal('he'),
    Type.Literal('hu'),
    Type.Literal('id'),
    Type.Literal('it'),
    Type.Literal('ja'),
    Type.Literal('ko'),
    Type.Literal('lt'),
    Type.Literal('lv'),
    Type.Literal('nb'),
    Type.Literal('nl'),
    Type.Literal('pl'),
    Type.Literal('pt'),
    Type.Literal('pt-BR'),
    Type.Literal('pt-PT'),
    Type.Literal('ro'),
    Type.Literal('ru'),
    Type.Literal('sk'),
    Type.Literal('sl'),
    Type.Literal('sv'),
    Type.Literal('th'),
    Type.Literal('tr'),
    Type.Literal('uk'),
    Type.Literal('vi'),
    Type.Literal('zh'),
    Type.Literal('zh-Hans'),
    Type.Literal('zh-Hant'),
  ],
  {
    ref: 'StyleRuleLanguage',
    description:
      'The target language the style rule list applies to. Codes are matched case-insensitively;\nthe response returns the canonical form (for example `de-CH`).\n\nA root code (for example `en`) applies to that language and all of its variants. A variant\ncode (for example `en-GB`) applies only when `target_lang` is that variant.\n\nVariant lists for `de-CH`, `fr-CA`, `pt-BR`, and `pt-PT` are generally available. Variant\nlists for `de-DE`, `en-GB`, `en-US`, `es-419`, `es-ES`, `fr-FR`, `zh-Hans`, and `zh-Hant`\nare in beta. The current list and the status of each language are returned by\n[`GET /v3/languages?resource=style_rules&include=beta`](/docs/languages/using-the-languages-api).',
  },
)

export type StyleRuleLanguage = Static<typeof StyleRuleLanguageSchema>

export const StyleRuleListSchema = Type.Object(
  {
    style_id: StyleIdSchema,
    name: StyleRuleNameSchema,
    creation_time: Type.String({
      format: 'date-time',
      description:
        'The creation time of the style rule list in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
    }),
    updated_time: Type.String({
      format: 'date-time',
      description:
        'The time of the style rule list when it was last updated in the ISO 8601-1:2019 format (e.g.: `2022-08-03T14:16:18.329Z`).',
    }),
    language: StyleRuleLanguageSchema,
    version: Type.Integer({
      description:
        'The version of the style rule list. Incremented when the style rule list is updated.',
      examples: [13],
    }),
    configured_rules: Type.Optional(ConfiguredRulesSchema),
    custom_instructions: Type.Optional(
      Type.Array(CustomInstructionSchema, {
        description: 'List of custom instructions enabled for the style rule list.',
      }),
    ),
  },
  { ref: 'StyleRuleList' },
)

export type StyleRuleList = Static<typeof StyleRuleListSchema>

export const DocumentTranslationErrorSchema = Type.Object(
  { message: Type.Optional(Type.String({ description: 'detailed error message' })) },
  { ref: 'DocumentTranslationError' },
)

export type DocumentTranslationError = Static<typeof DocumentTranslationErrorSchema>

export const DocumentKeySchema = Type.Object(
  {
    document_key: Type.String({
      description:
        'The document encryption key that was sent to the client when the document was uploaded to the API.',
      examples: ['0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A'],
    }),
  },
  { ref: 'DocumentKey' },
)

export type DocumentKey = Static<typeof DocumentKeySchema>

export const FormalitySchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('default'),
      Type.Literal('more'),
      Type.Literal('less'),
      Type.Literal('prefer_more'),
      Type.Literal('prefer_less'),
    ],
    {
      ref: 'Formality',
      description:
        'Sets whether the translated text should lean towards formal or informal language.\nThis feature is only available for certain target languages. Setting this parameter\nwith a target language that does not support formality will fail, unless one of the\n`prefer_...` options are used.\nPossible options are:\n  * `default` (default)\n  * `more` - for a more formal language\n  * `less` - for a more informal language\n  * `prefer_more` - for a more formal language if available, otherwise fallback to default formality\n  * `prefer_less` - for a more informal language if available, otherwise fallback to default formality',
      examples: ['prefer_more'],
      default: 'default',
    },
  ),
)

export type Formality = Static<typeof FormalitySchema>

export const GlossaryIdSchema = Type.String({
  ref: 'GlossaryId',
  description: 'A unique ID assigned to a glossary.',
  examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
})

export type GlossaryId = Static<typeof GlossaryIdSchema>

export const GlossaryNameSchema = Type.String({
  ref: 'GlossaryName',
  description: 'Name associated with the glossary.',
})

export type GlossaryName = Static<typeof GlossaryNameSchema>

export const SpokenTermsIdSchema = Type.String({
  ref: 'SpokenTermsId',
  format: 'uuid',
  description: '(beta) The ID of a Spoken Terms collection used to inform transcription.',
  examples: ['7c4f1080-cfe2-41d4-8269-0e6ec15a0354'],
})

export type SpokenTermsId = Static<typeof SpokenTermsIdSchema>

export const ModelTypeSchema = Type.Union(
  [
    Type.Literal('quality_optimized'),
    Type.Literal('prefer_quality_optimized'),
    Type.Literal('latency_optimized'),
  ],
  { ref: 'ModelType', description: 'Specifies which DeepL model should be used for translation.' },
)

export type ModelType = Static<typeof ModelTypeSchema>

export const MonolingualGlossarySchema = Type.Object(
  {
    glossary_id: Type.Optional(GlossaryIdSchema),
    name: Type.Optional(Type.String({ description: 'Name associated with the glossary.' })),
    ready: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the newly created glossary can already be used in `translate` requests.\nIf the created glossary is not yet ready, you have to wait and check the `ready` status\nof the glossary before using it in a `translate` request.',
      }),
    ),
    source_lang: Type.Optional(GlossarySourceLanguageSchema),
    target_lang: Type.Optional(GlossaryTargetLanguageSchema),
    creation_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The creation time of the glossary in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
      }),
    ),
    entry_count: Type.Optional(
      Type.Integer({ description: 'The number of entries in the glossary.' }),
    ),
  },
  {
    ref: 'MonolingualGlossary',
    examples: [
      {
        glossary_id: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
        ready: true,
        name: 'My Glossary',
        source_lang: 'en',
        target_lang: 'de',
        creation_time: '2021-08-03T14:16:18.329Z',
        entry_count: 1,
      },
    ],
  },
)

export type MonolingualGlossary = Static<typeof MonolingualGlossarySchema>

export const MultilingualGlossarySchema = Type.Object(
  {
    glossary_id: Type.Optional(GlossaryIdSchema),
    name: Type.Optional(GlossaryNameSchema),
    dictionaries: Type.Optional(
      Type.Array(GlossaryDictionarySchema, {
        description:
          'List of dictionaries contained in this glossary.\nEach dictionary contains a source and target language, as well as pairs of source and target entries.',
      }),
    ),
    creation_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The creation time of the glossary in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
      }),
    ),
  },
  {
    ref: 'MultilingualGlossary',
    examples: [
      {
        glossary_id: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
        name: 'My Glossary',
        dictionaries: [{ source_lang: 'en', target_lang: 'de', entry_count: 1 }],
        creation_time: '2021-08-03T14:16:18.329Z',
      },
    ],
  },
)

export type MultilingualGlossary = Static<typeof MultilingualGlossarySchema>

export const MultilingualGlossaryEntriesSchema = Type.Object(
  {
    source_lang: Type.Optional(GlossarySourceLanguageSchema),
    target_lang: Type.Optional(MultilingualGlossaryTargetLanguageSchema),
    entries: Type.Optional(GlossaryEntriesSchema),
    entries_format: Type.Optional(GlossaryEntriesFormatSchema),
  },
  { ref: 'MultilingualGlossaryEntries' },
)

export type MultilingualGlossaryEntries = Static<typeof MultilingualGlossaryEntriesSchema>

export const MultilingualGlossaryEntriesInformationSchema = Type.Object(
  {
    source_lang: Type.Optional(GlossarySourceLanguageSchema),
    target_lang: Type.Optional(MultilingualGlossaryTargetLanguageSchema),
    entry_count: Type.Optional(GlossaryEntryCountSchema),
  },
  { ref: 'MultilingualGlossaryEntriesInformation' },
)

export type MultilingualGlossaryEntriesInformation = Static<
  typeof MultilingualGlossaryEntriesInformationSchema
>

export const MultilingualGlossaryEntriesResponseSchema = Type.Object(
  { dictionaries: Type.Optional(Type.Array(MultilingualGlossaryEntriesInformationSchema)) },
  { ref: 'MultilingualGlossaryEntriesResponse' },
)

export type MultilingualGlossaryEntriesResponse = Static<
  typeof MultilingualGlossaryEntriesResponseSchema
>

export const OutlineDetectionOptionSchema = Type.Optional(
  Type.Boolean({
    ref: 'OutlineDetectionOption',
    description:
      'Disable the automatic detection of XML structure by setting the `outline_detection` parameter\nto `false` and selecting the tags that should be considered structure tags. This will split sentences\nusing the `splitting_tags` parameter.',
    default: true,
  }),
)

export type OutlineDetectionOption = Static<typeof OutlineDetectionOptionSchema>

export const OutlineDetectionOptionStrSchema = Type.Optional(
  Type.Union([Type.Literal('0'), Type.Literal('1')], {
    ref: 'OutlineDetectionOptionStr',
    description:
      'Disable the automatic detection of XML structure by setting the `outline_detection` parameter\nto `false` and selecting the tags that should be considered structure tags. This will split sentences\nusing the `splitting_tags` parameter.',
    default: '1',
  }),
)

export type OutlineDetectionOptionStr = Static<typeof OutlineDetectionOptionStrSchema>

export const PatchMultilingualGlossaryParametersSchema = Type.Object(
  {
    name: Type.Optional(GlossaryIdSchema),
    dictionaries: Type.Optional(
      Type.Array(GlossaryDictionarySchema, {
        description:
          'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
      }),
    ),
  },
  { ref: 'PatchMultilingualGlossaryParameters' },
)

export type PatchMultilingualGlossaryParameters = Static<
  typeof PatchMultilingualGlossaryParametersSchema
>

export const SpokenTermsListInputSchema = Type.Object(
  {
    lang: Type.String({
      description: 'Language code (ISO 639-1) for this term list.',
      examples: ['en'],
    }),
    entries: Type.String({
      maxLength: 300,
      description:
        'Newline-separated list of terms, one term per line. Maximum 300 characters total.\n\nTerms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within a list are not allowed (comparison is case-sensitive).\n',
      examples: ['DeepL\nAPI\nwebhook'],
    }),
  },
  { ref: 'SpokenTermsListInput' },
)

export type SpokenTermsListInput = Static<typeof SpokenTermsListInputSchema>

export const CreateSpokenTermsParametersSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 1024,
      description: 'Name for the Spoken Terms collection.',
      examples: ['Technical Terms'],
    }),
    term_lists: Type.Array(SpokenTermsListInputSchema, {
      description: 'Array of term lists, one per language.',
    }),
  },
  { ref: 'CreateSpokenTermsParameters' },
)

export type CreateSpokenTermsParameters = Static<typeof CreateSpokenTermsParametersSchema>

export const PatchSpokenTermsParametersSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'New name for the Spoken Terms collection.',
        examples: ['Updated Technical Terms'],
      }),
    ),
    term_lists: Type.Optional(
      Type.Array(SpokenTermsListInputSchema, {
        description: 'Term lists to merge with existing lists.',
      }),
    ),
  },
  { ref: 'PatchSpokenTermsParameters' },
)

export type PatchSpokenTermsParameters = Static<typeof PatchSpokenTermsParametersSchema>

export const PutSpokenTermsListParametersSchema = Type.Object(
  {
    lang: Type.String({
      description: 'Language code (ISO 639-1) for this term list.',
      examples: ['en'],
    }),
    entries: Type.String({
      maxLength: 300,
      description:
        'Newline-separated list of terms, one term per line. Maximum 300 characters total.\n\nTerms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within a list are not allowed (comparison is case-sensitive).\n',
      examples: ['DeepL\nAPI\nwebhook\nintegration'],
    }),
  },
  { ref: 'PutSpokenTermsListParameters' },
)

export type PutSpokenTermsListParameters = Static<typeof PutSpokenTermsListParametersSchema>

export const SpokenTermsListSchema = Type.Object(
  {
    lang: Type.Optional(
      Type.String({ description: 'Language code (ISO 639-1).', examples: ['en'] }),
    ),
    entry_count: Type.Optional(
      Type.Integer({ description: 'Number of terms in this list.', examples: [3] }),
    ),
  },
  { ref: 'SpokenTermsList' },
)

export type SpokenTermsList = Static<typeof SpokenTermsListSchema>

export const SpokenTermsSchema = Type.Object(
  {
    spoken_terms_id: Type.Optional(
      Type.String({
        description: 'A unique ID assigned to the Spoken Terms collection.',
        examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name of the Spoken Terms collection.',
        examples: ['Technical Terms'],
      }),
    ),
    term_lists: Type.Optional(
      Type.Array(SpokenTermsListSchema, {
        description: 'List of term lists contained in this collection.',
      }),
    ),
    creation_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The creation time of the Spoken Terms collection in ISO 8601-1:2019 format (e.g.: `2025-08-03T14:16:18.329Z`).',
        examples: ['2025-08-03T14:16:18.329Z'],
      }),
    ),
  },
  { ref: 'SpokenTerms' },
)

export type SpokenTerms = Static<typeof SpokenTermsSchema>

export const SpokenTermsEntriesSchema = Type.Object(
  {
    lang: Type.Optional(
      Type.String({ description: 'Language code (ISO 639-1).', examples: ['en'] }),
    ),
    entries: Type.Optional(
      Type.String({
        description: 'Newline-separated list of terms.',
        examples: ['DeepL\nAPI\nwebhook'],
      }),
    ),
  },
  { ref: 'SpokenTermsEntries' },
)

export type SpokenTermsEntries = Static<typeof SpokenTermsEntriesSchema>

export const PreserveFormattingOptionSchema = Type.Optional(
  Type.Boolean({
    ref: 'PreserveFormattingOption',
    description:
      'Sets whether the translation engine should respect the original formatting, even if it would usually\ncorrect some aspects.',
    default: false,
  }),
)

export type PreserveFormattingOption = Static<typeof PreserveFormattingOptionSchema>

export const PreserveFormattingOptionStrSchema = Type.Optional(
  Type.Union([Type.Literal('0'), Type.Literal('1')], {
    ref: 'PreserveFormattingOptionStr',
    description:
      'Sets whether the translation engine should respect the original formatting, even if it would usually\ncorrect some aspects.',
    default: '0',
  }),
)

export type PreserveFormattingOptionStr = Static<typeof PreserveFormattingOptionStrSchema>

export const ShowBilledCharactersSchema = Type.Boolean({
  ref: 'ShowBilledCharacters',
  description:
    'When true, the response will include the billed_characters parameter, giving the\nnumber of characters from the request that will be counted by DeepL for billing purposes.',
})

export type ShowBilledCharacters = Static<typeof ShowBilledCharactersSchema>

export const SplitSentencesOptionSchema = Type.Optional(
  Type.Union([Type.Literal('0'), Type.Literal('1'), Type.Literal('nonewlines')], {
    ref: 'SplitSentencesOption',
    description:
      'Sets whether the translation engine should first split the input into sentences.\n\nPossible values are:\n  * 0 - no splitting at all, whole input is treated as one sentence\n  * 1 (default when tag_handling is not set to html) - splits on punctuation and on newlines\n  * nonewlines (default when tag_handling=html) - splits on punctuation only, ignoring newlines',
    examples: ['1'],
    default: '1',
  }),
)

export type SplitSentencesOption = Static<typeof SplitSentencesOptionSchema>

export const SourceLanguageSchema = Type.String({
  ref: 'SourceLanguage',
  description:
    'Language of the text to be translated. If this parameter is omitted, the API will attempt to\ndetect the language of the text and translate it.\n\nFor the full list of supported source languages, see [supported languages](https://developers.deepl.com/docs/getting-started/supported-languages) or query the [`GET /v3/languages` endpoint](https://developers.deepl.com/docs/languages/using-the-languages-api).',
  examples: ['EN'],
})

export type SourceLanguage = Static<typeof SourceLanguageSchema>

export const TranslationMemoryIdSchema = Type.String({
  ref: 'TranslationMemoryId',
  format: 'uuid',
  description: 'A unique ID assigned to a translation memory.',
  examples: ['a74d88fb-ed2a-4943-a664-a4512398b994'],
})

export type TranslationMemoryId = Static<typeof TranslationMemoryIdSchema>

export const TranslationMemorySourceLanguageSchema = Type.Union(
  [
    Type.Literal('ar'),
    Type.Literal('bg'),
    Type.Literal('cs'),
    Type.Literal('da'),
    Type.Literal('de'),
    Type.Literal('el'),
    Type.Literal('en'),
    Type.Literal('es'),
    Type.Literal('et'),
    Type.Literal('fi'),
    Type.Literal('fr'),
    Type.Literal('he'),
    Type.Literal('hu'),
    Type.Literal('id'),
    Type.Literal('it'),
    Type.Literal('ja'),
    Type.Literal('ko'),
    Type.Literal('lt'),
    Type.Literal('lv'),
    Type.Literal('nb'),
    Type.Literal('nl'),
    Type.Literal('pl'),
    Type.Literal('pt'),
    Type.Literal('ro'),
    Type.Literal('ru'),
    Type.Literal('sk'),
    Type.Literal('sl'),
    Type.Literal('sv'),
    Type.Literal('th'),
    Type.Literal('tr'),
    Type.Literal('uk'),
    Type.Literal('vi'),
    Type.Literal('zh'),
  ],
  {
    ref: 'TranslationMemorySourceLanguage',
    description: 'The source language of the translation memory.',
    examples: ['en'],
  },
)

export type TranslationMemorySourceLanguage = Static<typeof TranslationMemorySourceLanguageSchema>

export const TranslationMemoryTargetLanguageSchema = Type.Union(
  [
    Type.Literal('ar'),
    Type.Literal('bg'),
    Type.Literal('cs'),
    Type.Literal('da'),
    Type.Literal('de'),
    Type.Literal('de-ch'),
    Type.Literal('de-de'),
    Type.Literal('el'),
    Type.Literal('en'),
    Type.Literal('en-gb'),
    Type.Literal('en-us'),
    Type.Literal('es'),
    Type.Literal('es-419'),
    Type.Literal('es-es'),
    Type.Literal('et'),
    Type.Literal('fi'),
    Type.Literal('fr'),
    Type.Literal('fr-ca'),
    Type.Literal('fr-fr'),
    Type.Literal('he'),
    Type.Literal('hu'),
    Type.Literal('id'),
    Type.Literal('it'),
    Type.Literal('ja'),
    Type.Literal('ko'),
    Type.Literal('lt'),
    Type.Literal('lv'),
    Type.Literal('nb'),
    Type.Literal('nl'),
    Type.Literal('pl'),
    Type.Literal('pt-br'),
    Type.Literal('pt-pt'),
    Type.Literal('ro'),
    Type.Literal('ru'),
    Type.Literal('sk'),
    Type.Literal('sl'),
    Type.Literal('sv'),
    Type.Literal('th'),
    Type.Literal('tr'),
    Type.Literal('uk'),
    Type.Literal('vi'),
    Type.Literal('zh'),
    Type.Literal('zh-hans'),
    Type.Literal('zh-hant'),
  ],
  {
    ref: 'TranslationMemoryTargetLanguage',
    description:
      "The list of target languages available in the translation memory. A translation memory's target language must be compatible with the `target_lang` specified in a translation request.",
    examples: ['es'],
  },
)

export type TranslationMemoryTargetLanguage = Static<typeof TranslationMemoryTargetLanguageSchema>

export const TranslationMemorySchema = Type.Object(
  {
    translation_memory_id: TranslationMemoryIdSchema,
    name: Type.String({
      description: 'Name associated with the translation memory.',
      examples: ['Legal'],
    }),
    source_language: TranslationMemorySourceLanguageSchema,
    target_languages: Type.Array(TranslationMemoryTargetLanguageSchema, {
      description: 'The list of target languages available in the translation memory.',
      examples: [['es', 'de']],
    }),
    segment_count: Type.Integer({
      description: 'The number of segments stored in the translation memory.',
      examples: [34],
    }),
    creation_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The creation time of the translation memory in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
        examples: ['2026-04-01T16:34:25.223Z'],
      }),
    ),
    updated_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time of the last update to the translation memory in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
        examples: ['2026-04-01T16:34:25.264Z'],
      }),
    ),
  },
  { ref: 'TranslationMemory' },
)

export type TranslationMemory = Static<typeof TranslationMemorySchema>

export const TranslationMemoryTargetSegmentSchema = Type.Object(
  {
    target_segment_id: Type.String({
      description: 'A unique ID assigned to the target segment.',
      examples: ['9b8a7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d'],
    }),
    target_language: TranslationMemoryTargetLanguageSchema,
    target_text: Type.String({
      description: 'The translated text.',
      examples: ['Dieser Vertrag unterliegt dem Recht der Bundesrepublik Deutschland.'],
    }),
    creation_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the translation was added, in the ISO 8601-1:2019 format.',
        examples: ['2026-04-01T16:34:25.223Z'],
      }),
    ),
    updated_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the translation was last changed, in the ISO 8601-1:2019 format.',
        examples: ['2026-04-01T16:34:25.223Z'],
      }),
    ),
    last_used_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time the translation was last applied to a translation request, in the ISO 8601-1:2019\nformat. Absent if it has never been used.',
        examples: ['2026-08-05T11:02:18.771Z'],
      }),
    ),
  },
  {
    ref: 'TranslationMemoryTargetSegment',
    description: 'A translation of a source segment in one target language.',
  },
)

export type TranslationMemoryTargetSegment = Static<typeof TranslationMemoryTargetSegmentSchema>

export const TranslationMemorySegmentSchema = Type.Object(
  {
    source_segment_id: Type.String({
      description: 'A unique ID assigned to the source segment.',
      examples: ['4f1c2d3e-8a9b-4c5d-9e6f-7a8b9c0d1e2f'],
    }),
    source_text: Type.String({
      description: 'The source text of the segment.',
      examples: ['This agreement is governed by the laws of Germany.'],
    }),
    creation_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the segment was added, in the ISO 8601-1:2019 format.',
        examples: ['2026-04-01T16:34:25.223Z'],
      }),
    ),
    updated_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the segment was last changed, in the ISO 8601-1:2019 format.',
        examples: ['2026-04-01T16:34:25.223Z'],
      }),
    ),
    last_used_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time the segment was last applied to a translation, in the ISO 8601-1:2019 format. Absent\nif the segment has never been used.',
        examples: ['2026-08-05T11:02:18.771Z'],
      }),
    ),
    targets: Type.Array(TranslationMemoryTargetSegmentSchema, {
      description: 'The translations of this source segment, one per target language.',
    }),
  },
  {
    ref: 'TranslationMemorySegment',
    description: 'A source segment stored in a translation memory, with its translations.',
  },
)

export type TranslationMemorySegment = Static<typeof TranslationMemorySegmentSchema>

export const CreateTranslationMemoryExportSchema = Type.Object(
  {
    job_id: Type.String({
      format: 'uuid',
      description: "The identifier of the export job. Use it to poll the job's status.",
      examples: ['7c2e5a91-3b8d-4f16-8e0a-6d4c2b7f9a13'],
    }),
    parameters: Type.Object({ translation_memory_id: Type.Optional(TranslationMemoryIdSchema) }),
  },
  {
    ref: 'CreateTranslationMemoryExport',
    description: 'A reference to a translation memory export job.',
  },
)

export type CreateTranslationMemoryExport = Static<typeof CreateTranslationMemoryExportSchema>

export const TranslationMemoryJobResultSchema = Type.Object(
  {
    status: Type.Union(
      [
        Type.Literal('awaiting_input'),
        Type.Literal('processing'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('expired'),
      ],
      {
        description:
          "The job's current state:\n * `awaiting_input` - the job exists but the file has not been uploaded yet (import only)\n * `processing` - the file was received and is being processed\n * `completed` - the job finished successfully\n * `failed` - the job did not finish; see `error`\n * `expired` - the job is too old to act on; create a new one",
        examples: ['completed'],
      },
    ),
    status_metadata: Type.Optional(
      Type.Object(
        {
          required_action: Type.Optional(
            Type.String({
              description: 'What the job is waiting for.',
              examples: ['Waiting for upload'],
            }),
          ),
        },
        {
          description:
            'Extra context for states that need you to act. Present only when there is something to do.',
        },
      ),
    ),
    download_url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'A short-lived URL to download the exported TMX file from. Present on completed export jobs\nonly. Download the file rather than storing this URL.',
        examples: ['https://assets.deepl.com/download/7c2e5a91-3b8d-4f16-8e0a-6d4c2b7f9a13'],
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time `download_url` stops working, in the ISO 8601-1:2019 format. Present on completed\nexport jobs only.',
        examples: ['2026-08-06T16:05:02.771Z'],
      }),
    ),
    error: Type.Optional(
      Type.Object(
        {
          message: Type.Optional(
            Type.String({
              description: 'A description of the failure.',
              examples: ['The uploaded file is not valid TMX.'],
            }),
          ),
        },
        { description: 'Why the job failed. Present only when `status` is `failed`.' },
      ),
    ),
    translation_memory_id: Type.Optional(TranslationMemoryIdSchema),
    skipped_segment_count: Type.Optional(
      Type.Integer({
        description:
          'How many segments in the uploaded file were not imported, for example because they were\nmalformed or duplicated an existing segment. Present on completed import jobs only. A non-zero\nvalue does not mean the import failed.',
        examples: [12],
      }),
    ),
  },
  {
    ref: 'TranslationMemoryJobResult',
    description: 'The status of a translation memory job and, once it finishes, its output.',
  },
)

export type TranslationMemoryJobResult = Static<typeof TranslationMemoryJobResultSchema>

export const TranslationMemoryJobSchema = Type.Object(
  {
    job_id: Type.String({
      format: 'uuid',
      description: 'The identifier of the job.',
      examples: ['0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40'],
    }),
    product: Type.String({
      description: 'The DeepL product the job belongs to. Always `translation_memory`.',
      examples: ['translation_memory'],
    }),
    operation: Type.Union([Type.Literal('import'), Type.Literal('export')], {
      description: 'Which kind of job this is.',
      examples: ['import'],
    }),
    creation_time: Type.String({
      format: 'date-time',
      description: 'The time the job was created, in the ISO 8601-1:2019 format.',
      examples: ['2026-08-06T15:04:25.223Z'],
    }),
    updated_time: Type.String({
      format: 'date-time',
      description: 'The time the job last changed state, in the ISO 8601-1:2019 format.',
      examples: ['2026-08-06T15:06:11.418Z'],
    }),
    source_file: Type.Optional(
      Type.Object(
        {
          content_type: Type.Optional(
            Type.String({
              description: 'The MIME type declared for the uploaded file.',
              examples: ['application/xml'],
            }),
          ),
          content_length: Type.Optional(
            Type.Integer({
              description: 'The size in bytes declared for the uploaded file.',
              examples: [1024],
            }),
          ),
        },
        {
          description:
            'The file declared when the import job was created. Omitted for export jobs.',
        },
      ),
    ),
    parameters: Type.Object(
      {
        translation_memory_id: Type.Optional(TranslationMemoryIdSchema),
        display_name: Type.Optional(
          Type.String({
            description: 'The name given to the translation memory the import creates.',
            examples: ['Legal'],
          }),
        ),
      },
      {
        description:
          'The parameters the job was created with. Import jobs report `display_name`; export jobs report\n`translation_memory_id`.',
      },
    ),
    results: Type.Array(TranslationMemoryJobResultSchema, {
      description:
        "The job's outcome. This array always holds exactly one entry. It is an array so that jobs\nproducing multiple outputs can be represented without a breaking change.",
    }),
  },
  {
    ref: 'TranslationMemoryJob',
    description:
      "The state of a translation memory import or export job. Fields that do not apply to the job's\n`operation` are omitted.",
  },
)

export type TranslationMemoryJob = Static<typeof TranslationMemoryJobSchema>

export const TranslationMemoryThresholdSchema = Type.Optional(
  Type.Integer({
    ref: 'TranslationMemoryThreshold',
    minimum: 0,
    maximum: 100,
    description:
      'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
    examples: [75],
    default: 75,
  }),
)

export type TranslationMemoryThreshold = Static<typeof TranslationMemoryThresholdSchema>

export const TagHandlingOptionSchema = Type.Union([Type.Literal('xml'), Type.Literal('html')], {
  ref: 'TagHandlingOption',
  description:
    'Sets which kind of tags should be handled. Options currently available:\n * `xml`\n * `html`',
  examples: ['html'],
})

export type TagHandlingOption = Static<typeof TagHandlingOptionSchema>

export const TagHandlingVersionOptionSchema = Type.Union([Type.Literal('v2'), Type.Literal('v1')], {
  ref: 'TagHandlingVersionOption',
  description:
    'Sets which version of the tag handling algorithm should be used. Options currently available:\n* `v1`: Traditional algorithm (will become deprecated in the future).\n* `v2`: Improved algorithm released in October 2025. This is the default.\n\nThe `tag_handling_version` field in the response shows which version was applied.',
})

export type TagHandlingVersionOption = Static<typeof TagHandlingVersionOptionSchema>

export const TagCommaSeparatedListSchema = Type.String({
  ref: 'TagCommaSeparatedList',
  description: 'Comma-separated list of XML tags.',
  examples: ['a,p,span'],
})

export type TagCommaSeparatedList = Static<typeof TagCommaSeparatedListSchema>

export const NonSplittingTagCommaSeparatedListSchema = TagCommaSeparatedListSchema

export type NonSplittingTagCommaSeparatedList = Static<
  typeof NonSplittingTagCommaSeparatedListSchema
>

export const TagListSchema = Type.Array(Type.String(), {
  ref: 'TagList',
  description: 'List of XML tags.',
  examples: [['a', 'p', 'span']],
})

export type TagList = Static<typeof TagListSchema>

export const NonSplittingTagListSchema = TagListSchema

export type NonSplittingTagList = Static<typeof NonSplittingTagListSchema>

export const SplittingTagCommaSeparatedListSchema = TagCommaSeparatedListSchema

export type SplittingTagCommaSeparatedList = Static<typeof SplittingTagCommaSeparatedListSchema>

export const SplittingTagListSchema = TagListSchema

export type SplittingTagList = Static<typeof SplittingTagListSchema>

export const IgnoreTagCommaSeparatedListSchema = TagCommaSeparatedListSchema

export type IgnoreTagCommaSeparatedList = Static<typeof IgnoreTagCommaSeparatedListSchema>

export const IgnoreTagListSchema = TagListSchema

export type IgnoreTagList = Static<typeof IgnoreTagListSchema>

export const TargetLanguageSchema = Type.String({
  ref: 'TargetLanguage',
  description:
    'The language into which the text should be translated.\n\nFor the full list of supported target languages, see [supported languages](https://developers.deepl.com/docs/getting-started/supported-languages) or query the [`GET /v3/languages` endpoint](https://developers.deepl.com/docs/languages/using-the-languages-api).',
  examples: ['DE'],
})

export type TargetLanguage = Static<typeof TargetLanguageSchema>

export const TargetLanguageWriteSchema = Type.Union(
  [
    Type.Literal('de'),
    Type.Literal('en'),
    Type.Literal('en-GB'),
    Type.Literal('en-US'),
    Type.Literal('es'),
    Type.Literal('fr'),
    Type.Literal('it'),
    Type.Literal('ja'),
    Type.Literal('ko'),
    Type.Literal('pt'),
    Type.Literal('pt-BR'),
    Type.Literal('pt-PT'),
    Type.Literal('zh'),
    Type.Literal('zh-Hans'),
  ],
  {
    ref: 'TargetLanguageWrite',
    description: 'The language for the text improvement.',
    examples: ['de'],
  },
)

export type TargetLanguageWrite = Static<typeof TargetLanguageWriteSchema>

export const UsageResponseSchema = Type.Object(
  {
    character_count: Type.Optional(
      Type.Integer({
        description: 'Characters translated so far in the current billing period.',
        examples: [180118],
      }),
    ),
    character_limit: Type.Optional(
      Type.Integer({
        description:
          'Current maximum number of characters that can be translated per billing period. If cost control is set, the cost control limit will be returned in this field.',
        examples: [1250000],
      }),
    ),
    document_count: Type.Optional(
      Type.Integer({
        description:
          'Documents translated so far in the current billing period. Only present for accounts with a document limit.',
      }),
    ),
    document_limit: Type.Optional(
      Type.Integer({
        description:
          'Current maximum number of documents that can be translated per billing period. Only present for accounts with a document limit.',
      }),
    ),
    team_document_count: Type.Optional(
      Type.Integer({
        description:
          'Documents translated by all users in the team so far in the current billing period. Only present for accounts with a team document limit.',
      }),
    ),
    team_document_limit: Type.Optional(
      Type.Integer({
        description:
          'Current maximum number of documents that can be translated by the team per billing period. Only present for accounts with a team document limit.',
      }),
    ),
    products: Type.Optional(
      Type.Array(
        Type.Object({
          product_type: Type.Optional(
            Type.String({
              description: "The type of product (e.g., 'write', 'translate').",
              examples: ['write'],
            }),
          ),
          billing_unit: Type.Optional(
            Type.Union([Type.Literal('characters'), Type.Literal('minutes')], {
              description: 'The billing unit for this product type.',
              examples: ['characters'],
            }),
          ),
          api_key_unit_count: Type.Optional(
            Type.Integer({
              description: 'Units used for this product by this API key in the current period.',
              examples: [0],
            }),
          ),
          account_unit_count: Type.Optional(
            Type.Integer({
              description: 'Total units used for this product in the current period.',
              examples: [5643],
            }),
          ),
          api_key_character_count: Type.Optional(
            Type.Integer({
              description:
                'Use api_key_unit_count instead. Characters used for this product by this API key in the current period."',
              examples: [0],
              deprecated: true,
            }),
          ),
          character_count: Type.Optional(
            Type.Integer({
              description:
                'Use account_unit_count instead. Total characters used for this product in the current period."',
              examples: [5643],
              deprecated: true,
            }),
          ),
        }),
        { description: 'Only present for API Pro users. Per-product usage details.' },
      ),
    ),
    api_key_character_count: Type.Optional(
      Type.Integer({
        description:
          'Only present for API Pro users. Total characters used by this API key in the current period.',
        examples: [636],
      }),
    ),
    api_key_character_limit: Type.Optional(
      Type.Integer({
        description:
          'Only present for API Pro users. Character limit for this API key in the current period.',
        examples: [1000000000000],
      }),
    ),
    speech_to_text_milliseconds_count: Type.Optional(
      Type.Integer({
        description: 'Deprecated. Always returns 0. Use speech_to_text_minutes_count instead.',
        examples: [0],
        deprecated: true,
      }),
    ),
    speech_to_text_milliseconds_limit: Type.Optional(
      Type.Integer({
        description: 'Deprecated. Always returns 0. Use speech_to_text_minutes_limit instead.',
        examples: [0],
        deprecated: true,
      }),
    ),
    speech_to_text_minutes_count: Type.Optional(
      Type.Integer({
        description:
          'Only present for API Pro users. Minutes of speech-to-text used in the current period. Milliseconds are rounded up to the nearest minute.',
        examples: [30],
      }),
    ),
    speech_to_text_minutes_limit: Type.Optional(
      Type.Integer({
        description:
          'Only present for API Pro users. Maximum minutes of speech-to-text that can be used in the current billing period.',
        examples: [600],
      }),
    ),
    speech_to_speech_minutes_count: Type.Optional(
      Type.Integer({
        description:
          'Only present for API Pro users. Minutes of speech-to-speech used in the current period. Milliseconds are rounded up to the nearest minute.',
        examples: [12],
      }),
    ),
    speech_to_speech_minutes_limit: Type.Optional(
      Type.Integer({
        description:
          'Only present for API Pro users. Maximum minutes of speech-to-speech that can be used in the current billing period.',
        examples: [600],
      }),
    ),
    start_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Only present for API Pro users. Start time of the current billing period (ISO 8601).',
        examples: ['2025-05-13T09:18:42Z'],
      }),
    ),
    end_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Only present for API Pro users. End time of the current billing period (ISO 8601).',
        examples: ['2025-06-13T09:18:42Z'],
      }),
    ),
  },
  { ref: 'UsageResponse' },
)

export type UsageResponse = Static<typeof UsageResponseSchema>

export const VoiceFormalitySchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('default'),
      Type.Literal('formal'),
      Type.Literal('more'),
      Type.Literal('informal'),
      Type.Literal('less'),
    ],
    {
      ref: 'VoiceFormality',
      description:
        'Sets whether the translated text should lean towards formal or informal language.\nPossible options are:\n  * `default` - use the default formality for the target language\n  * `formal`/`more` - for a more formal language\n  * `informal`/`less` - for a more informal language',
      examples: ['formal'],
      default: 'default',
    },
  ),
)

export type VoiceFormality = Static<typeof VoiceFormalitySchema>

export const VoiceMessageFormatSchema = Type.Optional(
  Type.Union([Type.Literal('json'), Type.Literal('msgpack')], {
    ref: 'VoiceMessageFormat',
    description:
      'Message encoding format for WebSocket communication. Determines how messages are serialized and transmitted.\nUsing `json`,  messages are JSON-encoded and sent as TEXT WebSocket frames. All binary fields (such as audio data) are base64-encoded strings.\nUsing `msgpack`, messages are MessagePack-encoded and sent as BINARY WebSocket frames. All binary fields (such as audio data) contain raw binary data.\n\nFor more details, see [Message Encoding](/docs/voice/message-encoding).',
    examples: ['json'],
    default: 'json',
  }),
)

export type VoiceMessageFormat = Static<typeof VoiceMessageFormatSchema>

export const VoiceTargetMediaVoiceSchema = Type.Union(
  [Type.Literal('male'), Type.Literal('female'), Type.Literal('match')],
  {
    ref: 'VoiceTargetMediaVoice',
    description:
      "Target audio voice selection for synthesized speech. The default voice is language dependent.\nUse `match` for speaker match, which produces translated speech with a voice close to the speaker's voice. Speaker match is only available for target languages whose translated speech is provided by DeepL, not for languages provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\nRequesting `match` for a target language that does not support it is not an error: the session is created and that language's translated speech uses a preset voice instead.\n",
    examples: ['female'],
  },
)

export type VoiceTargetMediaVoice = Static<typeof VoiceTargetMediaVoiceSchema>

export const VoiceSourceMediaContentTypeSchema = Type.Union(
  [
    Type.Literal('audio/auto'),
    Type.Literal('audio/flac'),
    Type.Literal('audio/mpeg'),
    Type.Literal('audio/ogg'),
    Type.Literal('audio/webm'),
    Type.Literal('audio/x-matroska'),
    Type.Literal('audio/ogg;codecs=flac'),
    Type.Literal('audio/ogg;codecs=opus'),
    Type.Literal('audio/pcm;encoding=alaw;rate=8000'),
    Type.Literal('audio/pcm;encoding=ulaw;rate=8000'),
    Type.Literal('audio/pcm;encoding=s16le;rate=8000'),
    Type.Literal('audio/pcm;encoding=s16le;rate=16000'),
    Type.Literal('audio/pcm;encoding=s16le;rate=44100'),
    Type.Literal('audio/pcm;encoding=s16le;rate=48000'),
    Type.Literal('audio/webm;codecs=opus'),
    Type.Literal('audio/x-matroska;codecs=aac'),
    Type.Literal('audio/x-matroska;codecs=flac'),
    Type.Literal('audio/x-matroska;codecs=mp3'),
    Type.Literal('audio/x-matroska;codecs=opus'),
  ],
  {
    ref: 'VoiceSourceMediaContentType',
    description:
      ' The audio format for streaming, which specifies container, codec, and encoding parameters. See the table below for supported formats. If `audio/auto` is specified, the server will auto-detect the container and codec for all supported combinations, except PCM. That requires explicit encoding parameters. All formats need to be single channel audio.\n \n | Content Type                          | Container                                         | Codec                                     |\n | :------------------------------------ | :------------------------------------------------ | :---------------------------------------- |\n | `audio/auto`                          | Auto-detect: FLAC / Matroska / MPEG / Ogg / WebM  | Auto-detect AAC / FLAC / MP3 / OPUS       |\n | `audio/flac`                          | FLAC (flac)                                       | FLAC                                      |\n | `audio/mpeg`                          | MPEG (mp3/m4a)                                    | MP3                                       |\n | `audio/ogg`                           | Ogg (ogg/oga)                                     | Auto-detect FLAC / OPUS                   |\n | `audio/webm`                          | WebM (webm)                                       | OPUS                                      |\n | `audio/x-matroska`                    | Matroska (mkv/mka)                                | Auto-detect: AAC / FLAC / MP3 / OPUS      |\n | `audio/ogg;codecs=flac`               | Ogg (ogg/oga)                                     | FLAC                                      |\n | `audio/ogg;codecs=opus`               | Ogg (ogg/oga)                                     | OPUS                                      |\n | `audio/pcm;encoding=alaw;rate=8000`   | -                                                 | PCM A-Law 8000 Hz (G.711)                 |\n | `audio/pcm;encoding=ulaw;rate=8000`   | -                                                 | PCM µ-Law 8000 Hz (G.711)                 |\n | `audio/pcm;encoding=s16le;rate=8000`  | -                                                 | PCM signed 16-bit little-endian 8000 Hz   |\n | `audio/pcm;encoding=s16le;rate=16000` | -                                                 | PCM signed 16-bit little-endian 16000 Hz  |\n | `audio/pcm;encoding=s16le;rate=44100` | -                                                 | PCM signed 16-bit little-endian 44100 Hz  |\n | `audio/pcm;encoding=s16le;rate=48000` | -                                                 | PCM signed 16-bit little-endian 48000 Hz  |\n | `audio/webm;codecs=opus`              | WebM (webm)                                       | OPUS                                      |\n | `audio/x-matroska;codecs=aac`         | Matroska (mkv/mka)                                | AAC                                       |\n | `audio/x-matroska;codecs=flac`        | Matroska (mkv/mka)                                | FLAC                                      |\n | `audio/x-matroska;codecs=mp3`         | Matroska (mkv/mka)                                | MP3                                       |\n | `audio/x-matroska;codecs=opus`        | Matroska (mkv/mka)                                | OPUS                                      |\n \n\nWe recommend the following bitrates as good tradeoff between quality and bandwidth:\n - AAC: 96 kbps\n - FLAC: 256 kbps  (16000 Hz)\n - MP3: 128 kbps\n - OPUS: 32 kbps (recommendation for low bandwidth scenarios)\n - PCM: 256 kbps (16000 Hz, default recommendation)\n ',
    examples: ['audio/ogg;codecs=opus'],
  },
)

export type VoiceSourceMediaContentType = Static<typeof VoiceSourceMediaContentTypeSchema>

export const VoiceSourceLanguageSchema = Type.Union(
  [
    Type.Literal('ar'),
    Type.Literal('bg'),
    Type.Literal('bn'),
    Type.Literal('ca'),
    Type.Literal('cs'),
    Type.Literal('da'),
    Type.Literal('de'),
    Type.Literal('el'),
    Type.Literal('en'),
    Type.Literal('es'),
    Type.Literal('et'),
    Type.Literal('fi'),
    Type.Literal('fr'),
    Type.Literal('ga'),
    Type.Literal('gl'),
    Type.Literal('he'),
    Type.Literal('hi'),
    Type.Literal('hr'),
    Type.Literal('hu'),
    Type.Literal('id'),
    Type.Literal('it'),
    Type.Literal('ja'),
    Type.Literal('ko'),
    Type.Literal('lt'),
    Type.Literal('lv'),
    Type.Literal('ms'),
    Type.Literal('mt'),
    Type.Literal('nb'),
    Type.Literal('nl'),
    Type.Literal('pl'),
    Type.Literal('pt'),
    Type.Literal('ro'),
    Type.Literal('ru'),
    Type.Literal('sk'),
    Type.Literal('sl'),
    Type.Literal('sv'),
    Type.Literal('ta'),
    Type.Literal('th'),
    Type.Literal('tl'),
    Type.Literal('tr'),
    Type.Literal('uk'),
    Type.Literal('vi'),
    Type.Literal('zh'),
  ],
  {
    ref: 'VoiceSourceLanguage',
    description:
      'The source language of the audio stream. It can be left empty or must be one of the supported Voice API source languages and comply with IETF BCP 47 language tags.\nNote: Some source transcription languages are provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
    examples: ['en'],
  },
)

export type VoiceSourceLanguage = Static<typeof VoiceSourceLanguageSchema>

export const VoiceSourceLanguageModeSchema = Type.Optional(
  Type.Union([Type.Literal('auto'), Type.Literal('fixed')], {
    ref: 'VoiceSourceLanguageMode',
    description:
      'Controls how the source_language value is used.\n- `auto`: Treats source language as a hint; server can override\n- `fixed`: Treats source language as mandatory; server must use this language',
    examples: ['fixed'],
    default: 'auto',
  }),
)

export type VoiceSourceLanguageMode = Static<typeof VoiceSourceLanguageModeSchema>

export const VoiceTargetLanguagesSchema = Type.Optional(
  Type.Array(
    Type.Union([
      Type.Literal('ar'),
      Type.Literal('bg'),
      Type.Literal('bn'),
      Type.Literal('ca'),
      Type.Literal('cs'),
      Type.Literal('da'),
      Type.Literal('de'),
      Type.Literal('el'),
      Type.Literal('en'),
      Type.Literal('en-GB'),
      Type.Literal('en-US'),
      Type.Literal('es'),
      Type.Literal('es-419'),
      Type.Literal('et'),
      Type.Literal('fi'),
      Type.Literal('fr'),
      Type.Literal('fr-CA'),
      Type.Literal('fr-FR'),
      Type.Literal('ga'),
      Type.Literal('gl'),
      Type.Literal('he'),
      Type.Literal('hi'),
      Type.Literal('hr'),
      Type.Literal('hu'),
      Type.Literal('id'),
      Type.Literal('it'),
      Type.Literal('ja'),
      Type.Literal('ko'),
      Type.Literal('lt'),
      Type.Literal('lv'),
      Type.Literal('ms'),
      Type.Literal('mt'),
      Type.Literal('nb'),
      Type.Literal('nl'),
      Type.Literal('pl'),
      Type.Literal('pt'),
      Type.Literal('pt-BR'),
      Type.Literal('pt-PT'),
      Type.Literal('ro'),
      Type.Literal('ru'),
      Type.Literal('sk'),
      Type.Literal('sl'),
      Type.Literal('sv'),
      Type.Literal('ta'),
      Type.Literal('th'),
      Type.Literal('tl'),
      Type.Literal('tr'),
      Type.Literal('uk'),
      Type.Literal('vi'),
      Type.Literal('zh'),
      Type.Literal('zh-HANS'),
      Type.Literal('zh-HANT'),
    ]),
    {
      ref: 'VoiceTargetLanguages',
      maxItems: 5,
      description:
        'List of target languages for translation. The stream will emit translations for each language. Language identifiers must comply with IETF BCP 47. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
      examples: [['de', 'fr', 'es']],
      default: [],
    },
  ),
)

export type VoiceTargetLanguages = Static<typeof VoiceTargetLanguagesSchema>

export const VoiceTargetMediaLanguagesSchema = Type.Optional(
  Type.Array(
    Type.Union([
      Type.Literal('ar'),
      Type.Literal('bg'),
      Type.Literal('ca'),
      Type.Literal('cs'),
      Type.Literal('da'),
      Type.Literal('de'),
      Type.Literal('el'),
      Type.Literal('en'),
      Type.Literal('en-GB'),
      Type.Literal('en-US'),
      Type.Literal('es'),
      Type.Literal('es-419'),
      Type.Literal('fi'),
      Type.Literal('fr'),
      Type.Literal('fr-CA'),
      Type.Literal('fr-FR'),
      Type.Literal('gl'),
      Type.Literal('he'),
      Type.Literal('hi'),
      Type.Literal('hr'),
      Type.Literal('hu'),
      Type.Literal('id'),
      Type.Literal('it'),
      Type.Literal('ja'),
      Type.Literal('ko'),
      Type.Literal('ms'),
      Type.Literal('nb'),
      Type.Literal('nl'),
      Type.Literal('pl'),
      Type.Literal('pt'),
      Type.Literal('pt-BR'),
      Type.Literal('pt-PT'),
      Type.Literal('ro'),
      Type.Literal('ru'),
      Type.Literal('sk'),
      Type.Literal('sl'),
      Type.Literal('sv'),
      Type.Literal('ta'),
      Type.Literal('th'),
      Type.Literal('tl'),
      Type.Literal('tr'),
      Type.Literal('uk'),
      Type.Literal('vi'),
      Type.Literal('zh'),
      Type.Literal('zh-HANS'),
      Type.Literal('zh-HANT'),
    ]),
    {
      ref: 'VoiceTargetMediaLanguages',
      maxItems: 1,
      description:
        'List of target languages for which to generate synthesized audio. Languages specified here will automatically be added to target_languages if not already present, ensuring you receive both text translation and audio synthesis for these languages. If omitted, only text transcription and translation will be provided (no audio synthesis). Language identifiers must comply with IETF BCP 47.\nNote: Some translated audio languages are provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
      examples: [['de']],
      default: [],
    },
  ),
)

export type VoiceTargetMediaLanguages = Static<typeof VoiceTargetMediaLanguagesSchema>

export const VoiceTargetMediaContentTypeSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('audio/flac'),
      Type.Literal('video/mp2t;codecs=aac'),
      Type.Literal('video/mp2t;codecs=opus'),
      Type.Literal('audio/ogg'),
      Type.Literal('audio/ogg;codecs=flac'),
      Type.Literal('audio/ogg;codecs=opus'),
      Type.Literal('audio/opus'),
      Type.Literal('audio/pcm;encoding=alaw;rate=8000'),
      Type.Literal('audio/pcm;encoding=ulaw;rate=8000'),
      Type.Literal('audio/pcm;encoding=s16le;rate=16000'),
      Type.Literal('audio/pcm;encoding=s16le;rate=24000'),
      Type.Literal('audio/webm'),
      Type.Literal('audio/webm;codecs=opus'),
      Type.Literal('audio/x-matroska;codecs=aac'),
      Type.Literal('audio/x-matroska;codecs=flac'),
      Type.Literal('audio/x-matroska;codecs=opus'),
    ],
    {
      ref: 'VoiceTargetMediaContentType',
      description:
        ' The audio format for synthesized target media streaming.\n Specifies container, codec, and encoding parameters for the audio returned in target_media_chunk messages.\n If not specified, defaults to audio/webm;codecs=opus.\n Only applies when target_media_languages is specified.\n \n | Content Type | Container | Codec |\n | :--- | :--- | :--- |\n | `audio/flac` | FLAC (flac) | FLAC 24000 Hz |\n | `video/mp2t;codecs=aac` | MPEG Transport Stream (Audio only) | AAC 70 kbit/s |\n | `video/mp2t;codecs=opus` | MPEG Transport Stream (Audio only) | OPUS 32 kbit/s |\n | `audio/ogg` | Ogg (ogg/oga) | OPUS 32 kbit/s |\n | `audio/ogg;codecs=flac` | Ogg (ogg/oga) | FLAC 24000 Hz |\n | `audio/ogg;codecs=opus` | Ogg (ogg/oga) | OPUS 32 kbit/s |\n | `audio/opus` | - | OPUS 32 kbit/s |\n | `audio/pcm;encoding=alaw;rate=8000` | - | PCM A-Law 8000 Hz (G.711) |\n | `audio/pcm;encoding=ulaw;rate=8000` | - | PCM µ-Law 8000 Hz (G.711) |\n | `audio/pcm;encoding=s16le;rate=16000` | - | PCM signed 16-bit little-endian 16000 Hz |\n | `audio/pcm;encoding=s16le;rate=24000` | - | PCM signed 16-bit little-endian 24000 Hz |\n | `audio/webm` | WebM (webm) | OPUS 32 kbit/s  |\n | `audio/webm;codecs=opus` | WebM (webm) | OPUS 32 kbit/s |\n | `audio/x-matroska;codecs=aac` | Matroska (mkv/mka) | AAC 70 kbit/s |\n | `audio/x-matroska;codecs=flac` | Matroska (mkv/mka) | FLAC 24000 Hz |\n | `audio/x-matroska;codecs=opus` | Matroska (mkv/mka) | OPUS 32 kbit/s |\n \n We recommend the following formats as good tradeoffs between quality and bandwidth:\n - OPUS (WebM): 32 kbps, recommended for low bandwidth scenarios (default)\n - PCM 24kHz: 384 kbps, high quality',
      examples: ['audio/webm;codecs=opus'],
      default: 'audio/webm;codecs=opus',
    },
  ),
)

export type VoiceTargetMediaContentType = Static<typeof VoiceTargetMediaContentTypeSchema>

export const VoiceStreamingResponseSchema = Type.Object(
  {
    streaming_url: Type.String({
      description:
        'The WebSocket URL to use for establishing [the stream connection](/api-reference/voice/websocket-streaming).\n',
      examples: ['wss://api.deepl.com/v3/voice/realtime/connect'],
    }),
    token: Type.String({
      description:
        'A unique ephemeral token for authentication with the streaming endpoint. Pass this as a query parameter when connecting to [the streaming URL](/api-reference/voice/websocket-streaming). This token is ephemeral and valid for a short time and one-time use only.\n',
      examples: ['VGhpcyBpcyBhIGZha2UgdG9rZW4K'],
    }),
    session_id: Type.Optional(
      Type.String({
        description: 'Internal use only. A unique identifier for the requested stream.\n',
        examples: ['4f911080-cfe2-41d4-8269-0e6ec15a0354'],
      }),
    ),
  },
  { ref: 'VoiceStreamingResponse' },
)

export type VoiceStreamingResponse = Static<typeof VoiceStreamingResponseSchema>

export const WritingStyleSchema = Type.Union(
  [
    Type.Literal('academic'),
    Type.Literal('business'),
    Type.Literal('casual'),
    Type.Literal('default'),
    Type.Literal('simple'),
    Type.Literal('prefer_academic'),
    Type.Literal('prefer_business'),
    Type.Literal('prefer_casual'),
    Type.Literal('prefer_simple'),
  ],
  {
    ref: 'WritingStyle',
    description:
      'Specify a style to rephrase your text in a way that fits your audience and goals.\nThe `prefer_` prefix allows falling back to the default style if the language does not yet support styles.',
  },
)

export type WritingStyle = Static<typeof WritingStyleSchema>

export const WritingToneSchema = Type.Union(
  [
    Type.Literal('confident'),
    Type.Literal('default'),
    Type.Literal('diplomatic'),
    Type.Literal('enthusiastic'),
    Type.Literal('friendly'),
    Type.Literal('prefer_confident'),
    Type.Literal('prefer_diplomatic'),
    Type.Literal('prefer_enthusiastic'),
    Type.Literal('prefer_friendly'),
  ],
  {
    ref: 'WritingTone',
    description:
      'Specify the desired tone for your text.\nThe `prefer_` prefix allows falling back to the default tone if the language does not yet support tones.',
  },
)

export type WritingTone = Static<typeof WritingToneSchema>

export const UsageBreakdownSchema = Type.Object(
  {
    total_characters: Type.Optional(
      Type.Integer({ description: 'Total number of characters used.', examples: [9619] }),
    ),
    text_translation_characters: Type.Optional(
      Type.Integer({
        description: 'Number of characters used for text translation.',
        examples: [4892],
      }),
    ),
    document_translation_characters: Type.Optional(
      Type.Integer({
        description: 'Number of characters used for document translation.',
        examples: [0],
      }),
    ),
    text_improvement_characters: Type.Optional(
      Type.Integer({
        description: 'Number of characters used for text improvement.',
        examples: [4727],
      }),
    ),
    speech_to_text_minutes: Type.Optional(
      Type.Number({
        description: 'Duration of speech-to-text usage in minutes.',
        examples: [107.46],
      }),
    ),
  },
  { ref: 'UsageBreakdown', description: 'Breakdown of character usage by category.' },
)

export type UsageBreakdown = Static<typeof UsageBreakdownSchema>

export const KeyUsageItemSchema = Type.Object(
  {
    api_key: Type.Optional(
      Type.String({ description: 'Masked API key identifier.', examples: ['db96****cb2c'] }),
    ),
    api_key_label: Type.Optional(
      Type.String({
        description: 'Label associated with the API key.',
        examples: ['DeepL API Key Prod'],
      }),
    ),
    usage: Type.Optional(UsageBreakdownSchema),
  },
  {
    ref: 'KeyUsageItem',
    description: 'Usage statistics for a specific API key and optionally a specific date.',
  },
)

export type KeyUsageItem = Static<typeof KeyUsageItemSchema>

export const KeyAndDayUsageItemSchema = Type.Object(
  {
    api_key: Type.Optional(
      Type.String({ description: 'Masked API key identifier.', examples: ['db96****cb2c'] }),
    ),
    api_key_label: Type.Optional(
      Type.String({
        description: 'Label associated with the API key.',
        examples: ['DeepL API Key Prod'],
      }),
    ),
    usage_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The usage date. Only present when group_by is "key_and_day".',
        examples: ['2025-09-29T00:00:00Z'],
      }),
    ),
    usage: Type.Optional(UsageBreakdownSchema),
  },
  {
    ref: 'KeyAndDayUsageItem',
    description: 'Usage statistics for a specific API key and optionally a specific date.',
  },
)

export type KeyAndDayUsageItem = Static<typeof KeyAndDayUsageItemSchema>

export const AdminUsageReportDataSchema = Type.Object(
  {
    total_usage: Type.Optional(UsageBreakdownSchema),
    start_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Start date of the usage report period.',
        examples: ['2025-09-29T00:00:00'],
      }),
    ),
    end_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'End date of the usage report period.',
        examples: ['2025-10-01T00:00:00'],
      }),
    ),
    group_by: Type.Optional(
      Type.Union([Type.Literal('key'), Type.Literal('key_and_day')], {
        description: 'The grouping method used, if any.',
        examples: ['key_and_day'],
      }),
    ),
    key_usages: Type.Optional(
      Type.Array(KeyUsageItemSchema, {
        description: "Usage statistics grouped by key. Present when group_by='key'.",
      }),
    ),
    key_and_day_usages: Type.Optional(
      Type.Array(KeyAndDayUsageItemSchema, {
        description:
          "Usage statistics grouped by key and day. Present when group_by='key_and_day'.",
      }),
    ),
  },
  {
    ref: 'AdminUsageReportData',
    description: 'Contains the detailed usage statistics for the specified date range.',
  },
)

export type AdminUsageReportData = Static<typeof AdminUsageReportDataSchema>

export const AdminUsageReportSchema = Type.Object(
  { usage_report: Type.Optional(AdminUsageReportDataSchema) },
  { ref: 'AdminUsageReport', description: 'The response for admin usage statistics.' },
)

export type AdminUsageReport = Static<typeof AdminUsageReportSchema>

export const CustomTagBreakdownSchema = Type.Object(
  {
    total_characters: Type.Optional(
      Type.Integer({
        description:
          'Total number of characters used across character-based services. Voice usage is reported in minutes and is not included in this total.\n',
        examples: [380],
      }),
    ),
    text_translation_characters: Type.Optional(
      Type.Integer({
        description: 'Number of characters used for text translation.',
        examples: [380],
      }),
    ),
    text_improvement_characters: Type.Optional(
      Type.Integer({
        description: 'Number of characters used for text improvement.',
        examples: [0],
      }),
    ),
    speech_to_text_minutes: Type.Optional(
      Type.Number({
        description: 'Duration of speech-to-text usage in minutes.',
        examples: [12.5],
      }),
    ),
    speech_to_speech_minutes: Type.Optional(
      Type.Number({
        description: 'Duration of speech-to-speech usage in minutes.',
        examples: [4.2],
      }),
    ),
  },
  { ref: 'CustomTagBreakdown', description: 'Breakdown of usage by category for a custom tag.' },
)

export type CustomTagBreakdown = Static<typeof CustomTagBreakdownSchema>

export const CustomTagUsageItemSchema = Type.Object(
  {
    custom_tag: Type.Optional(
      Type.String({ description: 'The custom tag identifier.', examples: ['example-custom-tag'] }),
    ),
    usage_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The day the usage was recorded. Only returned when `aggregate_by` is `day`.',
        examples: ['2026-05-04T00:00:00Z'],
      }),
    ),
    breakdown: Type.Optional(CustomTagBreakdownSchema),
  },
  { ref: 'CustomTagUsageItem', description: 'Usage statistics for a specific custom tag.' },
)

export type CustomTagUsageItem = Static<typeof CustomTagUsageItemSchema>

export const CustomTagUsageReportDataSchema = Type.Object(
  {
    aggregate_by: Type.Optional(
      Type.Union([Type.Literal('period'), Type.Literal('day')], {
        description: 'The aggregation method used.',
        examples: ['period'],
      }),
    ),
    start_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Start date of the usage report period.',
        examples: ['2026-05-03T00:00:00'],
      }),
    ),
    end_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'End date of the usage report period.',
        examples: ['2026-05-05T00:00:00'],
      }),
    ),
    next_page: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Cursor for the next page of results. Null if there are no further pages.',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
    usage: Type.Optional(
      Type.Array(CustomTagUsageItemSchema, { description: 'List of custom tag usage entries.' }),
    ),
  },
  {
    ref: 'CustomTagUsageReportData',
    description: 'Contains the detailed custom tag usage statistics for the specified date range.',
  },
)

export type CustomTagUsageReportData = Static<typeof CustomTagUsageReportDataSchema>

export const CustomTagUsageReportSchema = Type.Object(
  { custom_tag_usage_report: Type.Optional(CustomTagUsageReportDataSchema) },
  {
    ref: 'CustomTagUsageReport',
    description: 'The response for admin custom tag usage statistics.',
  },
)

export type CustomTagUsageReport = Static<typeof CustomTagUsageReportSchema>

export const InfrastructureErrorResponseSchema = Type.Object(
  {
    error: Type.Object({
      message: Type.String({
        description: 'A human-readable description of the error.',
        examples: ['Bad Gateway.'],
      }),
    }),
  },
  {
    ref: 'InfrastructureErrorResponse',
    description:
      "Error body returned by DeepL's edge infrastructure for failures that occur before a request reaches the API itself. The message is nested under `error`, unlike the application-level `ErrorResponse`. Clients that parse error bodies should handle both shapes.\n",
  },
)

export type InfrastructureErrorResponse = Static<typeof InfrastructureErrorResponseSchema>

export const ErrorResponseSchema = Type.Object(
  {
    message: Type.String({ description: 'A human-readable description of the error.' }),
    code: Type.Optional(
      Type.String({
        description:
          'A machine-readable identifier for the error, when available. Clients should match on this value rather than on `message` when branching on error types.',
        examples: ['invalid_content_type'],
      }),
    ),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const VoiceTranslateJobSourceContentTypeSchema = Type.Union(
  [
    Type.Literal('audio/mpeg'),
    Type.Literal('audio/wav'),
    Type.Literal('audio/ogg'),
    Type.Literal('audio/flac'),
    Type.Literal('audio/mp4'),
    Type.Literal('audio/webm'),
  ],
  {
    ref: 'VoiceTranslateJobSourceContentType',
    description: 'The MIME type of the source audio file.',
  },
)

export type VoiceTranslateJobSourceContentType = Static<
  typeof VoiceTranslateJobSourceContentTypeSchema
>

export const JobSourceFileRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      description: 'The file name of the source audio file.',
      examples: ['podcast-episode-42.mp3'],
    }),
    content_type: VoiceTranslateJobSourceContentTypeSchema,
    content_length: Type.Integer({
      minimum: 1,
      maximum: 1073741824,
      description:
        'The size of the source audio file in bytes. Maximum 1 GB (1,073,741,824 bytes).',
      examples: [15728640],
    }),
  },
  {
    ref: 'JobSourceFileRequest',
    description: 'Metadata about the source audio file to be uploaded.',
  },
)

export type JobSourceFileRequest = Static<typeof JobSourceFileRequestSchema>

export const JobSourceFileResponseSchema = Type.Object(
  {
    name: Type.String({ description: 'The file name of the source audio file.' }),
    content_type: Type.String({ description: 'The MIME type of the source audio file.' }),
    content_length: Type.Integer({ description: 'The size of the source audio file in bytes.' }),
  },
  { ref: 'JobSourceFileResponse', description: 'Metadata about the uploaded source audio file.' },
)

export type JobSourceFileResponse = Static<typeof JobSourceFileResponseSchema>

export const VoiceTranslateJobTargetOutputTypeSchema = Type.Union(
  [
    Type.Literal('text/plain'),
    Type.Literal('application/x-subrip'),
    Type.Literal('audio/opus'),
    Type.Literal('audio/flac'),
    Type.Literal('audio/pcm;encoding=s16le;rate=16000'),
    Type.Literal('audio/pcm;encoding=s16le;rate=24000'),
    Type.Literal('audio/pcm;encoding=ulaw;rate=8000'),
    Type.Literal('audio/pcm;encoding=alaw;rate=8000'),
    Type.Literal('audio/x-matroska;codecs=aac'),
    Type.Literal('audio/x-matroska;codecs=flac'),
    Type.Literal('audio/x-matroska;codecs=opus'),
    Type.Literal('audio/x-matroska;codecs=pcm_s16le;rate=16000'),
    Type.Literal('audio/x-matroska;codecs=pcm_s16le;rate=24000'),
    Type.Literal('video/mp2t;codecs=aac'),
    Type.Literal('video/mp2t;codecs=opus'),
    Type.Literal('audio/ogg;codecs=flac'),
    Type.Literal('audio/ogg;codecs=opus'),
    Type.Literal('audio/webm;codecs=opus'),
  ],
  {
    ref: 'VoiceTranslateJobTargetOutputType',
    description: 'The desired output format for the translation target.',
  },
)

export type VoiceTranslateJobTargetOutputType = Static<
  typeof VoiceTranslateJobTargetOutputTypeSchema
>

export const VoiceTranslateJobParametersRequestSchema = Type.Object(
  {
    source_language: Type.Optional(
      Type.Intersect([
        SourceLanguageSchema,
        Type.Any({
          description:
            'Language of the source audio. If omitted, the language is detected automatically.',
        }),
      ]),
    ),
  },
  {
    ref: 'VoiceTranslateJobParametersRequest',
    description: 'Processing parameters for the voice translation job.',
  },
)

export type VoiceTranslateJobParametersRequest = Static<
  typeof VoiceTranslateJobParametersRequestSchema
>

export const VoiceTranslateJobParametersResponseSchema = Type.Object(
  {
    source_language: Type.Optional(
      Type.Intersect([
        SourceLanguageSchema,
        Type.Any({ description: 'Language of the source audio.' }),
      ]),
    ),
  },
  {
    ref: 'VoiceTranslateJobParametersResponse',
    description: 'Processing parameters as applied to the voice translation job.',
  },
)

export type VoiceTranslateJobParametersResponse = Static<
  typeof VoiceTranslateJobParametersResponseSchema
>

export const VoiceTranslateJobTargetRequestSchema = Type.Object(
  { language: TargetLanguageSchema, type: VoiceTranslateJobTargetOutputTypeSchema },
  {
    ref: 'VoiceTranslateJobTargetRequest',
    description: 'A translation target specifying the desired output language and format.',
  },
)

export type VoiceTranslateJobTargetRequest = Static<typeof VoiceTranslateJobTargetRequestSchema>

export const VoiceTranslateJobTargetResponseSchema = Type.Object(
  { language: TargetLanguageSchema, type: VoiceTranslateJobTargetOutputTypeSchema },
  {
    ref: 'VoiceTranslateJobTargetResponse',
    description: 'A translation target as recorded on the job.',
  },
)

export type VoiceTranslateJobTargetResponse = Static<typeof VoiceTranslateJobTargetResponseSchema>

export const VoiceTranslateCreateJobRequestSchema = Type.Object(
  {
    source_file: JobSourceFileRequestSchema,
    parameters: Type.Optional(VoiceTranslateJobParametersRequestSchema),
    targets: Type.Array(VoiceTranslateJobTargetRequestSchema, {
      minItems: 1,
      description: 'One or more translation targets. Each target produces a separate result.',
    }),
  },
  { ref: 'VoiceTranslateCreateJobRequest' },
)

export type VoiceTranslateCreateJobRequest = Static<typeof VoiceTranslateCreateJobRequestSchema>

export const VoiceTranslateCreateJobResponseSchema = Type.Object(
  {
    job_id: Type.String({
      format: 'uuid',
      description: 'The unique identifier of the created job.',
    }),
    upload_url: Type.String({
      format: 'uri',
      description:
        'The URL to upload the source audio file to via `PUT` with `Content-Type: application/octet-stream`.\nRequires the `Authorization: DeepL-Signature {signature}` header.\nSee [Upload File](/api-reference/jobs-voice-translate#upload-file) for details.',
    }),
    signature: Type.String({
      description:
        'A short-lived token used to authorize the file upload. Pass it via the `Authorization` header as `DeepL-Signature {signature}` when uploading to the `upload_url`.',
    }),
    signed_upload_url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'A pre-signed upload URL that does not require an authorization header. Only present when `?include=signed_url` is specified.',
      }),
    ),
  },
  { ref: 'VoiceTranslateCreateJobResponse' },
)

export type VoiceTranslateCreateJobResponse = Static<typeof VoiceTranslateCreateJobResponseSchema>

export const JobUsageSchema = Type.Object(
  {
    storage_used: Type.Optional(
      Type.Integer({
        description: 'Total storage used by this job in bytes, including source and output files.',
      }),
    ),
  },
  { ref: 'JobUsage' },
)

export type JobUsage = Static<typeof JobUsageSchema>

export const ResultStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('uploaded'),
    Type.Literal('processing'),
    Type.Literal('complete'),
    Type.Literal('downloaded'),
    Type.Literal('failed'),
  ],
  {
    ref: 'ResultStatus',
    description:
      'The processing status of a target result.\n- `pending`: Job created, awaiting file upload.\n- `uploaded`: File uploaded, awaiting processing.\n- `processing`: Translation in progress.\n- `complete`: Translation complete, result available for download.\n- `downloaded`: Result has been downloaded. Assets are marked for deletion.\n- `failed`: Processing failed. See the `error` field for details.',
  },
)

export type ResultStatus = Static<typeof ResultStatusSchema>

export const VoiceTranslateJobTargetResultSchema = Type.Object(
  {
    status: ResultStatusSchema,
    download_url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'The URL to download the translated result via `GET`.\nRequires the `Authorization: DeepL-Signature {signature}` header.\nOnly present when `status` is `complete`.\nSee [Download Result](/api-reference/jobs-voice-translate#download-result) for details.',
      }),
    ),
    signature: Type.Optional(
      Type.String({
        description:
          'A short-lived token used to authorize the result download. Only present when `status` is `complete`.',
      }),
    ),
    signed_download_url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'A pre-signed download URL that does not require an authorization header. Only present when `status` is `complete` and `?include=signed_url` is specified.',
      }),
    ),
    error: Type.Optional(ErrorResponseSchema),
  },
  {
    ref: 'VoiceTranslateJobTargetResult',
    description: 'The processing result for a single translation target.',
  },
)

export type VoiceTranslateJobTargetResult = Static<typeof VoiceTranslateJobTargetResultSchema>

export const VoiceTranslateJobStatusResponseSchema = Type.Object(
  {
    job_id: Type.String({ format: 'uuid', description: 'The unique identifier of the job.' }),
    product: Type.String({ description: 'The product identifier.', examples: ['voice'] }),
    operation: Type.String({ description: 'The operation identifier.', examples: ['translate'] }),
    created_at: Type.String({
      format: 'date-time',
      description: 'When the job was created (ISO 8601).',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'When the job was last updated (ISO 8601).',
    }),
    usage: JobUsageSchema,
    source_file: JobSourceFileResponseSchema,
    parameters: VoiceTranslateJobParametersResponseSchema,
    targets: Type.Array(VoiceTranslateJobTargetResponseSchema, {
      description: 'The translation targets as specified in the create request.',
    }),
    results: Type.Array(VoiceTranslateJobTargetResultSchema, {
      description: 'Per-target processing results, in the same order as the `targets` array.',
    }),
  },
  { ref: 'VoiceTranslateJobStatusResponse' },
)

export type VoiceTranslateJobStatusResponse = Static<typeof VoiceTranslateJobStatusResponseSchema>

export const QualityEvaluationProcessingSchema = Type.Object(
  {
    job_id: Type.String({ examples: ['04DE5AD98A02647D83285A36021911C6'] }),
    status: Type.Literal('processing', { examples: ['processing'] }),
  },
  { ref: 'QualityEvaluationProcessing' },
)

export type QualityEvaluationProcessing = Static<typeof QualityEvaluationProcessingSchema>

export const QualityEvaluationSpanSchema = Type.Object(
  {
    start: Type.Integer({
      description: 'Inclusive start index. A 0-based Unicode code-point offset.',
      examples: [23],
    }),
    end: Type.Integer({
      description: 'Exclusive end index. A 0-based Unicode code-point offset.',
      examples: [31],
    }),
  },
  {
    ref: 'QualityEvaluationSpan',
    description:
      "A half-open `[start, end)` range of Unicode code points within a segment's source or target text. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
  },
)

export type QualityEvaluationSpan = Static<typeof QualityEvaluationSpanSchema>

export const QualityEvaluationAppliedGlossaryTermPairSchema = Type.Object(
  {
    source_term: Type.String({
      description: 'The source term, as defined in the glossary.',
      examples: ['forecast'],
    }),
    target_term: Type.String({
      description: 'The target term, as applied to the translation.',
      examples: ['Prognose'],
    }),
    ranges: Type.Array(QualityEvaluationSpanSchema, {
      description:
        'Spans in `target` where the target term was applied, using the same convention as `source_spans` and `target_spans`. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).',
    }),
  },
  {
    ref: 'QualityEvaluationAppliedGlossaryTermPair',
    description: "A glossary term pair that was applied to the segment's translation.",
  },
)

export type QualityEvaluationAppliedGlossaryTermPair = Static<
  typeof QualityEvaluationAppliedGlossaryTermPairSchema
>

export const QualityEvaluationIssueSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('Accuracy'),
        Type.Literal('Fluency'),
        Type.Literal('Style'),
        Type.Literal('Miscellaneous'),
        Type.Literal('InternalTQEError'),
      ],
      {
        description:
          'Top-level category of the issue. See [Type and sub-type values](/api-reference/quality-evaluations/poll#type-and-sub-type-values).',
        examples: ['Accuracy'],
      },
    ),
    sub_type: Type.Union(
      [
        Type.Literal('Addition'),
        Type.Literal('Omission'),
        Type.Literal('Mistranslation'),
        Type.Literal('Over-translation'),
        Type.Literal('Under-translation'),
        Type.Literal('Untranslated text'),
        Type.Literal('Punctuation'),
        Type.Literal('Spelling'),
        Type.Literal('Grammar'),
        Type.Literal('Grammatical register'),
        Type.Literal('Inconsistency'),
        Type.Literal('Character encoding'),
        Type.Literal('Awkward'),
        Type.Literal('Inconsistent style'),
        Type.Literal('SegmentTooLarge'),
      ],
      {
        description:
          'Finer-grained category within `type`. See [Type and sub-type values](/api-reference/quality-evaluations/poll#type-and-sub-type-values).',
        examples: ['Mistranslation'],
      },
    ),
    severity: Type.Union([Type.Literal('Critical'), Type.Literal('Major'), Type.Literal('Minor')], {
      description:
        'How serious the issue is. See [Severity values](/api-reference/quality-evaluations/poll#severity-values).',
      examples: ['Critical'],
    }),
    explanation: Type.String({
      description: 'Description of the issue. May span multiple sentences.',
      examples: [
        "The source says revenue was '5% above forecast' but the translation says '5 % unter der Prognose' (5% below forecast). This completely reverses the meaning and has financial implications.",
      ],
    }),
    source_spans: Type.Array(QualityEvaluationSpanSchema, {
      description:
        "Spans on the segment's source text where this issue applies. Empty if no source-side highlight. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
    }),
    target_spans: Type.Array(QualityEvaluationSpanSchema, {
      description:
        "Spans on the segment's target text where this issue applies. Empty if no target-side highlight. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
    }),
  },
  { ref: 'QualityEvaluationIssue' },
)

export type QualityEvaluationIssue = Static<typeof QualityEvaluationIssueSchema>

export const QualityEvaluationSegmentSchema = Type.Object(
  {
    segment_index: Type.Integer({
      description: 'Zero-based index of this segment within the document, in reading order.',
      examples: [0],
    }),
    segment_score: Type.Number({
      minimum: 0,
      maximum: 100,
      description: 'Quality score for this segment, where 0 is lowest and 100 is highest.',
      examples: [38.5],
    }),
    source: Type.Optional(
      Type.String({
        description:
          "The segment's source text as the evaluation read it. `source_spans` are offsets into this text. Omitted when the text is unavailable. See [Segment text](/api-reference/quality-evaluations/poll#segment-text).",
        examples: ['Our Q3 revenue came in 5% above forecast.'],
      }),
    ),
    target: Type.Optional(
      Type.String({
        description:
          "The segment's translated text as the evaluation read it. `target_spans` are offsets into this text. Omitted when the text is unavailable. See [Segment text](/api-reference/quality-evaluations/poll#segment-text).",
        examples: ['Unser Q3-Umsatz lag 5 % unter der Prognose.'],
      }),
    ),
    applied_glossary_term_pairs: Type.Optional(
      Type.Array(QualityEvaluationAppliedGlossaryTermPairSchema, {
        description:
          'Glossary term pairs applied to this segment when the document was translated, so you can tell which customizations were in play where an issue was reported. Omitted when no term pair was applied.',
      }),
    ),
    errors: Type.Array(QualityEvaluationIssueSchema, {
      description: 'Quality issues identified in this segment. Empty if no issues were found.',
    }),
  },
  { ref: 'QualityEvaluationSegment' },
)

export type QualityEvaluationSegment = Static<typeof QualityEvaluationSegmentSchema>

export const QualityEvaluationDoneSchema = Type.Object(
  {
    job_id: Type.String({ examples: ['04DE5AD98A02647D83285A36021911C6'] }),
    status: Type.Literal('done', { examples: ['done'] }),
    segments: Type.Array(QualityEvaluationSegmentSchema, {
      description: 'One entry per evaluated segment of the document, in reading order.',
    }),
  },
  { ref: 'QualityEvaluationDone' },
)

export type QualityEvaluationDone = Static<typeof QualityEvaluationDoneSchema>

export const QualityEvaluationFailedSchema = Type.Object(
  {
    job_id: Type.String({ examples: ['04DE5AD98A02647D83285A36021911C6'] }),
    status: Type.Literal('error', { examples: ['error'] }),
    error: Type.Object({
      code: Type.String({
        description: 'Machine-readable error code. Currently always `evaluation_failed`.',
        examples: ['evaluation_failed'],
      }),
      message: Type.String({
        description: 'Error message.',
        examples: ['The evaluation pipeline encountered an unexpected error.'],
      }),
    }),
  },
  { ref: 'QualityEvaluationFailed' },
)

export type QualityEvaluationFailed = Static<typeof QualityEvaluationFailedSchema>

export const QualityEvaluationApiErrorSchema = Type.Object(
  { message: Type.String({ description: 'Error message.' }) },
  { ref: 'QualityEvaluationApiError' },
)

export type QualityEvaluationApiError = Static<typeof QualityEvaluationApiErrorSchema>

export const CustomReportingTagParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ maxLength: 100 })),
)
export const DocumentIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VoiceTranslateJobIdParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['a74d88fb-ed2a-4943-a664-a4512398b994'] }),
  ),
)
export const VoiceTranslateJobIncludeParamParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.Literal('signed_url'))),
)
export const GlossaryIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SpokenTermsIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SourceLanguageParamsSchema = resolver(toStandardSchemaV1(SourceLanguageSchema))
export const TargetLanguageParamsSchema = resolver(toStandardSchemaV1(TargetLanguageSchema))

export const XTraceIDHeaderSchema = resolver(toStandardSchemaV1(Type.String()))

export const AuthHeaderSecurityScheme = {
  type: 'apiKey',
  description:
    'Authentication with `Authorization` header and `DeepL-Auth-Key` authentication scheme. Example: `DeepL-Auth-Key <api-key>`\n',
  name: 'Authorization',
  in: 'header',
  'x-default': 'DeepL-Auth-Key ',
}

export const VoiceTranslateJobBadRequestResponse = {
  description: 'Bad request. Check the error message and request parameters.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      example: { message: '/targets/0/type: Value is not valid' },
    },
  },
}
export const BadRequestResponse = {
  description: 'Bad request. Please check error message and your parameters.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const BadRequestGlossariesResponse = {
  description: 'Bad request. Please check error message and your parameters.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            message: Type.Optional(
              Type.String({ description: 'Generic description of the error.' }),
            ),
            detail: Type.Optional(
              Type.String({ description: 'More specific description of the error.' }),
            ),
          }),
        ),
      ),
      example: {
        message: 'Invalid glossary entries provided',
        detail:
          'Key with the index 1 (starting at position 13) duplicates key with the index 0 (starting at position 0)',
      },
    },
  },
}
export const UnauthorizedResponse = {
  description:
    'Authorization failed. Please supply a valid `DeepL-Auth-Key` via the `Authorization` header.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const ForbiddenResponse = {
  description:
    'Authorization failed. Please supply a valid `DeepL-Auth-Key` via the `Authorization` header.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const ForbiddenScopedResponse = {
  description:
    'Authorization failed. Please supply a valid `DeepL-Auth-Key` via the `Authorization` header. This error is also returned when the API key is scoped but does not include the scope required for this endpoint.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const ForbiddenGlossariesResponse = {
  description:
    'Forbidden. The access to the requested resource is denied, because of insufficient access rights. This error is also returned when the API key is scoped but does not include the scope required for this endpoint.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const NotFoundResponse = {
  description: 'The requested resource could not be found.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const NotFound404DocTransDownloadResponse = {
  description:
    'Trying to download a document using a non-existing document ID or the wrong document key will result in a 404 error. As stated above, documents can only be downloaded once before they are deleted from the server and their document ID is invalidated.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(DocumentTranslationErrorSchema)),
      examples: { NotFound: { summary: 'Not Found', value: { message: 'Document not found' } } },
    },
  },
}
export const PayloadTooLargeResponse = {
  description: 'The request size exceeds the limit.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const URITooLongResponse = {
  description:
    'The request URL is too long. You can avoid this error by using a POST request instead of a GET request, and sending the parameters in the HTTP body.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema])),
      ),
    },
  },
}
export const UnsupportedMediaTypeGlossariesResponse = {
  description: 'The requested entries format specified in the `Accept` header is not supported.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const TooManyRequestsResponse = {
  description: 'Too many requests. Please wait and resend your request.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const QuotaExceededResponse = {
  description: 'Quota exceeded. The character limit has been reached.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const QuotaExceededGlossariesResponse = {
  description: 'Quota exceeded. Too many requests were made to the glossary endpoints recently.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const BadRequestSpokenTermsResponse = {
  description: 'Bad request. Please check error message and your parameters.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      example: { message: 'Bad request' },
    },
  },
}
export const ForbiddenSpokenTermsResponse = {
  description: 'Forbidden. Authorization failed or feature not available for your plan.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      example: {
        message: 'Forbidden. Authorization failed or feature not available for your plan.',
      },
    },
  },
}
export const QuotaExceededSpokenTermsResponse = {
  description: 'Quota exceeded. Spoken Terms collection limit reached for your plan.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      example: { message: 'Spoken Terms quota exhausted' },
    },
  },
}
export const UnsupportedMediaTypeResponse = {
  description:
    'Unsupported Media Type. Must be application/json or application/x-www-form-urlencoded.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      example: { message: 'Unsupported Content-Type' },
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'Internal error.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema])),
      ),
    },
  },
}
export const ServiceUnavailableResponse = {
  description: 'Resource currently unavailable. Try again later.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema])),
      ),
    },
  },
}
export const ServiceUnavailable503DocTransDownloadResponse = {
  description:
    "A 503 result will be returned if the user tries to download a translated document that is currently being processed and is not yet ready for download.\nPlease make sure to check that the document status is 'done' before trying to send a download request.",
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(DocumentTranslationErrorSchema)),
      examples: {
        AlreadyDownloaded: {
          summary: 'Already Downloaded',
          value: { message: 'Document already downloaded' },
        },
      },
    },
  },
}
