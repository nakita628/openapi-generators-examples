import { t } from 'elysia'

export const ApiKeyIdSchema = t.String({
  example: 'ca7d5694-96eb-4263-a9a4-7f7e4211529e:20c2abcf-4c3c-4cd6-8ae8-8bd2a7d4da38',
  description: 'API key ID. Consists of two valid GUIDs separated by a colon.',
})

export const ApiKeyLabelSchema = t.String({
  example: 'developer key prod',
  description: 'API key label. The default value is `DeepL API Key`.',
})

export const ApiKeyUsageCharactersSchema = t.Number({
  example: 5000,
  description:
    'Restricts the number of total characters (across text translation, document translation, and text improvement) that can be consumed by an API key in a one-month usage period.\n\nSetting the limit to `0` means the API key will not be able to consume characters.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
})

export const ApiKeyUsageSpeechToTextMillisecondsSchema = t.Number({
  example: 3600000,
  description:
    'Restricts the number of milliseconds of speech-to-text that can be consumed by an API key in a one-month usage period.\nSetting the limit to `0` means the API key will not be able to consume speech-to-text milliseconds.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
})

export const ApiKeyUsageSpeechToSpeechMillisecondsSchema = t.Number({
  example: 3600000,
  description:
    'Restricts the number of milliseconds of speech-to-speech that can be consumed by an API key in a one-month usage period.\nSetting the limit to `0` means the API key will not be able to consume speech-to-speech milliseconds.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
})

export const ApiKeySchema = t.Object(
  {
    key_id: t.Optional(ApiKeyIdSchema),
    label: t.Optional(ApiKeyLabelSchema),
    creation_time: t.Optional(
      t.String({
        example: '2025-07-08T08:15:29.362Z',
        description: 'Timestamp when the key was created (ISO 8601 format)',
      }),
    ),
    deactivated_time: t.Optional(
      t.String({
        example: '2025-07-09T08:15:29.362Z',
        description:
          'Timestamp when the key was deactivated (ISO 8601 format). The default value is `null`.',
      }),
    ),
    is_deactivated: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Flag indicating whether the API key is deactivated. The default value is `false`.',
      }),
    ),
    usage_limits: t.Optional(
      t.Object(
        {
          characters: t.Optional(ApiKeyUsageCharactersSchema),
          speech_to_text_milliseconds: t.Optional(ApiKeyUsageSpeechToTextMillisecondsSchema),
          speech_to_speech_milliseconds: t.Optional(ApiKeyUsageSpeechToSpeechMillisecondsSchema),
        },
        { description: 'Usage limits for the API key.' },
      ),
    ),
  },
  { description: 'The API key.' },
)

export const ConfiguredRulesSchema = t.Object(
  {
    dates_and_times: t.Optional(
      t.Object({
        calendar_era: t.Optional(
          t.UnionEnum(['use_bc_and_ad', 'use_bce_and_ce'], {
            description: 'Formatting options for Calendar Era',
            default: undefined,
          }),
        ),
        centuries: t.Optional(
          t.UnionEnum(['spell_out', 'use_arabic_numerals', 'use_numerals', 'use_roman_numerals'], {
            description: 'Formatting options for Centuries',
            default: undefined,
          }),
        ),
        date_format: t.Optional(
          t.UnionEnum(
            [
              'use_dd_period_mm_period_yy_with_leading_zeros_for_single_digit_days_and_months',
              'use_dd_period_mm_period_yyyy',
              'use_dd_period_mm_period_yyyy_with_leading_zeros_for_single_digit_days_and_months',
              'use_dd_period_space_abbreviated_month_yyyy_with_abbreviations_jan_period_feb_period_mrz_period_apr_period_mai_jun_period_jul_period_aug_period_sep_period_okt_period_nov_period_dez_period_without_leading_zeros_for_single_digit_days',
              'use_dd_period_space_abbreviated_month_yyyy_with_abbreviations_jan_period_febr_period_maerz_apr_period_mai_juni_juli_aug_period_sept_period_okt_period_nov_period_dez_period_without_leading_zeros_for_single_digit_days',
              'use_dd_period_space_month_yyyy_without_leading_zeros_for_single_digit_days',
              'use_dd_slash_mm_slash_yyyy',
              'use_dd_slash_mm_slash_yyyy_with_leading_zeros_for_single_digit_days_and_months',
              'use_dd_space_spelled_out_month_space_yyyy',
              'use_dd_space_spelled_out_month_space_yyyy_and_use_spanish_word_septiembre_for_ninth_month',
              'use_dd_space_spelled_out_month_space_yyyy_and_use_spanish_word_setiembre_for_ninth_month',
              'use_dd_space_spelled_out_month_space_yyyy_without_leading_zeros_for_single_digit_days',
              'use_historical_eras_and_write_numbers_in_chinese_followed_by_chinese_word_公元前_or_公元后_with_arabic_numerals_in_parentheses',
              'use_mm_slash_dd_slash_yyyy_with_leading_zeros_for_single_digit_days_and_months',
              'use_numerals_only_with_leading_zero_for_single_digits',
              'use_numerals_only_without_leading_zero_for_single_digits',
              'use_spelled_out_month_space_dd_comma_space_yyyy_and_use_spanish_word_septiembre_for_ninth_month',
              'use_spelled_out_month_space_dd_comma_space_yyyy_without_leading_zeros_for_single_digit_days',
              'use_traditional_calendar_system_with_chinese_numbers',
              'use_yyyy_chinese_word_年_mm_chinese_word_月_dd_chinese_word_日_with_chinese_numbers',
              'use_yyyy_chinese_word_年_mm_chinese_word_月_dd_chinese_word_日_without_leading_zero_for_single_digit_months_and_days',
              'use_yyyy_hyphen_mm_hyphen_dd_with_leading_zero_for_single_digit_days_and_months',
              'use_yyyy_hyphen_mm_hyphen_dd_with_leading_zeros_for_single_digit_days_and_months',
              'use_yyyy_korean word_년_space_mm_korean word_월_space_dd_korean word_일_without_leading_zero_for_single_digit_days_and_months',
              'use_yyyy_period_mm_period_dd',
              'use_yyyy_period_space_mm_period_space_dd_period_space_without_leading_zero_for_single_digit_days_and_months',
              'use_yyyy_slash_mm_slash_dd',
              'use_yyyy_slash_mm_slash_dd_with_leading_zero_for_single_digit_days_and_months',
            ],
            { description: 'Formatting options for Date Format', default: undefined },
          ),
        ),
        dates_in_numerical_form: t.Optional(
          t.UnionEnum(
            [
              'use_dd_hyphen_mm_hyphen_yyyy',
              'use_dd_period_mm_period_yyyy',
              'use_dd_slash_mm_slash_yyyy',
            ],
            { description: 'Formatting options for Dates In Numerical Form', default: undefined },
          ),
        ),
        decades: t.Optional(
          t.UnionEnum(
            [
              'spell_out',
              'use_apostrophe_yy',
              'use_yy_for_20th_century_but_yyyy_for_other_centuries',
              'use_yy_without_apostrophe',
              'use_yyyy',
            ],
            { description: 'Formatting options for Decades', default: undefined },
          ),
        ),
        hours_minutes_seconds_separator: t.Optional(
          t.UnionEnum(['use_colon', 'use_period'], {
            description: 'Formatting options for Hours Minutes Seconds Separator',
            default: undefined,
          }),
        ),
        hours_minutes_separator: t.Optional(
          t.UnionEnum(
            [
              'use_colon_without_spaces',
              'use_letter_h_with_regular_space_on_either_side',
              'use_letter_h_without_spaces',
            ],
            { description: 'Formatting options for Hours Minutes Separator', default: undefined },
          ),
        ),
        midnight_in_numerals: t.Optional(
          t.UnionEnum(['use_00_00', 'use_24_00'], {
            description: 'Formatting options for Midnight In Numerals',
            default: undefined,
          }),
        ),
        single_digit_days_and_months: t.Optional(
          t.UnionEnum(['do_not_use_leading_zero', 'use_leading_zero'], {
            description: 'Formatting options for Single Digit Days And Months',
            default: undefined,
          }),
        ),
        single_digit_hours: t.Optional(
          t.UnionEnum(['do_not_use_leading_zero', 'use_leading_zero'], {
            description: 'Formatting options for Single Digit Hours',
            default: undefined,
          }),
        ),
        time_format: t.Optional(
          t.UnionEnum(
            [
              'spell_out_time_in_words',
              'use_12_hour_clock_and_do_not_specify_morning_or_evening',
              'use_12_hour_clock_and_lowercase_am_or_pm_with_periods',
              'use_12_hour_clock_and_lowercase_am_or_pm_with_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
              'use_12_hour_clock_and_lowercase_am_or_pm_without_periods',
              'use_12_hour_clock_and_lowercase_am_or_pm_without_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
              'use_12_hour_clock_and_specify_morning_or_evening',
              'use_12_hour_clock_and_uppercase_am_or_pm_with_periods',
              'use_12_hour_clock_and_uppercase_am_or_pm_with_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
              'use_12_hour_clock_and_uppercase_am_or_pm_without_periods',
              'use_12_hour_clock_and_uppercase_am_or_pm_without_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
              'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_arabic_numerals',
              'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_arabic_numerals_with_chinese_word_点_for_hours',
              'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_arabic_numerals_with_chinese_words_时_and_分_for_hours_and_minutes',
              'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_chinese_numbers_with_chinese_words_时_and_分_for_hours_and_minutes',
              'use_12_hour_clock_with_arabic_numerals_and_colon',
              'use_12_hour_clock_with_korean_words_시_and_분',
              'use_12_hour_clock_without_leading_zero_or_minutes_for_full_hours_use_colon_as_separator_and_lowercase_am_or_pm_without_periods',
              'use_12_hour_clock_without_leading_zero_or_minutes_for_full_hours_use_colon_as_separator_and_uppercase_am_or_pm_without_periods',
              'use_12_hour_clock_without_leading_zero_use_period_as_separator_and_lowercase_am_or_pm_with_periods_and_spaces',
              'use_24_hour_clock',
              'use_24_hour_clock_with_arabic_numerals_and_colon',
              'use_24_hour_clock_with_colon_as_separator',
              'use_24_hour_clock_with_korean_words_시_and_분',
              'use_24_hour_clock_with_period_as_separator',
              'use_hh_colon_mm_german_word_uhr_with_leading_zeros_for_single_digit_hours',
              'use_hh_colon_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours',
              'use_hh_period_mm_german_word_uhr_with_leading_zeros_for_single_digit_hours',
              'use_hh_period_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours',
              'use_hh_period_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours_and_for_full_hours_state_hour_only',
            ],
            { description: 'Formatting options for Time Format', default: undefined },
          ),
        ),
        writing_dates: t.Optional(
          t.UnionEnum(['use_dd_space_spelled_out_month_space_yyyy', 'use_numerals'], {
            description: 'Formatting options for Writing Dates',
            default: undefined,
          }),
        ),
        years: t.Optional(
          t.UnionEnum(
            ['use_apostrophe_yy', 'use_common_era', 'use_japanese_imperial_era', 'use_yyyy'],
            { description: 'Formatting options for Years', default: undefined },
          ),
        ),
      }),
    ),
    formatting: t.Optional(
      t.Object({
        email_address_format: t.Optional(
          t.UnionEnum(
            [
              'place_domain_in_parentheses',
              'replace_at_symbol_with_english_word_at_in_brackets_and_replace_periods_with_english_word_dot_in_brackets',
              'replace_at_symbol_with_english_word_at_in_brackets_with_space_on_either_side',
              'replace_at_symbol_with_english_word_at_in_parentheses_with_space_on_either_side',
              'replace_at_symbol_with_english_word_at_with_space_on_either_side',
              'use_standard_format',
            ],
            { description: 'Formatting options for Email Address Format', default: undefined },
          ),
        ),
        phone_number_country_code_format: t.Optional(
          t.UnionEnum(['use_00_before_country_code', 'use_plus_sign_before_country_code'], {
            description: 'Formatting options for Phone Number Country Code Format',
            default: undefined,
          }),
        ),
        phone_number_format: t.Optional(
          t.UnionEnum(
            [
              'do_not_use_spaces',
              'do_not_use_spaces_or_special_characters_between_digits_of_phone_number',
              'keep_original_format',
              'place_area_code_in_parentheses_followed_by_space',
              'separate_area_code_and_phone_number_with_slash',
              'separate_area_code_and_phone_number_with_space',
              'separate_country_code_area_code_local_prefix_and_last_four_digits_with_hyphens',
              'separate_country_code_area_code_local_prefix_and_last_four_digits_with_periods',
              'separate_country_code_area_code_local_prefix_and_last_four_digits_with_spaces',
              'use_north_american_numbering_plan_format',
              'use_space_after_country_code',
            ],
            { description: 'Formatting options for Phone Number Format', default: undefined },
          ),
        ),
        space_between_arabic_numerals_and_unit: t.Optional(
          t.Literal('do_not_use', {
            description: 'Formatting options for Space Between Arabic Numerals And Unit',
          }),
        ),
        space_between_chinese_and_english: t.Optional(
          t.Literal('do_not_use', {
            description: 'Formatting options for Space Between Chinese And English',
          }),
        ),
        space_between_chinese_characters_and_arabic_numerals: t.Optional(
          t.Literal('do_not_use', {
            description:
              'Formatting options for Space Between Chinese Characters And Arabic Numerals',
          }),
        ),
      }),
    ),
    numbers: t.Optional(
      t.Object({
        approximate_numbers: t.Optional(
          t.Literal('use_kanji_numbers', {
            description: 'Formatting options for Approximate Numbers',
          }),
        ),
        currency_format: t.Optional(
          t.UnionEnum(
            [
              'spell_out',
              'spell_out_currency_name_followed_by_amount_in_arabic_numerals_without_space',
              'spell_out_currency_name_followed_by_amount_in_chinese',
              'use_amount_followed_by_currency_symbol_without_space',
              'use_amount_followed_by_space_then_currency_symbol',
              'use_amount_followed_by_space_then_iso_code',
              'use_amount_followed_by_space_then_spell_out_currency_name',
              'use_amount_followed_by_space_then_spell_out_currency_name_in_lowercase',
              'use_amount_followed_by_spelled_out_currency_name_in_japanese_without_space',
              'use_amount_followed_by_spelled_out_currency_name_without_space',
              'use_currency_symbol_but_spell_out_if_no_symbol_exists',
              'use_currency_symbol_but_use_iso_code_if_no_symbol_exists',
              'use_currency_symbol_followed_by_amount_in_arabic_numerals_without_space',
              'use_currency_symbol_followed_by_amount_without_space',
              'use_currency_symbol_followed_by_space_then_amount',
              'use_currency_symbol_followed_by_space_then_amount_in_arabic_numerals',
              'use_full_width_currency_symbol_followed_by_amount_without_space',
              'use_half_width_currency_symbol_followed_by_amount_without_space',
              'use_half_width_currency_symbol_followed_by_space_then_amount',
              'use_iso_code',
              'use_iso_code_followed_by_space_then_amount',
              'use_iso_code_followed_by_space_then_amount_in_arabic_numerals',
            ],
            { description: 'Formatting options for Currency Format', default: undefined },
          ),
        ),
        decimal_numbers_less_than_one: t.Optional(
          t.Literal('always_use_0_before_decimal_separator', {
            description: 'Formatting options for Decimal Numbers Less Than One',
          }),
        ),
        decimal_separator: t.Optional(
          t.UnionEnum(
            [
              'use_comma_and_do_not_use_thousands_separator',
              'use_comma_as_decimal_separator',
              'use_comma_do_not_use_thousands_separator_and_use_period_only_for_radio_stations',
              'use_period_and_do_not_use_thousands_separator',
              'use_period_as_decimal_separator',
            ],
            { description: 'Formatting options for Decimal Separator', default: undefined },
          ),
        ),
        dimensions_separator: t.Optional(
          t.UnionEnum(
            [
              'use_multiplication_sign_between_dimensions_with_space_on_either_side',
              'use_multiplication_sign_between_dimensions_without_space_on_either_side',
              'use_x_between_dimensions_with_space_on_either_side',
              'use_x_between_dimensions_without_space_on_either_side',
            ],
            { description: 'Formatting options for Dimensions Separator', default: undefined },
          ),
        ),
        equation_formula_reference: t.Optional(
          t.Literal(
            'always_use_arabic_numerals_to_number_equations_or_formulas_referenced_in_text',
            { description: 'Formatting options for Equation Formula Reference' },
          ),
        ),
        kanji_numbers: t.Optional(
          t.Literal(
            'use_kanji_numbers_for_numbers_in_phrases_and_counting_method_based_on_native_japanese_readings',
            { description: 'Formatting options for Kanji Numbers' },
          ),
        ),
        large_number_format: t.Optional(
          t.UnionEnum(
            [
              'always_use_arabic_numerals',
              'spell_out_large_numbers',
              'use_abbreviations_for_large_numbers',
              'use_chinese_characters_for_ten_thousands_and_hundred_millions',
              'use_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years',
              'use_kanji_for_trillions_hundred_millions_and_ten_thousands',
              'use_korean_words_만_억_조_with_space',
              'use_korean_words_만_억_조_without_space',
            ],
            { description: 'Formatting options for Large Number Format', default: undefined },
          ),
        ),
        large_sums_of_money: t.Optional(
          t.UnionEnum(
            [
              'spell_out_italian_words_milione_and_miliardo',
              'use_italian_words_mio_and_mrd_instead_of_italian_words_milione_and_miliardo',
            ],
            { description: 'Formatting options for Large Sums Of Money', default: undefined },
          ),
        ),
        large_sums_of_money_format: t.Optional(
          t.UnionEnum(
            [
              'use_amount_followed_by_abbreviation_for_million_or_billion_without_space',
              'use_amount_followed_by_space_then_abbreviation_for_million_or_billion',
              'use_amount_followed_by_space_then_english_word_million_or_billion',
            ],
            {
              description: 'Formatting options for Large Sums Of Money Format',
              default: undefined,
            },
          ),
        ),
        list_of_measurements_with_units: t.Optional(
          t.Literal('repeat_unit_for_each_measurement_in_list', {
            description: 'Formatting options for List Of Measurements With Units',
          }),
        ),
        mathematical_expression_spacing: t.Optional(
          t.Literal('use_space_between_elements_of_mathematical_expression_or_equation', {
            description: 'Formatting options for Mathematical Expression Spacing',
          }),
        ),
        number_format: t.Optional(
          t.Literal(
            'use_half_width_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years_and_use_half_width_period_as_decimal_separator',
            { description: 'Formatting options for Number Format' },
          ),
        ),
        number_separator: t.Optional(
          t.UnionEnum(
            [
              'do_not_use_chinese_comma_to_separate_numbers_indicating_approximate_value',
              'use_chinese_comma_to_separate_numbers_in_abbreviations',
            ],
            { description: 'Formatting options for Number Separator', default: undefined },
          ),
        ),
        numbers_of_5_digits_or_more: t.Optional(
          t.UnionEnum(
            [
              'use_comma_as_decimal_separator_and_period_as_thousands_separator',
              'use_comma_as_decimal_separator_and_space_as_thousands_separator',
              'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations',
              'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations',
              'use_period_as_decimal_separator_and_comma_as_thousands_separator',
              'use_period_as_decimal_separator_and_space_as_thousands_separator',
            ],
            {
              description: 'Formatting options for Numbers Of 5 Digits Or More',
              default: undefined,
            },
          ),
        ),
        numbers_up_to_4_digits: t.Optional(
          t.UnionEnum(
            [
              'use_comma_as_decimal_separator_and_period_as_thousands_separator',
              'use_comma_as_decimal_separator_and_space_as_thousands_separator',
              'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations',
              'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations',
              'use_period_as_decimal_separator_and_comma_as_thousands_separator',
              'use_period_as_decimal_separator_and_space_as_thousands_separator',
            ],
            { description: 'Formatting options for Numbers Up To 4 Digits', default: undefined },
          ),
        ),
        percentage_format: t.Optional(
          t.UnionEnum(
            [
              'use_arabic_numerals_followed_by_percent_symbol_without_space',
              'use_chinese_numbers_followed_by_chinese_word_百分之',
              'use_numerals_followed_by_full_width_percent_symbol_without_space',
              'use_numerals_followed_by_japanese_word_パーセント_without_space',
              'use_numerals_followed_by_korean_word_퍼센트',
              'use_numerals_followed_by_percent_symbol',
              'use_numerals_followed_by_space_then_german_word_prozent',
              'use_numerals_followed_by_space_then_half_width_percent_symbol',
              'use_numerals_followed_by_space_then_italian_word_per_cento',
              'use_numerals_followed_by_space_then_italian_word_percento',
              'use_numerals_followed_by_space_then_korean_word_퍼센트',
              'use_numerals_followed_by_space_then_percent_symbol',
              'use_numerals_followed_by_space_then_spell_out_per_cent',
              'use_numerals_followed_by_space_then_spell_out_percent',
              'use_spanish_word_por_cien',
              'use_spanish_word_por_ciento',
            ],
            { description: 'Formatting options for Percentage Format', default: undefined },
          ),
        ),
        reference_to_symbol: t.Optional(
          t.Literal('spell_out_symbol_name_followed_by_symbol_in_parentheses', {
            description: 'Formatting options for Reference To Symbol',
          }),
        ),
        spelling_out_units: t.Optional(
          t.UnionEnum(
            [
              'abbreviate_units_of_measure_when_used_with_numeral_but_spell_out_when_used_without_numeral',
              'always_abbreviate_units_of_measure',
              'always_spell_out_units_of_measure',
              'spell_out_units_in_korean',
              'spell_out_units_of_measure_when_used_with_spelled_out_numbers_but_abbreviate_when_used_with_numeral',
              'spell_out_units_of_measure_with_katakana_or_katakana_and_kanji',
              'use_si_symbols',
              'use_unit_symbols',
            ],
            { description: 'Formatting options for Spelling Out Units', default: undefined },
          ),
        ),
        temperature_format: t.Optional(
          t.UnionEnum(
            [
              'spell_out_unit',
              'spell_out_unit_followed_by_numerals_then_korean_word_도',
              'use_arabic_numerals_followed_by_space_then_spell_out_unit',
              'use_arabic_numerals_followed_by_unit_symbol_without_space',
              'use_arabic_numerals_then_spell_out_unit',
              'use_chinese_numbers_then_spell_out_unit',
              'use_italian_word_grado_and_do_not_specify_temperature_scale',
              'use_numerals_followed_by_japanese_word_度_without_space',
              'use_numerals_followed_by_korean_word_도',
              'use_numerals_followed_by_space_then_spell_out_unit',
              'use_numerals_followed_by_space_then_unit_symbol',
              'use_numerals_followed_by_unit_symbol_without_space',
              'use_spanish_word_grado_and_do_not_specify_temperature_scale',
            ],
            { description: 'Formatting options for Temperature Format', default: undefined },
          ),
        ),
        thousands_separator: t.Optional(
          t.UnionEnum(
            [
              'do_not_use',
              'do_not_use_thousands_separator',
              'use_comma',
              'use_comma_to_separate_large_numbers_into_units_of_three',
              'use_period',
              'use_period_as_thousands_separator',
              'use_space',
              'use_space_as_thousands_separator',
              'use_space_to_separate_large_numbers_into_units_of_three',
              'use_straight_apostrophe_as_thousands_separator',
            ],
            { description: 'Formatting options for Thousands Separator', default: undefined },
          ),
        ),
        units_of_measure_spacing: t.Optional(
          t.UnionEnum(
            [
              'do_not_use_space_between_numeral_and_unit_of_measure',
              'use_space_between_numeral_and_unit_of_measure',
            ],
            { description: 'Formatting options for Units Of Measure Spacing', default: undefined },
          ),
        ),
        use_of_hiragana_and_kanji: t.Optional(
          t.Literal(
            'use_hiragana_japanese_word_か所_or_か月_when_using_arabic_numerals_in_horizontal_writing_but_use_kanji_japanese_word_箇所_or_箇月_when_using_kanji_numbers',
            { description: 'Formatting options for Use Of Hiragana And Kanji' },
          ),
        ),
        writing_numbers: t.Optional(
          t.UnionEnum(
            [
              'always_use_kanji_numbers',
              'use_arabic_numerals',
              'use_full_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural',
              'use_half_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural',
            ],
            { description: 'Formatting options for Writing Numbers', default: undefined },
          ),
        ),
        zero_format: t.Optional(
          t.UnionEnum(
            ['use_chinese_word_〇_for_numbering', 'use_chinese_word_零_for_measurement'],
            { description: 'Formatting options for Zero Format', default: undefined },
          ),
        ),
      }),
    ),
    punctuation: t.Optional(
      t.Object({
        abbreviations: t.Optional(
          t.UnionEnum(
            [
              'do_not_separate_abbreviated_words',
              'separate_each_abbreviated_word_with_period_and_space',
              'separate_each_abbreviated_word_with_period_without_space',
              'separate_each_abbreviated_word_with_space_without_period',
            ],
            { description: 'Formatting options for Abbreviations', default: undefined },
          ),
        ),
        acronyms: t.Optional(
          t.Literal('do_not_use_periods', { description: 'Formatting options for Acronyms' }),
        ),
        ampersand_abbreviation_spacing: t.Optional(
          t.UnionEnum(
            [
              'do_not_use_spaces_before_and_after_ampersand_as_part_of_abbreviation',
              'use_spaces_before_and_after_ampersand_as_part_of_abbreviation',
            ],
            {
              description: 'Formatting options for Ampersand Abbreviation Spacing',
              default: undefined,
            },
          ),
        ),
        ampersand_usage: t.Optional(
          t.UnionEnum(
            [
              'use_english_word_and_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations',
              'use_full_width_ampersand',
              'use_german_word_und_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations',
              'use_half_width_ampersand',
            ],
            { description: 'Formatting options for Ampersand Usage', default: undefined },
          ),
        ),
        apostrophe: t.Optional(
          t.UnionEnum(['use_curly_apostrophes', 'use_straight_apostrophes'], {
            description: 'Formatting options for Apostrophe',
            default: undefined,
          }),
        ),
        bracket: t.Optional(
          t.UnionEnum(
            [
              'use_hexagonal_brackets',
              'use_lenticular_brackets',
              'use_parentheses',
              'use_square_brackets_for_nationality_and_hexagonal_brackets_for_historical_period',
            ],
            { description: 'Formatting options for Bracket', default: undefined },
          ),
        ),
        chinese_mixed_with_english: t.Optional(
          t.UnionEnum(
            ['do_not_place_english_in_quotation_marks', 'place_english_in_quotation_marks'],
            {
              description: 'Formatting options for Chinese Mixed With English',
              default: undefined,
            },
          ),
        ),
        colon: t.Optional(
          t.UnionEnum(['use_full_width_colon', 'use_half_width_colon'], {
            description: 'Formatting options for Colon',
            default: undefined,
          }),
        ),
        colon_between_hours_and_minutes_or_chapters_and_verses: t.Optional(
          t.Literal('do_not_use_space_before_or_after_colon', {
            description:
              'Formatting options for Colon Between Hours And Minutes Or Chapters And Verses',
          }),
        ),
        colon_in_heading: t.Optional(
          t.Literal('use_space_after_colon_not_before', {
            description: 'Formatting options for Colon In Heading',
          }),
        ),
        colon_to_replace_versus_or_to: t.Optional(
          t.Literal('do_not_use_space_before_or_after_colon', {
            description: 'Formatting options for Colon To Replace Versus Or To',
          }),
        ),
        comma_after_conjunctive_adverbs: t.Optional(
          t.UnionEnum(['do_not_use', 'use'], {
            description: 'Formatting options for Comma After Conjunctive Adverbs',
            default: undefined,
          }),
        ),
        comma_after_i_e_and_e_g: t.Optional(
          t.UnionEnum(['do_not_use', 'use'], {
            description: 'Formatting options for Comma After I E And E G',
            default: undefined,
          }),
        ),
        comma_after_short_introductory_phrase: t.Optional(
          t.UnionEnum(['do_not_use', 'use'], {
            description: 'Formatting options for Comma After Short Introductory Phrase',
            default: undefined,
          }),
        ),
        comma_and_semicolon: t.Optional(
          t.UnionEnum(['use_comma_between_clauses', 'use_semicolon_between_clauses'], {
            description: 'Formatting options for Comma And Semicolon',
            default: undefined,
          }),
        ),
        corner_bracket_and_periods: t.Optional(
          t.Literal('add_period_after_closing_corner_bracket_at_end_of_sentence', {
            description: 'Formatting options for Corner Bracket And Periods',
          }),
        ),
        corner_brackets_and_periods: t.Optional(
          t.Literal('do_not_add_period_before_closing_corner_bracket_when_sentence_continues', {
            description: 'Formatting options for Corner Brackets And Periods',
          }),
        ),
        dash: t.Optional(
          t.UnionEnum(['use_em_dash', 'use_hyphen', 'use_tilde'], {
            description: 'Formatting options for Dash',
            default: undefined,
          }),
        ),
        ellipsis: t.Optional(
          t.UnionEnum(
            [
              'use_ellipsis_character',
              'use_one_ellipsis_character',
              'use_six_dots_at_the_bottom',
              'use_six_dots_in_the_center',
              'use_three_dots_at_the_bottom',
              'use_three_dots_in_the_center',
              'use_three_ellipsis_characters',
              'use_three_periods',
              'use_three_periods_without_spaces',
              'use_three_spaced_periods',
              'use_two_ellipsis_characters',
            ],
            { description: 'Formatting options for Ellipsis', default: undefined },
          ),
        ),
        em_dash: t.Optional(
          t.Literal('use_double_em_dash', { description: 'Formatting options for Em Dash' }),
        ),
        emphasis: t.Optional(
          t.Literal('use_double_corner_brackets', {
            description: 'Formatting options for Emphasis',
          }),
        ),
        exclamation_marks: t.Optional(
          t.Literal('do_not_use', { description: 'Formatting options for Exclamation Marks' }),
        ),
        explanatory_note_indicator: t.Optional(
          t.UnionEnum(['use_double_em_dash', 'use_parentheses'], {
            description: 'Formatting options for Explanatory Note Indicator',
            default: undefined,
          }),
        ),
        full_sentence_in_round_brackets: t.Optional(
          t.Literal('add_period_before_closing_round_bracket', {
            description: 'Formatting options for Full Sentence In Round Brackets',
          }),
        ),
        highlighting_specific_expressions: t.Optional(
          t.UnionEnum(['use_single_curly_quotation_marks', 'use_single_straight_quotation_marks'], {
            description: 'Formatting options for Highlighting Specific Expressions',
            default: undefined,
          }),
        ),
        japanese_reference_materials: t.Optional(
          t.Literal('use_double_corner_brackets', {
            description: 'Formatting options for Japanese Reference Materials',
          }),
        ),
        parentheses_for_supplementary_information: t.Optional(
          t.Literal('use_parentheses_without_space_on_either_side', {
            description: 'Formatting options for Parentheses For Supplementary Information',
          }),
        ),
        passage_of_time_and_movement_between_locations: t.Optional(
          t.Literal('use_double_em_dash', {
            description: 'Formatting options for Passage Of Time And Movement Between Locations',
          }),
        ),
        periods_and_commas: t.Optional(
          t.UnionEnum(
            [
              'use_full_width_japanese_periods_and_full_width_japanese_commas',
              'use_full_width_japanese_periods_and_full_width_non_japanese_commas',
              'use_full_width_non_japanese_periods_and_full_width_japanese_commas',
              'use_full_width_non_japanese_periods_and_full_width_non_japanese_commas',
            ],
            { description: 'Formatting options for Periods And Commas', default: undefined },
          ),
        ),
        periods_in_academic_degrees: t.Optional(
          t.UnionEnum(['do_not_use', 'use'], {
            description: 'Formatting options for Periods In Academic Degrees',
            default: undefined,
          }),
        ),
        periods_in_direct_quotes: t.Optional(
          t.UnionEnum(['do_not_use', 'use'], {
            description: 'Formatting options for Periods In Direct Quotes',
            default: undefined,
          }),
        ),
        periods_in_uppercase_initialisms_and_acronyms: t.Optional(
          t.Literal('do_not_use', {
            description: 'Formatting options for Periods In Uppercase Initialisms And Acronyms',
          }),
        ),
        plus_sign_usage: t.Optional(
          t.Literal(
            'do_not_use_plus_sign_to_symbolize_english_word_and_unless_it_is_part_of_a_proper_noun',
            { description: 'Formatting options for Plus Sign Usage' },
          ),
        ),
        possessives_of_proper_names_ending_in_s_style: t.Optional(
          t.UnionEnum(['add_apostrophe_only', 'add_apostrophe_s'], {
            description: 'Formatting options for Possessives Of Proper Names Ending In S Style',
            default: undefined,
          }),
        ),
        quotation_mark: t.Optional(
          t.UnionEnum(
            [
              'use_curly_quotation_marks',
              'use_double_curly_quotation_marks',
              'use_double_straight_quotation_marks',
              'use_guillemets',
              'use_straight_quotation_marks',
            ],
            { description: 'Formatting options for Quotation Mark', default: undefined },
          ),
        ),
        quotation_mark_and_apostrophe: t.Optional(
          t.UnionEnum(
            [
              'use_curly_quotation_marks_and_apostrophes',
              'use_double_and_single_curly_quotation_marks_and_curly_apostrophes',
              'use_double_and_single_straight_quotation_marks_and_straight_apostrophes',
              'use_guillemets_and_curly_apostrophes',
              'use_guillemets_and_straight_apostrophes',
              'use_straight_quotation_marks_and_apostrophes',
            ],
            {
              description: 'Formatting options for Quotation Mark And Apostrophe',
              default: undefined,
            },
          ),
        ),
        quotation_style: t.Optional(
          t.UnionEnum(
            [
              'use_corner_brackets_for_primary_quotations_and_double_corner_brackets_for_secondary_quotations',
              'use_double_curly_quotation_marks_for_primary_quotations_and_single_curly_quotation_marks_for_secondary_quotations',
              'use_double_curly_quotation_marks_for_primary_quotations_then_alternate_with_single_curly_quotation_marks_for_nested_quotations',
              'use_double_german_quotation_marks_for_primary_quotations_and_single_german_quotation_marks_for_secondary_quotations',
              'use_double_quotation_marks_for_primary_quotations_and_single_quotation_marks_for_secondary_quotations',
              'use_double_straight_quotation_marks_for_primary_quotations_and_single_straight_quotation_marks_for_secondary_quotations',
              'use_double_straight_quotation_marks_for_primary_quotations_then_alternate_with_single_straight_quotation_marks_for_nested_quotations',
              'use_guillemets_for_primary_quotations_and_double_curly_quotation_marks_for_secondary_quotations',
              'use_guillemets_for_primary_quotations_and_double_straight_quotation_marks_for_secondary_quotations',
              'use_guillemets_for_primary_quotations_and_single_guillemets_for_secondary_quotations',
              'use_guillemets_for_primary_quotations_double_curly_quotation_marks_for_secondary_quotations_and_single_curly_quotation_marks_for_further_nested_quotations',
              'use_reversed_guillemets_for_primary_quotations_and_single_reversed_guillemets_for_secondary_quotations',
              'use_single_quotation_marks_for_primary_quotations_and_double_quotation_marks_for_secondary_quotations',
            ],
            { description: 'Formatting options for Quotation Style', default: undefined },
          ),
        ),
        range_indicator: t.Optional(
          t.UnionEnum(
            [
              'use_en_dash_with_spaces',
              'use_en_dash_without_space_on_either_side',
              'use_en_dash_without_spaces',
              'use_english_word_to',
              'use_full_width_dash',
              'use_full_width_wave_dash',
              'use_german_word_bis',
              'use_half_width_dash',
              'use_hyphen',
              'use_hyphen_with_space_on_either_side',
              'use_hyphen_with_spaces',
              'use_hyphen_without_space_on_either_side',
              'use_hyphen_without_spaces',
              'use_italian_words_da_a',
              'use_japanese_word_から',
              'use_korean_words_부터_까지',
              'use_spanish_words_de_a',
              'use_tilde',
            ],
            { description: 'Formatting options for Range Indicator', default: undefined },
          ),
        ),
        related_phrases_indicator: t.Optional(
          t.UnionEnum(['use_comma', 'use_hyphen', 'use_middle_dot'], {
            description: 'Formatting options for Related Phrases Indicator',
            default: undefined,
          }),
        ),
        round_brackets: t.Optional(
          t.UnionEnum(['use_full_width_round_brackets', 'use_half_width_round_brackets'], {
            description: 'Formatting options for Round Brackets',
            default: undefined,
          }),
        ),
        salutation: t.Optional(
          t.UnionEnum(
            [
              'do_not_use_comma_after_salutation_capitalize_following_word',
              'use_colon_after_salutation',
              'use_comma_after_salutation',
              'use_exclamation_mark_after_salutation',
            ],
            { description: 'Formatting options for Salutation', default: undefined },
          ),
        ),
        sentence_break_indicator: t.Optional(
          t.UnionEnum(
            [
              'use_em_dash_with_space_on_either_side',
              'use_em_dash_without_space_on_either_side',
              'use_en_dash_with_space_on_either_side',
            ],
            { description: 'Formatting options for Sentence Break Indicator', default: undefined },
          ),
        ),
        serial_comma: t.Optional(
          t.UnionEnum(
            [
              'do_not_use',
              'do_not_use_serial_comma_when_using_chinese_comma',
              'use',
              'use_serial_comma_when_using_comma',
            ],
            { description: 'Formatting options for Serial Comma', default: undefined },
          ),
        ),
        setting_off_non_quoted_phrases: t.Optional(
          t.UnionEnum(['use_full_width_quotation_marks', 'use_half_width_quotation_marks'], {
            description: 'Formatting options for Setting Off Non Quoted Phrases',
            default: undefined,
          }),
        ),
        slash: t.Optional(
          t.UnionEnum(
            [
              'do_not_use_spaces_before_and_after_slashes',
              'use_spaces_before_and_after_slashes',
              'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_and_after_slash',
              'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_or_after_slash',
            ],
            { description: 'Formatting options for Slash', default: undefined },
          ),
        ),
        slash_usage: t.Optional(
          t.Literal('do_not_use_slash_to_symbolize_english_word_or', {
            description: 'Formatting options for Slash Usage',
          }),
        ),
        spacing_and_punctuation: t.Optional(
          t.UnionEnum(['do_not_use_space', 'use_regular_space'], {
            description: 'Formatting options for Spacing And Punctuation',
            default: undefined,
          }),
        ),
        text_in_round_brackets_referring_to_previous_sentence: t.Optional(
          t.UnionEnum(
            ['add_period_after_closing_round_bracket', 'add_period_before_closing_round_bracket'],
            {
              description:
                'Formatting options for Text In Round Brackets Referring To Previous Sentence',
              default: undefined,
            },
          ),
        ),
        text_in_round_brackets_supplementing_preceding_text: t.Optional(
          t.Literal('add_period_after_closing_round_bracket', {
            description:
              'Formatting options for Text In Round Brackets Supplementing Preceding Text',
          }),
        ),
        titles_of_books_and_newspapers: t.Optional(
          t.UnionEnum(
            [
              'use_double_angle_brackets',
              'use_double_corner_brackets',
              'use_double_straight_quotation_marks',
            ],
            {
              description: 'Formatting options for Titles Of Books And Newspapers',
              default: undefined,
            },
          ),
        ),
        titles_of_creative_works_trade_names_laws_and_regulations: t.Optional(
          t.UnionEnum(
            [
              'use_single_angle_brackets',
              'use_single_corner_brackets',
              'use_single_straight_quotation_marks',
            ],
            {
              description:
                'Formatting options for Titles Of Creative Works Trade Names Laws And Regulations',
              default: undefined,
            },
          ),
        ),
        uppercase_acronyms: t.Optional(
          t.UnionEnum(['do_not_use_spaces', 'use_spaces'], {
            description: 'Formatting options for Uppercase Acronyms',
            default: undefined,
          }),
        ),
      }),
    ),
    spelling_and_grammar: t.Optional(
      t.Object({
        abbreviating_french_word_numero: t.Optional(
          t.UnionEnum(
            [
              'abbreviate_as_n_then_degree_symbol',
              'abbreviate_as_n_then_o_in_superscript',
              'abbreviate_as_no',
            ],
            {
              description: 'Formatting options for Abbreviating French Word Numero',
              default: undefined,
            },
          ),
        ),
        abbreviation_usage: t.Optional(
          t.UnionEnum(
            [
              'do_not_use_abbreviations',
              'do_not_use_abbreviations_unless_necessary',
              'use_abbreviations',
              'use_abbreviations_as_needed',
            ],
            { description: 'Formatting options for Abbreviation Usage', default: undefined },
          ),
        ),
        accents_and_cedillas: t.Optional(
          t.UnionEnum(
            ['do_not_use_on_capital_letters', 'never_use', 'use_even_on_capital_letters'],
            { description: 'Formatting options for Accents And Cedillas', default: undefined },
          ),
        ),
        accents_in_verbs_conjugated_like_french_word_céder: t.Optional(
          t.UnionEnum(['use_acute_accent', 'use_grave_accent'], {
            description:
              'Formatting options for Accents In Verbs Conjugated Like French Word Céder',
            default: undefined,
          }),
        ),
        accents_with_subject_verb_inversion: t.Optional(
          t.UnionEnum(['use_acute_accent', 'use_grave_accent'], {
            description: 'Formatting options for Accents With Subject Verb Inversion',
            default: undefined,
          }),
        ),
        active_passive_voice: t.Optional(
          t.UnionEnum(
            [
              'use_active_voice_if_subject_is_prominent_and_agent_is_clear',
              'use_active_voice_to_describe_operations_with_user_as_subject',
              'use_active_voice_unless_agent_is_unknown_or_irrelevant',
              'use_passive_voice_as_needed',
              'use_passive_voice_for_automatic_operations_from_user_perspective',
              'use_passive_voice_if_agent_is_unknown_or_irrelevant',
            ],
            { description: 'Formatting options for Active Passive Voice', default: undefined },
          ),
        ),
        all_caps: t.Optional(
          t.UnionEnum(
            [
              'do_not_use_all_caps_except_for_acronyms_initialisms_or_proper_nouns',
              'do_not_use_all_caps_except_for_acronyms_or_brand_names',
            ],
            { description: 'Formatting options for All Caps', default: undefined },
          ),
        ),
        complete_sentences: t.Optional(
          t.Literal('always_write_complete_sentences', {
            description: 'Formatting options for Complete Sentences',
          }),
        ),
        compound_nouns: t.Optional(
          t.UnionEnum(['write_as_one_word', 'write_with_hyphen'], {
            description: 'Formatting options for Compound Nouns',
            default: undefined,
          }),
        ),
        conjunctions: t.Optional(
          t.Literal('never_start_sentence_with_coordinating_conjunction', {
            description: 'Formatting options for Conjunctions',
          }),
        ),
        contractions: t.Optional(
          t.UnionEnum(
            [
              'do_not_use_contractions',
              'use_contractions',
              'use_contractions_but_avoid_negative_contractions',
            ],
            { description: 'Formatting options for Contractions', default: undefined },
          ),
        ),
        established_loanwords: t.Optional(
          t.UnionEnum(['use_as_is', 'use_native_or_sino_korean_equivalents'], {
            description: 'Formatting options for Established Loanwords',
            default: undefined,
          }),
        ),
        eszett: t.Optional(
          t.Literal('replace_eszett_with_ss', { description: 'Formatting options for Eszett' }),
        ),
        foreign_word_translation: t.Optional(
          t.UnionEnum(
            [
              'use_equivalent_expressions_in_chinese',
              'use_foreign_forms_or_abbreviations_for_technical_terms_or_brand_names',
              'use_literal_translation',
              'use_localized_names_for_brands_with_official_chinese_translations',
              'use_mixture_of_transliteration_and_translation',
              'use_transliteration',
            ],
            { description: 'Formatting options for Foreign Word Translation', default: undefined },
          ),
        ),
        french_verbs_ending_in_eler_and_eter: t.Optional(
          t.UnionEnum(
            [
              'transcribe_open_e_sound_by_doubling_next_consonant',
              'transcribe_open_e_sound_with_grave_accent',
            ],
            {
              description: 'Formatting options for French Verbs Ending In Eler And Eter',
              default: undefined,
            },
          ),
        ),
        i_and_u_with_circumflex_accents: t.Optional(
          t.UnionEnum(
            [
              'do_not_use_circumflex_accents_except_in_verbs_and_to_distinguish_homophones',
              'use_circumflex_accents',
            ],
            {
              description: 'Formatting options for I And U With Circumflex Accents',
              default: undefined,
            },
          ),
        ),
        informal_address_pronouns: t.Optional(
          t.UnionEnum(
            ['capitalize_informal_address_pronouns', 'do_not_capitalize_informal_address_pronouns'],
            { description: 'Formatting options for Informal Address Pronouns', default: undefined },
          ),
        ),
        latin_abbreviations: t.Optional(
          t.Literal('do_not_use_latin_abbreviations', {
            description: 'Formatting options for Latin Abbreviations',
          }),
        ),
        passive_voice: t.Optional(
          t.Literal('avoid_passive_voice_when_agent_is_known', {
            description: 'Formatting options for Passive Voice',
          }),
        ),
        past_participle_of_french_word_laisser_followed_by_infinitive: t.Optional(
          t.UnionEnum(
            [
              'make_french_word_laisser_agree_with_direct_object_complement_if_it_appears_before_verb',
              'use_invariable_form_french_word_laissé',
            ],
            {
              description:
                'Formatting options for Past Participle Of French Word Laisser Followed By Infinitive',
              default: undefined,
            },
          ),
        ),
        personal_titles: t.Optional(
          t.UnionEnum(['abbreviate', 'do_not_abbreviate'], {
            description: 'Formatting options for Personal Titles',
            default: undefined,
          }),
        ),
        pluralizing_foreign_words: t.Optional(
          t.UnionEnum(['use_french_spelling_rules', 'use_original_language_spelling'], {
            description: 'Formatting options for Pluralizing Foreign Words',
            default: undefined,
          }),
        ),
        quotation_modification: t.Optional(
          t.UnionEnum(
            [
              'do_not_modify_text_in_quotation_marks',
              'modify_text_in_quotation_marks_according_to_custom_rules',
            ],
            { description: 'Formatting options for Quotation Modification', default: undefined },
          ),
        ),
        spanish_word_solo: t.Optional(
          t.UnionEnum(['never_use_acute_accent', 'use_acute_accent_when_used_as_adverb'], {
            description: 'Formatting options for Spanish Word Solo',
            default: undefined,
          }),
        ),
        special_characters: t.Optional(
          t.Literal('never_use_symbols', {
            description: 'Formatting options for Special Characters',
          }),
        ),
        spelled_out_numbers: t.Optional(
          t.UnionEnum(
            [
              'use_hyphens',
              'use_hyphens_between_elements_under_100_and_not_separated_by_french_word_et',
            ],
            { description: 'Formatting options for Spelled Out Numbers', default: undefined },
          ),
        ),
        umlauts: t.Optional(
          t.Literal('replace_umlauts_with_ae_oe_ue', {
            description: 'Formatting options for Umlauts',
          }),
        ),
        unestablished_loanwords: t.Optional(
          t.UnionEnum(
            ['paraphrase_in_korean', 'use_as_is', 'use_as_is_with_explanation_in_parentheses'],
            { description: 'Formatting options for Unestablished Loanwords', default: undefined },
          ),
        ),
      }),
    ),
    style_and_tone: t.Optional(
      t.Object({
        abbreviations: t.Optional(
          t.UnionEnum(
            [
              'avoid_abbreviations_and_symbols_that_can_be_spelled_out_easily',
              'use_abbreviations_and_symbols',
            ],
            { description: 'Formatting options for Abbreviations', default: undefined },
          ),
        ),
        addressing_non_binary_people: t.Optional(
          t.UnionEnum(['use_spanish_word_elle', 'use_spanish_word_ellx'], {
            description: 'Formatting options for Addressing Non Binary People',
            default: undefined,
          }),
        ),
        addressing_the_reader: t.Optional(
          t.UnionEnum(
            [
              'use_formal_french_word_vous',
              'use_formal_italian_word_lei',
              'use_informal_french_word_tu',
              'use_informal_italian_word_tu',
            ],
            { description: 'Formatting options for Addressing The Reader', default: undefined },
          ),
        ),
        anglicisms: t.Optional(
          t.Literal('avoid_anglicisms_when_there_is_a_french_equivalent', {
            description: 'Formatting options for Anglicisms',
          }),
        ),
        binary_representation_of_gender: t.Optional(
          t.UnionEnum(
            [
              'avoid_binary_representation_of_gender_when_gender_neutral_language_can_be_used',
              'replace_binary_representations_of_gender_with_gender_neutral_language',
              'use_neutral_pronouns',
            ],
            {
              description: 'Formatting options for Binary Representation Of Gender',
              default: undefined,
            },
          ),
        ),
        complex_sentences: t.Optional(
          t.Literal('avoid_unnecessarily_complex_sentences', {
            description: 'Formatting options for Complex Sentences',
          }),
        ),
        country_names: t.Optional(
          t.UnionEnum(['use_long_form', 'use_short_form'], {
            description: 'Formatting options for Country Names',
            default: undefined,
          }),
        ),
        declarative_endings: t.Optional(
          t.UnionEnum(
            [
              'mix_hapsho_and_haeyo_styles',
              'use_hae_style',
              'use_haeyo_style',
              'use_hapsho_style',
              'use_hara_style',
            ],
            { description: 'Formatting options for Declarative Endings', default: undefined },
          ),
        ),
        default_first_person_pronoun: t.Optional(
          t.UnionEnum(
            [
              'do_not_use_first_person_pronouns',
              'omit_first_person_subject_when_clear_from_context',
              'use_first_person_pronouns',
            ],
            {
              description: 'Formatting options for Default First Person Pronoun',
              default: undefined,
            },
          ),
        ),
        default_second_person_pronoun: t.Optional(
          t.UnionEnum(['do_not_use_second_person_pronouns', 'use_second_person_pronouns'], {
            description: 'Formatting options for Default Second Person Pronoun',
            default: undefined,
          }),
        ),
        directional_language: t.Optional(
          t.Literal('do_not_use_directional_language', {
            description: 'Formatting options for Directional Language',
          }),
        ),
        double_negatives: t.Optional(
          t.UnionEnum(['do_not_use_double_negatives', 'use_double_negatives'], {
            description: 'Formatting options for Double Negatives',
            default: undefined,
          }),
        ),
        formality: t.Optional(
          t.UnionEnum(['use_casual_tone', 'use_formal_tone'], {
            description: 'Formatting options for Formality',
            default: undefined,
          }),
        ),
        gender_neutral_language_readability: t.Optional(
          t.Literal('use_generic_masculine_for_common_compound_nouns_if_it_increases_readability', {
            description: 'Formatting options for Gender Neutral Language Readability',
          }),
        ),
        gender_unspecified: t.Optional(
          t.UnionEnum(
            [
              'use_both_masculine_and_feminine_forms',
              'use_gender_neutral_terms',
              'use_masculine_form_only',
              'use_middle_dots',
              'use_parentheses',
              'use_periods',
            ],
            { description: 'Formatting options for Gender Unspecified', default: undefined },
          ),
        ),
        gender_unspecified_or_mixed: t.Optional(
          t.UnionEnum(
            [
              'use_both_feminine_and_masculine_forms',
              'use_feminine_form_only',
              'use_inclusive_nouns_and_adjectives',
              'use_masculine_form_only',
              'use_neutral_nouns_and_adjectives',
            ],
            {
              description: 'Formatting options for Gender Unspecified Or Mixed',
              default: undefined,
            },
          ),
        ),
        idioms_colloquialisms_and_culture_specific_references: t.Optional(
          t.Literal('do_not_use', {
            description:
              'Formatting options for Idioms Colloquialisms And Culture Specific References',
          }),
        ),
        inflected_words_masculine_noun_agreement: t.Optional(
          t.Literal('place_masculine_nouns_closest_to_inflected_words', {
            description: 'Formatting options for Inflected Words Masculine Noun Agreement',
          }),
        ),
        instructions_style: t.Optional(
          t.UnionEnum(
            [
              'use_imperative',
              'use_indicative',
              'use_infinitive',
              'use_modal_verbs',
              'use_passive_voice',
            ],
            { description: 'Formatting options for Instructions Style', default: undefined },
          ),
        ),
        mixing_styles: t.Optional(
          t.Literal('do_not_mix_desu_masu_style_and_dearu_style', {
            description: 'Formatting options for Mixing Styles',
          }),
        ),
        modal_verbs: t.Optional(
          t.Literal('avoid_modal_verbs', { description: 'Formatting options for Modal Verbs' }),
        ),
        personal_vs_impersonal_style: t.Optional(
          t.UnionEnum(['use_impersonal_style', 'use_personal_style'], {
            description: 'Formatting options for Personal Vs Impersonal Style',
            default: undefined,
          }),
        ),
        positive_vs_negative_language: t.Optional(
          t.Literal('use_positive_language', {
            description: 'Formatting options for Positive Vs Negative Language',
          }),
        ),
        proximity_agreement: t.Optional(
          t.Literal('use', { description: 'Formatting options for Proximity Agreement' }),
        ),
        reader_action_required: t.Optional(
          t.Literal('use_you_must_when_action_is_required_from_reader', {
            description: 'Formatting options for Reader Action Required',
          }),
        ),
        redundant_introductory_phrases: t.Optional(
          t.UnionEnum(
            [
              'avoid_redundant_introductory_phrases',
              'do_not_use_redundant_phrases_that_refer_to_current_text',
            ],
            {
              description: 'Formatting options for Redundant Introductory Phrases',
              default: undefined,
            },
          ),
        ),
        redundant_phrases: t.Optional(
          t.UnionEnum(
            ['avoid_relativizing_and_redundant_phrases', 'do_not_use_redundant_phrases'],
            { description: 'Formatting options for Redundant Phrases', default: undefined },
          ),
        ),
        referring_to_non_binary_people: t.Optional(
          t.Literal('use_the_singular_and_plural_schwa', {
            description: 'Formatting options for Referring To Non Binary People',
          }),
        ),
        short_vs_long_words: t.Optional(
          t.Literal('use_short_words', {
            description: 'Formatting options for Short Vs Long Words',
          }),
        ),
        simple_words_and_sentences: t.Optional(
          t.Literal(
            'use_simple_words_and_sentences_avoid_hard_to_translate_words_and_figures_of_speech',
            { description: 'Formatting options for Simple Words And Sentences' },
          ),
        ),
        text_position_references: t.Optional(
          t.Literal(
            'avoid_directional_terms_as_only_reference_to_position_in_text_specify_exact_position_instead',
            { description: 'Formatting options for Text Position References' },
          ),
        ),
        tone: t.Optional(
          t.UnionEnum(
            [
              'use_dearu_style_to_give_impression_content_is_accurate_and_rigorous_or_to_convey_sense_of_confidence_and_reliability',
              'use_desu_masu_style_to_give_impression_content_is_plain_and_straightforward_or_to_give_reader_reassuring_or_soft_impression',
            ],
            { description: 'Formatting options for Tone', default: undefined },
          ),
        ),
        verbal_vs_nominal_style: t.Optional(
          t.UnionEnum(['use_nominal_style', 'use_verbal_style'], {
            description: 'Formatting options for Verbal Vs Nominal Style',
            default: undefined,
          }),
        ),
      }),
    ),
    vocabulary: t.Optional(
      t.Object({
        abbreviations: t.Optional(
          t.Literal('write_original_term_then_abbreviation_and_explanation', {
            description: 'Formatting options for Abbreviations',
          }),
        ),
        loanwords: t.Optional(
          t.UnionEnum(
            [
              'add_explanation_to_loanword_if_difficult_to_rephrase',
              'rephrase_loanword_in_daily_use_chinese_or_japanese_words_if_possible',
              'rephrase_loanword_with_another_expression_if_not_established',
              'use_loanword_as_is_if_well_established',
            ],
            { description: 'Formatting options for Loanwords', default: undefined },
          ),
        ),
      }),
    ),
  },
  {
    example: {
      style_and_tone: {
        abbreviations: 'use_abbreviations_and_symbols',
        short_vs_long_words: 'use_short_words',
      },
      punctuation: { apostrophe: 'use_curly_apostrophes' },
    },
    description:
      'The enabled rules for the style rule list including what option was selected for each rule. This schema combines rules from all supported languages.',
  },
)

export const ContextSchema = t.String({
  example: 'This is context.',
  description:
    'Additional context that can influence a translation but is not translated itself.\n\nCharacters included in the `context` parameter will not be counted toward billing.',
})

export const GlossarySourceLanguageSchema = t.UnionEnum(
  [
    'ar',
    'bg',
    'cs',
    'da',
    'de',
    'el',
    'en',
    'es',
    'et',
    'fi',
    'fr',
    'he',
    'hu',
    'id',
    'it',
    'ja',
    'ko',
    'lt',
    'lv',
    'nb',
    'nl',
    'pl',
    'pt',
    'ro',
    'ru',
    'sk',
    'sl',
    'sv',
    'tr',
    'uk',
    'vi',
    'zh',
  ],
  {
    example: 'en',
    description: 'The language in which the source texts in the glossary are specified.',
    default: undefined,
  },
)

export const GlossaryTargetLanguageSchema = t.UnionEnum(
  [
    'ar',
    'bg',
    'cs',
    'da',
    'de',
    'el',
    'en',
    'es',
    'et',
    'fi',
    'fr',
    'he',
    'hu',
    'id',
    'it',
    'ja',
    'ko',
    'lt',
    'lv',
    'nb',
    'nl',
    'pl',
    'pt',
    'ro',
    'ru',
    'sk',
    'sl',
    'sv',
    'tr',
    'uk',
    'vi',
    'zh',
  ],
  {
    example: 'de',
    description: 'The language in which the target texts in the glossary are specified.',
    default: undefined,
  },
)

export const CreateGlossaryParametersSchema = t.Object({
  name: t.String({
    example: 'My Glossary',
    description: 'Name to be associated with the glossary.',
  }),
  source_lang: GlossarySourceLanguageSchema,
  target_lang: GlossaryTargetLanguageSchema,
  entries: t.String({
    example: 'Hello\tGuten Tag',
    description:
      'The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter.',
  }),
  entries_format: t.UnionEnum(['tsv', 'csv'], {
    example: 'tsv',
    description:
      'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
    default: 'tsv',
  }),
})

export const MultilingualGlossaryTargetLanguageSchema = t.UnionEnum(
  [
    'ar',
    'bg',
    'cs',
    'da',
    'de',
    'de-CH',
    'de-DE',
    'el',
    'en',
    'en-GB',
    'en-US',
    'es',
    'es-419',
    'es-ES',
    'et',
    'fi',
    'fr',
    'fr-CA',
    'fr-FR',
    'he',
    'hu',
    'id',
    'it',
    'ja',
    'ko',
    'lt',
    'lv',
    'nb',
    'nl',
    'pl',
    'pt',
    'pt-BR',
    'pt-PT',
    'ro',
    'ru',
    'sk',
    'sl',
    'sv',
    'tr',
    'uk',
    'vi',
    'zh',
    'zh-Hans',
    'zh-Hant',
  ],
  {
    example: 'de',
    description:
      'The language in which the target texts in the dictionary are specified. Besides the base languages, the\ntarget can be one of these variants: `de-CH`, `de-DE`, `en-GB`, `en-US`, `es-419`, `es-ES`, `fr-CA`,\n`fr-FR`, `pt-BR`, `pt-PT`, `zh-Hans`, or `zh-Hant`. Source languages are always base languages. The current\nlist is returned by `GET /v3/languages?resource=glossary`.\n\nA dictionary with a base target, such as `de`, applies when translating into that language and any of its\nvariants. A dictionary with a variant target, such as `de-CH`, applies only when translating into that\nexact variant.\n\nWithin one glossary, each language family uses either the base language or its variants as targets, not\nboth. For example, `de-CH` and `de-DE` can be combined, but `de` and `de-DE` cannot. Adding a dictionary\nthat breaks this rule returns a 400 error.',
    default: undefined,
  },
)

export const GlossaryEntriesSchema = t.String({
  example: 'Hello\tGuten Tag',
  description:
    'The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter.',
})

export const GlossaryEntriesFormatSchema = t.UnionEnum(['tsv', 'csv'], {
  example: 'tsv',
  description:
    'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
  default: 'tsv',
})

export const GlossaryEntryCountSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The number of entries in the glossary.',
})

export const GlossaryDictionarySchema = t.Object(
  {
    source_lang: t.Optional(GlossarySourceLanguageSchema),
    target_lang: t.Optional(MultilingualGlossaryTargetLanguageSchema),
    entries: t.Optional(GlossaryEntriesSchema),
    entries_format: t.Optional(GlossaryEntriesFormatSchema),
    entry_count: t.ReadonlyOptional(GlossaryEntryCountSchema),
  },
  {
    description:
      'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
  },
)

export const CreateMultilingualGlossaryParametersSchema = t.Object({
  name: t.String({
    example: 'My Glossary',
    description: 'Name to be associated with the glossary.',
  }),
  dictionaries: t.Array(GlossaryDictionarySchema, {
    description: 'Dictionaries to populate the glossary with.',
  }),
})

export const CustomInstructionSchema = t.Object(
  {
    id: t.String({
      example: '68fdb803-c013-4e67-b62e-1aad0ab519cd',
      description: 'Unique identifier for the custom instruction',
    }),
    label: t.String({
      example: 'Currency custom instruction',
      description: 'Name associated with the custom instruction',
    }),
    prompt: t.String({
      example: 'Have currency symbols before the numerical value (e.g. $100, €100)',
      description: 'Prompt of the custom instruction',
    }),
    source_language: t.Optional(
      t.String({
        example: 'en',
        description: 'Optional source language of the custom instruction',
      }),
    ),
  },
  { description: 'All enabled custom instructions for the style rule list' },
)

export const StyleProfileIdSchema = t.String({
  format: 'uuid',
  example: '3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47',
  description: 'A unique ID assigned to a style profile.',
})

export const StyleProfileSchema = t.Object({
  style_profile_id: StyleProfileIdSchema,
  name: t.String({
    example: 'Legal, German',
    description: 'Name associated with the style profile. At most 255 characters.',
  }),
  description: t.Optional(
    t.String({
      example: 'Contract wording for the German market.',
      description:
        'Free-text description of the style profile. At most 1000 characters. Omitted from the response\nwhen the style profile has no description.',
    }),
  ),
  industry: t.Optional(
    t.String({
      example: 'Legal',
      description:
        'The industry the style profile is written for. At most 255 characters. Omitted from the response\nwhen the style profile has no industry.',
    }),
  ),
  glossary_ids: t.Array(t.String({ format: 'uuid' }), {
    example: ['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81'],
    description:
      'The IDs of the glossaries linked to the style profile, highest priority first. The order only\ntakes effect with `glossary_priority_order_enabled`.',
  }),
  style_rule_ids: t.Array(t.String({ format: 'uuid' }), {
    example: ['bd0a38f3-1831-440b-a8dd-2c702e2325ab'],
    description:
      'The IDs of the style rule lists linked to the style profile. A style profile links at most one\nstyle rule list per target language.',
  }),
  translation_memory_ids: t.Array(t.String({ format: 'uuid' }), {
    example: ['a74d88fb-ed2a-4943-a664-a4512398b994'],
    description:
      'The IDs of the translation memories linked to the style profile. A style profile links at most\none translation memory per source language.',
  }),
  glossary_priority_order_enabled: t.Boolean({
    example: true,
    description:
      'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the same\nsource term, the one listed first wins. When `false`, the order has no effect.',
  }),
  creation_time: t.Date({
    example: '2026-04-01T16:34:25.223Z',
    description:
      'The creation time of the style profile in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
  }),
  updated_time: t.Date({
    example: '2026-08-06T09:12:44.108Z',
    description:
      'The time of the last update to the style profile in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
  }),
})

export const StyleIdSchema = t.String({
  example: 'bd0a38f3-1831-440b-a8dd-2c702e2325ab',
  description: 'A unique ID assigned to a style rule list.',
})

export const StyleRuleNameSchema = t.String({
  description: 'Name associated with the style rule list.',
})

export const StyleRuleLanguageSchema = t.UnionEnum(
  [
    'ar',
    'bg',
    'cs',
    'da',
    'de',
    'de-CH',
    'de-DE',
    'el',
    'en',
    'en-GB',
    'en-US',
    'es',
    'es-419',
    'es-ES',
    'et',
    'fi',
    'fr',
    'fr-CA',
    'fr-FR',
    'he',
    'hu',
    'id',
    'it',
    'ja',
    'ko',
    'lt',
    'lv',
    'nb',
    'nl',
    'pl',
    'pt',
    'pt-BR',
    'pt-PT',
    'ro',
    'ru',
    'sk',
    'sl',
    'sv',
    'th',
    'tr',
    'uk',
    'vi',
    'zh',
    'zh-Hans',
    'zh-Hant',
  ],
  {
    description:
      'The target language the style rule list applies to. Codes are matched case-insensitively;\nthe response returns the canonical form (for example `de-CH`).\n\nA root code (for example `en`) applies to that language and all of its variants. A variant\ncode (for example `en-GB`) applies only when `target_lang` is that variant.\n\nVariant lists for `de-CH`, `fr-CA`, `pt-BR`, and `pt-PT` are generally available. Variant\nlists for `de-DE`, `en-GB`, `en-US`, `es-419`, `es-ES`, `fr-FR`, `zh-Hans`, and `zh-Hant`\nare in beta. The current list and the status of each language are returned by\n[`GET /v3/languages?resource=style_rules&include=beta`](/docs/languages/using-the-languages-api).',
    default: undefined,
  },
)

export const StyleRuleListSchema = t.Object({
  style_id: StyleIdSchema,
  name: StyleRuleNameSchema,
  creation_time: t.Date({
    description:
      'The creation time of the style rule list in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
  }),
  updated_time: t.Date({
    description:
      'The time of the style rule list when it was last updated in the ISO 8601-1:2019 format (e.g.: `2022-08-03T14:16:18.329Z`).',
  }),
  language: StyleRuleLanguageSchema,
  version: t.Integer({
    maximum: 9007199254740991,
    example: 13,
    description:
      'The version of the style rule list. Incremented when the style rule list is updated.',
  }),
  configured_rules: t.Optional(ConfiguredRulesSchema),
  custom_instructions: t.Optional(
    t.Array(CustomInstructionSchema, {
      description: 'List of custom instructions enabled for the style rule list.',
    }),
  ),
})

export const DocumentTranslationErrorSchema = t.Object({
  message: t.Optional(t.String({ description: 'detailed error message' })),
})

export const DocumentKeySchema = t.Object({
  document_key: t.String({
    example: '0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A',
    description:
      'The document encryption key that was sent to the client when the document was uploaded to the API.',
  }),
})

export const FormalitySchema = t.UnionEnum(
  ['default', 'more', 'less', 'prefer_more', 'prefer_less'],
  {
    example: 'prefer_more',
    description:
      'Sets whether the translated text should lean towards formal or informal language.\nThis feature is only available for certain target languages. Setting this parameter\nwith a target language that does not support formality will fail, unless one of the\n`prefer_...` options are used.\nPossible options are:\n  * `default` (default)\n  * `more` - for a more formal language\n  * `less` - for a more informal language\n  * `prefer_more` - for a more formal language if available, otherwise fallback to default formality\n  * `prefer_less` - for a more informal language if available, otherwise fallback to default formality',
    default: 'default',
  },
)

export const GlossaryIdSchema = t.String({
  example: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
  description: 'A unique ID assigned to a glossary.',
})

export const GlossaryNameSchema = t.String({ description: 'Name associated with the glossary.' })

export const SpokenTermsIdSchema = t.String({
  format: 'uuid',
  example: '7c4f1080-cfe2-41d4-8269-0e6ec15a0354',
  description: '(beta) The ID of a Spoken Terms collection used to inform transcription.',
})

export const ModelTypeSchema = t.UnionEnum(
  ['quality_optimized', 'prefer_quality_optimized', 'latency_optimized'],
  {
    description: 'Specifies which DeepL model should be used for translation.',
    default: undefined,
  },
)

export const MonolingualGlossarySchema = t.Object(
  {
    glossary_id: t.Optional(GlossaryIdSchema),
    name: t.Optional(t.String({ description: 'Name associated with the glossary.' })),
    ready: t.Optional(
      t.Boolean({
        description:
          'Indicates if the newly created glossary can already be used in `translate` requests.\nIf the created glossary is not yet ready, you have to wait and check the `ready` status\nof the glossary before using it in a `translate` request.',
      }),
    ),
    source_lang: t.Optional(GlossarySourceLanguageSchema),
    target_lang: t.Optional(GlossaryTargetLanguageSchema),
    creation_time: t.Optional(
      t.Date({
        description:
          'The creation time of the glossary in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
      }),
    ),
    entry_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of entries in the glossary.',
      }),
    ),
  },
  {
    example: {
      glossary_id: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
      ready: true,
      name: 'My Glossary',
      source_lang: 'en',
      target_lang: 'de',
      creation_time: '2021-08-03T14:16:18.329Z',
      entry_count: 1,
    },
  },
)

export const MultilingualGlossarySchema = t.Object(
  {
    glossary_id: t.Optional(GlossaryIdSchema),
    name: t.Optional(GlossaryNameSchema),
    dictionaries: t.Optional(
      t.Array(GlossaryDictionarySchema, {
        description:
          'List of dictionaries contained in this glossary.\nEach dictionary contains a source and target language, as well as pairs of source and target entries.',
      }),
    ),
    creation_time: t.Optional(
      t.Date({
        description:
          'The creation time of the glossary in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
      }),
    ),
  },
  {
    example: {
      glossary_id: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
      name: 'My Glossary',
      dictionaries: [{ source_lang: 'en', target_lang: 'de', entry_count: 1 }],
      creation_time: '2021-08-03T14:16:18.329Z',
    },
  },
)

export const MultilingualGlossaryEntriesSchema = t.Object({
  source_lang: t.Optional(GlossarySourceLanguageSchema),
  target_lang: t.Optional(MultilingualGlossaryTargetLanguageSchema),
  entries: t.Optional(GlossaryEntriesSchema),
  entries_format: t.Optional(GlossaryEntriesFormatSchema),
})

export const MultilingualGlossaryEntriesInformationSchema = t.Object({
  source_lang: t.Optional(GlossarySourceLanguageSchema),
  target_lang: t.Optional(MultilingualGlossaryTargetLanguageSchema),
  entry_count: t.Optional(GlossaryEntryCountSchema),
})

export const MultilingualGlossaryEntriesResponseSchema = t.Object({
  dictionaries: t.Optional(t.Array(MultilingualGlossaryEntriesInformationSchema)),
})

export const OutlineDetectionOptionSchema = t.Boolean({
  description:
    'Disable the automatic detection of XML structure by setting the `outline_detection` parameter\nto `false` and selecting the tags that should be considered structure tags. This will split sentences\nusing the `splitting_tags` parameter.',
  default: true,
})

export const OutlineDetectionOptionStrSchema = t.UnionEnum(['0', '1'], {
  description:
    'Disable the automatic detection of XML structure by setting the `outline_detection` parameter\nto `false` and selecting the tags that should be considered structure tags. This will split sentences\nusing the `splitting_tags` parameter.',
  default: '1',
})

export const PatchMultilingualGlossaryParametersSchema = t.Object({
  name: t.Optional(GlossaryIdSchema),
  dictionaries: t.Optional(
    t.Array(GlossaryDictionarySchema, {
      description:
        'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
    }),
  ),
})

export const SpokenTermsListInputSchema = t.Object({
  lang: t.String({ example: 'en', description: 'Language code (ISO 639-1) for this term list.' }),
  entries: t.String({
    maxLength: 300,
    example: 'DeepL\nAPI\nwebhook',
    description:
      'Newline-separated list of terms, one term per line. Maximum 300 characters total.\n\nTerms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within a list are not allowed (comparison is case-sensitive).\n',
  }),
})

export const CreateSpokenTermsParametersSchema = t.Object({
  name: t.String({
    maxLength: 1024,
    example: 'Technical Terms',
    description: 'Name for the Spoken Terms collection.',
  }),
  term_lists: t.Array(SpokenTermsListInputSchema, {
    description: 'Array of term lists, one per language.',
  }),
})

export const PatchSpokenTermsParametersSchema = t.Object({
  name: t.Optional(
    t.String({
      maxLength: 1024,
      example: 'Updated Technical Terms',
      description: 'New name for the Spoken Terms collection.',
    }),
  ),
  term_lists: t.Optional(
    t.Array(SpokenTermsListInputSchema, {
      description: 'Term lists to merge with existing lists.',
    }),
  ),
})

export const PutSpokenTermsListParametersSchema = t.Object({
  lang: t.String({ example: 'en', description: 'Language code (ISO 639-1) for this term list.' }),
  entries: t.String({
    maxLength: 300,
    example: 'DeepL\nAPI\nwebhook\nintegration',
    description:
      'Newline-separated list of terms, one term per line. Maximum 300 characters total.\n\nTerms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within a list are not allowed (comparison is case-sensitive).\n',
  }),
})

export const SpokenTermsListSchema = t.Object({
  lang: t.Optional(t.String({ example: 'en', description: 'Language code (ISO 639-1).' })),
  entry_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 3,
      description: 'Number of terms in this list.',
    }),
  ),
})

export const SpokenTermsSchema = t.Object({
  spoken_terms_id: t.Optional(
    t.String({
      example: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
      description: 'A unique ID assigned to the Spoken Terms collection.',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'Technical Terms', description: 'Name of the Spoken Terms collection.' }),
  ),
  term_lists: t.Optional(
    t.Array(SpokenTermsListSchema, {
      description: 'List of term lists contained in this collection.',
    }),
  ),
  creation_time: t.Optional(
    t.Date({
      example: '2025-08-03T14:16:18.329Z',
      description:
        'The creation time of the Spoken Terms collection in ISO 8601-1:2019 format (e.g.: `2025-08-03T14:16:18.329Z`).',
    }),
  ),
})

export const SpokenTermsEntriesSchema = t.Object({
  lang: t.Optional(t.String({ example: 'en', description: 'Language code (ISO 639-1).' })),
  entries: t.Optional(
    t.String({ example: 'DeepL\nAPI\nwebhook', description: 'Newline-separated list of terms.' }),
  ),
})

export const PreserveFormattingOptionSchema = t.Boolean({
  description:
    'Sets whether the translation engine should respect the original formatting, even if it would usually\ncorrect some aspects.',
  default: false,
})

export const PreserveFormattingOptionStrSchema = t.UnionEnum(['0', '1'], {
  description:
    'Sets whether the translation engine should respect the original formatting, even if it would usually\ncorrect some aspects.',
  default: '0',
})

export const ShowBilledCharactersSchema = t.Boolean({
  description:
    'When true, the response will include the billed_characters parameter, giving the\nnumber of characters from the request that will be counted by DeepL for billing purposes.',
})

export const SplitSentencesOptionSchema = t.UnionEnum(['0', '1', 'nonewlines'], {
  example: '1',
  description:
    'Sets whether the translation engine should first split the input into sentences.\n\nPossible values are:\n  * 0 - no splitting at all, whole input is treated as one sentence\n  * 1 (default when tag_handling is not set to html) - splits on punctuation and on newlines\n  * nonewlines (default when tag_handling=html) - splits on punctuation only, ignoring newlines',
  default: '1',
})

export const SourceLanguageSchema = t.String({
  example: 'EN',
  description:
    'Language of the text to be translated. If this parameter is omitted, the API will attempt to\ndetect the language of the text and translate it.\n\nFor the full list of supported source languages, see [supported languages](https://developers.deepl.com/docs/getting-started/supported-languages) or query the [`GET /v3/languages` endpoint](https://developers.deepl.com/docs/languages/using-the-languages-api).',
})

export const TranslationMemoryIdSchema = t.String({
  format: 'uuid',
  example: 'a74d88fb-ed2a-4943-a664-a4512398b994',
  description: 'A unique ID assigned to a translation memory.',
})

export const TranslationMemorySourceLanguageSchema = t.UnionEnum(
  [
    'ar',
    'bg',
    'cs',
    'da',
    'de',
    'el',
    'en',
    'es',
    'et',
    'fi',
    'fr',
    'he',
    'hu',
    'id',
    'it',
    'ja',
    'ko',
    'lt',
    'lv',
    'nb',
    'nl',
    'pl',
    'pt',
    'ro',
    'ru',
    'sk',
    'sl',
    'sv',
    'th',
    'tr',
    'uk',
    'vi',
    'zh',
  ],
  {
    example: 'en',
    description: 'The source language of the translation memory.',
    default: undefined,
  },
)

export const TranslationMemoryTargetLanguageSchema = t.UnionEnum(
  [
    'ar',
    'bg',
    'cs',
    'da',
    'de',
    'de-ch',
    'de-de',
    'el',
    'en',
    'en-gb',
    'en-us',
    'es',
    'es-419',
    'es-es',
    'et',
    'fi',
    'fr',
    'fr-ca',
    'fr-fr',
    'he',
    'hu',
    'id',
    'it',
    'ja',
    'ko',
    'lt',
    'lv',
    'nb',
    'nl',
    'pl',
    'pt-br',
    'pt-pt',
    'ro',
    'ru',
    'sk',
    'sl',
    'sv',
    'th',
    'tr',
    'uk',
    'vi',
    'zh',
    'zh-hans',
    'zh-hant',
  ],
  {
    example: 'es',
    description:
      "The list of target languages available in the translation memory. A translation memory's target language must be compatible with the `target_lang` specified in a translation request.",
    default: undefined,
  },
)

export const TranslationMemorySchema = t.Object({
  translation_memory_id: TranslationMemoryIdSchema,
  name: t.String({ example: 'Legal', description: 'Name associated with the translation memory.' }),
  source_language: TranslationMemorySourceLanguageSchema,
  target_languages: t.Array(TranslationMemoryTargetLanguageSchema, {
    example: ['es', 'de'],
    description: 'The list of target languages available in the translation memory.',
  }),
  segment_count: t.Integer({
    maximum: 9007199254740991,
    example: 34,
    description: 'The number of segments stored in the translation memory.',
  }),
  creation_time: t.Optional(
    t.Date({
      example: '2026-04-01T16:34:25.223Z',
      description:
        'The creation time of the translation memory in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
    }),
  ),
  updated_time: t.Optional(
    t.Date({
      example: '2026-04-01T16:34:25.264Z',
      description:
        'The time of the last update to the translation memory in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
    }),
  ),
})

export const TranslationMemoryTargetSegmentSchema = t.Object(
  {
    target_segment_id: t.String({
      example: '9b8a7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d',
      description: 'A unique ID assigned to the target segment.',
    }),
    target_language: TranslationMemoryTargetLanguageSchema,
    target_text: t.String({
      example: 'Dieser Vertrag unterliegt dem Recht der Bundesrepublik Deutschland.',
      description: 'The translated text.',
    }),
    creation_time: t.Optional(
      t.Date({
        example: '2026-04-01T16:34:25.223Z',
        description: 'The time the translation was added, in the ISO 8601-1:2019 format.',
      }),
    ),
    updated_time: t.Optional(
      t.Date({
        example: '2026-04-01T16:34:25.223Z',
        description: 'The time the translation was last changed, in the ISO 8601-1:2019 format.',
      }),
    ),
    last_used_time: t.Optional(
      t.Date({
        example: '2026-08-05T11:02:18.771Z',
        description:
          'The time the translation was last applied to a translation request, in the ISO 8601-1:2019\nformat. Absent if it has never been used.',
      }),
    ),
  },
  { description: 'A translation of a source segment in one target language.' },
)

export const TranslationMemorySegmentSchema = t.Object(
  {
    source_segment_id: t.String({
      example: '4f1c2d3e-8a9b-4c5d-9e6f-7a8b9c0d1e2f',
      description: 'A unique ID assigned to the source segment.',
    }),
    source_text: t.String({
      example: 'This agreement is governed by the laws of Germany.',
      description: 'The source text of the segment.',
    }),
    creation_time: t.Optional(
      t.Date({
        example: '2026-04-01T16:34:25.223Z',
        description: 'The time the segment was added, in the ISO 8601-1:2019 format.',
      }),
    ),
    updated_time: t.Optional(
      t.Date({
        example: '2026-04-01T16:34:25.223Z',
        description: 'The time the segment was last changed, in the ISO 8601-1:2019 format.',
      }),
    ),
    last_used_time: t.Optional(
      t.Date({
        example: '2026-08-05T11:02:18.771Z',
        description:
          'The time the segment was last applied to a translation, in the ISO 8601-1:2019 format. Absent\nif the segment has never been used.',
      }),
    ),
    targets: t.Array(TranslationMemoryTargetSegmentSchema, {
      description: 'The translations of this source segment, one per target language.',
    }),
  },
  { description: 'A source segment stored in a translation memory, with its translations.' },
)

export const CreateTranslationMemoryExportSchema = t.Object(
  {
    job_id: t.String({
      format: 'uuid',
      example: '7c2e5a91-3b8d-4f16-8e0a-6d4c2b7f9a13',
      description: "The identifier of the export job. Use it to poll the job's status.",
    }),
    parameters: t.Object({ translation_memory_id: t.Optional(TranslationMemoryIdSchema) }),
  },
  { description: 'A reference to a translation memory export job.' },
)

export const TranslationMemoryJobResultSchema = t.Object(
  {
    status: t.UnionEnum(['awaiting_input', 'processing', 'completed', 'failed', 'expired'], {
      example: 'completed',
      description:
        "The job's current state:\n * `awaiting_input` - the job exists but the file has not been uploaded yet (import only)\n * `processing` - the file was received and is being processed\n * `completed` - the job finished successfully\n * `failed` - the job did not finish; see `error`\n * `expired` - the job is too old to act on; create a new one",
      default: undefined,
    }),
    status_metadata: t.Optional(
      t.Object(
        {
          required_action: t.Optional(
            t.String({
              example: 'Waiting for upload',
              description: 'What the job is waiting for.',
            }),
          ),
        },
        {
          description:
            'Extra context for states that need you to act. Present only when there is something to do.',
        },
      ),
    ),
    download_url: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://assets.deepl.com/download/7c2e5a91-3b8d-4f16-8e0a-6d4c2b7f9a13',
        description:
          'A short-lived URL to download the exported TMX file from. Present on completed export jobs\nonly. Download the file rather than storing this URL.',
      }),
    ),
    expires_at: t.Optional(
      t.Date({
        example: '2026-08-06T16:05:02.771Z',
        description:
          'The time `download_url` stops working, in the ISO 8601-1:2019 format. Present on completed\nexport jobs only.',
      }),
    ),
    error: t.Optional(
      t.Object(
        {
          message: t.Optional(
            t.String({
              example: 'The uploaded file is not valid TMX.',
              description: 'A description of the failure.',
            }),
          ),
        },
        { description: 'Why the job failed. Present only when `status` is `failed`.' },
      ),
    ),
    translation_memory_id: t.Optional(TranslationMemoryIdSchema),
    skipped_segment_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 12,
        description:
          'How many segments in the uploaded file were not imported, for example because they were\nmalformed or duplicated an existing segment. Present on completed import jobs only. A non-zero\nvalue does not mean the import failed.',
      }),
    ),
  },
  { description: 'The status of a translation memory job and, once it finishes, its output.' },
)

export const TranslationMemoryJobSchema = t.Object(
  {
    job_id: t.String({
      format: 'uuid',
      example: '0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40',
      description: 'The identifier of the job.',
    }),
    product: t.String({
      example: 'translation_memory',
      description: 'The DeepL product the job belongs to. Always `translation_memory`.',
    }),
    operation: t.UnionEnum(['import', 'export'], {
      example: 'import',
      description: 'Which kind of job this is.',
      default: undefined,
    }),
    creation_time: t.Date({
      example: '2026-08-06T15:04:25.223Z',
      description: 'The time the job was created, in the ISO 8601-1:2019 format.',
    }),
    updated_time: t.Date({
      example: '2026-08-06T15:06:11.418Z',
      description: 'The time the job last changed state, in the ISO 8601-1:2019 format.',
    }),
    source_file: t.Optional(
      t.Object(
        {
          content_type: t.Optional(
            t.String({
              example: 'application/xml',
              description: 'The MIME type declared for the uploaded file.',
            }),
          ),
          content_length: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1024,
              description: 'The size in bytes declared for the uploaded file.',
            }),
          ),
        },
        {
          description:
            'The file declared when the import job was created. Omitted for export jobs.',
        },
      ),
    ),
    parameters: t.Object(
      {
        translation_memory_id: t.Optional(TranslationMemoryIdSchema),
        display_name: t.Optional(
          t.String({
            example: 'Legal',
            description: 'The name given to the translation memory the import creates.',
          }),
        ),
      },
      {
        description:
          'The parameters the job was created with. Import jobs report `display_name`; export jobs report\n`translation_memory_id`.',
      },
    ),
    results: t.Array(TranslationMemoryJobResultSchema, {
      description:
        "The job's outcome. This array always holds exactly one entry. It is an array so that jobs\nproducing multiple outputs can be represented without a breaking change.",
    }),
  },
  {
    description:
      "The state of a translation memory import or export job. Fields that do not apply to the job's\n`operation` are omitted.",
  },
)

export const TranslationMemoryThresholdSchema = t.Integer({
  minimum: 0,
  maximum: 100,
  example: 75,
  description:
    'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
  default: 75,
})

export const TagHandlingOptionSchema = t.UnionEnum(['xml', 'html'], {
  example: 'html',
  description:
    'Sets which kind of tags should be handled. Options currently available:\n * `xml`\n * `html`',
  default: undefined,
})

export const TagHandlingVersionOptionSchema = t.UnionEnum(['v2', 'v1'], {
  description:
    'Sets which version of the tag handling algorithm should be used. Options currently available:\n* `v1`: Traditional algorithm (will become deprecated in the future).\n* `v2`: Improved algorithm released in October 2025. This is the default.\n\nThe `tag_handling_version` field in the response shows which version was applied.',
  default: undefined,
})

export const TagCommaSeparatedListSchema = t.String({
  example: 'a,p,span',
  description: 'Comma-separated list of XML tags.',
})

export const NonSplittingTagCommaSeparatedListSchema = TagCommaSeparatedListSchema

export const TagListSchema = t.Array(t.String(), {
  example: ['a', 'p', 'span'],
  description: 'List of XML tags.',
})

export const NonSplittingTagListSchema = TagListSchema

export const SplittingTagCommaSeparatedListSchema = TagCommaSeparatedListSchema

export const SplittingTagListSchema = TagListSchema

export const IgnoreTagCommaSeparatedListSchema = TagCommaSeparatedListSchema

export const IgnoreTagListSchema = TagListSchema

export const TargetLanguageSchema = t.String({
  example: 'DE',
  description:
    'The language into which the text should be translated.\n\nFor the full list of supported target languages, see [supported languages](https://developers.deepl.com/docs/getting-started/supported-languages) or query the [`GET /v3/languages` endpoint](https://developers.deepl.com/docs/languages/using-the-languages-api).',
})

export const TargetLanguageWriteSchema = t.UnionEnum(
  [
    'de',
    'en',
    'en-GB',
    'en-US',
    'es',
    'fr',
    'it',
    'ja',
    'ko',
    'pt',
    'pt-BR',
    'pt-PT',
    'zh',
    'zh-Hans',
  ],
  { example: 'de', description: 'The language for the text improvement.', default: undefined },
)

export const UsageResponseSchema = t.Object({
  character_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 180118,
      description: 'Characters translated so far in the current billing period.',
    }),
  ),
  character_limit: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1250000,
      description:
        'Current maximum number of characters that can be translated per billing period. If cost control is set, the cost control limit will be returned in this field.',
    }),
  ),
  document_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Documents translated so far in the current billing period. Only present for accounts with a document limit.',
    }),
  ),
  document_limit: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Current maximum number of documents that can be translated per billing period. Only present for accounts with a document limit.',
    }),
  ),
  team_document_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Documents translated by all users in the team so far in the current billing period. Only present for accounts with a team document limit.',
    }),
  ),
  team_document_limit: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Current maximum number of documents that can be translated by the team per billing period. Only present for accounts with a team document limit.',
    }),
  ),
  products: t.Optional(
    t.Array(
      t.Object({
        product_type: t.Optional(
          t.String({
            example: 'write',
            description: "The type of product (e.g., 'write', 'translate').",
          }),
        ),
        billing_unit: t.Optional(
          t.UnionEnum(['characters', 'minutes'], {
            example: 'characters',
            description: 'The billing unit for this product type.',
            default: undefined,
          }),
        ),
        api_key_unit_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 0,
            description: 'Units used for this product by this API key in the current period.',
          }),
        ),
        account_unit_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 5643,
            description: 'Total units used for this product in the current period.',
          }),
        ),
        api_key_character_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 0,
            description:
              'Use api_key_unit_count instead. Characters used for this product by this API key in the current period."',
            deprecated: true,
          }),
        ),
        character_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 5643,
            description:
              'Use account_unit_count instead. Total characters used for this product in the current period."',
            deprecated: true,
          }),
        ),
      }),
      { description: 'Only present for API Pro users. Per-product usage details.' },
    ),
  ),
  api_key_character_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 636,
      description:
        'Only present for API Pro users. Total characters used by this API key in the current period.',
    }),
  ),
  api_key_character_limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1000000000000,
      description:
        'Only present for API Pro users. Character limit for this API key in the current period.',
    }),
  ),
  speech_to_text_milliseconds_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Deprecated. Always returns 0. Use speech_to_text_minutes_count instead.',
      deprecated: true,
    }),
  ),
  speech_to_text_milliseconds_limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Deprecated. Always returns 0. Use speech_to_text_minutes_limit instead.',
      deprecated: true,
    }),
  ),
  speech_to_text_minutes_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 30,
      description:
        'Only present for API Pro users. Minutes of speech-to-text used in the current period. Milliseconds are rounded up to the nearest minute.',
    }),
  ),
  speech_to_text_minutes_limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 600,
      description:
        'Only present for API Pro users. Maximum minutes of speech-to-text that can be used in the current billing period.',
    }),
  ),
  speech_to_speech_minutes_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 12,
      description:
        'Only present for API Pro users. Minutes of speech-to-speech used in the current period. Milliseconds are rounded up to the nearest minute.',
    }),
  ),
  speech_to_speech_minutes_limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 600,
      description:
        'Only present for API Pro users. Maximum minutes of speech-to-speech that can be used in the current billing period.',
    }),
  ),
  start_time: t.Optional(
    t.Date({
      example: '2025-05-13T09:18:42Z',
      description:
        'Only present for API Pro users. Start time of the current billing period (ISO 8601).',
    }),
  ),
  end_time: t.Optional(
    t.Date({
      example: '2025-06-13T09:18:42Z',
      description:
        'Only present for API Pro users. End time of the current billing period (ISO 8601).',
    }),
  ),
})

export const VoiceFormalitySchema = t.UnionEnum(['default', 'formal', 'more', 'informal', 'less'], {
  example: 'formal',
  description:
    'Sets whether the translated text should lean towards formal or informal language.\nPossible options are:\n  * `default` - use the default formality for the target language\n  * `formal`/`more` - for a more formal language\n  * `informal`/`less` - for a more informal language',
  default: 'default',
})

export const VoiceMessageFormatSchema = t.UnionEnum(['json', 'msgpack'], {
  example: 'json',
  description:
    'Message encoding format for WebSocket communication. Determines how messages are serialized and transmitted.\nUsing `json`,  messages are JSON-encoded and sent as TEXT WebSocket frames. All binary fields (such as audio data) are base64-encoded strings.\nUsing `msgpack`, messages are MessagePack-encoded and sent as BINARY WebSocket frames. All binary fields (such as audio data) contain raw binary data.\n\nFor more details, see [Message Encoding](/docs/voice/message-encoding).',
  default: 'json',
})

export const VoiceTargetMediaVoiceSchema = t.UnionEnum(['male', 'female', 'match'], {
  example: 'female',
  description:
    "Target audio voice selection for synthesized speech. The default voice is language dependent.\nUse `match` for speaker match, which produces translated speech with a voice close to the speaker's voice. Speaker match is only available for target languages whose translated speech is provided by DeepL, not for languages provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\nRequesting `match` for a target language that does not support it is not an error: the session is created and that language's translated speech uses a preset voice instead.\n",
  default: undefined,
})

export const VoiceSourceMediaContentTypeSchema = t.UnionEnum(
  [
    'audio/auto',
    'audio/flac',
    'audio/mpeg',
    'audio/ogg',
    'audio/webm',
    'audio/x-matroska',
    'audio/ogg;codecs=flac',
    'audio/ogg;codecs=opus',
    'audio/pcm;encoding=alaw;rate=8000',
    'audio/pcm;encoding=ulaw;rate=8000',
    'audio/pcm;encoding=s16le;rate=8000',
    'audio/pcm;encoding=s16le;rate=16000',
    'audio/pcm;encoding=s16le;rate=44100',
    'audio/pcm;encoding=s16le;rate=48000',
    'audio/webm;codecs=opus',
    'audio/x-matroska;codecs=aac',
    'audio/x-matroska;codecs=flac',
    'audio/x-matroska;codecs=mp3',
    'audio/x-matroska;codecs=opus',
  ],
  {
    example: 'audio/ogg;codecs=opus',
    description:
      ' The audio format for streaming, which specifies container, codec, and encoding parameters. See the table below for supported formats. If `audio/auto` is specified, the server will auto-detect the container and codec for all supported combinations, except PCM. That requires explicit encoding parameters. All formats need to be single channel audio.\n \n | Content Type                          | Container                                         | Codec                                     |\n | :------------------------------------ | :------------------------------------------------ | :---------------------------------------- |\n | `audio/auto`                          | Auto-detect: FLAC / Matroska / MPEG / Ogg / WebM  | Auto-detect AAC / FLAC / MP3 / OPUS       |\n | `audio/flac`                          | FLAC (flac)                                       | FLAC                                      |\n | `audio/mpeg`                          | MPEG (mp3/m4a)                                    | MP3                                       |\n | `audio/ogg`                           | Ogg (ogg/oga)                                     | Auto-detect FLAC / OPUS                   |\n | `audio/webm`                          | WebM (webm)                                       | OPUS                                      |\n | `audio/x-matroska`                    | Matroska (mkv/mka)                                | Auto-detect: AAC / FLAC / MP3 / OPUS      |\n | `audio/ogg;codecs=flac`               | Ogg (ogg/oga)                                     | FLAC                                      |\n | `audio/ogg;codecs=opus`               | Ogg (ogg/oga)                                     | OPUS                                      |\n | `audio/pcm;encoding=alaw;rate=8000`   | -                                                 | PCM A-Law 8000 Hz (G.711)                 |\n | `audio/pcm;encoding=ulaw;rate=8000`   | -                                                 | PCM µ-Law 8000 Hz (G.711)                 |\n | `audio/pcm;encoding=s16le;rate=8000`  | -                                                 | PCM signed 16-bit little-endian 8000 Hz   |\n | `audio/pcm;encoding=s16le;rate=16000` | -                                                 | PCM signed 16-bit little-endian 16000 Hz  |\n | `audio/pcm;encoding=s16le;rate=44100` | -                                                 | PCM signed 16-bit little-endian 44100 Hz  |\n | `audio/pcm;encoding=s16le;rate=48000` | -                                                 | PCM signed 16-bit little-endian 48000 Hz  |\n | `audio/webm;codecs=opus`              | WebM (webm)                                       | OPUS                                      |\n | `audio/x-matroska;codecs=aac`         | Matroska (mkv/mka)                                | AAC                                       |\n | `audio/x-matroska;codecs=flac`        | Matroska (mkv/mka)                                | FLAC                                      |\n | `audio/x-matroska;codecs=mp3`         | Matroska (mkv/mka)                                | MP3                                       |\n | `audio/x-matroska;codecs=opus`        | Matroska (mkv/mka)                                | OPUS                                      |\n \n\nWe recommend the following bitrates as good tradeoff between quality and bandwidth:\n - AAC: 96 kbps\n - FLAC: 256 kbps  (16000 Hz)\n - MP3: 128 kbps\n - OPUS: 32 kbps (recommendation for low bandwidth scenarios)\n - PCM: 256 kbps (16000 Hz, default recommendation)\n ',
    default: undefined,
  },
)

export const VoiceSourceLanguageSchema = t.UnionEnum(
  [
    'ar',
    'bg',
    'bn',
    'ca',
    'cs',
    'da',
    'de',
    'el',
    'en',
    'es',
    'et',
    'fi',
    'fr',
    'ga',
    'gl',
    'he',
    'hi',
    'hr',
    'hu',
    'id',
    'it',
    'ja',
    'ko',
    'lt',
    'lv',
    'ms',
    'mt',
    'nb',
    'nl',
    'pl',
    'pt',
    'ro',
    'ru',
    'sk',
    'sl',
    'sv',
    'ta',
    'th',
    'tl',
    'tr',
    'uk',
    'vi',
    'zh',
  ],
  {
    example: 'en',
    description:
      'The source language of the audio stream. It can be left empty or must be one of the supported Voice API source languages and comply with IETF BCP 47 language tags.\nNote: Some source transcription languages are provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
    default: undefined,
  },
)

export const VoiceSourceLanguageModeSchema = t.UnionEnum(['auto', 'fixed'], {
  example: 'fixed',
  description:
    'Controls how the source_language value is used.\n- `auto`: Treats source language as a hint; server can override\n- `fixed`: Treats source language as mandatory; server must use this language',
  default: 'auto',
})

export const VoiceTargetLanguagesSchema = t.Array(
  t.UnionEnum(
    [
      'ar',
      'bg',
      'bn',
      'ca',
      'cs',
      'da',
      'de',
      'el',
      'en',
      'en-GB',
      'en-US',
      'es',
      'es-419',
      'et',
      'fi',
      'fr',
      'fr-CA',
      'fr-FR',
      'ga',
      'gl',
      'he',
      'hi',
      'hr',
      'hu',
      'id',
      'it',
      'ja',
      'ko',
      'lt',
      'lv',
      'ms',
      'mt',
      'nb',
      'nl',
      'pl',
      'pt',
      'pt-BR',
      'pt-PT',
      'ro',
      'ru',
      'sk',
      'sl',
      'sv',
      'ta',
      'th',
      'tl',
      'tr',
      'uk',
      'vi',
      'zh',
      'zh-HANS',
      'zh-HANT',
    ],
    { default: undefined },
  ),
  {
    maxItems: 5,
    example: ['de', 'fr', 'es'],
    description:
      'List of target languages for translation. The stream will emit translations for each language. Language identifiers must comply with IETF BCP 47. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
    default: [],
  },
)

export const VoiceTargetMediaLanguagesSchema = t.Array(
  t.UnionEnum(
    [
      'ar',
      'bg',
      'ca',
      'cs',
      'da',
      'de',
      'el',
      'en',
      'en-GB',
      'en-US',
      'es',
      'es-419',
      'fi',
      'fr',
      'fr-CA',
      'fr-FR',
      'gl',
      'he',
      'hi',
      'hr',
      'hu',
      'id',
      'it',
      'ja',
      'ko',
      'ms',
      'nb',
      'nl',
      'pl',
      'pt',
      'pt-BR',
      'pt-PT',
      'ro',
      'ru',
      'sk',
      'sl',
      'sv',
      'ta',
      'th',
      'tl',
      'tr',
      'uk',
      'vi',
      'zh',
      'zh-HANS',
      'zh-HANT',
    ],
    { default: undefined },
  ),
  {
    maxItems: 1,
    example: ['de'],
    description:
      'List of target languages for which to generate synthesized audio. Languages specified here will automatically be added to target_languages if not already present, ensuring you receive both text translation and audio synthesis for these languages. If omitted, only text transcription and translation will be provided (no audio synthesis). Language identifiers must comply with IETF BCP 47.\nNote: Some translated audio languages are provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
    default: [],
  },
)

export const VoiceTargetMediaContentTypeSchema = t.UnionEnum(
  [
    'audio/flac',
    'video/mp2t;codecs=aac',
    'video/mp2t;codecs=opus',
    'audio/ogg',
    'audio/ogg;codecs=flac',
    'audio/ogg;codecs=opus',
    'audio/opus',
    'audio/pcm;encoding=alaw;rate=8000',
    'audio/pcm;encoding=ulaw;rate=8000',
    'audio/pcm;encoding=s16le;rate=16000',
    'audio/pcm;encoding=s16le;rate=24000',
    'audio/webm',
    'audio/webm;codecs=opus',
    'audio/x-matroska;codecs=aac',
    'audio/x-matroska;codecs=flac',
    'audio/x-matroska;codecs=opus',
  ],
  {
    example: 'audio/webm;codecs=opus',
    description:
      ' The audio format for synthesized target media streaming.\n Specifies container, codec, and encoding parameters for the audio returned in target_media_chunk messages.\n If not specified, defaults to audio/webm;codecs=opus.\n Only applies when target_media_languages is specified.\n \n | Content Type | Container | Codec |\n | :--- | :--- | :--- |\n | `audio/flac` | FLAC (flac) | FLAC 24000 Hz |\n | `video/mp2t;codecs=aac` | MPEG Transport Stream (Audio only) | AAC 70 kbit/s |\n | `video/mp2t;codecs=opus` | MPEG Transport Stream (Audio only) | OPUS 32 kbit/s |\n | `audio/ogg` | Ogg (ogg/oga) | OPUS 32 kbit/s |\n | `audio/ogg;codecs=flac` | Ogg (ogg/oga) | FLAC 24000 Hz |\n | `audio/ogg;codecs=opus` | Ogg (ogg/oga) | OPUS 32 kbit/s |\n | `audio/opus` | - | OPUS 32 kbit/s |\n | `audio/pcm;encoding=alaw;rate=8000` | - | PCM A-Law 8000 Hz (G.711) |\n | `audio/pcm;encoding=ulaw;rate=8000` | - | PCM µ-Law 8000 Hz (G.711) |\n | `audio/pcm;encoding=s16le;rate=16000` | - | PCM signed 16-bit little-endian 16000 Hz |\n | `audio/pcm;encoding=s16le;rate=24000` | - | PCM signed 16-bit little-endian 24000 Hz |\n | `audio/webm` | WebM (webm) | OPUS 32 kbit/s  |\n | `audio/webm;codecs=opus` | WebM (webm) | OPUS 32 kbit/s |\n | `audio/x-matroska;codecs=aac` | Matroska (mkv/mka) | AAC 70 kbit/s |\n | `audio/x-matroska;codecs=flac` | Matroska (mkv/mka) | FLAC 24000 Hz |\n | `audio/x-matroska;codecs=opus` | Matroska (mkv/mka) | OPUS 32 kbit/s |\n \n We recommend the following formats as good tradeoffs between quality and bandwidth:\n - OPUS (WebM): 32 kbps, recommended for low bandwidth scenarios (default)\n - PCM 24kHz: 384 kbps, high quality',
    default: 'audio/webm;codecs=opus',
  },
)

export const VoiceStreamingResponseSchema = t.Object({
  streaming_url: t.String({
    example: 'wss://api.deepl.com/v3/voice/realtime/connect',
    description:
      'The WebSocket URL to use for establishing [the stream connection](/api-reference/voice/websocket-streaming).\n',
  }),
  token: t.String({
    example: 'VGhpcyBpcyBhIGZha2UgdG9rZW4K',
    description:
      'A unique ephemeral token for authentication with the streaming endpoint. Pass this as a query parameter when connecting to [the streaming URL](/api-reference/voice/websocket-streaming). This token is ephemeral and valid for a short time and one-time use only.\n',
  }),
  session_id: t.Optional(
    t.String({
      example: '4f911080-cfe2-41d4-8269-0e6ec15a0354',
      description: 'Internal use only. A unique identifier for the requested stream.\n',
    }),
  ),
})

export const WritingStyleSchema = t.UnionEnum(
  [
    'academic',
    'business',
    'casual',
    'default',
    'simple',
    'prefer_academic',
    'prefer_business',
    'prefer_casual',
    'prefer_simple',
  ],
  {
    description:
      'Specify a style to rephrase your text in a way that fits your audience and goals.\nThe `prefer_` prefix allows falling back to the default style if the language does not yet support styles.',
    default: undefined,
  },
)

export const WritingToneSchema = t.UnionEnum(
  [
    'confident',
    'default',
    'diplomatic',
    'enthusiastic',
    'friendly',
    'prefer_confident',
    'prefer_diplomatic',
    'prefer_enthusiastic',
    'prefer_friendly',
  ],
  {
    description:
      'Specify the desired tone for your text.\nThe `prefer_` prefix allows falling back to the default tone if the language does not yet support tones.',
    default: undefined,
  },
)

export const UsageBreakdownSchema = t.Object(
  {
    total_characters: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 9619,
        description: 'Total number of characters used.',
      }),
    ),
    text_translation_characters: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 4892,
        description: 'Number of characters used for text translation.',
      }),
    ),
    document_translation_characters: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'Number of characters used for document translation.',
      }),
    ),
    text_improvement_characters: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 4727,
        description: 'Number of characters used for text improvement.',
      }),
    ),
    speech_to_text_minutes: t.Optional(
      t.Number({ example: 107.46, description: 'Duration of speech-to-text usage in minutes.' }),
    ),
  },
  { description: 'Breakdown of character usage by category.' },
)

export const KeyUsageItemSchema = t.Object(
  {
    api_key: t.Optional(
      t.String({ example: 'db96****cb2c', description: 'Masked API key identifier.' }),
    ),
    api_key_label: t.Optional(
      t.String({
        example: 'DeepL API Key Prod',
        description: 'Label associated with the API key.',
      }),
    ),
    usage: t.Optional(UsageBreakdownSchema),
  },
  { description: 'Usage statistics for a specific API key and optionally a specific date.' },
)

export const KeyAndDayUsageItemSchema = t.Object(
  {
    api_key: t.Optional(
      t.String({ example: 'db96****cb2c', description: 'Masked API key identifier.' }),
    ),
    api_key_label: t.Optional(
      t.String({
        example: 'DeepL API Key Prod',
        description: 'Label associated with the API key.',
      }),
    ),
    usage_date: t.Optional(
      t.Date({
        example: '2025-09-29T00:00:00Z',
        description: 'The usage date. Only present when group_by is "key_and_day".',
      }),
    ),
    usage: t.Optional(UsageBreakdownSchema),
  },
  { description: 'Usage statistics for a specific API key and optionally a specific date.' },
)

export const AdminUsageReportDataSchema = t.Object(
  {
    total_usage: t.Optional(UsageBreakdownSchema),
    start_date: t.Optional(
      t.Date({
        example: '2025-09-29T00:00:00',
        description: 'Start date of the usage report period.',
      }),
    ),
    end_date: t.Optional(
      t.Date({
        example: '2025-10-01T00:00:00',
        description: 'End date of the usage report period.',
      }),
    ),
    group_by: t.Optional(
      t.UnionEnum(['key', 'key_and_day'], {
        example: 'key_and_day',
        description: 'The grouping method used, if any.',
        default: undefined,
      }),
    ),
    key_usages: t.Optional(
      t.Array(KeyUsageItemSchema, {
        description: "Usage statistics grouped by key. Present when group_by='key'.",
      }),
    ),
    key_and_day_usages: t.Optional(
      t.Array(KeyAndDayUsageItemSchema, {
        description:
          "Usage statistics grouped by key and day. Present when group_by='key_and_day'.",
      }),
    ),
  },
  { description: 'Contains the detailed usage statistics for the specified date range.' },
)

export const AdminUsageReportSchema = t.Object(
  { usage_report: t.Optional(AdminUsageReportDataSchema) },
  { description: 'The response for admin usage statistics.' },
)

export const CustomTagBreakdownSchema = t.Object(
  {
    total_characters: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 380,
        description:
          'Total number of characters used across character-based services. Voice usage is reported in minutes and is not included in this total.\n',
      }),
    ),
    text_translation_characters: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 380,
        description: 'Number of characters used for text translation.',
      }),
    ),
    text_improvement_characters: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'Number of characters used for text improvement.',
      }),
    ),
    speech_to_text_minutes: t.Optional(
      t.Number({ example: 12.5, description: 'Duration of speech-to-text usage in minutes.' }),
    ),
    speech_to_speech_minutes: t.Optional(
      t.Number({ example: 4.2, description: 'Duration of speech-to-speech usage in minutes.' }),
    ),
  },
  { description: 'Breakdown of usage by category for a custom tag.' },
)

export const CustomTagUsageItemSchema = t.Object(
  {
    custom_tag: t.Optional(
      t.String({ example: 'example-custom-tag', description: 'The custom tag identifier.' }),
    ),
    usage_date: t.Optional(
      t.Date({
        example: '2026-05-04T00:00:00Z',
        description: 'The day the usage was recorded. Only returned when `aggregate_by` is `day`.',
      }),
    ),
    breakdown: t.Optional(CustomTagBreakdownSchema),
  },
  { description: 'Usage statistics for a specific custom tag.' },
)

export const CustomTagUsageReportDataSchema = t.Object(
  {
    aggregate_by: t.Optional(
      t.UnionEnum(['period', 'day'], {
        example: 'period',
        description: 'The aggregation method used.',
        default: undefined,
      }),
    ),
    start_date: t.Optional(
      t.Date({
        example: '2026-05-03T00:00:00',
        description: 'Start date of the usage report period.',
      }),
    ),
    end_date: t.Optional(
      t.Date({
        example: '2026-05-05T00:00:00',
        description: 'End date of the usage report period.',
      }),
    ),
    next_page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 2,
          description: 'Cursor for the next page of results. Null if there are no further pages.',
        }),
        t.Null(),
      ]),
    ),
    usage: t.Optional(
      t.Array(CustomTagUsageItemSchema, { description: 'List of custom tag usage entries.' }),
    ),
  },
  {
    description: 'Contains the detailed custom tag usage statistics for the specified date range.',
  },
)

export const CustomTagUsageReportSchema = t.Object(
  { custom_tag_usage_report: t.Optional(CustomTagUsageReportDataSchema) },
  { description: 'The response for admin custom tag usage statistics.' },
)

export const InfrastructureErrorResponseSchema = t.Object(
  {
    error: t.Object({
      message: t.String({
        example: 'Bad Gateway.',
        description: 'A human-readable description of the error.',
      }),
    }),
  },
  {
    description:
      "Error body returned by DeepL's edge infrastructure for failures that occur before a request reaches the API itself. The message is nested under `error`, unlike the application-level `ErrorResponse`. Clients that parse error bodies should handle both shapes.\n",
  },
)

export const ErrorResponseSchema = t.Object({
  message: t.String({ description: 'A human-readable description of the error.' }),
  code: t.Optional(
    t.String({
      example: 'invalid_content_type',
      description:
        'A machine-readable identifier for the error, when available. Clients should match on this value rather than on `message` when branching on error types.',
    }),
  ),
})

export const VoiceTranslateJobSourceContentTypeSchema = t.UnionEnum(
  ['audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/flac', 'audio/mp4', 'audio/webm'],
  { description: 'The MIME type of the source audio file.', default: undefined },
)

export const JobSourceFileRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      example: 'podcast-episode-42.mp3',
      description: 'The file name of the source audio file.',
    }),
    content_type: VoiceTranslateJobSourceContentTypeSchema,
    content_length: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 1073741824,
      example: 15728640,
      description:
        'The size of the source audio file in bytes. Maximum 1 GB (1,073,741,824 bytes).',
    }),
  },
  { description: 'Metadata about the source audio file to be uploaded.' },
)

export const JobSourceFileResponseSchema = t.Object(
  {
    name: t.String({ description: 'The file name of the source audio file.' }),
    content_type: t.String({ description: 'The MIME type of the source audio file.' }),
    content_length: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The size of the source audio file in bytes.',
    }),
  },
  { description: 'Metadata about the uploaded source audio file.' },
)

export const VoiceTranslateJobTargetOutputTypeSchema = t.UnionEnum(
  [
    'text/plain',
    'application/x-subrip',
    'audio/opus',
    'audio/flac',
    'audio/pcm;encoding=s16le;rate=16000',
    'audio/pcm;encoding=s16le;rate=24000',
    'audio/pcm;encoding=ulaw;rate=8000',
    'audio/pcm;encoding=alaw;rate=8000',
    'audio/x-matroska;codecs=aac',
    'audio/x-matroska;codecs=flac',
    'audio/x-matroska;codecs=opus',
    'audio/x-matroska;codecs=pcm_s16le;rate=16000',
    'audio/x-matroska;codecs=pcm_s16le;rate=24000',
    'video/mp2t;codecs=aac',
    'video/mp2t;codecs=opus',
    'audio/ogg;codecs=flac',
    'audio/ogg;codecs=opus',
    'audio/webm;codecs=opus',
  ],
  { description: 'The desired output format for the translation target.', default: undefined },
)

export const VoiceTranslateJobParametersRequestSchema = t.Object(
  { source_language: t.Optional(t.Intersect([SourceLanguageSchema, t.Unknown()])) },
  { description: 'Processing parameters for the voice translation job.' },
)

export const VoiceTranslateJobParametersResponseSchema = t.Object(
  { source_language: t.Optional(t.Intersect([SourceLanguageSchema, t.Unknown()])) },
  { description: 'Processing parameters as applied to the voice translation job.' },
)

export const VoiceTranslateJobTargetRequestSchema = t.Object(
  { language: TargetLanguageSchema, type: VoiceTranslateJobTargetOutputTypeSchema },
  { description: 'A translation target specifying the desired output language and format.' },
)

export const VoiceTranslateJobTargetResponseSchema = t.Object(
  { language: TargetLanguageSchema, type: VoiceTranslateJobTargetOutputTypeSchema },
  { description: 'A translation target as recorded on the job.' },
)

export const VoiceTranslateCreateJobRequestSchema = t.Object({
  source_file: JobSourceFileRequestSchema,
  parameters: t.Optional(VoiceTranslateJobParametersRequestSchema),
  targets: t.Array(VoiceTranslateJobTargetRequestSchema, {
    minItems: 1,
    description: 'One or more translation targets. Each target produces a separate result.',
  }),
})

export const VoiceTranslateCreateJobResponseSchema = t.Object({
  job_id: t.String({ format: 'uuid', description: 'The unique identifier of the created job.' }),
  upload_url: t.String({
    format: 'uri',
    description:
      'The URL to upload the source audio file to via `PUT` with `Content-Type: application/octet-stream`.\nRequires the `Authorization: DeepL-Signature {signature}` header.\nSee [Upload File](/api-reference/jobs-voice-translate#upload-file) for details.',
  }),
  signature: t.String({
    description:
      'A short-lived token used to authorize the file upload. Pass it via the `Authorization` header as `DeepL-Signature {signature}` when uploading to the `upload_url`.',
  }),
  signed_upload_url: t.Optional(
    t.String({
      format: 'uri',
      description:
        'A pre-signed upload URL that does not require an authorization header. Only present when `?include=signed_url` is specified.',
    }),
  ),
})

export const JobUsageSchema = t.Object({
  storage_used: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total storage used by this job in bytes, including source and output files.',
    }),
  ),
})

export const ResultStatusSchema = t.UnionEnum(
  ['pending', 'uploaded', 'processing', 'complete', 'downloaded', 'failed'],
  {
    description:
      'The processing status of a target result.\n- `pending`: Job created, awaiting file upload.\n- `uploaded`: File uploaded, awaiting processing.\n- `processing`: Translation in progress.\n- `complete`: Translation complete, result available for download.\n- `downloaded`: Result has been downloaded. Assets are marked for deletion.\n- `failed`: Processing failed. See the `error` field for details.',
    default: undefined,
  },
)

export const VoiceTranslateJobTargetResultSchema = t.Object(
  {
    status: ResultStatusSchema,
    download_url: t.Optional(
      t.String({
        format: 'uri',
        description:
          'The URL to download the translated result via `GET`.\nRequires the `Authorization: DeepL-Signature {signature}` header.\nOnly present when `status` is `complete`.\nSee [Download Result](/api-reference/jobs-voice-translate#download-result) for details.',
      }),
    ),
    signature: t.Optional(
      t.String({
        description:
          'A short-lived token used to authorize the result download. Only present when `status` is `complete`.',
      }),
    ),
    signed_download_url: t.Optional(
      t.String({
        format: 'uri',
        description:
          'A pre-signed download URL that does not require an authorization header. Only present when `status` is `complete` and `?include=signed_url` is specified.',
      }),
    ),
    error: t.Optional(ErrorResponseSchema),
  },
  { description: 'The processing result for a single translation target.' },
)

export const VoiceTranslateJobStatusResponseSchema = t.Object({
  job_id: t.String({ format: 'uuid', description: 'The unique identifier of the job.' }),
  product: t.String({ example: 'voice', description: 'The product identifier.' }),
  operation: t.String({ example: 'translate', description: 'The operation identifier.' }),
  created_at: t.Date({ description: 'When the job was created (ISO 8601).' }),
  updated_at: t.Date({ description: 'When the job was last updated (ISO 8601).' }),
  usage: JobUsageSchema,
  source_file: JobSourceFileResponseSchema,
  parameters: VoiceTranslateJobParametersResponseSchema,
  targets: t.Array(VoiceTranslateJobTargetResponseSchema, {
    description: 'The translation targets as specified in the create request.',
  }),
  results: t.Array(VoiceTranslateJobTargetResultSchema, {
    description: 'Per-target processing results, in the same order as the `targets` array.',
  }),
})

export const QualityEvaluationProcessingSchema = t.Object({
  job_id: t.String({ example: '04DE5AD98A02647D83285A36021911C6' }),
  status: t.Literal('processing', { example: 'processing' }),
})

export const QualityEvaluationSpanSchema = t.Object(
  {
    start: t.Integer({
      maximum: 9007199254740991,
      example: 23,
      description: 'Inclusive start index. A 0-based Unicode code-point offset.',
    }),
    end: t.Integer({
      maximum: 9007199254740991,
      example: 31,
      description: 'Exclusive end index. A 0-based Unicode code-point offset.',
    }),
  },
  {
    description:
      "A half-open `[start, end)` range of Unicode code points within a segment's source or target text. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
  },
)

export const QualityEvaluationAppliedGlossaryTermPairSchema = t.Object(
  {
    source_term: t.String({
      example: 'forecast',
      description: 'The source term, as defined in the glossary.',
    }),
    target_term: t.String({
      example: 'Prognose',
      description: 'The target term, as applied to the translation.',
    }),
    ranges: t.Array(QualityEvaluationSpanSchema, {
      description:
        'Spans in `target` where the target term was applied, using the same convention as `source_spans` and `target_spans`. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).',
    }),
  },
  { description: "A glossary term pair that was applied to the segment's translation." },
)

export const QualityEvaluationIssueSchema = t.Object({
  type: t.UnionEnum(['Accuracy', 'Fluency', 'Style', 'Miscellaneous', 'InternalTQEError'], {
    example: 'Accuracy',
    description:
      'Top-level category of the issue. See [Type and sub-type values](/api-reference/quality-evaluations/poll#type-and-sub-type-values).',
    default: undefined,
  }),
  sub_type: t.UnionEnum(
    [
      'Addition',
      'Omission',
      'Mistranslation',
      'Over-translation',
      'Under-translation',
      'Untranslated text',
      'Punctuation',
      'Spelling',
      'Grammar',
      'Grammatical register',
      'Inconsistency',
      'Character encoding',
      'Awkward',
      'Inconsistent style',
      'SegmentTooLarge',
    ],
    {
      example: 'Mistranslation',
      description:
        'Finer-grained category within `type`. See [Type and sub-type values](/api-reference/quality-evaluations/poll#type-and-sub-type-values).',
      default: undefined,
    },
  ),
  severity: t.UnionEnum(['Critical', 'Major', 'Minor'], {
    example: 'Critical',
    description:
      'How serious the issue is. See [Severity values](/api-reference/quality-evaluations/poll#severity-values).',
    default: undefined,
  }),
  explanation: t.String({
    example:
      "The source says revenue was '5% above forecast' but the translation says '5 % unter der Prognose' (5% below forecast). This completely reverses the meaning and has financial implications.",
    description: 'Description of the issue. May span multiple sentences.',
  }),
  source_spans: t.Array(QualityEvaluationSpanSchema, {
    description:
      "Spans on the segment's source text where this issue applies. Empty if no source-side highlight. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
  }),
  target_spans: t.Array(QualityEvaluationSpanSchema, {
    description:
      "Spans on the segment's target text where this issue applies. Empty if no target-side highlight. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
  }),
})

export const QualityEvaluationSegmentSchema = t.Object({
  segment_index: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'Zero-based index of this segment within the document, in reading order.',
  }),
  segment_score: t.Number({
    format: 'float',
    minimum: 0,
    maximum: 100,
    example: 38.5,
    description: 'Quality score for this segment, where 0 is lowest and 100 is highest.',
  }),
  source: t.Optional(
    t.String({
      example: 'Our Q3 revenue came in 5% above forecast.',
      description:
        "The segment's source text as the evaluation read it. `source_spans` are offsets into this text. Omitted when the text is unavailable. See [Segment text](/api-reference/quality-evaluations/poll#segment-text).",
    }),
  ),
  target: t.Optional(
    t.String({
      example: 'Unser Q3-Umsatz lag 5 % unter der Prognose.',
      description:
        "The segment's translated text as the evaluation read it. `target_spans` are offsets into this text. Omitted when the text is unavailable. See [Segment text](/api-reference/quality-evaluations/poll#segment-text).",
    }),
  ),
  applied_glossary_term_pairs: t.Optional(
    t.Array(QualityEvaluationAppliedGlossaryTermPairSchema, {
      description:
        'Glossary term pairs applied to this segment when the document was translated, so you can tell which customizations were in play where an issue was reported. Omitted when no term pair was applied.',
    }),
  ),
  errors: t.Array(QualityEvaluationIssueSchema, {
    description: 'Quality issues identified in this segment. Empty if no issues were found.',
  }),
})

export const QualityEvaluationDoneSchema = t.Object(
  {
    job_id: t.String({ example: '04DE5AD98A02647D83285A36021911C6' }),
    status: t.Literal('done', { example: 'done' }),
    segments: t.Array(QualityEvaluationSegmentSchema, {
      description: 'One entry per evaluated segment of the document, in reading order.',
    }),
  },
  { title: 'Done' },
)

export const QualityEvaluationFailedSchema = t.Object(
  {
    job_id: t.String({ example: '04DE5AD98A02647D83285A36021911C6' }),
    status: t.Literal('error', { example: 'error' }),
    error: t.Object({
      code: t.String({
        example: 'evaluation_failed',
        description: 'Machine-readable error code. Currently always `evaluation_failed`.',
      }),
      message: t.String({
        example: 'The evaluation pipeline encountered an unexpected error.',
        description: 'Error message.',
      }),
    }),
  },
  { title: 'Error' },
)

export const QualityEvaluationApiErrorSchema = t.Object({
  message: t.String({ description: 'Error message.' }),
})
