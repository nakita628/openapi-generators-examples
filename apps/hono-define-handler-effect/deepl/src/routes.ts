import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ApiKeyIdSchema = Schema.String.annotate({
  description: 'API key ID. Consists of two valid GUIDs separated by a colon.',
  jsonSchemaExamples: ['ca7d5694-96eb-4263-a9a4-7f7e4211529e:20c2abcf-4c3c-4cd6-8ae8-8bd2a7d4da38'],
})

export type ApiKeyId = Schema.Schema.Type<typeof ApiKeyIdSchema>

export const ApiKeyLabelSchema = Schema.String.annotate({
  description: 'API key label. The default value is `DeepL API Key`.',
  jsonSchemaExamples: ['developer key prod'],
})

export type ApiKeyLabel = Schema.Schema.Type<typeof ApiKeyLabelSchema>

export const ApiKeyUsageCharactersSchema = Schema.Number.annotate({
  description:
    'Restricts the number of total characters (across text translation, document translation, and text improvement) that can be consumed by an API key in a one-month usage period.\n\nSetting the limit to `0` means the API key will not be able to consume characters.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
  jsonSchemaExamples: [5000],
})

export type ApiKeyUsageCharacters = Schema.Schema.Type<typeof ApiKeyUsageCharactersSchema>

export const ApiKeyUsageSpeechToTextMillisecondsSchema = Schema.Number.annotate({
  description:
    'Restricts the number of milliseconds of speech-to-text that can be consumed by an API key in a one-month usage period.\nSetting the limit to `0` means the API key will not be able to consume speech-to-text milliseconds.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
  jsonSchemaExamples: [3600000],
})

export type ApiKeyUsageSpeechToTextMilliseconds = Schema.Schema.Type<
  typeof ApiKeyUsageSpeechToTextMillisecondsSchema
>

export const ApiKeyUsageSpeechToSpeechMillisecondsSchema = Schema.Number.annotate({
  description:
    'Restricts the number of milliseconds of speech-to-speech that can be consumed by an API key in a one-month usage period.\nSetting the limit to `0` means the API key will not be able to consume speech-to-speech milliseconds.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
  jsonSchemaExamples: [3600000],
})

export type ApiKeyUsageSpeechToSpeechMilliseconds = Schema.Schema.Type<
  typeof ApiKeyUsageSpeechToSpeechMillisecondsSchema
>

export const ApiKeySchema = Schema.Struct({
  key_id: Schema.optionalKey(ApiKeyIdSchema),
  label: Schema.optionalKey(ApiKeyLabelSchema),
  creation_time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp when the key was created (ISO 8601 format)',
      jsonSchemaExamples: ['2025-07-08T08:15:29.362Z'],
    }),
  ),
  deactivated_time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp when the key was deactivated (ISO 8601 format). The default value is `null`.',
      jsonSchemaExamples: ['2025-07-09T08:15:29.362Z'],
    }),
  ),
  is_deactivated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag indicating whether the API key is deactivated. The default value is `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  usage_limits: Schema.optionalKey(
    Schema.Struct({
      characters: Schema.optionalKey(ApiKeyUsageCharactersSchema),
      speech_to_text_milliseconds: Schema.optionalKey(ApiKeyUsageSpeechToTextMillisecondsSchema),
      speech_to_speech_milliseconds: Schema.optionalKey(
        ApiKeyUsageSpeechToSpeechMillisecondsSchema,
      ),
    }).annotate({ description: 'Usage limits for the API key.' }),
  ),
}).annotate({ description: 'The API key.' })

export type ApiKey = Schema.Schema.Type<typeof ApiKeySchema>

export const ConfiguredRulesSchema = Schema.Struct({
  dates_and_times: Schema.optionalKey(
    Schema.Struct({
      calendar_era: Schema.optionalKey(
        Schema.Literals(['use_bc_and_ad', 'use_bce_and_ce']).annotate({
          description: 'Formatting options for Calendar Era',
        }),
      ),
      centuries: Schema.optionalKey(
        Schema.Literals([
          'spell_out',
          'use_arabic_numerals',
          'use_numerals',
          'use_roman_numerals',
        ]).annotate({ description: 'Formatting options for Centuries' }),
      ),
      date_format: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Formatting options for Date Format' }),
      ),
      dates_in_numerical_form: Schema.optionalKey(
        Schema.Literals([
          'use_dd_hyphen_mm_hyphen_yyyy',
          'use_dd_period_mm_period_yyyy',
          'use_dd_slash_mm_slash_yyyy',
        ]).annotate({ description: 'Formatting options for Dates In Numerical Form' }),
      ),
      decades: Schema.optionalKey(
        Schema.Literals([
          'spell_out',
          'use_apostrophe_yy',
          'use_yy_for_20th_century_but_yyyy_for_other_centuries',
          'use_yy_without_apostrophe',
          'use_yyyy',
        ]).annotate({ description: 'Formatting options for Decades' }),
      ),
      hours_minutes_seconds_separator: Schema.optionalKey(
        Schema.Literals(['use_colon', 'use_period']).annotate({
          description: 'Formatting options for Hours Minutes Seconds Separator',
        }),
      ),
      hours_minutes_separator: Schema.optionalKey(
        Schema.Literals([
          'use_colon_without_spaces',
          'use_letter_h_with_regular_space_on_either_side',
          'use_letter_h_without_spaces',
        ]).annotate({ description: 'Formatting options for Hours Minutes Separator' }),
      ),
      midnight_in_numerals: Schema.optionalKey(
        Schema.Literals(['use_00_00', 'use_24_00']).annotate({
          description: 'Formatting options for Midnight In Numerals',
        }),
      ),
      single_digit_days_and_months: Schema.optionalKey(
        Schema.Literals(['do_not_use_leading_zero', 'use_leading_zero']).annotate({
          description: 'Formatting options for Single Digit Days And Months',
        }),
      ),
      single_digit_hours: Schema.optionalKey(
        Schema.Literals(['do_not_use_leading_zero', 'use_leading_zero']).annotate({
          description: 'Formatting options for Single Digit Hours',
        }),
      ),
      time_format: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Formatting options for Time Format' }),
      ),
      writing_dates: Schema.optionalKey(
        Schema.Literals(['use_dd_space_spelled_out_month_space_yyyy', 'use_numerals']).annotate({
          description: 'Formatting options for Writing Dates',
        }),
      ),
      years: Schema.optionalKey(
        Schema.Literals([
          'use_apostrophe_yy',
          'use_common_era',
          'use_japanese_imperial_era',
          'use_yyyy',
        ]).annotate({ description: 'Formatting options for Years' }),
      ),
    }),
  ),
  formatting: Schema.optionalKey(
    Schema.Struct({
      email_address_format: Schema.optionalKey(
        Schema.Literals([
          'place_domain_in_parentheses',
          'replace_at_symbol_with_english_word_at_in_brackets_and_replace_periods_with_english_word_dot_in_brackets',
          'replace_at_symbol_with_english_word_at_in_brackets_with_space_on_either_side',
          'replace_at_symbol_with_english_word_at_in_parentheses_with_space_on_either_side',
          'replace_at_symbol_with_english_word_at_with_space_on_either_side',
          'use_standard_format',
        ]).annotate({ description: 'Formatting options for Email Address Format' }),
      ),
      phone_number_country_code_format: Schema.optionalKey(
        Schema.Literals([
          'use_00_before_country_code',
          'use_plus_sign_before_country_code',
        ]).annotate({ description: 'Formatting options for Phone Number Country Code Format' }),
      ),
      phone_number_format: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Formatting options for Phone Number Format' }),
      ),
      space_between_arabic_numerals_and_unit: Schema.optionalKey(
        Schema.Literal('do_not_use').annotate({
          description: 'Formatting options for Space Between Arabic Numerals And Unit',
        }),
      ),
      space_between_chinese_and_english: Schema.optionalKey(
        Schema.Literal('do_not_use').annotate({
          description: 'Formatting options for Space Between Chinese And English',
        }),
      ),
      space_between_chinese_characters_and_arabic_numerals: Schema.optionalKey(
        Schema.Literal('do_not_use').annotate({
          description:
            'Formatting options for Space Between Chinese Characters And Arabic Numerals',
        }),
      ),
    }),
  ),
  numbers: Schema.optionalKey(
    Schema.Struct({
      approximate_numbers: Schema.optionalKey(
        Schema.Literal('use_kanji_numbers').annotate({
          description: 'Formatting options for Approximate Numbers',
        }),
      ),
      currency_format: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Formatting options for Currency Format' }),
      ),
      decimal_numbers_less_than_one: Schema.optionalKey(
        Schema.Literal('always_use_0_before_decimal_separator').annotate({
          description: 'Formatting options for Decimal Numbers Less Than One',
        }),
      ),
      decimal_separator: Schema.optionalKey(
        Schema.Literals([
          'use_comma_and_do_not_use_thousands_separator',
          'use_comma_as_decimal_separator',
          'use_comma_do_not_use_thousands_separator_and_use_period_only_for_radio_stations',
          'use_period_and_do_not_use_thousands_separator',
          'use_period_as_decimal_separator',
        ]).annotate({ description: 'Formatting options for Decimal Separator' }),
      ),
      dimensions_separator: Schema.optionalKey(
        Schema.Literals([
          'use_multiplication_sign_between_dimensions_with_space_on_either_side',
          'use_multiplication_sign_between_dimensions_without_space_on_either_side',
          'use_x_between_dimensions_with_space_on_either_side',
          'use_x_between_dimensions_without_space_on_either_side',
        ]).annotate({ description: 'Formatting options for Dimensions Separator' }),
      ),
      equation_formula_reference: Schema.optionalKey(
        Schema.Literal(
          'always_use_arabic_numerals_to_number_equations_or_formulas_referenced_in_text',
        ).annotate({ description: 'Formatting options for Equation Formula Reference' }),
      ),
      kanji_numbers: Schema.optionalKey(
        Schema.Literal(
          'use_kanji_numbers_for_numbers_in_phrases_and_counting_method_based_on_native_japanese_readings',
        ).annotate({ description: 'Formatting options for Kanji Numbers' }),
      ),
      large_number_format: Schema.optionalKey(
        Schema.Literals([
          'always_use_arabic_numerals',
          'spell_out_large_numbers',
          'use_abbreviations_for_large_numbers',
          'use_chinese_characters_for_ten_thousands_and_hundred_millions',
          'use_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years',
          'use_kanji_for_trillions_hundred_millions_and_ten_thousands',
          'use_korean_words_만_억_조_with_space',
          'use_korean_words_만_억_조_without_space',
        ]).annotate({ description: 'Formatting options for Large Number Format' }),
      ),
      large_sums_of_money: Schema.optionalKey(
        Schema.Literals([
          'spell_out_italian_words_milione_and_miliardo',
          'use_italian_words_mio_and_mrd_instead_of_italian_words_milione_and_miliardo',
        ]).annotate({ description: 'Formatting options for Large Sums Of Money' }),
      ),
      large_sums_of_money_format: Schema.optionalKey(
        Schema.Literals([
          'use_amount_followed_by_abbreviation_for_million_or_billion_without_space',
          'use_amount_followed_by_space_then_abbreviation_for_million_or_billion',
          'use_amount_followed_by_space_then_english_word_million_or_billion',
        ]).annotate({ description: 'Formatting options for Large Sums Of Money Format' }),
      ),
      list_of_measurements_with_units: Schema.optionalKey(
        Schema.Literal('repeat_unit_for_each_measurement_in_list').annotate({
          description: 'Formatting options for List Of Measurements With Units',
        }),
      ),
      mathematical_expression_spacing: Schema.optionalKey(
        Schema.Literal(
          'use_space_between_elements_of_mathematical_expression_or_equation',
        ).annotate({ description: 'Formatting options for Mathematical Expression Spacing' }),
      ),
      number_format: Schema.optionalKey(
        Schema.Literal(
          'use_half_width_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years_and_use_half_width_period_as_decimal_separator',
        ).annotate({ description: 'Formatting options for Number Format' }),
      ),
      number_separator: Schema.optionalKey(
        Schema.Literals([
          'do_not_use_chinese_comma_to_separate_numbers_indicating_approximate_value',
          'use_chinese_comma_to_separate_numbers_in_abbreviations',
        ]).annotate({ description: 'Formatting options for Number Separator' }),
      ),
      numbers_of_5_digits_or_more: Schema.optionalKey(
        Schema.Literals([
          'use_comma_as_decimal_separator_and_period_as_thousands_separator',
          'use_comma_as_decimal_separator_and_space_as_thousands_separator',
          'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations',
          'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations',
          'use_period_as_decimal_separator_and_comma_as_thousands_separator',
          'use_period_as_decimal_separator_and_space_as_thousands_separator',
        ]).annotate({ description: 'Formatting options for Numbers Of 5 Digits Or More' }),
      ),
      numbers_up_to_4_digits: Schema.optionalKey(
        Schema.Literals([
          'use_comma_as_decimal_separator_and_period_as_thousands_separator',
          'use_comma_as_decimal_separator_and_space_as_thousands_separator',
          'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations',
          'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations',
          'use_period_as_decimal_separator_and_comma_as_thousands_separator',
          'use_period_as_decimal_separator_and_space_as_thousands_separator',
        ]).annotate({ description: 'Formatting options for Numbers Up To 4 Digits' }),
      ),
      percentage_format: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Formatting options for Percentage Format' }),
      ),
      reference_to_symbol: Schema.optionalKey(
        Schema.Literal('spell_out_symbol_name_followed_by_symbol_in_parentheses').annotate({
          description: 'Formatting options for Reference To Symbol',
        }),
      ),
      spelling_out_units: Schema.optionalKey(
        Schema.Literals([
          'abbreviate_units_of_measure_when_used_with_numeral_but_spell_out_when_used_without_numeral',
          'always_abbreviate_units_of_measure',
          'always_spell_out_units_of_measure',
          'spell_out_units_in_korean',
          'spell_out_units_of_measure_when_used_with_spelled_out_numbers_but_abbreviate_when_used_with_numeral',
          'spell_out_units_of_measure_with_katakana_or_katakana_and_kanji',
          'use_si_symbols',
          'use_unit_symbols',
        ]).annotate({ description: 'Formatting options for Spelling Out Units' }),
      ),
      temperature_format: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Formatting options for Temperature Format' }),
      ),
      thousands_separator: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Formatting options for Thousands Separator' }),
      ),
      units_of_measure_spacing: Schema.optionalKey(
        Schema.Literals([
          'do_not_use_space_between_numeral_and_unit_of_measure',
          'use_space_between_numeral_and_unit_of_measure',
        ]).annotate({ description: 'Formatting options for Units Of Measure Spacing' }),
      ),
      use_of_hiragana_and_kanji: Schema.optionalKey(
        Schema.Literal(
          'use_hiragana_japanese_word_か所_or_か月_when_using_arabic_numerals_in_horizontal_writing_but_use_kanji_japanese_word_箇所_or_箇月_when_using_kanji_numbers',
        ).annotate({ description: 'Formatting options for Use Of Hiragana And Kanji' }),
      ),
      writing_numbers: Schema.optionalKey(
        Schema.Literals([
          'always_use_kanji_numbers',
          'use_arabic_numerals',
          'use_full_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural',
          'use_half_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural',
        ]).annotate({ description: 'Formatting options for Writing Numbers' }),
      ),
      zero_format: Schema.optionalKey(
        Schema.Literals([
          'use_chinese_word_〇_for_numbering',
          'use_chinese_word_零_for_measurement',
        ]).annotate({ description: 'Formatting options for Zero Format' }),
      ),
    }),
  ),
  punctuation: Schema.optionalKey(
    Schema.Struct({
      abbreviations: Schema.optionalKey(
        Schema.Literals([
          'do_not_separate_abbreviated_words',
          'separate_each_abbreviated_word_with_period_and_space',
          'separate_each_abbreviated_word_with_period_without_space',
          'separate_each_abbreviated_word_with_space_without_period',
        ]).annotate({ description: 'Formatting options for Abbreviations' }),
      ),
      acronyms: Schema.optionalKey(
        Schema.Literal('do_not_use_periods').annotate({
          description: 'Formatting options for Acronyms',
        }),
      ),
      ampersand_abbreviation_spacing: Schema.optionalKey(
        Schema.Literals([
          'do_not_use_spaces_before_and_after_ampersand_as_part_of_abbreviation',
          'use_spaces_before_and_after_ampersand_as_part_of_abbreviation',
        ]).annotate({ description: 'Formatting options for Ampersand Abbreviation Spacing' }),
      ),
      ampersand_usage: Schema.optionalKey(
        Schema.Literals([
          'use_english_word_and_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations',
          'use_full_width_ampersand',
          'use_german_word_und_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations',
          'use_half_width_ampersand',
        ]).annotate({ description: 'Formatting options for Ampersand Usage' }),
      ),
      apostrophe: Schema.optionalKey(
        Schema.Literals(['use_curly_apostrophes', 'use_straight_apostrophes']).annotate({
          description: 'Formatting options for Apostrophe',
        }),
      ),
      bracket: Schema.optionalKey(
        Schema.Literals([
          'use_hexagonal_brackets',
          'use_lenticular_brackets',
          'use_parentheses',
          'use_square_brackets_for_nationality_and_hexagonal_brackets_for_historical_period',
        ]).annotate({ description: 'Formatting options for Bracket' }),
      ),
      chinese_mixed_with_english: Schema.optionalKey(
        Schema.Literals([
          'do_not_place_english_in_quotation_marks',
          'place_english_in_quotation_marks',
        ]).annotate({ description: 'Formatting options for Chinese Mixed With English' }),
      ),
      colon: Schema.optionalKey(
        Schema.Literals(['use_full_width_colon', 'use_half_width_colon']).annotate({
          description: 'Formatting options for Colon',
        }),
      ),
      colon_between_hours_and_minutes_or_chapters_and_verses: Schema.optionalKey(
        Schema.Literal('do_not_use_space_before_or_after_colon').annotate({
          description:
            'Formatting options for Colon Between Hours And Minutes Or Chapters And Verses',
        }),
      ),
      colon_in_heading: Schema.optionalKey(
        Schema.Literal('use_space_after_colon_not_before').annotate({
          description: 'Formatting options for Colon In Heading',
        }),
      ),
      colon_to_replace_versus_or_to: Schema.optionalKey(
        Schema.Literal('do_not_use_space_before_or_after_colon').annotate({
          description: 'Formatting options for Colon To Replace Versus Or To',
        }),
      ),
      comma_after_conjunctive_adverbs: Schema.optionalKey(
        Schema.Literals(['do_not_use', 'use']).annotate({
          description: 'Formatting options for Comma After Conjunctive Adverbs',
        }),
      ),
      comma_after_i_e_and_e_g: Schema.optionalKey(
        Schema.Literals(['do_not_use', 'use']).annotate({
          description: 'Formatting options for Comma After I E And E G',
        }),
      ),
      comma_after_short_introductory_phrase: Schema.optionalKey(
        Schema.Literals(['do_not_use', 'use']).annotate({
          description: 'Formatting options for Comma After Short Introductory Phrase',
        }),
      ),
      comma_and_semicolon: Schema.optionalKey(
        Schema.Literals(['use_comma_between_clauses', 'use_semicolon_between_clauses']).annotate({
          description: 'Formatting options for Comma And Semicolon',
        }),
      ),
      corner_bracket_and_periods: Schema.optionalKey(
        Schema.Literal('add_period_after_closing_corner_bracket_at_end_of_sentence').annotate({
          description: 'Formatting options for Corner Bracket And Periods',
        }),
      ),
      corner_brackets_and_periods: Schema.optionalKey(
        Schema.Literal(
          'do_not_add_period_before_closing_corner_bracket_when_sentence_continues',
        ).annotate({ description: 'Formatting options for Corner Brackets And Periods' }),
      ),
      dash: Schema.optionalKey(
        Schema.Literals(['use_em_dash', 'use_hyphen', 'use_tilde']).annotate({
          description: 'Formatting options for Dash',
        }),
      ),
      ellipsis: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Formatting options for Ellipsis' }),
      ),
      em_dash: Schema.optionalKey(
        Schema.Literal('use_double_em_dash').annotate({
          description: 'Formatting options for Em Dash',
        }),
      ),
      emphasis: Schema.optionalKey(
        Schema.Literal('use_double_corner_brackets').annotate({
          description: 'Formatting options for Emphasis',
        }),
      ),
      exclamation_marks: Schema.optionalKey(
        Schema.Literal('do_not_use').annotate({
          description: 'Formatting options for Exclamation Marks',
        }),
      ),
      explanatory_note_indicator: Schema.optionalKey(
        Schema.Literals(['use_double_em_dash', 'use_parentheses']).annotate({
          description: 'Formatting options for Explanatory Note Indicator',
        }),
      ),
      full_sentence_in_round_brackets: Schema.optionalKey(
        Schema.Literal('add_period_before_closing_round_bracket').annotate({
          description: 'Formatting options for Full Sentence In Round Brackets',
        }),
      ),
      highlighting_specific_expressions: Schema.optionalKey(
        Schema.Literals([
          'use_single_curly_quotation_marks',
          'use_single_straight_quotation_marks',
        ]).annotate({ description: 'Formatting options for Highlighting Specific Expressions' }),
      ),
      japanese_reference_materials: Schema.optionalKey(
        Schema.Literal('use_double_corner_brackets').annotate({
          description: 'Formatting options for Japanese Reference Materials',
        }),
      ),
      parentheses_for_supplementary_information: Schema.optionalKey(
        Schema.Literal('use_parentheses_without_space_on_either_side').annotate({
          description: 'Formatting options for Parentheses For Supplementary Information',
        }),
      ),
      passage_of_time_and_movement_between_locations: Schema.optionalKey(
        Schema.Literal('use_double_em_dash').annotate({
          description: 'Formatting options for Passage Of Time And Movement Between Locations',
        }),
      ),
      periods_and_commas: Schema.optionalKey(
        Schema.Literals([
          'use_full_width_japanese_periods_and_full_width_japanese_commas',
          'use_full_width_japanese_periods_and_full_width_non_japanese_commas',
          'use_full_width_non_japanese_periods_and_full_width_japanese_commas',
          'use_full_width_non_japanese_periods_and_full_width_non_japanese_commas',
        ]).annotate({ description: 'Formatting options for Periods And Commas' }),
      ),
      periods_in_academic_degrees: Schema.optionalKey(
        Schema.Literals(['do_not_use', 'use']).annotate({
          description: 'Formatting options for Periods In Academic Degrees',
        }),
      ),
      periods_in_direct_quotes: Schema.optionalKey(
        Schema.Literals(['do_not_use', 'use']).annotate({
          description: 'Formatting options for Periods In Direct Quotes',
        }),
      ),
      periods_in_uppercase_initialisms_and_acronyms: Schema.optionalKey(
        Schema.Literal('do_not_use').annotate({
          description: 'Formatting options for Periods In Uppercase Initialisms And Acronyms',
        }),
      ),
      plus_sign_usage: Schema.optionalKey(
        Schema.Literal(
          'do_not_use_plus_sign_to_symbolize_english_word_and_unless_it_is_part_of_a_proper_noun',
        ).annotate({ description: 'Formatting options for Plus Sign Usage' }),
      ),
      possessives_of_proper_names_ending_in_s_style: Schema.optionalKey(
        Schema.Literals(['add_apostrophe_only', 'add_apostrophe_s']).annotate({
          description: 'Formatting options for Possessives Of Proper Names Ending In S Style',
        }),
      ),
      quotation_mark: Schema.optionalKey(
        Schema.Literals([
          'use_curly_quotation_marks',
          'use_double_curly_quotation_marks',
          'use_double_straight_quotation_marks',
          'use_guillemets',
          'use_straight_quotation_marks',
        ]).annotate({ description: 'Formatting options for Quotation Mark' }),
      ),
      quotation_mark_and_apostrophe: Schema.optionalKey(
        Schema.Literals([
          'use_curly_quotation_marks_and_apostrophes',
          'use_double_and_single_curly_quotation_marks_and_curly_apostrophes',
          'use_double_and_single_straight_quotation_marks_and_straight_apostrophes',
          'use_guillemets_and_curly_apostrophes',
          'use_guillemets_and_straight_apostrophes',
          'use_straight_quotation_marks_and_apostrophes',
        ]).annotate({ description: 'Formatting options for Quotation Mark And Apostrophe' }),
      ),
      quotation_style: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Formatting options for Quotation Style' }),
      ),
      range_indicator: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Formatting options for Range Indicator' }),
      ),
      related_phrases_indicator: Schema.optionalKey(
        Schema.Literals(['use_comma', 'use_hyphen', 'use_middle_dot']).annotate({
          description: 'Formatting options for Related Phrases Indicator',
        }),
      ),
      round_brackets: Schema.optionalKey(
        Schema.Literals([
          'use_full_width_round_brackets',
          'use_half_width_round_brackets',
        ]).annotate({ description: 'Formatting options for Round Brackets' }),
      ),
      salutation: Schema.optionalKey(
        Schema.Literals([
          'do_not_use_comma_after_salutation_capitalize_following_word',
          'use_colon_after_salutation',
          'use_comma_after_salutation',
          'use_exclamation_mark_after_salutation',
        ]).annotate({ description: 'Formatting options for Salutation' }),
      ),
      sentence_break_indicator: Schema.optionalKey(
        Schema.Literals([
          'use_em_dash_with_space_on_either_side',
          'use_em_dash_without_space_on_either_side',
          'use_en_dash_with_space_on_either_side',
        ]).annotate({ description: 'Formatting options for Sentence Break Indicator' }),
      ),
      serial_comma: Schema.optionalKey(
        Schema.Literals([
          'do_not_use',
          'do_not_use_serial_comma_when_using_chinese_comma',
          'use',
          'use_serial_comma_when_using_comma',
        ]).annotate({ description: 'Formatting options for Serial Comma' }),
      ),
      setting_off_non_quoted_phrases: Schema.optionalKey(
        Schema.Literals([
          'use_full_width_quotation_marks',
          'use_half_width_quotation_marks',
        ]).annotate({ description: 'Formatting options for Setting Off Non Quoted Phrases' }),
      ),
      slash: Schema.optionalKey(
        Schema.Literals([
          'do_not_use_spaces_before_and_after_slashes',
          'use_spaces_before_and_after_slashes',
          'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_and_after_slash',
          'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_or_after_slash',
        ]).annotate({ description: 'Formatting options for Slash' }),
      ),
      slash_usage: Schema.optionalKey(
        Schema.Literal('do_not_use_slash_to_symbolize_english_word_or').annotate({
          description: 'Formatting options for Slash Usage',
        }),
      ),
      spacing_and_punctuation: Schema.optionalKey(
        Schema.Literals(['do_not_use_space', 'use_regular_space']).annotate({
          description: 'Formatting options for Spacing And Punctuation',
        }),
      ),
      text_in_round_brackets_referring_to_previous_sentence: Schema.optionalKey(
        Schema.Literals([
          'add_period_after_closing_round_bracket',
          'add_period_before_closing_round_bracket',
        ]).annotate({
          description:
            'Formatting options for Text In Round Brackets Referring To Previous Sentence',
        }),
      ),
      text_in_round_brackets_supplementing_preceding_text: Schema.optionalKey(
        Schema.Literal('add_period_after_closing_round_bracket').annotate({
          description: 'Formatting options for Text In Round Brackets Supplementing Preceding Text',
        }),
      ),
      titles_of_books_and_newspapers: Schema.optionalKey(
        Schema.Literals([
          'use_double_angle_brackets',
          'use_double_corner_brackets',
          'use_double_straight_quotation_marks',
        ]).annotate({ description: 'Formatting options for Titles Of Books And Newspapers' }),
      ),
      titles_of_creative_works_trade_names_laws_and_regulations: Schema.optionalKey(
        Schema.Literals([
          'use_single_angle_brackets',
          'use_single_corner_brackets',
          'use_single_straight_quotation_marks',
        ]).annotate({
          description:
            'Formatting options for Titles Of Creative Works Trade Names Laws And Regulations',
        }),
      ),
      uppercase_acronyms: Schema.optionalKey(
        Schema.Literals(['do_not_use_spaces', 'use_spaces']).annotate({
          description: 'Formatting options for Uppercase Acronyms',
        }),
      ),
    }),
  ),
  spelling_and_grammar: Schema.optionalKey(
    Schema.Struct({
      abbreviating_french_word_numero: Schema.optionalKey(
        Schema.Literals([
          'abbreviate_as_n_then_degree_symbol',
          'abbreviate_as_n_then_o_in_superscript',
          'abbreviate_as_no',
        ]).annotate({ description: 'Formatting options for Abbreviating French Word Numero' }),
      ),
      abbreviation_usage: Schema.optionalKey(
        Schema.Literals([
          'do_not_use_abbreviations',
          'do_not_use_abbreviations_unless_necessary',
          'use_abbreviations',
          'use_abbreviations_as_needed',
        ]).annotate({ description: 'Formatting options for Abbreviation Usage' }),
      ),
      accents_and_cedillas: Schema.optionalKey(
        Schema.Literals([
          'do_not_use_on_capital_letters',
          'never_use',
          'use_even_on_capital_letters',
        ]).annotate({ description: 'Formatting options for Accents And Cedillas' }),
      ),
      accents_in_verbs_conjugated_like_french_word_céder: Schema.optionalKey(
        Schema.Literals(['use_acute_accent', 'use_grave_accent']).annotate({
          description: 'Formatting options for Accents In Verbs Conjugated Like French Word Céder',
        }),
      ),
      accents_with_subject_verb_inversion: Schema.optionalKey(
        Schema.Literals(['use_acute_accent', 'use_grave_accent']).annotate({
          description: 'Formatting options for Accents With Subject Verb Inversion',
        }),
      ),
      active_passive_voice: Schema.optionalKey(
        Schema.Literals([
          'use_active_voice_if_subject_is_prominent_and_agent_is_clear',
          'use_active_voice_to_describe_operations_with_user_as_subject',
          'use_active_voice_unless_agent_is_unknown_or_irrelevant',
          'use_passive_voice_as_needed',
          'use_passive_voice_for_automatic_operations_from_user_perspective',
          'use_passive_voice_if_agent_is_unknown_or_irrelevant',
        ]).annotate({ description: 'Formatting options for Active Passive Voice' }),
      ),
      all_caps: Schema.optionalKey(
        Schema.Literals([
          'do_not_use_all_caps_except_for_acronyms_initialisms_or_proper_nouns',
          'do_not_use_all_caps_except_for_acronyms_or_brand_names',
        ]).annotate({ description: 'Formatting options for All Caps' }),
      ),
      complete_sentences: Schema.optionalKey(
        Schema.Literal('always_write_complete_sentences').annotate({
          description: 'Formatting options for Complete Sentences',
        }),
      ),
      compound_nouns: Schema.optionalKey(
        Schema.Literals(['write_as_one_word', 'write_with_hyphen']).annotate({
          description: 'Formatting options for Compound Nouns',
        }),
      ),
      conjunctions: Schema.optionalKey(
        Schema.Literal('never_start_sentence_with_coordinating_conjunction').annotate({
          description: 'Formatting options for Conjunctions',
        }),
      ),
      contractions: Schema.optionalKey(
        Schema.Literals([
          'do_not_use_contractions',
          'use_contractions',
          'use_contractions_but_avoid_negative_contractions',
        ]).annotate({ description: 'Formatting options for Contractions' }),
      ),
      established_loanwords: Schema.optionalKey(
        Schema.Literals(['use_as_is', 'use_native_or_sino_korean_equivalents']).annotate({
          description: 'Formatting options for Established Loanwords',
        }),
      ),
      eszett: Schema.optionalKey(
        Schema.Literal('replace_eszett_with_ss').annotate({
          description: 'Formatting options for Eszett',
        }),
      ),
      foreign_word_translation: Schema.optionalKey(
        Schema.Literals([
          'use_equivalent_expressions_in_chinese',
          'use_foreign_forms_or_abbreviations_for_technical_terms_or_brand_names',
          'use_literal_translation',
          'use_localized_names_for_brands_with_official_chinese_translations',
          'use_mixture_of_transliteration_and_translation',
          'use_transliteration',
        ]).annotate({ description: 'Formatting options for Foreign Word Translation' }),
      ),
      french_verbs_ending_in_eler_and_eter: Schema.optionalKey(
        Schema.Literals([
          'transcribe_open_e_sound_by_doubling_next_consonant',
          'transcribe_open_e_sound_with_grave_accent',
        ]).annotate({ description: 'Formatting options for French Verbs Ending In Eler And Eter' }),
      ),
      i_and_u_with_circumflex_accents: Schema.optionalKey(
        Schema.Literals([
          'do_not_use_circumflex_accents_except_in_verbs_and_to_distinguish_homophones',
          'use_circumflex_accents',
        ]).annotate({ description: 'Formatting options for I And U With Circumflex Accents' }),
      ),
      informal_address_pronouns: Schema.optionalKey(
        Schema.Literals([
          'capitalize_informal_address_pronouns',
          'do_not_capitalize_informal_address_pronouns',
        ]).annotate({ description: 'Formatting options for Informal Address Pronouns' }),
      ),
      latin_abbreviations: Schema.optionalKey(
        Schema.Literal('do_not_use_latin_abbreviations').annotate({
          description: 'Formatting options for Latin Abbreviations',
        }),
      ),
      passive_voice: Schema.optionalKey(
        Schema.Literal('avoid_passive_voice_when_agent_is_known').annotate({
          description: 'Formatting options for Passive Voice',
        }),
      ),
      past_participle_of_french_word_laisser_followed_by_infinitive: Schema.optionalKey(
        Schema.Literals([
          'make_french_word_laisser_agree_with_direct_object_complement_if_it_appears_before_verb',
          'use_invariable_form_french_word_laissé',
        ]).annotate({
          description:
            'Formatting options for Past Participle Of French Word Laisser Followed By Infinitive',
        }),
      ),
      personal_titles: Schema.optionalKey(
        Schema.Literals(['abbreviate', 'do_not_abbreviate']).annotate({
          description: 'Formatting options for Personal Titles',
        }),
      ),
      pluralizing_foreign_words: Schema.optionalKey(
        Schema.Literals(['use_french_spelling_rules', 'use_original_language_spelling']).annotate({
          description: 'Formatting options for Pluralizing Foreign Words',
        }),
      ),
      quotation_modification: Schema.optionalKey(
        Schema.Literals([
          'do_not_modify_text_in_quotation_marks',
          'modify_text_in_quotation_marks_according_to_custom_rules',
        ]).annotate({ description: 'Formatting options for Quotation Modification' }),
      ),
      spanish_word_solo: Schema.optionalKey(
        Schema.Literals([
          'never_use_acute_accent',
          'use_acute_accent_when_used_as_adverb',
        ]).annotate({ description: 'Formatting options for Spanish Word Solo' }),
      ),
      special_characters: Schema.optionalKey(
        Schema.Literal('never_use_symbols').annotate({
          description: 'Formatting options for Special Characters',
        }),
      ),
      spelled_out_numbers: Schema.optionalKey(
        Schema.Literals([
          'use_hyphens',
          'use_hyphens_between_elements_under_100_and_not_separated_by_french_word_et',
        ]).annotate({ description: 'Formatting options for Spelled Out Numbers' }),
      ),
      umlauts: Schema.optionalKey(
        Schema.Literal('replace_umlauts_with_ae_oe_ue').annotate({
          description: 'Formatting options for Umlauts',
        }),
      ),
      unestablished_loanwords: Schema.optionalKey(
        Schema.Literals([
          'paraphrase_in_korean',
          'use_as_is',
          'use_as_is_with_explanation_in_parentheses',
        ]).annotate({ description: 'Formatting options for Unestablished Loanwords' }),
      ),
    }),
  ),
  style_and_tone: Schema.optionalKey(
    Schema.Struct({
      abbreviations: Schema.optionalKey(
        Schema.Literals([
          'avoid_abbreviations_and_symbols_that_can_be_spelled_out_easily',
          'use_abbreviations_and_symbols',
        ]).annotate({ description: 'Formatting options for Abbreviations' }),
      ),
      addressing_non_binary_people: Schema.optionalKey(
        Schema.Literals(['use_spanish_word_elle', 'use_spanish_word_ellx']).annotate({
          description: 'Formatting options for Addressing Non Binary People',
        }),
      ),
      addressing_the_reader: Schema.optionalKey(
        Schema.Literals([
          'use_formal_french_word_vous',
          'use_formal_italian_word_lei',
          'use_informal_french_word_tu',
          'use_informal_italian_word_tu',
        ]).annotate({ description: 'Formatting options for Addressing The Reader' }),
      ),
      anglicisms: Schema.optionalKey(
        Schema.Literal('avoid_anglicisms_when_there_is_a_french_equivalent').annotate({
          description: 'Formatting options for Anglicisms',
        }),
      ),
      binary_representation_of_gender: Schema.optionalKey(
        Schema.Literals([
          'avoid_binary_representation_of_gender_when_gender_neutral_language_can_be_used',
          'replace_binary_representations_of_gender_with_gender_neutral_language',
          'use_neutral_pronouns',
        ]).annotate({ description: 'Formatting options for Binary Representation Of Gender' }),
      ),
      complex_sentences: Schema.optionalKey(
        Schema.Literal('avoid_unnecessarily_complex_sentences').annotate({
          description: 'Formatting options for Complex Sentences',
        }),
      ),
      country_names: Schema.optionalKey(
        Schema.Literals(['use_long_form', 'use_short_form']).annotate({
          description: 'Formatting options for Country Names',
        }),
      ),
      declarative_endings: Schema.optionalKey(
        Schema.Literals([
          'mix_hapsho_and_haeyo_styles',
          'use_hae_style',
          'use_haeyo_style',
          'use_hapsho_style',
          'use_hara_style',
        ]).annotate({ description: 'Formatting options for Declarative Endings' }),
      ),
      default_first_person_pronoun: Schema.optionalKey(
        Schema.Literals([
          'do_not_use_first_person_pronouns',
          'omit_first_person_subject_when_clear_from_context',
          'use_first_person_pronouns',
        ]).annotate({ description: 'Formatting options for Default First Person Pronoun' }),
      ),
      default_second_person_pronoun: Schema.optionalKey(
        Schema.Literals([
          'do_not_use_second_person_pronouns',
          'use_second_person_pronouns',
        ]).annotate({ description: 'Formatting options for Default Second Person Pronoun' }),
      ),
      directional_language: Schema.optionalKey(
        Schema.Literal('do_not_use_directional_language').annotate({
          description: 'Formatting options for Directional Language',
        }),
      ),
      double_negatives: Schema.optionalKey(
        Schema.Literals(['do_not_use_double_negatives', 'use_double_negatives']).annotate({
          description: 'Formatting options for Double Negatives',
        }),
      ),
      formality: Schema.optionalKey(
        Schema.Literals(['use_casual_tone', 'use_formal_tone']).annotate({
          description: 'Formatting options for Formality',
        }),
      ),
      gender_neutral_language_readability: Schema.optionalKey(
        Schema.Literal(
          'use_generic_masculine_for_common_compound_nouns_if_it_increases_readability',
        ).annotate({ description: 'Formatting options for Gender Neutral Language Readability' }),
      ),
      gender_unspecified: Schema.optionalKey(
        Schema.Literals([
          'use_both_masculine_and_feminine_forms',
          'use_gender_neutral_terms',
          'use_masculine_form_only',
          'use_middle_dots',
          'use_parentheses',
          'use_periods',
        ]).annotate({ description: 'Formatting options for Gender Unspecified' }),
      ),
      gender_unspecified_or_mixed: Schema.optionalKey(
        Schema.Literals([
          'use_both_feminine_and_masculine_forms',
          'use_feminine_form_only',
          'use_inclusive_nouns_and_adjectives',
          'use_masculine_form_only',
          'use_neutral_nouns_and_adjectives',
        ]).annotate({ description: 'Formatting options for Gender Unspecified Or Mixed' }),
      ),
      idioms_colloquialisms_and_culture_specific_references: Schema.optionalKey(
        Schema.Literal('do_not_use').annotate({
          description:
            'Formatting options for Idioms Colloquialisms And Culture Specific References',
        }),
      ),
      inflected_words_masculine_noun_agreement: Schema.optionalKey(
        Schema.Literal('place_masculine_nouns_closest_to_inflected_words').annotate({
          description: 'Formatting options for Inflected Words Masculine Noun Agreement',
        }),
      ),
      instructions_style: Schema.optionalKey(
        Schema.Literals([
          'use_imperative',
          'use_indicative',
          'use_infinitive',
          'use_modal_verbs',
          'use_passive_voice',
        ]).annotate({ description: 'Formatting options for Instructions Style' }),
      ),
      mixing_styles: Schema.optionalKey(
        Schema.Literal('do_not_mix_desu_masu_style_and_dearu_style').annotate({
          description: 'Formatting options for Mixing Styles',
        }),
      ),
      modal_verbs: Schema.optionalKey(
        Schema.Literal('avoid_modal_verbs').annotate({
          description: 'Formatting options for Modal Verbs',
        }),
      ),
      personal_vs_impersonal_style: Schema.optionalKey(
        Schema.Literals(['use_impersonal_style', 'use_personal_style']).annotate({
          description: 'Formatting options for Personal Vs Impersonal Style',
        }),
      ),
      positive_vs_negative_language: Schema.optionalKey(
        Schema.Literal('use_positive_language').annotate({
          description: 'Formatting options for Positive Vs Negative Language',
        }),
      ),
      proximity_agreement: Schema.optionalKey(
        Schema.Literal('use').annotate({
          description: 'Formatting options for Proximity Agreement',
        }),
      ),
      reader_action_required: Schema.optionalKey(
        Schema.Literal('use_you_must_when_action_is_required_from_reader').annotate({
          description: 'Formatting options for Reader Action Required',
        }),
      ),
      redundant_introductory_phrases: Schema.optionalKey(
        Schema.Literals([
          'avoid_redundant_introductory_phrases',
          'do_not_use_redundant_phrases_that_refer_to_current_text',
        ]).annotate({ description: 'Formatting options for Redundant Introductory Phrases' }),
      ),
      redundant_phrases: Schema.optionalKey(
        Schema.Literals([
          'avoid_relativizing_and_redundant_phrases',
          'do_not_use_redundant_phrases',
        ]).annotate({ description: 'Formatting options for Redundant Phrases' }),
      ),
      referring_to_non_binary_people: Schema.optionalKey(
        Schema.Literal('use_the_singular_and_plural_schwa').annotate({
          description: 'Formatting options for Referring To Non Binary People',
        }),
      ),
      short_vs_long_words: Schema.optionalKey(
        Schema.Literal('use_short_words').annotate({
          description: 'Formatting options for Short Vs Long Words',
        }),
      ),
      simple_words_and_sentences: Schema.optionalKey(
        Schema.Literal(
          'use_simple_words_and_sentences_avoid_hard_to_translate_words_and_figures_of_speech',
        ).annotate({ description: 'Formatting options for Simple Words And Sentences' }),
      ),
      text_position_references: Schema.optionalKey(
        Schema.Literal(
          'avoid_directional_terms_as_only_reference_to_position_in_text_specify_exact_position_instead',
        ).annotate({ description: 'Formatting options for Text Position References' }),
      ),
      tone: Schema.optionalKey(
        Schema.Literals([
          'use_dearu_style_to_give_impression_content_is_accurate_and_rigorous_or_to_convey_sense_of_confidence_and_reliability',
          'use_desu_masu_style_to_give_impression_content_is_plain_and_straightforward_or_to_give_reader_reassuring_or_soft_impression',
        ]).annotate({ description: 'Formatting options for Tone' }),
      ),
      verbal_vs_nominal_style: Schema.optionalKey(
        Schema.Literals(['use_nominal_style', 'use_verbal_style']).annotate({
          description: 'Formatting options for Verbal Vs Nominal Style',
        }),
      ),
    }),
  ),
  vocabulary: Schema.optionalKey(
    Schema.Struct({
      abbreviations: Schema.optionalKey(
        Schema.Literal('write_original_term_then_abbreviation_and_explanation').annotate({
          description: 'Formatting options for Abbreviations',
        }),
      ),
      loanwords: Schema.optionalKey(
        Schema.Literals([
          'add_explanation_to_loanword_if_difficult_to_rephrase',
          'rephrase_loanword_in_daily_use_chinese_or_japanese_words_if_possible',
          'rephrase_loanword_with_another_expression_if_not_established',
          'use_loanword_as_is_if_well_established',
        ]).annotate({ description: 'Formatting options for Loanwords' }),
      ),
    }),
  ),
}).annotate({
  description:
    'The enabled rules for the style rule list including what option was selected for each rule. This schema combines rules from all supported languages.',
  jsonSchemaExamples: [
    {
      style_and_tone: {
        abbreviations: 'use_abbreviations_and_symbols',
        short_vs_long_words: 'use_short_words',
      },
      punctuation: { apostrophe: 'use_curly_apostrophes' },
    },
  ],
})

export type ConfiguredRules = Schema.Schema.Type<typeof ConfiguredRulesSchema>

export const ContextSchema = Schema.String.annotate({
  description:
    'Additional context that can influence a translation but is not translated itself.\n\nCharacters included in the `context` parameter will not be counted toward billing.',
  jsonSchemaExamples: ['This is context.'],
})

export type Context = Schema.Schema.Type<typeof ContextSchema>

export const GlossarySourceLanguageSchema = Schema.Literals([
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
]).annotate({
  description: 'The language in which the source texts in the glossary are specified.',
  jsonSchemaExamples: ['en'],
})

export type GlossarySourceLanguage = Schema.Schema.Type<typeof GlossarySourceLanguageSchema>

export const GlossaryTargetLanguageSchema = Schema.Literals([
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
]).annotate({
  description: 'The language in which the target texts in the glossary are specified.',
  jsonSchemaExamples: ['de'],
})

export type GlossaryTargetLanguage = Schema.Schema.Type<typeof GlossaryTargetLanguageSchema>

export const CreateGlossaryParametersSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name to be associated with the glossary.',
    jsonSchemaExamples: ['My Glossary'],
  }),
  source_lang: GlossarySourceLanguageSchema,
  target_lang: GlossaryTargetLanguageSchema,
  entries: Schema.String.annotate({
    description:
      'The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter.',
    jsonSchemaExamples: ['Hello\tGuten Tag'],
  }),
  entries_format: Schema.Literals(['tsv', 'csv'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('tsv')))
    .annotate({
      description:
        'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
      jsonSchemaExamples: ['tsv'],
    }),
})

export type CreateGlossaryParameters = Schema.Schema.Type<typeof CreateGlossaryParametersSchema>

export const MultilingualGlossaryTargetLanguageSchema = Schema.Literals([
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
]).annotate({
  description:
    'The language in which the target texts in the dictionary are specified. Besides the base languages, the\ntarget can be one of these variants: `de-CH`, `de-DE`, `en-GB`, `en-US`, `es-419`, `es-ES`, `fr-CA`,\n`fr-FR`, `pt-BR`, `pt-PT`, `zh-Hans`, or `zh-Hant`. Source languages are always base languages. The current\nlist is returned by `GET /v3/languages?resource=glossary`.\n\nA dictionary with a base target, such as `de`, applies when translating into that language and any of its\nvariants. A dictionary with a variant target, such as `de-CH`, applies only when translating into that\nexact variant.\n\nWithin one glossary, each language family uses either the base language or its variants as targets, not\nboth. For example, `de-CH` and `de-DE` can be combined, but `de` and `de-DE` cannot. Adding a dictionary\nthat breaks this rule returns a 400 error.',
  jsonSchemaExamples: ['de'],
})

export type MultilingualGlossaryTargetLanguage = Schema.Schema.Type<
  typeof MultilingualGlossaryTargetLanguageSchema
>

export const GlossaryEntriesSchema = Schema.String.annotate({
  description:
    'The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter.',
  jsonSchemaExamples: ['Hello\tGuten Tag'],
})

export type GlossaryEntries = Schema.Schema.Type<typeof GlossaryEntriesSchema>

export const GlossaryEntriesFormatSchema = Schema.Literals(['tsv', 'csv'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('tsv')))
  .annotate({
    description:
      'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
    jsonSchemaExamples: ['tsv'],
  })

export type GlossaryEntriesFormat = Schema.Schema.Type<typeof GlossaryEntriesFormatSchema>

export const GlossaryEntryCountSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The number of entries in the glossary.',
})

export type GlossaryEntryCount = Schema.Schema.Type<typeof GlossaryEntryCountSchema>

export const GlossaryDictionarySchema = Schema.Struct({
  source_lang: Schema.optionalKey(GlossarySourceLanguageSchema),
  target_lang: Schema.optionalKey(MultilingualGlossaryTargetLanguageSchema),
  entries: Schema.optionalKey(GlossaryEntriesSchema),
  entries_format: Schema.optionalKey(GlossaryEntriesFormatSchema),
  entry_count: Schema.optionalKey(GlossaryEntryCountSchema.annotate({ readOnly: true })),
}).annotate({
  description:
    'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
})

export type GlossaryDictionary = Schema.Schema.Type<typeof GlossaryDictionarySchema>

export const CreateMultilingualGlossaryParametersSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name to be associated with the glossary.',
    jsonSchemaExamples: ['My Glossary'],
  }),
  dictionaries: Schema.Array(GlossaryDictionarySchema).annotate({
    description: 'Dictionaries to populate the glossary with.',
  }),
})

export type CreateMultilingualGlossaryParameters = Schema.Schema.Type<
  typeof CreateMultilingualGlossaryParametersSchema
>

export const CustomInstructionSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the custom instruction',
    jsonSchemaExamples: ['68fdb803-c013-4e67-b62e-1aad0ab519cd'],
  }),
  label: Schema.String.annotate({
    description: 'Name associated with the custom instruction',
    jsonSchemaExamples: ['Currency custom instruction'],
  }),
  prompt: Schema.String.annotate({
    description: 'Prompt of the custom instruction',
    jsonSchemaExamples: ['Have currency symbols before the numerical value (e.g. $100, €100)'],
  }),
  source_language: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional source language of the custom instruction',
      jsonSchemaExamples: ['en'],
    }),
  ),
}).annotate({ description: 'All enabled custom instructions for the style rule list' })

export type CustomInstruction = Schema.Schema.Type<typeof CustomInstructionSchema>

export const StyleProfileIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'A unique ID assigned to a style profile.',
  jsonSchemaExamples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
})

export type StyleProfileId = Schema.Schema.Type<typeof StyleProfileIdSchema>

export const StyleProfileSchema = Schema.Struct({
  style_profile_id: StyleProfileIdSchema,
  name: Schema.String.annotate({
    description: 'Name associated with the style profile. At most 255 characters.',
    jsonSchemaExamples: ['Legal, German'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free-text description of the style profile. At most 1000 characters. Omitted from the response\nwhen the style profile has no description.',
      jsonSchemaExamples: ['Contract wording for the German market.'],
    }),
  ),
  industry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The industry the style profile is written for. At most 255 characters. Omitted from the response\nwhen the style profile has no industry.',
      jsonSchemaExamples: ['Legal'],
    }),
  ),
  glossary_ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'The IDs of the glossaries linked to the style profile, highest priority first. The order only\ntakes effect with `glossary_priority_order_enabled`.',
    jsonSchemaExamples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
  }),
  style_rule_ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'The IDs of the style rule lists linked to the style profile. A style profile links at most one\nstyle rule list per target language.',
    jsonSchemaExamples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
  }),
  translation_memory_ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'The IDs of the translation memories linked to the style profile. A style profile links at most\none translation memory per source language.',
    jsonSchemaExamples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
  }),
  glossary_priority_order_enabled: Schema.Boolean.annotate({
    description:
      'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the same\nsource term, the one listed first wins. When `false`, the order has no effect.',
    jsonSchemaExamples: [true],
  }),
  creation_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The creation time of the style profile in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
    jsonSchemaExamples: ['2026-04-01T16:34:25.223Z'],
  }),
  updated_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The time of the last update to the style profile in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
    jsonSchemaExamples: ['2026-08-06T09:12:44.108Z'],
  }),
})

export type StyleProfile = Schema.Schema.Type<typeof StyleProfileSchema>

export const StyleIdSchema = Schema.String.annotate({
  description: 'A unique ID assigned to a style rule list.',
  jsonSchemaExamples: ['bd0a38f3-1831-440b-a8dd-2c702e2325ab'],
})

export type StyleId = Schema.Schema.Type<typeof StyleIdSchema>

export const StyleRuleNameSchema = Schema.String.annotate({
  description: 'Name associated with the style rule list.',
})

export type StyleRuleName = Schema.Schema.Type<typeof StyleRuleNameSchema>

export const StyleRuleLanguageSchema = Schema.Literals([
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
]).annotate({
  description:
    'The target language the style rule list applies to. Codes are matched case-insensitively;\nthe response returns the canonical form (for example `de-CH`).\n\nA root code (for example `en`) applies to that language and all of its variants. A variant\ncode (for example `en-GB`) applies only when `target_lang` is that variant.\n\nVariant lists for `de-CH`, `fr-CA`, `pt-BR`, and `pt-PT` are generally available. Variant\nlists for `de-DE`, `en-GB`, `en-US`, `es-419`, `es-ES`, `fr-FR`, `zh-Hans`, and `zh-Hant`\nare in beta. The current list and the status of each language are returned by\n[`GET /v3/languages?resource=style_rules&include=beta`](/docs/languages/using-the-languages-api).',
})

export type StyleRuleLanguage = Schema.Schema.Type<typeof StyleRuleLanguageSchema>

export const StyleRuleListSchema = Schema.Struct({
  style_id: StyleIdSchema,
  name: StyleRuleNameSchema,
  creation_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The creation time of the style rule list in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
  }),
  updated_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The time of the style rule list when it was last updated in the ISO 8601-1:2019 format (e.g.: `2022-08-03T14:16:18.329Z`).',
  }),
  language: StyleRuleLanguageSchema,
  version: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The version of the style rule list. Incremented when the style rule list is updated.',
    jsonSchemaExamples: [13],
  }),
  configured_rules: Schema.optionalKey(ConfiguredRulesSchema),
  custom_instructions: Schema.optionalKey(
    Schema.Array(CustomInstructionSchema).annotate({
      description: 'List of custom instructions enabled for the style rule list.',
    }),
  ),
})

export type StyleRuleList = Schema.Schema.Type<typeof StyleRuleListSchema>

export const DocumentTranslationErrorSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'detailed error message' })),
})

export type DocumentTranslationError = Schema.Schema.Type<typeof DocumentTranslationErrorSchema>

export const DocumentKeySchema = Schema.Struct({
  document_key: Schema.String.annotate({
    description:
      'The document encryption key that was sent to the client when the document was uploaded to the API.',
    jsonSchemaExamples: ['0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A'],
  }),
})

export type DocumentKey = Schema.Schema.Type<typeof DocumentKeySchema>

export const FormalitySchema = Schema.Literals([
  'default',
  'more',
  'less',
  'prefer_more',
  'prefer_less',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('default')))
  .annotate({
    description:
      'Sets whether the translated text should lean towards formal or informal language.\nThis feature is only available for certain target languages. Setting this parameter\nwith a target language that does not support formality will fail, unless one of the\n`prefer_...` options are used.\nPossible options are:\n  * `default` (default)\n  * `more` - for a more formal language\n  * `less` - for a more informal language\n  * `prefer_more` - for a more formal language if available, otherwise fallback to default formality\n  * `prefer_less` - for a more informal language if available, otherwise fallback to default formality',
    jsonSchemaExamples: ['prefer_more'],
  })

export type Formality = Schema.Schema.Type<typeof FormalitySchema>

export const GlossaryIdSchema = Schema.String.annotate({
  description: 'A unique ID assigned to a glossary.',
  jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
})

export type GlossaryId = Schema.Schema.Type<typeof GlossaryIdSchema>

export const GlossaryNameSchema = Schema.String.annotate({
  description: 'Name associated with the glossary.',
})

export type GlossaryName = Schema.Schema.Type<typeof GlossaryNameSchema>

export const SpokenTermsIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: '(beta) The ID of a Spoken Terms collection used to inform transcription.',
  jsonSchemaExamples: ['7c4f1080-cfe2-41d4-8269-0e6ec15a0354'],
})

export type SpokenTermsId = Schema.Schema.Type<typeof SpokenTermsIdSchema>

export const ModelTypeSchema = Schema.Literals([
  'quality_optimized',
  'prefer_quality_optimized',
  'latency_optimized',
]).annotate({ description: 'Specifies which DeepL model should be used for translation.' })

export type ModelType = Schema.Schema.Type<typeof ModelTypeSchema>

export const MonolingualGlossarySchema = Schema.Struct({
  glossary_id: Schema.optionalKey(GlossaryIdSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name associated with the glossary.' }),
  ),
  ready: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the newly created glossary can already be used in `translate` requests.\nIf the created glossary is not yet ready, you have to wait and check the `ready` status\nof the glossary before using it in a `translate` request.',
    }),
  ),
  source_lang: Schema.optionalKey(GlossarySourceLanguageSchema),
  target_lang: Schema.optionalKey(GlossaryTargetLanguageSchema),
  creation_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The creation time of the glossary in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
    }),
  ),
  entry_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of entries in the glossary.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type MonolingualGlossary = Schema.Schema.Type<typeof MonolingualGlossarySchema>

export const MultilingualGlossarySchema = Schema.Struct({
  glossary_id: Schema.optionalKey(GlossaryIdSchema),
  name: Schema.optionalKey(GlossaryNameSchema),
  dictionaries: Schema.optionalKey(
    Schema.Array(GlossaryDictionarySchema).annotate({
      description:
        'List of dictionaries contained in this glossary.\nEach dictionary contains a source and target language, as well as pairs of source and target entries.',
    }),
  ),
  creation_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The creation time of the glossary in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      glossary_id: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
      name: 'My Glossary',
      dictionaries: [{ source_lang: 'en', target_lang: 'de', entry_count: 1 }],
      creation_time: '2021-08-03T14:16:18.329Z',
    },
  ],
})

export type MultilingualGlossary = Schema.Schema.Type<typeof MultilingualGlossarySchema>

export const MultilingualGlossaryEntriesSchema = Schema.Struct({
  source_lang: Schema.optionalKey(GlossarySourceLanguageSchema),
  target_lang: Schema.optionalKey(MultilingualGlossaryTargetLanguageSchema),
  entries: Schema.optionalKey(GlossaryEntriesSchema),
  entries_format: Schema.optionalKey(GlossaryEntriesFormatSchema),
})

export type MultilingualGlossaryEntries = Schema.Schema.Type<
  typeof MultilingualGlossaryEntriesSchema
>

export const MultilingualGlossaryEntriesInformationSchema = Schema.Struct({
  source_lang: Schema.optionalKey(GlossarySourceLanguageSchema),
  target_lang: Schema.optionalKey(MultilingualGlossaryTargetLanguageSchema),
  entry_count: Schema.optionalKey(GlossaryEntryCountSchema),
})

export type MultilingualGlossaryEntriesInformation = Schema.Schema.Type<
  typeof MultilingualGlossaryEntriesInformationSchema
>

export const MultilingualGlossaryEntriesResponseSchema = Schema.Struct({
  dictionaries: Schema.optionalKey(Schema.Array(MultilingualGlossaryEntriesInformationSchema)),
})

export type MultilingualGlossaryEntriesResponse = Schema.Schema.Type<
  typeof MultilingualGlossaryEntriesResponseSchema
>

export const OutlineDetectionOptionSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(true)),
).annotate({
  description:
    'Disable the automatic detection of XML structure by setting the `outline_detection` parameter\nto `false` and selecting the tags that should be considered structure tags. This will split sentences\nusing the `splitting_tags` parameter.',
})

export type OutlineDetectionOption = Schema.Schema.Type<typeof OutlineDetectionOptionSchema>

export const OutlineDetectionOptionStrSchema = Schema.Literals(['0', '1'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
  .annotate({
    description:
      'Disable the automatic detection of XML structure by setting the `outline_detection` parameter\nto `false` and selecting the tags that should be considered structure tags. This will split sentences\nusing the `splitting_tags` parameter.',
  })

export type OutlineDetectionOptionStr = Schema.Schema.Type<typeof OutlineDetectionOptionStrSchema>

export const PatchMultilingualGlossaryParametersSchema = Schema.Struct({
  name: Schema.optionalKey(GlossaryIdSchema),
  dictionaries: Schema.optionalKey(
    Schema.Array(GlossaryDictionarySchema).annotate({
      description:
        'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
    }),
  ),
})

export type PatchMultilingualGlossaryParameters = Schema.Schema.Type<
  typeof PatchMultilingualGlossaryParametersSchema
>

export const SpokenTermsListInputSchema = Schema.Struct({
  lang: Schema.String.annotate({
    description: 'Language code (ISO 639-1) for this term list.',
    jsonSchemaExamples: ['en'],
  }),
  entries: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 300, {
      expected: 'a string of at most 300 characters',
    }),
  ).annotate({
    description:
      'Newline-separated list of terms, one term per line. Maximum 300 characters total.\n\nTerms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within a list are not allowed (comparison is case-sensitive).\n',
    jsonSchemaExamples: ['DeepL\nAPI\nwebhook'],
  }),
})

export type SpokenTermsListInput = Schema.Schema.Type<typeof SpokenTermsListInputSchema>

export const CreateSpokenTermsParametersSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({
    description: 'Name for the Spoken Terms collection.',
    jsonSchemaExamples: ['Technical Terms'],
  }),
  term_lists: Schema.Array(SpokenTermsListInputSchema).annotate({
    description: 'Array of term lists, one per language.',
  }),
})

export type CreateSpokenTermsParameters = Schema.Schema.Type<
  typeof CreateSpokenTermsParametersSchema
>

export const PatchSpokenTermsParametersSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description: 'New name for the Spoken Terms collection.',
      jsonSchemaExamples: ['Updated Technical Terms'],
    }),
  ),
  term_lists: Schema.optionalKey(
    Schema.Array(SpokenTermsListInputSchema).annotate({
      description: 'Term lists to merge with existing lists.',
    }),
  ),
})

export type PatchSpokenTermsParameters = Schema.Schema.Type<typeof PatchSpokenTermsParametersSchema>

export const PutSpokenTermsListParametersSchema = Schema.Struct({
  lang: Schema.String.annotate({
    description: 'Language code (ISO 639-1) for this term list.',
    jsonSchemaExamples: ['en'],
  }),
  entries: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 300, {
      expected: 'a string of at most 300 characters',
    }),
  ).annotate({
    description:
      'Newline-separated list of terms, one term per line. Maximum 300 characters total.\n\nTerms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within a list are not allowed (comparison is case-sensitive).\n',
    jsonSchemaExamples: ['DeepL\nAPI\nwebhook\nintegration'],
  }),
})

export type PutSpokenTermsListParameters = Schema.Schema.Type<
  typeof PutSpokenTermsListParametersSchema
>

export const SpokenTermsListSchema = Schema.Struct({
  lang: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Language code (ISO 639-1).',
      jsonSchemaExamples: ['en'],
    }),
  ),
  entry_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of terms in this list.',
      jsonSchemaExamples: [3],
    }),
  ),
})

export type SpokenTermsList = Schema.Schema.Type<typeof SpokenTermsListSchema>

export const SpokenTermsSchema = Schema.Struct({
  spoken_terms_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique ID assigned to the Spoken Terms collection.',
      jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the Spoken Terms collection.',
      jsonSchemaExamples: ['Technical Terms'],
    }),
  ),
  term_lists: Schema.optionalKey(
    Schema.Array(SpokenTermsListSchema).annotate({
      description: 'List of term lists contained in this collection.',
    }),
  ),
  creation_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The creation time of the Spoken Terms collection in ISO 8601-1:2019 format (e.g.: `2025-08-03T14:16:18.329Z`).',
      jsonSchemaExamples: ['2025-08-03T14:16:18.329Z'],
    }),
  ),
})

export type SpokenTerms = Schema.Schema.Type<typeof SpokenTermsSchema>

export const SpokenTermsEntriesSchema = Schema.Struct({
  lang: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Language code (ISO 639-1).',
      jsonSchemaExamples: ['en'],
    }),
  ),
  entries: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Newline-separated list of terms.',
      jsonSchemaExamples: ['DeepL\nAPI\nwebhook'],
    }),
  ),
})

export type SpokenTermsEntries = Schema.Schema.Type<typeof SpokenTermsEntriesSchema>

export const PreserveFormattingOptionSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    'Sets whether the translation engine should respect the original formatting, even if it would usually\ncorrect some aspects.',
})

export type PreserveFormattingOption = Schema.Schema.Type<typeof PreserveFormattingOptionSchema>

export const PreserveFormattingOptionStrSchema = Schema.Literals(['0', '1'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('0')))
  .annotate({
    description:
      'Sets whether the translation engine should respect the original formatting, even if it would usually\ncorrect some aspects.',
  })

export type PreserveFormattingOptionStr = Schema.Schema.Type<
  typeof PreserveFormattingOptionStrSchema
>

export const ShowBilledCharactersSchema = Schema.Boolean.annotate({
  description:
    'When true, the response will include the billed_characters parameter, giving the\nnumber of characters from the request that will be counted by DeepL for billing purposes.',
})

export type ShowBilledCharacters = Schema.Schema.Type<typeof ShowBilledCharactersSchema>

export const SplitSentencesOptionSchema = Schema.Literals(['0', '1', 'nonewlines'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
  .annotate({
    description:
      'Sets whether the translation engine should first split the input into sentences.\n\nPossible values are:\n  * 0 - no splitting at all, whole input is treated as one sentence\n  * 1 (default when tag_handling is not set to html) - splits on punctuation and on newlines\n  * nonewlines (default when tag_handling=html) - splits on punctuation only, ignoring newlines',
    jsonSchemaExamples: ['1'],
  })

export type SplitSentencesOption = Schema.Schema.Type<typeof SplitSentencesOptionSchema>

export const SourceLanguageSchema = Schema.String.annotate({
  description:
    'Language of the text to be translated. If this parameter is omitted, the API will attempt to\ndetect the language of the text and translate it.\n\nFor the full list of supported source languages, see [supported languages](https://developers.deepl.com/docs/getting-started/supported-languages) or query the [`GET /v3/languages` endpoint](https://developers.deepl.com/docs/languages/using-the-languages-api).',
  jsonSchemaExamples: ['EN'],
})

export type SourceLanguage = Schema.Schema.Type<typeof SourceLanguageSchema>

export const TranslationMemoryIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'A unique ID assigned to a translation memory.',
  jsonSchemaExamples: ['a74d88fb-ed2a-4943-a664-a4512398b994'],
})

export type TranslationMemoryId = Schema.Schema.Type<typeof TranslationMemoryIdSchema>

export const TranslationMemorySourceLanguageSchema = Schema.Literals([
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
]).annotate({
  description: 'The source language of the translation memory.',
  jsonSchemaExamples: ['en'],
})

export type TranslationMemorySourceLanguage = Schema.Schema.Type<
  typeof TranslationMemorySourceLanguageSchema
>

export const TranslationMemoryTargetLanguageSchema = Schema.Literals([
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
]).annotate({
  description:
    "The list of target languages available in the translation memory. A translation memory's target language must be compatible with the `target_lang` specified in a translation request.",
  jsonSchemaExamples: ['es'],
})

export type TranslationMemoryTargetLanguage = Schema.Schema.Type<
  typeof TranslationMemoryTargetLanguageSchema
>

export const TranslationMemorySchema = Schema.Struct({
  translation_memory_id: TranslationMemoryIdSchema,
  name: Schema.String.annotate({
    description: 'Name associated with the translation memory.',
    jsonSchemaExamples: ['Legal'],
  }),
  source_language: TranslationMemorySourceLanguageSchema,
  target_languages: Schema.Array(TranslationMemoryTargetLanguageSchema).annotate({
    description: 'The list of target languages available in the translation memory.',
    jsonSchemaExamples: [['es', 'de']],
  }),
  segment_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of segments stored in the translation memory.',
    jsonSchemaExamples: [34],
  }),
  creation_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The creation time of the translation memory in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
      jsonSchemaExamples: ['2026-04-01T16:34:25.223Z'],
    }),
  ),
  updated_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time of the last update to the translation memory in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
      jsonSchemaExamples: ['2026-04-01T16:34:25.264Z'],
    }),
  ),
})

export type TranslationMemory = Schema.Schema.Type<typeof TranslationMemorySchema>

export const TranslationMemoryTargetSegmentSchema = Schema.Struct({
  target_segment_id: Schema.String.annotate({
    description: 'A unique ID assigned to the target segment.',
    jsonSchemaExamples: ['9b8a7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d'],
  }),
  target_language: TranslationMemoryTargetLanguageSchema,
  target_text: Schema.String.annotate({
    description: 'The translated text.',
    jsonSchemaExamples: ['Dieser Vertrag unterliegt dem Recht der Bundesrepublik Deutschland.'],
  }),
  creation_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the translation was added, in the ISO 8601-1:2019 format.',
      jsonSchemaExamples: ['2026-04-01T16:34:25.223Z'],
    }),
  ),
  updated_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the translation was last changed, in the ISO 8601-1:2019 format.',
      jsonSchemaExamples: ['2026-04-01T16:34:25.223Z'],
    }),
  ),
  last_used_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time the translation was last applied to a translation request, in the ISO 8601-1:2019\nformat. Absent if it has never been used.',
      jsonSchemaExamples: ['2026-08-05T11:02:18.771Z'],
    }),
  ),
}).annotate({ description: 'A translation of a source segment in one target language.' })

export type TranslationMemoryTargetSegment = Schema.Schema.Type<
  typeof TranslationMemoryTargetSegmentSchema
>

export const TranslationMemorySegmentSchema = Schema.Struct({
  source_segment_id: Schema.String.annotate({
    description: 'A unique ID assigned to the source segment.',
    jsonSchemaExamples: ['4f1c2d3e-8a9b-4c5d-9e6f-7a8b9c0d1e2f'],
  }),
  source_text: Schema.String.annotate({
    description: 'The source text of the segment.',
    jsonSchemaExamples: ['This agreement is governed by the laws of Germany.'],
  }),
  creation_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the segment was added, in the ISO 8601-1:2019 format.',
      jsonSchemaExamples: ['2026-04-01T16:34:25.223Z'],
    }),
  ),
  updated_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the segment was last changed, in the ISO 8601-1:2019 format.',
      jsonSchemaExamples: ['2026-04-01T16:34:25.223Z'],
    }),
  ),
  last_used_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time the segment was last applied to a translation, in the ISO 8601-1:2019 format. Absent\nif the segment has never been used.',
      jsonSchemaExamples: ['2026-08-05T11:02:18.771Z'],
    }),
  ),
  targets: Schema.Array(TranslationMemoryTargetSegmentSchema).annotate({
    description: 'The translations of this source segment, one per target language.',
  }),
}).annotate({
  description: 'A source segment stored in a translation memory, with its translations.',
})

export type TranslationMemorySegment = Schema.Schema.Type<typeof TranslationMemorySegmentSchema>

export const CreateTranslationMemoryExportSchema = Schema.Struct({
  job_id: Schema.String.check(Schema.isUUID()).annotate({
    description: "The identifier of the export job. Use it to poll the job's status.",
    jsonSchemaExamples: ['7c2e5a91-3b8d-4f16-8e0a-6d4c2b7f9a13'],
  }),
  parameters: Schema.Struct({
    translation_memory_id: Schema.optionalKey(TranslationMemoryIdSchema),
  }),
}).annotate({ description: 'A reference to a translation memory export job.' })

export type CreateTranslationMemoryExport = Schema.Schema.Type<
  typeof CreateTranslationMemoryExportSchema
>

export const TranslationMemoryJobResultSchema = Schema.Struct({
  status: Schema.Literals([
    'awaiting_input',
    'processing',
    'completed',
    'failed',
    'expired',
  ]).annotate({
    description:
      "The job's current state:\n * `awaiting_input` - the job exists but the file has not been uploaded yet (import only)\n * `processing` - the file was received and is being processed\n * `completed` - the job finished successfully\n * `failed` - the job did not finish; see `error`\n * `expired` - the job is too old to act on; create a new one",
    jsonSchemaExamples: ['completed'],
  }),
  status_metadata: Schema.optionalKey(
    Schema.Struct({
      required_action: Schema.optionalKey(
        Schema.String.annotate({
          description: 'What the job is waiting for.',
          jsonSchemaExamples: ['Waiting for upload'],
        }),
      ),
    }).annotate({
      description:
        'Extra context for states that need you to act. Present only when there is something to do.',
    }),
  ),
  download_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'A short-lived URL to download the exported TMX file from. Present on completed export jobs\nonly. Download the file rather than storing this URL.',
      jsonSchemaExamples: [
        'https://assets.deepl.com/download/7c2e5a91-3b8d-4f16-8e0a-6d4c2b7f9a13',
      ],
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time `download_url` stops working, in the ISO 8601-1:2019 format. Present on completed\nexport jobs only.',
      jsonSchemaExamples: ['2026-08-06T16:05:02.771Z'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A description of the failure.',
          jsonSchemaExamples: ['The uploaded file is not valid TMX.'],
        }),
      ),
    }).annotate({ description: 'Why the job failed. Present only when `status` is `failed`.' }),
  ),
  translation_memory_id: Schema.optionalKey(TranslationMemoryIdSchema),
  skipped_segment_count: Schema.optionalKey(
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
      )
      .annotate({
        description:
          'How many segments in the uploaded file were not imported, for example because they were\nmalformed or duplicated an existing segment. Present on completed import jobs only. A non-zero\nvalue does not mean the import failed.',
        jsonSchemaExamples: [12],
      }),
  ),
}).annotate({
  description: 'The status of a translation memory job and, once it finishes, its output.',
})

export type TranslationMemoryJobResult = Schema.Schema.Type<typeof TranslationMemoryJobResultSchema>

export const TranslationMemoryJobSchema = Schema.Struct({
  job_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The identifier of the job.',
    jsonSchemaExamples: ['0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40'],
  }),
  product: Schema.String.annotate({
    description: 'The DeepL product the job belongs to. Always `translation_memory`.',
    jsonSchemaExamples: ['translation_memory'],
  }),
  operation: Schema.Literals(['import', 'export']).annotate({
    description: 'Which kind of job this is.',
    jsonSchemaExamples: ['import'],
  }),
  creation_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The time the job was created, in the ISO 8601-1:2019 format.',
    jsonSchemaExamples: ['2026-08-06T15:04:25.223Z'],
  }),
  updated_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The time the job last changed state, in the ISO 8601-1:2019 format.',
    jsonSchemaExamples: ['2026-08-06T15:06:11.418Z'],
  }),
  source_file: Schema.optionalKey(
    Schema.Struct({
      content_type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The MIME type declared for the uploaded file.',
          jsonSchemaExamples: ['application/xml'],
        }),
      ),
      content_length: Schema.optionalKey(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description: 'The size in bytes declared for the uploaded file.',
            jsonSchemaExamples: [1024],
          }),
      ),
    }).annotate({
      description: 'The file declared when the import job was created. Omitted for export jobs.',
    }),
  ),
  parameters: Schema.Struct({
    translation_memory_id: Schema.optionalKey(TranslationMemoryIdSchema),
    display_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name given to the translation memory the import creates.',
        jsonSchemaExamples: ['Legal'],
      }),
    ),
  }).annotate({
    description:
      'The parameters the job was created with. Import jobs report `display_name`; export jobs report\n`translation_memory_id`.',
  }),
  results: Schema.Array(TranslationMemoryJobResultSchema).annotate({
    description:
      "The job's outcome. This array always holds exactly one entry. It is an array so that jobs\nproducing multiple outputs can be represented without a breaking change.",
  }),
}).annotate({
  description:
    "The state of a translation memory import or export job. Fields that do not apply to the job's\n`operation` are omitted.",
})

export type TranslationMemoryJob = Schema.Schema.Type<typeof TranslationMemoryJobSchema>

export const TranslationMemoryThresholdSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(75)))
  .annotate({
    description:
      'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
    jsonSchemaExamples: [75],
  })

export type TranslationMemoryThreshold = Schema.Schema.Type<typeof TranslationMemoryThresholdSchema>

export const TagHandlingOptionSchema = Schema.Literals(['xml', 'html']).annotate({
  description:
    'Sets which kind of tags should be handled. Options currently available:\n * `xml`\n * `html`',
  jsonSchemaExamples: ['html'],
})

export type TagHandlingOption = Schema.Schema.Type<typeof TagHandlingOptionSchema>

export const TagHandlingVersionOptionSchema = Schema.Literals(['v2', 'v1']).annotate({
  description:
    'Sets which version of the tag handling algorithm should be used. Options currently available:\n* `v1`: Traditional algorithm (will become deprecated in the future).\n* `v2`: Improved algorithm released in October 2025. This is the default.\n\nThe `tag_handling_version` field in the response shows which version was applied.',
})

export type TagHandlingVersionOption = Schema.Schema.Type<typeof TagHandlingVersionOptionSchema>

export const TagCommaSeparatedListSchema = Schema.String.annotate({
  description: 'Comma-separated list of XML tags.',
  jsonSchemaExamples: ['a,p,span'],
})

export type TagCommaSeparatedList = Schema.Schema.Type<typeof TagCommaSeparatedListSchema>

export const NonSplittingTagCommaSeparatedListSchema = TagCommaSeparatedListSchema.annotate({
  description: 'Comma-separated list of XML tags which never split sentences.',
})

export type NonSplittingTagCommaSeparatedList = Schema.Schema.Type<
  typeof NonSplittingTagCommaSeparatedListSchema
>

export const TagListSchema = Schema.Array(Schema.String).annotate({
  description: 'List of XML tags.',
  jsonSchemaExamples: [['a', 'p', 'span']],
})

export type TagList = Schema.Schema.Type<typeof TagListSchema>

export const NonSplittingTagListSchema = TagListSchema.annotate({
  description:
    'List of XML tags which never split sentences.\n\n\nFor some XML files, finding tags with textual content and splitting sentences using those tags won\'t yield the best results. The following example shows the engine splitting sentences on `par` tags and proceeding to translate the parts separately, resulting in an incorrect translation:\n * Example request:\n```\n<par>The firm said it had been </par><par> conducting an internal investigation.</par>\n```\n * Example response:\n```\n<par>Die Firma sagte, es sei eine gute Idee gewesen.</par><par> Durchführung einer internen Untersuchung.</par>\n```\n\n\nAs this can lead to bad translations, this type of structure should either be avoided, or the `non_splitting_tags` parameter should be set. The following example shows the same call, with the parameter set to `par`:\n * Example request:\n```\n<par>The firm said it had been </par><par> conducting an internal investigation.</par>\n```\n * Example response:\n```\n<par>Die Firma sagte, dass sie</par><par> eine interne Untersuchung durchgeführt</par><par> habe</par><par>.</par>\n```\n\n\nThis time, the sentence is translated as a whole. The XML tags are now considered markup and copied into the translated sentence. As the translation of the words "had been" has moved to another position in the German sentence, the two par tags are duplicated (which is expected here).',
})

export type NonSplittingTagList = Schema.Schema.Type<typeof NonSplittingTagListSchema>

export const SplittingTagCommaSeparatedListSchema = TagCommaSeparatedListSchema.annotate({
  description:
    "Comma-separated list of XML tags which always cause splits.\n\n\nSee the example in the `outline_detection` parameter's description.",
})

export type SplittingTagCommaSeparatedList = Schema.Schema.Type<
  typeof SplittingTagCommaSeparatedListSchema
>

export const SplittingTagListSchema = TagListSchema.annotate({
  description:
    "List of XML tags which always cause splits.\n\n\nSee the example in the `outline_detection` parameter's description.",
})

export type SplittingTagList = Schema.Schema.Type<typeof SplittingTagListSchema>

export const IgnoreTagCommaSeparatedListSchema = TagCommaSeparatedListSchema.annotate({
  description: 'Comma-separated list of XML tags that indicate text not to be translated.',
})

export type IgnoreTagCommaSeparatedList = Schema.Schema.Type<
  typeof IgnoreTagCommaSeparatedListSchema
>

export const IgnoreTagListSchema = TagListSchema.annotate({
  description: 'List of XML tags that indicate text not to be translated.',
})

export type IgnoreTagList = Schema.Schema.Type<typeof IgnoreTagListSchema>

export const TargetLanguageSchema = Schema.String.annotate({
  description:
    'The language into which the text should be translated.\n\nFor the full list of supported target languages, see [supported languages](https://developers.deepl.com/docs/getting-started/supported-languages) or query the [`GET /v3/languages` endpoint](https://developers.deepl.com/docs/languages/using-the-languages-api).',
  jsonSchemaExamples: ['DE'],
})

export type TargetLanguage = Schema.Schema.Type<typeof TargetLanguageSchema>

export const TargetLanguageWriteSchema = Schema.Literals([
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
]).annotate({ description: 'The language for the text improvement.', jsonSchemaExamples: ['de'] })

export type TargetLanguageWrite = Schema.Schema.Type<typeof TargetLanguageWriteSchema>

export const UsageResponseSchema = Schema.Struct({
  character_count: Schema.optionalKey(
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
      )
      .annotate({
        description: 'Characters translated so far in the current billing period.',
        jsonSchemaExamples: [180118],
      }),
  ),
  character_limit: Schema.optionalKey(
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
      )
      .annotate({
        description:
          'Current maximum number of characters that can be translated per billing period. If cost control is set, the cost control limit will be returned in this field.',
        jsonSchemaExamples: [1250000],
      }),
  ),
  document_count: Schema.optionalKey(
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
      )
      .annotate({
        description:
          'Documents translated so far in the current billing period. Only present for accounts with a document limit.',
      }),
  ),
  document_limit: Schema.optionalKey(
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
      )
      .annotate({
        description:
          'Current maximum number of documents that can be translated per billing period. Only present for accounts with a document limit.',
      }),
  ),
  team_document_count: Schema.optionalKey(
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
      )
      .annotate({
        description:
          'Documents translated by all users in the team so far in the current billing period. Only present for accounts with a team document limit.',
      }),
  ),
  team_document_limit: Schema.optionalKey(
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
      )
      .annotate({
        description:
          'Current maximum number of documents that can be translated by the team per billing period. Only present for accounts with a team document limit.',
      }),
  ),
  products: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        product_type: Schema.optionalKey(
          Schema.String.annotate({
            description: "The type of product (e.g., 'write', 'translate').",
            jsonSchemaExamples: ['write'],
          }),
        ),
        billing_unit: Schema.optionalKey(
          Schema.Literals(['characters', 'minutes']).annotate({
            description: 'The billing unit for this product type.',
            jsonSchemaExamples: ['characters'],
          }),
        ),
        api_key_unit_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Units used for this product by this API key in the current period.',
            jsonSchemaExamples: [0],
          }),
        ),
        account_unit_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total units used for this product in the current period.',
            jsonSchemaExamples: [5643],
          }),
        ),
        api_key_character_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Use api_key_unit_count instead. Characters used for this product by this API key in the current period."',
            jsonSchemaExamples: [0],
            jsonSchemaDeprecated: true,
          }),
        ),
        character_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Use account_unit_count instead. Total characters used for this product in the current period."',
            jsonSchemaExamples: [5643],
            jsonSchemaDeprecated: true,
          }),
        ),
      }),
    ).annotate({ description: 'Only present for API Pro users. Per-product usage details.' }),
  ),
  api_key_character_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Only present for API Pro users. Total characters used by this API key in the current period.',
      jsonSchemaExamples: [636],
    }),
  ),
  api_key_character_limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Only present for API Pro users. Character limit for this API key in the current period.',
      jsonSchemaExamples: [1000000000000],
    }),
  ),
  speech_to_text_milliseconds_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Deprecated. Always returns 0. Use speech_to_text_minutes_count instead.',
      jsonSchemaExamples: [0],
      jsonSchemaDeprecated: true,
    }),
  ),
  speech_to_text_milliseconds_limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Deprecated. Always returns 0. Use speech_to_text_minutes_limit instead.',
      jsonSchemaExamples: [0],
      jsonSchemaDeprecated: true,
    }),
  ),
  speech_to_text_minutes_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Only present for API Pro users. Minutes of speech-to-text used in the current period. Milliseconds are rounded up to the nearest minute.',
      jsonSchemaExamples: [30],
    }),
  ),
  speech_to_text_minutes_limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Only present for API Pro users. Maximum minutes of speech-to-text that can be used in the current billing period.',
      jsonSchemaExamples: [600],
    }),
  ),
  speech_to_speech_minutes_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Only present for API Pro users. Minutes of speech-to-speech used in the current period. Milliseconds are rounded up to the nearest minute.',
      jsonSchemaExamples: [12],
    }),
  ),
  speech_to_speech_minutes_limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Only present for API Pro users. Maximum minutes of speech-to-speech that can be used in the current billing period.',
      jsonSchemaExamples: [600],
    }),
  ),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Only present for API Pro users. Start time of the current billing period (ISO 8601).',
      jsonSchemaExamples: ['2025-05-13T09:18:42Z'],
    }),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Only present for API Pro users. End time of the current billing period (ISO 8601).',
      jsonSchemaExamples: ['2025-06-13T09:18:42Z'],
    }),
  ),
})

export type UsageResponse = Schema.Schema.Type<typeof UsageResponseSchema>

export const VoiceFormalitySchema = Schema.Literals([
  'default',
  'formal',
  'more',
  'informal',
  'less',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('default')))
  .annotate({
    description:
      'Sets whether the translated text should lean towards formal or informal language.\nPossible options are:\n  * `default` - use the default formality for the target language\n  * `formal`/`more` - for a more formal language\n  * `informal`/`less` - for a more informal language',
    jsonSchemaExamples: ['formal'],
  })

export type VoiceFormality = Schema.Schema.Type<typeof VoiceFormalitySchema>

export const VoiceMessageFormatSchema = Schema.Literals(['json', 'msgpack'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('json')))
  .annotate({
    description:
      'Message encoding format for WebSocket communication. Determines how messages are serialized and transmitted.\nUsing `json`,  messages are JSON-encoded and sent as TEXT WebSocket frames. All binary fields (such as audio data) are base64-encoded strings.\nUsing `msgpack`, messages are MessagePack-encoded and sent as BINARY WebSocket frames. All binary fields (such as audio data) contain raw binary data.\n\nFor more details, see [Message Encoding](/docs/voice/message-encoding).',
    jsonSchemaExamples: ['json'],
  })

export type VoiceMessageFormat = Schema.Schema.Type<typeof VoiceMessageFormatSchema>

export const VoiceTargetMediaVoiceSchema = Schema.Literals(['male', 'female', 'match']).annotate({
  description:
    "Target audio voice selection for synthesized speech. The default voice is language dependent.\nUse `match` for speaker match, which produces translated speech with a voice close to the speaker's voice. Speaker match is only available for target languages whose translated speech is provided by DeepL, not for languages provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\nRequesting `match` for a target language that does not support it is not an error: the session is created and that language's translated speech uses a preset voice instead.\n",
  jsonSchemaExamples: ['female'],
})

export type VoiceTargetMediaVoice = Schema.Schema.Type<typeof VoiceTargetMediaVoiceSchema>

export const VoiceSourceMediaContentTypeSchema = Schema.Literals([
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
]).annotate({
  description:
    ' The audio format for streaming, which specifies container, codec, and encoding parameters. See the table below for supported formats. If `audio/auto` is specified, the server will auto-detect the container and codec for all supported combinations, except PCM. That requires explicit encoding parameters. All formats need to be single channel audio.\n \n | Content Type                          | Container                                         | Codec                                     |\n | :------------------------------------ | :------------------------------------------------ | :---------------------------------------- |\n | `audio/auto`                          | Auto-detect: FLAC / Matroska / MPEG / Ogg / WebM  | Auto-detect AAC / FLAC / MP3 / OPUS       |\n | `audio/flac`                          | FLAC (flac)                                       | FLAC                                      |\n | `audio/mpeg`                          | MPEG (mp3/m4a)                                    | MP3                                       |\n | `audio/ogg`                           | Ogg (ogg/oga)                                     | Auto-detect FLAC / OPUS                   |\n | `audio/webm`                          | WebM (webm)                                       | OPUS                                      |\n | `audio/x-matroska`                    | Matroska (mkv/mka)                                | Auto-detect: AAC / FLAC / MP3 / OPUS      |\n | `audio/ogg;codecs=flac`               | Ogg (ogg/oga)                                     | FLAC                                      |\n | `audio/ogg;codecs=opus`               | Ogg (ogg/oga)                                     | OPUS                                      |\n | `audio/pcm;encoding=alaw;rate=8000`   | -                                                 | PCM A-Law 8000 Hz (G.711)                 |\n | `audio/pcm;encoding=ulaw;rate=8000`   | -                                                 | PCM µ-Law 8000 Hz (G.711)                 |\n | `audio/pcm;encoding=s16le;rate=8000`  | -                                                 | PCM signed 16-bit little-endian 8000 Hz   |\n | `audio/pcm;encoding=s16le;rate=16000` | -                                                 | PCM signed 16-bit little-endian 16000 Hz  |\n | `audio/pcm;encoding=s16le;rate=44100` | -                                                 | PCM signed 16-bit little-endian 44100 Hz  |\n | `audio/pcm;encoding=s16le;rate=48000` | -                                                 | PCM signed 16-bit little-endian 48000 Hz  |\n | `audio/webm;codecs=opus`              | WebM (webm)                                       | OPUS                                      |\n | `audio/x-matroska;codecs=aac`         | Matroska (mkv/mka)                                | AAC                                       |\n | `audio/x-matroska;codecs=flac`        | Matroska (mkv/mka)                                | FLAC                                      |\n | `audio/x-matroska;codecs=mp3`         | Matroska (mkv/mka)                                | MP3                                       |\n | `audio/x-matroska;codecs=opus`        | Matroska (mkv/mka)                                | OPUS                                      |\n \n\nWe recommend the following bitrates as good tradeoff between quality and bandwidth:\n - AAC: 96 kbps\n - FLAC: 256 kbps  (16000 Hz)\n - MP3: 128 kbps\n - OPUS: 32 kbps (recommendation for low bandwidth scenarios)\n - PCM: 256 kbps (16000 Hz, default recommendation)\n ',
  jsonSchemaExamples: ['audio/ogg;codecs=opus'],
})

export type VoiceSourceMediaContentType = Schema.Schema.Type<
  typeof VoiceSourceMediaContentTypeSchema
>

export const VoiceSourceLanguageSchema = Schema.Literals([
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
]).annotate({
  description:
    'The source language of the audio stream. It can be left empty or must be one of the supported Voice API source languages and comply with IETF BCP 47 language tags.\nNote: Some source transcription languages are provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
  jsonSchemaExamples: ['en'],
})

export type VoiceSourceLanguage = Schema.Schema.Type<typeof VoiceSourceLanguageSchema>

export const VoiceSourceLanguageModeSchema = Schema.Literals(['auto', 'fixed'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
  .annotate({
    description:
      'Controls how the source_language value is used.\n- `auto`: Treats source language as a hint; server can override\n- `fixed`: Treats source language as mandatory; server must use this language',
    jsonSchemaExamples: ['fixed'],
  })

export type VoiceSourceLanguageMode = Schema.Schema.Type<typeof VoiceSourceLanguageModeSchema>

export const VoiceTargetLanguagesSchema = Schema.Array(
  Schema.Literals([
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
  ]),
)
  .check(Schema.isMaxLength(5))
  .pipe(Schema.withDecodingDefault(Effect.succeed([])))
  .annotate({
    description:
      'List of target languages for translation. The stream will emit translations for each language. Language identifiers must comply with IETF BCP 47. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
    jsonSchemaExamples: [['de', 'fr', 'es']],
  })

export type VoiceTargetLanguages = Schema.Schema.Type<typeof VoiceTargetLanguagesSchema>

export const VoiceTargetMediaLanguagesSchema = Schema.Array(
  Schema.Literals([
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
  ]),
)
  .check(Schema.isMaxLength(1))
  .pipe(Schema.withDecodingDefault(Effect.succeed([])))
  .annotate({
    description:
      'List of target languages for which to generate synthesized audio. Languages specified here will automatically be added to target_languages if not already present, ensuring you receive both text translation and audio synthesis for these languages. If omitted, only text transcription and translation will be provided (no audio synthesis). Language identifiers must comply with IETF BCP 47.\nNote: Some translated audio languages are provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
    jsonSchemaExamples: [['de']],
  })

export type VoiceTargetMediaLanguages = Schema.Schema.Type<typeof VoiceTargetMediaLanguagesSchema>

export const VoiceTargetMediaContentTypeSchema = Schema.Literals([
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
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('audio/webm;codecs=opus')))
  .annotate({
    description:
      ' The audio format for synthesized target media streaming.\n Specifies container, codec, and encoding parameters for the audio returned in target_media_chunk messages.\n If not specified, defaults to audio/webm;codecs=opus.\n Only applies when target_media_languages is specified.\n \n | Content Type | Container | Codec |\n | :--- | :--- | :--- |\n | `audio/flac` | FLAC (flac) | FLAC 24000 Hz |\n | `video/mp2t;codecs=aac` | MPEG Transport Stream (Audio only) | AAC 70 kbit/s |\n | `video/mp2t;codecs=opus` | MPEG Transport Stream (Audio only) | OPUS 32 kbit/s |\n | `audio/ogg` | Ogg (ogg/oga) | OPUS 32 kbit/s |\n | `audio/ogg;codecs=flac` | Ogg (ogg/oga) | FLAC 24000 Hz |\n | `audio/ogg;codecs=opus` | Ogg (ogg/oga) | OPUS 32 kbit/s |\n | `audio/opus` | - | OPUS 32 kbit/s |\n | `audio/pcm;encoding=alaw;rate=8000` | - | PCM A-Law 8000 Hz (G.711) |\n | `audio/pcm;encoding=ulaw;rate=8000` | - | PCM µ-Law 8000 Hz (G.711) |\n | `audio/pcm;encoding=s16le;rate=16000` | - | PCM signed 16-bit little-endian 16000 Hz |\n | `audio/pcm;encoding=s16le;rate=24000` | - | PCM signed 16-bit little-endian 24000 Hz |\n | `audio/webm` | WebM (webm) | OPUS 32 kbit/s  |\n | `audio/webm;codecs=opus` | WebM (webm) | OPUS 32 kbit/s |\n | `audio/x-matroska;codecs=aac` | Matroska (mkv/mka) | AAC 70 kbit/s |\n | `audio/x-matroska;codecs=flac` | Matroska (mkv/mka) | FLAC 24000 Hz |\n | `audio/x-matroska;codecs=opus` | Matroska (mkv/mka) | OPUS 32 kbit/s |\n \n We recommend the following formats as good tradeoffs between quality and bandwidth:\n - OPUS (WebM): 32 kbps, recommended for low bandwidth scenarios (default)\n - PCM 24kHz: 384 kbps, high quality',
    jsonSchemaExamples: ['audio/webm;codecs=opus'],
  })

export type VoiceTargetMediaContentType = Schema.Schema.Type<
  typeof VoiceTargetMediaContentTypeSchema
>

export const VoiceStreamingResponseSchema = Schema.Struct({
  streaming_url: Schema.String.annotate({
    description:
      'The WebSocket URL to use for establishing [the stream connection](/api-reference/voice/websocket-streaming).\n',
    jsonSchemaExamples: ['wss://api.deepl.com/v3/voice/realtime/connect'],
  }),
  token: Schema.String.annotate({
    description:
      'A unique ephemeral token for authentication with the streaming endpoint. Pass this as a query parameter when connecting to [the streaming URL](/api-reference/voice/websocket-streaming). This token is ephemeral and valid for a short time and one-time use only.\n',
    jsonSchemaExamples: ['VGhpcyBpcyBhIGZha2UgdG9rZW4K'],
  }),
  session_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal use only. A unique identifier for the requested stream.\n',
      jsonSchemaExamples: ['4f911080-cfe2-41d4-8269-0e6ec15a0354'],
    }),
  ),
})

export type VoiceStreamingResponse = Schema.Schema.Type<typeof VoiceStreamingResponseSchema>

export const WritingStyleSchema = Schema.Literals([
  'academic',
  'business',
  'casual',
  'default',
  'simple',
  'prefer_academic',
  'prefer_business',
  'prefer_casual',
  'prefer_simple',
]).annotate({
  description:
    'Specify a style to rephrase your text in a way that fits your audience and goals.\nThe `prefer_` prefix allows falling back to the default style if the language does not yet support styles.',
})

export type WritingStyle = Schema.Schema.Type<typeof WritingStyleSchema>

export const WritingToneSchema = Schema.Literals([
  'confident',
  'default',
  'diplomatic',
  'enthusiastic',
  'friendly',
  'prefer_confident',
  'prefer_diplomatic',
  'prefer_enthusiastic',
  'prefer_friendly',
]).annotate({
  description:
    'Specify the desired tone for your text.\nThe `prefer_` prefix allows falling back to the default tone if the language does not yet support tones.',
})

export type WritingTone = Schema.Schema.Type<typeof WritingToneSchema>

export const UsageBreakdownSchema = Schema.Struct({
  total_characters: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of characters used.',
      jsonSchemaExamples: [9619],
    }),
  ),
  text_translation_characters: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of characters used for text translation.',
      jsonSchemaExamples: [4892],
    }),
  ),
  document_translation_characters: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of characters used for document translation.',
      jsonSchemaExamples: [0],
    }),
  ),
  text_improvement_characters: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of characters used for text improvement.',
      jsonSchemaExamples: [4727],
    }),
  ),
  speech_to_text_minutes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Duration of speech-to-text usage in minutes.',
      jsonSchemaExamples: [107.46],
    }),
  ),
}).annotate({ description: 'Breakdown of character usage by category.' })

export type UsageBreakdown = Schema.Schema.Type<typeof UsageBreakdownSchema>

export const KeyUsageItemSchema = Schema.Struct({
  api_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Masked API key identifier.',
      jsonSchemaExamples: ['db96****cb2c'],
    }),
  ),
  api_key_label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label associated with the API key.',
      jsonSchemaExamples: ['DeepL API Key Prod'],
    }),
  ),
  usage: Schema.optionalKey(UsageBreakdownSchema),
}).annotate({
  description: 'Usage statistics for a specific API key and optionally a specific date.',
})

export type KeyUsageItem = Schema.Schema.Type<typeof KeyUsageItemSchema>

export const KeyAndDayUsageItemSchema = Schema.Struct({
  api_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Masked API key identifier.',
      jsonSchemaExamples: ['db96****cb2c'],
    }),
  ),
  api_key_label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label associated with the API key.',
      jsonSchemaExamples: ['DeepL API Key Prod'],
    }),
  ),
  usage_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The usage date. Only present when group_by is "key_and_day".',
      jsonSchemaExamples: ['2025-09-29T00:00:00Z'],
    }),
  ),
  usage: Schema.optionalKey(UsageBreakdownSchema),
}).annotate({
  description: 'Usage statistics for a specific API key and optionally a specific date.',
})

export type KeyAndDayUsageItem = Schema.Schema.Type<typeof KeyAndDayUsageItemSchema>

export const AdminUsageReportDataSchema = Schema.Struct({
  total_usage: Schema.optionalKey(UsageBreakdownSchema),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Start date of the usage report period.',
      jsonSchemaExamples: ['2025-09-29T00:00:00'],
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'End date of the usage report period.',
      jsonSchemaExamples: ['2025-10-01T00:00:00'],
    }),
  ),
  group_by: Schema.optionalKey(
    Schema.Literals(['key', 'key_and_day']).annotate({
      description: 'The grouping method used, if any.',
      jsonSchemaExamples: ['key_and_day'],
    }),
  ),
  key_usages: Schema.optionalKey(
    Schema.Array(KeyUsageItemSchema).annotate({
      description: "Usage statistics grouped by key. Present when group_by='key'.",
    }),
  ),
  key_and_day_usages: Schema.optionalKey(
    Schema.Array(KeyAndDayUsageItemSchema).annotate({
      description: "Usage statistics grouped by key and day. Present when group_by='key_and_day'.",
    }),
  ),
}).annotate({ description: 'Contains the detailed usage statistics for the specified date range.' })

export type AdminUsageReportData = Schema.Schema.Type<typeof AdminUsageReportDataSchema>

export const AdminUsageReportSchema = Schema.Struct({
  usage_report: Schema.optionalKey(AdminUsageReportDataSchema),
}).annotate({ description: 'The response for admin usage statistics.' })

export type AdminUsageReport = Schema.Schema.Type<typeof AdminUsageReportSchema>

export const CustomTagBreakdownSchema = Schema.Struct({
  total_characters: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of characters used across character-based services. Voice usage is reported in minutes and is not included in this total.\n',
      jsonSchemaExamples: [380],
    }),
  ),
  text_translation_characters: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of characters used for text translation.',
      jsonSchemaExamples: [380],
    }),
  ),
  text_improvement_characters: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of characters used for text improvement.',
      jsonSchemaExamples: [0],
    }),
  ),
  speech_to_text_minutes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Duration of speech-to-text usage in minutes.',
      jsonSchemaExamples: [12.5],
    }),
  ),
  speech_to_speech_minutes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Duration of speech-to-speech usage in minutes.',
      jsonSchemaExamples: [4.2],
    }),
  ),
}).annotate({ description: 'Breakdown of usage by category for a custom tag.' })

export type CustomTagBreakdown = Schema.Schema.Type<typeof CustomTagBreakdownSchema>

export const CustomTagUsageItemSchema = Schema.Struct({
  custom_tag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The custom tag identifier.',
      jsonSchemaExamples: ['example-custom-tag'],
    }),
  ),
  usage_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The day the usage was recorded. Only returned when `aggregate_by` is `day`.',
      jsonSchemaExamples: ['2026-05-04T00:00:00Z'],
    }),
  ),
  breakdown: Schema.optionalKey(CustomTagBreakdownSchema),
}).annotate({ description: 'Usage statistics for a specific custom tag.' })

export type CustomTagUsageItem = Schema.Schema.Type<typeof CustomTagUsageItemSchema>

export const CustomTagUsageReportDataSchema = Schema.Struct({
  aggregate_by: Schema.optionalKey(
    Schema.Literals(['period', 'day']).annotate({
      description: 'The aggregation method used.',
      jsonSchemaExamples: ['period'],
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Start date of the usage report period.',
      jsonSchemaExamples: ['2026-05-03T00:00:00'],
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'End date of the usage report period.',
      jsonSchemaExamples: ['2026-05-05T00:00:00'],
    }),
  ),
  next_page: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Cursor for the next page of results. Null if there are no further pages.',
      jsonSchemaExamples: [2],
    }),
  ),
  usage: Schema.optionalKey(
    Schema.Array(CustomTagUsageItemSchema).annotate({
      description: 'List of custom tag usage entries.',
    }),
  ),
}).annotate({
  description: 'Contains the detailed custom tag usage statistics for the specified date range.',
})

export type CustomTagUsageReportData = Schema.Schema.Type<typeof CustomTagUsageReportDataSchema>

export const CustomTagUsageReportSchema = Schema.Struct({
  custom_tag_usage_report: Schema.optionalKey(CustomTagUsageReportDataSchema),
}).annotate({ description: 'The response for admin custom tag usage statistics.' })

export type CustomTagUsageReport = Schema.Schema.Type<typeof CustomTagUsageReportSchema>

export const InfrastructureErrorResponseSchema = Schema.Struct({
  error: Schema.Struct({
    message: Schema.String.annotate({
      description: 'A human-readable description of the error.',
      jsonSchemaExamples: ['Bad Gateway.'],
    }),
  }),
}).annotate({
  description:
    "Error body returned by DeepL's edge infrastructure for failures that occur before a request reaches the API itself. The message is nested under `error`, unlike the application-level `ErrorResponse`. Clients that parse error bodies should handle both shapes.\n",
})

export type InfrastructureErrorResponse = Schema.Schema.Type<
  typeof InfrastructureErrorResponseSchema
>

export const ErrorResponseSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'A human-readable description of the error.' }),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A machine-readable identifier for the error, when available. Clients should match on this value rather than on `message` when branching on error types.',
      jsonSchemaExamples: ['invalid_content_type'],
    }),
  ),
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const VoiceTranslateJobSourceContentTypeSchema = Schema.Literals([
  'audio/mpeg',
  'audio/wav',
  'audio/ogg',
  'audio/flac',
  'audio/mp4',
  'audio/webm',
]).annotate({ description: 'The MIME type of the source audio file.' })

export type VoiceTranslateJobSourceContentType = Schema.Schema.Type<
  typeof VoiceTranslateJobSourceContentTypeSchema
>

export const JobSourceFileRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The file name of the source audio file.',
    jsonSchemaExamples: ['podcast-episode-42.mp3'],
  }),
  content_type: VoiceTranslateJobSourceContentTypeSchema,
  content_length: Schema.Union([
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
      Schema.isLessThanOrEqualToBigInt(1073741824n),
    )
    .annotate({
      description:
        'The size of the source audio file in bytes. Maximum 1 GB (1,073,741,824 bytes).',
      jsonSchemaExamples: [15728640],
    }),
}).annotate({ description: 'Metadata about the source audio file to be uploaded.' })

export type JobSourceFileRequest = Schema.Schema.Type<typeof JobSourceFileRequestSchema>

export const JobSourceFileResponseSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The file name of the source audio file.' }),
  content_type: Schema.String.annotate({ description: 'The MIME type of the source audio file.' }),
  content_length: Schema.Union([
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
    )
    .annotate({ description: 'The size of the source audio file in bytes.' }),
}).annotate({ description: 'Metadata about the uploaded source audio file.' })

export type JobSourceFileResponse = Schema.Schema.Type<typeof JobSourceFileResponseSchema>

export const VoiceTranslateJobTargetOutputTypeSchema = Schema.Literals([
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
]).annotate({ description: 'The desired output format for the translation target.' })

export type VoiceTranslateJobTargetOutputType = Schema.Schema.Type<
  typeof VoiceTranslateJobTargetOutputTypeSchema
>

export const VoiceTranslateJobParametersRequestSchema = Schema.Struct({
  source_language: Schema.optionalKey(
    (() => {
      const M0 = SourceLanguageSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Language of the source audio. If omitted, the language is detected automatically.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Processing parameters for the voice translation job.' })

export type VoiceTranslateJobParametersRequest = Schema.Schema.Type<
  typeof VoiceTranslateJobParametersRequestSchema
>

export const VoiceTranslateJobParametersResponseSchema = Schema.Struct({
  source_language: Schema.optionalKey(
    (() => {
      const M0 = SourceLanguageSchema
      const M1 = Schema.Unknown.annotate({ description: 'Language of the source audio.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'Processing parameters as applied to the voice translation job.' })

export type VoiceTranslateJobParametersResponse = Schema.Schema.Type<
  typeof VoiceTranslateJobParametersResponseSchema
>

export const VoiceTranslateJobTargetRequestSchema = Schema.Struct({
  language: TargetLanguageSchema,
  type: VoiceTranslateJobTargetOutputTypeSchema,
}).annotate({
  description: 'A translation target specifying the desired output language and format.',
})

export type VoiceTranslateJobTargetRequest = Schema.Schema.Type<
  typeof VoiceTranslateJobTargetRequestSchema
>

export const VoiceTranslateJobTargetResponseSchema = Schema.Struct({
  language: TargetLanguageSchema,
  type: VoiceTranslateJobTargetOutputTypeSchema,
}).annotate({ description: 'A translation target as recorded on the job.' })

export type VoiceTranslateJobTargetResponse = Schema.Schema.Type<
  typeof VoiceTranslateJobTargetResponseSchema
>

export const VoiceTranslateCreateJobRequestSchema = Schema.Struct({
  source_file: JobSourceFileRequestSchema,
  parameters: Schema.optionalKey(VoiceTranslateJobParametersRequestSchema),
  targets: Schema.Array(VoiceTranslateJobTargetRequestSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description: 'One or more translation targets. Each target produces a separate result.',
    }),
})

export type VoiceTranslateCreateJobRequest = Schema.Schema.Type<
  typeof VoiceTranslateCreateJobRequestSchema
>

export const VoiceTranslateCreateJobResponseSchema = Schema.Struct({
  job_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier of the created job.',
  }),
  upload_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'The URL to upload the source audio file to via `PUT` with `Content-Type: application/octet-stream`.\nRequires the `Authorization: DeepL-Signature {signature}` header.\nSee [Upload File](/api-reference/jobs-voice-translate#upload-file) for details.',
  }),
  signature: Schema.String.annotate({
    description:
      'A short-lived token used to authorize the file upload. Pass it via the `Authorization` header as `DeepL-Signature {signature}` when uploading to the `upload_url`.',
  }),
  signed_upload_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'A pre-signed upload URL that does not require an authorization header. Only present when `?include=signed_url` is specified.',
    }),
  ),
})

export type VoiceTranslateCreateJobResponse = Schema.Schema.Type<
  typeof VoiceTranslateCreateJobResponseSchema
>

export const JobUsageSchema = Schema.Struct({
  storage_used: Schema.optionalKey(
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
      )
      .annotate({
        description: 'Total storage used by this job in bytes, including source and output files.',
      }),
  ),
})

export type JobUsage = Schema.Schema.Type<typeof JobUsageSchema>

export const ResultStatusSchema = Schema.Literals([
  'pending',
  'uploaded',
  'processing',
  'complete',
  'downloaded',
  'failed',
]).annotate({
  description:
    'The processing status of a target result.\n- `pending`: Job created, awaiting file upload.\n- `uploaded`: File uploaded, awaiting processing.\n- `processing`: Translation in progress.\n- `complete`: Translation complete, result available for download.\n- `downloaded`: Result has been downloaded. Assets are marked for deletion.\n- `failed`: Processing failed. See the `error` field for details.',
})

export type ResultStatus = Schema.Schema.Type<typeof ResultStatusSchema>

export const VoiceTranslateJobTargetResultSchema = Schema.Struct({
  status: ResultStatusSchema,
  download_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The URL to download the translated result via `GET`.\nRequires the `Authorization: DeepL-Signature {signature}` header.\nOnly present when `status` is `complete`.\nSee [Download Result](/api-reference/jobs-voice-translate#download-result) for details.',
    }),
  ),
  signature: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short-lived token used to authorize the result download. Only present when `status` is `complete`.',
    }),
  ),
  signed_download_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'A pre-signed download URL that does not require an authorization header. Only present when `status` is `complete` and `?include=signed_url` is specified.',
    }),
  ),
  error: Schema.optionalKey(
    ErrorResponseSchema.annotate({
      description: 'Details about the processing failure. Only present when `status` is `failed`.',
    }),
  ),
}).annotate({ description: 'The processing result for a single translation target.' })

export type VoiceTranslateJobTargetResult = Schema.Schema.Type<
  typeof VoiceTranslateJobTargetResultSchema
>

export const VoiceTranslateJobStatusResponseSchema = Schema.Struct({
  job_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier of the job.',
  }),
  product: Schema.String.annotate({
    description: 'The product identifier.',
    jsonSchemaExamples: ['voice'],
  }),
  operation: Schema.String.annotate({
    description: 'The operation identifier.',
    jsonSchemaExamples: ['translate'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the job was created (ISO 8601).' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the job was last updated (ISO 8601).' }),
  usage: JobUsageSchema,
  source_file: JobSourceFileResponseSchema,
  parameters: VoiceTranslateJobParametersResponseSchema,
  targets: Schema.Array(VoiceTranslateJobTargetResponseSchema).annotate({
    description: 'The translation targets as specified in the create request.',
  }),
  results: Schema.Array(VoiceTranslateJobTargetResultSchema).annotate({
    description: 'Per-target processing results, in the same order as the `targets` array.',
  }),
})

export type VoiceTranslateJobStatusResponse = Schema.Schema.Type<
  typeof VoiceTranslateJobStatusResponseSchema
>

export const QualityEvaluationProcessingSchema = Schema.Struct({
  job_id: Schema.String.annotate({ jsonSchemaExamples: ['04DE5AD98A02647D83285A36021911C6'] }),
  status: Schema.Literal('processing').annotate({ jsonSchemaExamples: ['processing'] }),
})

export type QualityEvaluationProcessing = Schema.Schema.Type<
  typeof QualityEvaluationProcessingSchema
>

export const QualityEvaluationSpanSchema = Schema.Struct({
  start: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Inclusive start index. A 0-based Unicode code-point offset.',
    jsonSchemaExamples: [23],
  }),
  end: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Exclusive end index. A 0-based Unicode code-point offset.',
    jsonSchemaExamples: [31],
  }),
}).annotate({
  description:
    "A half-open `[start, end)` range of Unicode code points within a segment's source or target text. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
})

export type QualityEvaluationSpan = Schema.Schema.Type<typeof QualityEvaluationSpanSchema>

export const QualityEvaluationAppliedGlossaryTermPairSchema = Schema.Struct({
  source_term: Schema.String.annotate({
    description: 'The source term, as defined in the glossary.',
    jsonSchemaExamples: ['forecast'],
  }),
  target_term: Schema.String.annotate({
    description: 'The target term, as applied to the translation.',
    jsonSchemaExamples: ['Prognose'],
  }),
  ranges: Schema.Array(QualityEvaluationSpanSchema).annotate({
    description:
      'Spans in `target` where the target term was applied, using the same convention as `source_spans` and `target_spans`. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).',
  }),
}).annotate({ description: "A glossary term pair that was applied to the segment's translation." })

export type QualityEvaluationAppliedGlossaryTermPair = Schema.Schema.Type<
  typeof QualityEvaluationAppliedGlossaryTermPairSchema
>

export const QualityEvaluationIssueSchema = Schema.Struct({
  type: Schema.Literals([
    'Accuracy',
    'Fluency',
    'Style',
    'Miscellaneous',
    'InternalTQEError',
  ]).annotate({
    description:
      'Top-level category of the issue. See [Type and sub-type values](/api-reference/quality-evaluations/poll#type-and-sub-type-values).',
    jsonSchemaExamples: ['Accuracy'],
  }),
  sub_type: Schema.Literals([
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
  ]).annotate({
    description:
      'Finer-grained category within `type`. See [Type and sub-type values](/api-reference/quality-evaluations/poll#type-and-sub-type-values).',
    jsonSchemaExamples: ['Mistranslation'],
  }),
  severity: Schema.Literals(['Critical', 'Major', 'Minor']).annotate({
    description:
      'How serious the issue is. See [Severity values](/api-reference/quality-evaluations/poll#severity-values).',
    jsonSchemaExamples: ['Critical'],
  }),
  explanation: Schema.String.annotate({
    description: 'Description of the issue. May span multiple sentences.',
    jsonSchemaExamples: [
      "The source says revenue was '5% above forecast' but the translation says '5 % unter der Prognose' (5% below forecast). This completely reverses the meaning and has financial implications.",
    ],
  }),
  source_spans: Schema.Array(QualityEvaluationSpanSchema).annotate({
    description:
      "Spans on the segment's source text where this issue applies. Empty if no source-side highlight. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
  }),
  target_spans: Schema.Array(QualityEvaluationSpanSchema).annotate({
    description:
      "Spans on the segment's target text where this issue applies. Empty if no target-side highlight. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
  }),
})

export type QualityEvaluationIssue = Schema.Schema.Type<typeof QualityEvaluationIssueSchema>

export const QualityEvaluationSegmentSchema = Schema.Struct({
  segment_index: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Zero-based index of this segment within the document, in reading order.',
    jsonSchemaExamples: [0],
  }),
  segment_score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ).annotate({
    description: 'Quality score for this segment, where 0 is lowest and 100 is highest.',
    jsonSchemaExamples: [38.5],
  }),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The segment's source text as the evaluation read it. `source_spans` are offsets into this text. Omitted when the text is unavailable. See [Segment text](/api-reference/quality-evaluations/poll#segment-text).",
      jsonSchemaExamples: ['Our Q3 revenue came in 5% above forecast.'],
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The segment's translated text as the evaluation read it. `target_spans` are offsets into this text. Omitted when the text is unavailable. See [Segment text](/api-reference/quality-evaluations/poll#segment-text).",
      jsonSchemaExamples: ['Unser Q3-Umsatz lag 5 % unter der Prognose.'],
    }),
  ),
  applied_glossary_term_pairs: Schema.optionalKey(
    Schema.Array(QualityEvaluationAppliedGlossaryTermPairSchema).annotate({
      description:
        'Glossary term pairs applied to this segment when the document was translated, so you can tell which customizations were in play where an issue was reported. Omitted when no term pair was applied.',
    }),
  ),
  errors: Schema.Array(QualityEvaluationIssueSchema).annotate({
    description: 'Quality issues identified in this segment. Empty if no issues were found.',
  }),
})

export type QualityEvaluationSegment = Schema.Schema.Type<typeof QualityEvaluationSegmentSchema>

export const QualityEvaluationDoneSchema = Schema.Struct({
  job_id: Schema.String.annotate({ jsonSchemaExamples: ['04DE5AD98A02647D83285A36021911C6'] }),
  status: Schema.Literal('done').annotate({ jsonSchemaExamples: ['done'] }),
  segments: Schema.Array(QualityEvaluationSegmentSchema).annotate({
    description: 'One entry per evaluated segment of the document, in reading order.',
  }),
})

export type QualityEvaluationDone = Schema.Schema.Type<typeof QualityEvaluationDoneSchema>

export const QualityEvaluationFailedSchema = Schema.Struct({
  job_id: Schema.String.annotate({ jsonSchemaExamples: ['04DE5AD98A02647D83285A36021911C6'] }),
  status: Schema.Literal('error').annotate({ jsonSchemaExamples: ['error'] }),
  error: Schema.Struct({
    code: Schema.String.annotate({
      description: 'Machine-readable error code. Currently always `evaluation_failed`.',
      jsonSchemaExamples: ['evaluation_failed'],
    }),
    message: Schema.String.annotate({
      description: 'Error message.',
      jsonSchemaExamples: ['The evaluation pipeline encountered an unexpected error.'],
    }),
  }),
})

export type QualityEvaluationFailed = Schema.Schema.Type<typeof QualityEvaluationFailedSchema>

export const QualityEvaluationApiErrorSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Error message.' }),
})

export type QualityEvaluationApiError = Schema.Schema.Type<typeof QualityEvaluationApiErrorSchema>

export const CustomReportingTagParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)
export const DocumentIDParamsSchema = Schema.String
export const VoiceTranslateJobIdParamParamsSchema = Schema.String.check(Schema.isUUID()).annotate({
  jsonSchemaExamples: ['a74d88fb-ed2a-4943-a664-a4512398b994'],
})
export const VoiceTranslateJobIncludeParamParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.Literal('signed_url'))),
)
export const GlossaryIDParamsSchema = Schema.String
export const SpokenTermsIDParamsSchema = Schema.String
export const SourceLanguageParamsSchema = SourceLanguageSchema
export const TargetLanguageParamsSchema = TargetLanguageSchema

export const XTraceIDHeaderSchema = Schema.String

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
      schema: ErrorResponseSchema,
      example: { message: '/targets/0/type: Value is not valid' },
    },
  },
}
export const BadRequestResponse = {
  description: 'Bad request. Please check error message and your parameters.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const BadRequestGlossariesResponse = {
  description: 'Bad request. Please check error message and your parameters.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        message: Schema.optionalKey(
          Schema.String.annotate({ description: 'Generic description of the error.' }),
        ),
        detail: Schema.optionalKey(
          Schema.String.annotate({ description: 'More specific description of the error.' }),
        ),
      }),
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
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const ForbiddenResponse = {
  description:
    'Authorization failed. Please supply a valid `DeepL-Auth-Key` via the `Authorization` header.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const ForbiddenScopedResponse = {
  description:
    'Authorization failed. Please supply a valid `DeepL-Auth-Key` via the `Authorization` header. This error is also returned when the API key is scoped but does not include the scope required for this endpoint.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const ForbiddenGlossariesResponse = {
  description:
    'Forbidden. The access to the requested resource is denied, because of insufficient access rights. This error is also returned when the API key is scoped but does not include the scope required for this endpoint.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const NotFoundResponse = {
  description: 'The requested resource could not be found.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const NotFound404DocTransDownloadResponse = {
  description:
    'Trying to download a document using a non-existing document ID or the wrong document key will result in a 404 error. As stated above, documents can only be downloaded once before they are deleted from the server and their document ID is invalidated.',
  content: {
    'application/json': {
      schema: DocumentTranslationErrorSchema,
      examples: { NotFound: { summary: 'Not Found', value: { message: 'Document not found' } } },
    },
  },
}
export const PayloadTooLargeResponse = {
  description: 'The request size exceeds the limit.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const URITooLongResponse = {
  description:
    'The request URL is too long. You can avoid this error by using a POST request instead of a GET request, and sending the parameters in the HTTP body.',
  content: {
    'application/json': {
      schema: Schema.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
    },
  },
}
export const UnsupportedMediaTypeGlossariesResponse = {
  description: 'The requested entries format specified in the `Accept` header is not supported.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const TooManyRequestsResponse = {
  description: 'Too many requests. Please wait and resend your request.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const QuotaExceededResponse = {
  description: 'Quota exceeded. The character limit has been reached.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const QuotaExceededGlossariesResponse = {
  description: 'Quota exceeded. Too many requests were made to the glossary endpoints recently.',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const BadRequestSpokenTermsResponse = {
  description: 'Bad request. Please check error message and your parameters.',
  content: {
    'application/json': { schema: ErrorResponseSchema, example: { message: 'Bad request' } },
  },
}
export const ForbiddenSpokenTermsResponse = {
  description: 'Forbidden. Authorization failed or feature not available for your plan.',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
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
      schema: ErrorResponseSchema,
      example: { message: 'Spoken Terms quota exhausted' },
    },
  },
}
export const UnsupportedMediaTypeResponse = {
  description:
    'Unsupported Media Type. Must be application/json or application/x-www-form-urlencoded.',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      example: { message: 'Unsupported Content-Type' },
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'Internal error.',
  content: {
    'application/json': {
      schema: Schema.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
    },
  },
}
export const ServiceUnavailableResponse = {
  description: 'Resource currently unavailable. Try again later.',
  content: {
    'application/json': {
      schema: Schema.Union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
    },
  },
}
export const ServiceUnavailable503DocTransDownloadResponse = {
  description:
    "A 503 result will be returned if the user tries to download a translated document that is currently being processed and is not yet ready for download.\nPlease make sure to check that the document status is 'done' before trying to send a download request.",
  content: {
    'application/json': {
      schema: DocumentTranslationErrorSchema,
      examples: {
        AlreadyDownloaded: {
          summary: 'Already Downloaded',
          value: { message: 'Document already downloaded' },
        },
      },
    },
  },
}

export const getV2AdminAnalyticsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      end_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      group_by: Schema.optionalKey(Schema.Literals(['key', 'key_and_day'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdminUsageReportSchema),
})

export const getV2AdminAnalyticsCustomTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      end_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      aggregate_by: Schema.Literals(['period', 'day']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('period')),
      ),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomTagUsageReportSchema),
})

export const getV2AdminDeveloperKeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ApiKeySchema)),
})

export const postV2AdminDeveloperKeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ label: Schema.optionalKey(ApiKeyLabelSchema) })),
  response: Schema.toStandardSchemaV1(ApiKeySchema),
})

export const putV2AdminDeveloperKeysDeactivateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ key_id: ApiKeyIdSchema })),
  response: Schema.toStandardSchemaV1(ApiKeySchema),
})

export const putV2AdminDeveloperKeysLabelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key_id: ApiKeyIdSchema,
      label: Schema.String.annotate({
        description: 'API key label.',
        jsonSchemaExamples: ['developer key prod'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiKeySchema),
})

export const putV2AdminDeveloperKeysLimitsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key_id: ApiKeyIdSchema,
      characters: Schema.optionalKey(ApiKeyUsageCharactersSchema),
      speech_to_text_milliseconds: Schema.optionalKey(ApiKeyUsageSpeechToTextMillisecondsSchema),
      speech_to_speech_milliseconds: Schema.optionalKey(
        ApiKeyUsageSpeechToSpeechMillisecondsSchema,
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiKeySchema),
})

export const postV2TranslateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-deepl-reporting-tag': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Hello, World!'] })),
        ),
      ).annotate({
        description:
          'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified many times in a single request, within the request size limit (128KiB). Translations are returned in the same order as they are requested. Each text in the array is translated independently — texts do not share context with each other.',
      }),
      source_lang: Schema.optionalKey(SourceLanguageSchema),
      target_lang: TargetLanguageSchema,
      context: Schema.optionalKey(ContextSchema),
      show_billed_characters: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({
            description:
              'When true, the response will include the billed_characters parameter, giving the\nnumber of characters from the request that will be counted by DeepL for billing purposes.',
          }),
      ),
      split_sentences: Schema.Literals(['0', '1', 'nonewlines'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('1')))
        .annotate({
          description:
            'Sets whether the translation engine should first split the input into sentences.\n\nPossible values are:\n  * 0 - no splitting at all, whole input is treated as one sentence\n  * 1 (default when tag_handling is not set to html) - splits on punctuation and on newlines\n  * nonewlines (default when tag_handling=html) - splits on punctuation only, ignoring newlines',
          jsonSchemaExamples: ['1'],
        }),
      preserve_formatting: Schema.Literals(['0', '1'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('0')))
        .annotate({
          description:
            'Sets whether the translation engine should respect the original formatting, even if it would usually\ncorrect some aspects.',
        }),
      formality: Schema.Literals(['default', 'more', 'less', 'prefer_more', 'prefer_less'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('default')))
        .annotate({
          description:
            'Sets whether the translated text should lean towards formal or informal language.\nThis feature is only available for certain target languages. Setting this parameter\nwith a target language that does not support formality will fail, unless one of the\n`prefer_...` options are used.\nPossible options are:\n  * `default` (default)\n  * `more` - for a more formal language\n  * `less` - for a more informal language\n  * `prefer_more` - for a more formal language if available, otherwise fallback to default formality\n  * `prefer_less` - for a more informal language if available, otherwise fallback to default formality',
          jsonSchemaExamples: ['prefer_more'],
        }),
      model_type: Schema.optionalKey(ModelTypeSchema),
      glossary_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
          jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
        }),
      ),
      glossary_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.annotate({
                jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
              }),
            ).check(Schema.isMaxLength(5)),
          ),
        ).annotate({
          description:
            "Comma-separated list of up to 5 glossary IDs to use for the translation. Each glossary's matching terms are applied to the translation. May also be sent as a repeated parameter.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
        }),
      ),
      translation_memory_id: Schema.optionalKey(TranslationMemoryIdSchema),
      translation_memory_threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(75)))
        .annotate({
          description:
            'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
          jsonSchemaExamples: [75],
        }),
      style_profile_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
          jsonSchemaExamples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
        }),
      ),
      tag_handling: Schema.optionalKey(TagHandlingOptionSchema),
      outline_detection: Schema.Literals(['0', '1'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('1')))
        .annotate({
          description:
            'Disable the automatic detection of XML structure by setting the `outline_detection` parameter\nto `false` and selecting the tags that should be considered structure tags. This will split sentences\nusing the `splitting_tags` parameter.',
        }),
      enable_beta_languages: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description: 'This parameter is maintained for backward compatibility and has no effect.',
          jsonSchemaDeprecated: true,
        }),
      non_splitting_tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['non_splitting_tag'] })),
          ),
        ).annotate({
          description: 'Comma-separated list of XML tags which never split sentences.',
        }),
      ),
      splitting_tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['splitting_tag'] })),
          ),
        ).annotate({ description: 'Comma-separated list of XML tags which always cause splits.' }),
      ),
      ignore_tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['ignore_tag'] })),
          ),
        ).annotate({
          description: 'Comma-separated list of XML tags that indicate text not to be translated.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.Array(
        Schema.String.annotate({ jsonSchemaExamples: ['Hello, World!'] }),
      ).annotate({
        description:
          'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified\nmany times in a single request, within the request size limit (128KiB). Translations are returned\nin the same order as they are requested. Each text in the array is translated independently — texts\ndo not share context with each other.',
      }),
      source_lang: Schema.optionalKey(SourceLanguageSchema),
      target_lang: TargetLanguageSchema,
      context: Schema.optionalKey(ContextSchema),
      show_billed_characters: Schema.optionalKey(ShowBilledCharactersSchema),
      split_sentences: Schema.optionalKey(SplitSentencesOptionSchema),
      preserve_formatting: Schema.optionalKey(PreserveFormattingOptionSchema),
      formality: Schema.optionalKey(FormalitySchema),
      model_type: Schema.optionalKey(ModelTypeSchema),
      glossary_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
          jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
        }),
      ),
      glossary_ids: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }),
        )
          .check(Schema.isMaxLength(5))
          .annotate({
            description:
              "Specify up to 5 glossaries to use for the translation, as an array of glossary IDs. Each glossary's matching terms are applied to the translation.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
          }),
      ),
      style_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.\n\nAll `model_type` values are supported.',
          jsonSchemaExamples: ['7ff9bfd6-cd85-4190-8503-d6215a321519'],
        }),
      ),
      translation_memory_id: Schema.optionalKey(TranslationMemoryIdSchema),
      translation_memory_threshold: Schema.optionalKey(TranslationMemoryThresholdSchema),
      custom_instructions: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ jsonSchemaExamples: ['Use a friendly, diplomatic tone'] }),
        ).annotate({
          description:
            'Specify a list of instructions to customize the translation behavior. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.',
        }),
      ),
      style_profile_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
          jsonSchemaExamples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
        }),
      ),
      tag_handling: Schema.optionalKey(TagHandlingOptionSchema),
      tag_handling_version: Schema.optionalKey(TagHandlingVersionOptionSchema),
      outline_detection: Schema.optionalKey(OutlineDetectionOptionSchema),
      enable_beta_languages: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description: 'This parameter is maintained for backward compatibility and has no effect.',
        jsonSchemaDeprecated: true,
      }),
      non_splitting_tags: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ jsonSchemaExamples: ['non_splitting_tag'] }),
        ).annotate({
          description: 'Comma-separated list of XML tags which never split sentences.',
        }),
      ),
      splitting_tags: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['splitting_tag'] })).annotate({
          description: 'Comma-separated list of XML tags which always cause splits.',
        }),
      ),
      ignore_tags: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['ignore_tag'] })).annotate({
          description: 'Comma-separated list of XML tags that indicate text not to be translated.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      translations: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            detected_source_language: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The language detected in the source text. It reflects the value of the `source_lang` parameter, when specified.',
                jsonSchemaExamples: ['EN'],
              }),
            ),
            text: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The translated text.',
                jsonSchemaExamples: ['Hallo, Welt!'],
              }),
            ),
            billed_characters: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Number of characters counted by DeepL for billing purposes. Only present if the show_billed_characters parameter is set to true.',
                jsonSchemaExamples: [42],
              }),
            ),
            model_type_used: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Indicates the translation model used. Only present if model_type parameter is included in the request.',
                jsonSchemaExamples: ['quality_optimized'],
              }),
            ),
            tag_handling_version: Schema.optionalKey(
              Schema.Literals(['v2', 'v1']).annotate({
                description:
                  "The version of the tag handling algorithm used for the translation. Only present when the `tag_handling` parameter (`xml` or `html`) is set. If you don't specify `tag_handling_version`, this shows the default that was applied.",
                jsonSchemaExamples: ['v2'],
              }),
            ),
          }),
        ).check(Schema.isMinLength(1)),
      ),
    }),
  ),
})

export const postV2DocumentHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_lang: Schema.optionalKey(SourceLanguageSchema),
      target_lang: TargetLanguageSchema,
      file: Schema.instanceOf(File).annotate({
        description:
          "The document file to be translated. The file name should be included in this part's content disposition. As an alternative, the filename parameter can be used. The following file types and extensions are supported:\n  * `docx` - Microsoft Word Document\n  * `pptx` - Microsoft PowerPoint Document\n  * `xlsx` - Microsoft Excel Document\n  * `xlsm` - Microsoft Excel Macro-Enabled Workbook\n  * `pdf` - Portable Document Format\n  * `htm / html` - HTML Document\n  * `txt` - Plain Text Document\n  * `xlf / xliff` - XLIFF Document (versions 1.2, 2.0, and 2.1)\n  * `srt` - SRT Document\n  * `vtt` - WebVTT Subtitle Document\n  * `idml` - Adobe InDesign Markup Language\n  * `xml` - XML Document\n  * `json` - JSON Document\n  * `yaml / yml` - YAML Document\n  * `properties` - Java Properties Document\n  * `strings` - iOS/macOS Strings Document\n  * `md / markdown` - Markdown Document\n  * `dita` - DITA topic (Darwin Information Typing Architecture)\n  * `mif` - Adobe FrameMaker Interchange Format\n  * `zip` - SCORM Package (e-learning content)\n  * `odt` - OpenDocument Text Document\n  * `rtf` - Rich Text Format Document\n  * `resx` - .NET Resource Document\n  * `jpeg` / `jpg` / `png` - Image",
      }),
      filename: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The name of the uploaded file. Can be used as an alternative to including the file name in the file part's content disposition.",
        }),
      ),
      output_format: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'File extension of desired format of translated file, for example: `docx`. If unspecified, by default the translated file will be in the same format as the input file.\n',
        }),
      ),
      input_conversion_options: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Comma-separated list of `key:value` conversion options, prefixed with a version, that control how the input document is converted before translation. For example: `version:1,suppress-image-types:all`.\n\nSupported keys:\n\n  * `suppress-image-types` - Leaves the specified types of images embedded in the document untranslated. The value is a hyphen-separated list of image content types (for example `logo-photo` suppresses logos and photos), or `all` to suppress every embedded image. Recognized image content types: `logo`, `icon`, `decorative`, `barcode`, `formula`, `signature`, `handwriting`, `stamp`, `screenshot`, `diagram`, `chart`, `photo`, `illustration`, `comic`, `music`, `infographic`, `table`, `text`, `other`, `unknown`. Only `pptx` documents support this key.\n  * `json-placeholders` - Controls how brace-delimited placeholders in `json` string values are handled. `protect` (the default) keeps identifier-shaped placeholders such as `{stars}` or `{{userName}}` verbatim so they are not translated; `translate` translates them along with the surrounding text. ICU MessageFormat skeletons such as `{count, plural, one {# item} other {# items}}` are always protected, with only the branch text translated, in both modes. Multi-word groups such as `{see note}` are treated as translatable text in both modes.\n\nFor other file types this parameter is ignored. Unrecognized keys are ignored.',
          jsonSchemaExamples: ['version:1,suppress-image-types:all'],
        }),
      ),
      formality: Schema.Literals(['default', 'more', 'less', 'prefer_more', 'prefer_less'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('default')))
        .annotate({
          description:
            'Sets whether the translated text should lean towards formal or informal language.\nThis feature is only available for certain target languages. Setting this parameter\nwith a target language that does not support formality will fail, unless one of the\n`prefer_...` options are used.\nPossible options are:\n  * `default` (default)\n  * `more` - for a more formal language\n  * `less` - for a more informal language\n  * `prefer_more` - for a more formal language if available, otherwise fallback to default formality\n  * `prefer_less` - for a more informal language if available, otherwise fallback to default formality',
          jsonSchemaExamples: ['prefer_more'],
        }),
      glossary_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A unique ID assigned to a glossary. To check glossary support for a language pair, call `GET /v3/languages?resource=translate_document` and verify the `glossary` feature key is present on both the source and target language.\n\nRequires the `source_lang` parameter. The request returns a `400` if `source_lang` is omitted.\n\nCannot be used together with `glossary_ids`.',
          jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
        }),
      ),
      glossary_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.annotate({
                jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
              }),
            ).check(Schema.isMaxLength(5)),
          ),
        ).annotate({
          description:
            "Comma-separated list of up to 5 glossary IDs to use for the translation. Each glossary's matching terms are applied to the translated document. May also be sent as a repeated parameter.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nRequires the `source_lang` parameter. The request returns a `400` if `source_lang` is omitted.\n\nCannot be used together with `glossary_id`.",
        }),
      ),
      style_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.',
          jsonSchemaExamples: ['7ff9bfd6-cd85-4190-8503-d6215a321519'],
        }),
      ),
      translation_memory_id: Schema.optionalKey(TranslationMemoryIdSchema),
      translation_memory_threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(75)))
        .annotate({
          description:
            'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
          jsonSchemaExamples: [75],
        }),
      custom_instructions: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Specify a list of instructions to customize the translation behavior, as a JSON array of strings, for example `["Use a friendly, diplomatic tone"]`. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.\n\nRejected with `400` before the upload is accepted if the value is not a JSON array of strings or exceeds these limits.',
          jsonSchemaExamples: ['["Use a friendly, diplomatic tone"]'],
        }),
      ),
      style_profile_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied once the\ndocument's source language is known: the glossaries with a dictionary for the language pair, the\nstyle rule list for the target language, and the translation memories whose source language matches\nthe document. A component that does not fit the language pair is left out; this is not an error.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`.\nA style profile that does not exist or that your account cannot access is not rejected at upload:\nthe document status reports an error with the message `Style profile not found.`.",
          jsonSchemaExamples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
        }),
      ),
      enable_watermark: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'When `true`, adds a "Translated by DeepL" watermark to the translated document.\n\nOnly supported for `docx` and `pdf` output. For all other output formats the parameter is ignored and the document is returned without a watermark.',
        }),
      enable_quality_evaluation: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            '(beta) When `true`, DeepL also evaluates the finished translation and returns a `quality_evaluation_job_id`. Poll [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll) with it for a per-segment report of translation issues. The translation itself is unaffected.\n\n**Important:** Available to select customers; contact your customer success manager to enable it. Supported for `docx`, `pptx`, `pdf`, `srt`, `idml`, `xml`, `dita`, `mif`, and XLIFF 2.1 uploads, and for the [supported language pairs](/api-reference/quality-evaluations/poll#supported-language-pairs) only.\n\nRejected before the upload is accepted: `403` if quality evaluation is not enabled for the account, `400` for an ineligible file type, an unsupported language pair, or a value other than `true` or `false`.',
        }),
      enable_beta_languages: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description: 'This parameter is maintained for backward compatibility and has no effect.',
          jsonSchemaDeprecated: true,
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      document_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A unique ID assigned to the uploaded document and the translation process. Must be used when referring to this particular document in subsequent API requests.',
          jsonSchemaExamples: ['04DE5AD98A02647D83285A36021911C6'],
        }),
      ),
      document_key: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A unique key that is used to encrypt the uploaded document as well as the resulting translation on the server side. Must be provided with every subsequent API request regarding this particular document.',
          jsonSchemaExamples: ['0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A'],
        }),
      ),
      quality_evaluation_job_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            '(beta) A unique ID assigned to the quality evaluation. Returned only when the request set `enable_quality_evaluation=true`. Use it to retrieve the report from [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll).',
          jsonSchemaExamples: ['04DE5AD98A02647D83285A36021911C6'],
        }),
      ),
    }),
  ),
})

export const postV2DocumentDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String })),
  form: Schema.toStandardSchemaV1(DocumentKeySchema),
  json: Schema.toStandardSchemaV1(DocumentKeySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      document_id: Schema.String.annotate({
        description:
          'A unique ID assigned to the uploaded document and the requested translation process. The same ID that was used when requesting the translation status.',
        jsonSchemaExamples: ['04DE5AD98A02647D83285A36021911C6'],
      }),
      status: Schema.Literals(['queued', 'translating', 'done', 'error']).annotate({
        description:
          'A short description of the state the document translation process is currently in. Possible values are:\n * `queued` - the translation job is waiting in line to be processed\n * `translating` - the translation is currently ongoing\n * `done` - the translation is done and the translated document is ready for download\n * `error` - an irrecoverable error occurred while translating the document',
        jsonSchemaExamples: ['done'],
      }),
      seconds_remaining: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Estimated number of seconds until the translation is done.\nThis parameter is only included while `status` is `"translating"`.',
        }),
      ),
      billed_characters: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The number of characters billed to your account. The characters will only be billed after a successful download request.',
          jsonSchemaExamples: [1337],
        }),
      ),
      error_message: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A short description of the error, if available.\nNote that the content is subject to change.\nThis parameter may be included if an error occurred during translation.',
          jsonSchemaExamples: ['Only available if document status is error'],
        }),
      ),
    }),
  ),
})

export const postV2DocumentDocumentIdResultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String })),
  form: Schema.toStandardSchemaV1(DocumentKeySchema),
  json: Schema.toStandardSchemaV1(DocumentKeySchema),
})

export const getV2GlossaryLanguagePairsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      supported_languages: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            source_lang: Schema.String.annotate({
              description: 'The language in which the source texts in the glossary are specified.',
              jsonSchemaExamples: ['en'],
            }),
            target_lang: Schema.String.annotate({
              description: 'The language in which the target texts in the glossary are specified.',
              jsonSchemaExamples: ['de'],
            }),
          }),
        ).annotate({ description: 'The list of supported languages' }),
      ),
    }),
  ),
})

export const getV2GlossariesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ glossaries: Schema.optionalKey(Schema.Array(MonolingualGlossarySchema)) }),
  ),
})

export const postV2GlossariesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'Name to be associated with the glossary.',
        jsonSchemaExamples: ['My Glossary'],
      }),
      source_lang: GlossarySourceLanguageSchema,
      target_lang: GlossaryTargetLanguageSchema,
      entries: Schema.String.annotate({
        description:
          'The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter.',
        jsonSchemaExamples: ['Hello\tGuten Tag'],
      }),
      entries_format: Schema.Literals(['tsv', 'csv'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('tsv')))
        .annotate({
          description:
            'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
          jsonSchemaExamples: ['tsv'],
        }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateGlossaryParametersSchema),
  response: Schema.toStandardSchemaV1(MonolingualGlossarySchema),
})

export const getV2GlossariesGlossaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String })),
  response: Schema.toStandardSchemaV1(MonolingualGlossarySchema),
})

export const deleteV2GlossariesGlossaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String })),
})

export const getV2GlossariesGlossaryIdEntriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('text/tab-separated-values')),
      ),
    }),
  ),
})

export const postV2WriteRephraseHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.annotate({
              jsonSchemaExamples: ['this is a example sentence to imprve'],
            }),
          ),
        ),
      ).annotate({
        description:
          'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
      }),
      target_lang: Schema.optionalKey(TargetLanguageWriteSchema),
      writing_style: Schema.optionalKey(WritingStyleSchema),
      tone: Schema.optionalKey(WritingToneSchema),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.Array(
        Schema.String.annotate({ jsonSchemaExamples: ['this is a example sentence to imprve'] }),
      ).annotate({
        description:
          'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
      }),
      target_lang: Schema.optionalKey(TargetLanguageWriteSchema),
      writing_style: Schema.optionalKey(WritingStyleSchema),
      tone: Schema.optionalKey(WritingToneSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      improvements: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            detected_source_language: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The language detected in the source text.',
                jsonSchemaExamples: ['en'],
              }),
            ),
            target_language: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The target language specified by the request.',
                jsonSchemaExamples: ['en-US'],
              }),
            ),
            text: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The improved text.',
                jsonSchemaExamples: ['This is a sample sentence to improve.'],
              }),
            ),
          }),
        ).check(Schema.isMinLength(1)),
      ),
    }),
  ),
})

export const postV2WriteCorrectHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.annotate({
              jsonSchemaExamples: ['this is a example sentence to imprve'],
            }),
          ),
        ),
      ).annotate({
        description:
          'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
      }),
      target_lang: Schema.optionalKey(TargetLanguageWriteSchema),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.Array(
        Schema.String.annotate({ jsonSchemaExamples: ['this is a example sentence to imprve'] }),
      ).annotate({
        description:
          'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
      }),
      target_lang: Schema.optionalKey(TargetLanguageWriteSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      improvements: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            detected_source_language: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The language detected in the source text.',
                jsonSchemaExamples: ['en'],
              }),
            ),
            target_language: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The target language specified by the request.',
                jsonSchemaExamples: ['en-US'],
              }),
            ),
            text: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The corrected text.',
                jsonSchemaExamples: ['This is a sample sentence to improve.'],
              }),
            ),
          }),
        ).check(Schema.isMinLength(1)),
      ),
    }),
  ),
})

export const getV2UsageHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UsageResponseSchema),
})

export const getV2LanguagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['source', 'target']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('source')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        language: Schema.String.annotate({
          description: 'The language code of the given language.',
          jsonSchemaExamples: ['DE'],
        }),
        name: Schema.String.annotate({
          description: 'Name of the language in English.',
          jsonSchemaExamples: ['German'],
        }),
        supports_formality: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Denotes formality support in case of a target language listing.',
            jsonSchemaExamples: [true],
          }),
        ),
      }),
    ),
  ),
})

export const getV3GlossariesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ glossaries: Schema.optionalKey(Schema.Array(MultilingualGlossarySchema)) }),
  ),
})

export const postV3GlossariesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'Name to be associated with the glossary.',
        jsonSchemaExamples: ['My Glossary'],
      }),
      dictionaries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              source_lang: Schema.optionalKey(GlossarySourceLanguageSchema),
              target_lang: Schema.optionalKey(MultilingualGlossaryTargetLanguageSchema),
              entries: Schema.optionalKey(GlossaryEntriesSchema),
              entries_format: Schema.Literals(['tsv', 'csv'])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('tsv')))
                .annotate({
                  description:
                    'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
                  jsonSchemaExamples: ['tsv'],
                }),
              entry_count: Schema.optionalKey(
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
                  .check(Schema.isInt())
                  .annotate({ description: 'The number of entries in the glossary.' })
                  .annotate({ readOnly: true }),
              ),
            }).annotate({
              description:
                'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
            }),
          ),
        ),
      ).annotate({ description: 'Dictionaries to populate the glossary with.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateMultilingualGlossaryParametersSchema),
  response: Schema.toStandardSchemaV1(MultilingualGlossarySchema),
})

export const getV3GlossariesGlossaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String })),
  response: Schema.toStandardSchemaV1(MultilingualGlossarySchema),
})

export const deleteV3GlossariesGlossaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String })),
})

export const patchV3GlossariesGlossaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(GlossaryIdSchema),
      dictionaries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              source_lang: Schema.optionalKey(GlossarySourceLanguageSchema),
              target_lang: Schema.optionalKey(MultilingualGlossaryTargetLanguageSchema),
              entries: Schema.optionalKey(GlossaryEntriesSchema),
              entries_format: Schema.Literals(['tsv', 'csv'])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('tsv')))
                .annotate({
                  description:
                    'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
                  jsonSchemaExamples: ['tsv'],
                }),
              entry_count: Schema.optionalKey(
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
                  .check(Schema.isInt())
                  .annotate({ description: 'The number of entries in the glossary.' })
                  .annotate({ readOnly: true }),
              ),
            }).annotate({
              description:
                'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
            }),
          ),
        ),
      ).annotate({
        description:
          'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchMultilingualGlossaryParametersSchema),
  response: Schema.toStandardSchemaV1(MultilingualGlossarySchema),
})

export const getV3GlossariesGlossaryIdEntriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_lang: GlossarySourceLanguageSchema,
      target_lang: MultilingualGlossaryTargetLanguageSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      dictionaries: Schema.optionalKey(
        Schema.Array(MultilingualGlossaryEntriesSchema).annotate({
          description:
            'The dictionaries of the glossary, each with its entries in the requested format.',
        }),
      ),
    }),
  ),
})

export const putV3GlossariesGlossaryIdDictionariesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String })),
  json: Schema.toStandardSchemaV1(MultilingualGlossaryEntriesSchema),
  response: Schema.toStandardSchemaV1(MultilingualGlossaryEntriesInformationSchema),
})

export const deleteV3GlossariesGlossaryIdDictionariesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_lang: GlossarySourceLanguageSchema,
      target_lang: MultilingualGlossaryTargetLanguageSchema,
    }),
  ),
})

export const getV3SpokenTermsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ spoken_terms: Schema.optionalKey(Schema.Array(SpokenTermsSchema)) }),
  ),
})

export const postV3SpokenTermsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({
        description: 'Name for the Spoken Terms collection.',
        jsonSchemaExamples: ['Technical Terms'],
      }),
      term_lists: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(SpokenTermsListInputSchema)),
      ).annotate({ description: 'Array of term lists, one per language.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateSpokenTermsParametersSchema),
  response: Schema.toStandardSchemaV1(SpokenTermsSchema),
})

export const getV3SpokenTermsSpokenTermsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spoken_terms_id: Schema.String })),
  response: Schema.toStandardSchemaV1(SpokenTermsSchema),
})

export const deleteV3SpokenTermsSpokenTermsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spoken_terms_id: Schema.String })),
})

export const patchV3SpokenTermsSpokenTermsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spoken_terms_id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({
          description: 'New name for the Spoken Terms collection.',
          jsonSchemaExamples: ['Updated Technical Terms'],
        }),
      ),
      term_lists: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SpokenTermsListInputSchema)),
        ).annotate({ description: 'Term lists to merge with existing lists.' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchSpokenTermsParametersSchema),
  response: Schema.toStandardSchemaV1(SpokenTermsSchema),
})

export const getV3SpokenTermsSpokenTermsIdEntriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spoken_terms_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ lang: Schema.String.annotate({ jsonSchemaExamples: ['en'] }) }),
  ),
  response: Schema.toStandardSchemaV1(SpokenTermsEntriesSchema),
})

export const putV3SpokenTermsSpokenTermsIdTermListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spoken_terms_id: Schema.String })),
  form: Schema.toStandardSchemaV1(PutSpokenTermsListParametersSchema),
  json: Schema.toStandardSchemaV1(PutSpokenTermsListParametersSchema),
  response: Schema.toStandardSchemaV1(SpokenTermsListSchema),
})

export const deleteV3SpokenTermsSpokenTermsIdTermListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ spoken_terms_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ lang: Schema.String.annotate({ jsonSchemaExamples: ['en'] }) }),
  ),
})

export const getV3LanguagesResourcesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        name: Schema.Literals([
          'translate_text',
          'translate_document',
          'glossary',
          'voice',
          'write',
          'style_rules',
          'translation_memory',
        ]).annotate({
          description: 'The resource identifier.',
          jsonSchemaExamples: ['translate_text'],
        }),
        features: Schema.Array(
          Schema.Struct({
            name: Schema.Literals([
              'formality',
              'style_rules',
              'tag_handling',
              'glossary',
              'writing_style',
              'tone',
              'auto_detection',
              'transcription',
              'translated_speech',
              'spoken_terms',
              'translation_memory',
            ]).annotate({
              description:
                'The feature identifier, corresponding to keys in the `features` object returned by `GET /v3/languages`.',
            }),
            needs_source_support: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If `true`, the source language must support this feature for it to be available. Defaults to `false` if absent.',
              }),
            ),
            needs_target_support: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If `true`, the target language must support this feature for it to be available. Defaults to `false` if absent.',
              }),
            ),
          }),
        ).annotate({
          description:
            'Features supported by this resource. Each feature indicates which languages\nmust support it for the feature to be available — source, target, or both.',
        }),
      }),
    ),
  ),
})

export const getV3LanguagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource: Schema.Literals([
        'translate_text',
        'translate_document',
        'glossary',
        'voice',
        'write',
        'style_rules',
        'translation_memory',
      ]),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['beta', 'external']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        lang: Schema.String.annotate({
          description: 'The language code (BCP 47).',
          jsonSchemaExamples: ['de'],
        }),
        name: Schema.String.annotate({
          description: 'Name of the language in English.',
          jsonSchemaExamples: ['German'],
        }),
        usable_as_source: Schema.Boolean.annotate({
          description:
            'Whether this language can be used as a source language with the specified resource.',
        }),
        usable_as_target: Schema.Boolean.annotate({
          description:
            'Whether this language can be used as a target language with the specified resource.',
        }),
        status: Schema.Literals(['stable', 'beta', 'early_access']).annotate({
          description: 'Availability status of this language.',
          jsonSchemaExamples: ['stable'],
        }),
        features: Schema.Record(
          Schema.String,
          Schema.Struct({
            status: Schema.Literals(['stable', 'beta', 'early_access']).annotate({
              description: 'Availability status of this feature for this language.',
            }),
          }),
        ).annotate({
          description:
            'Features supported for this language with the specified resource. Always present;\nempty object if no optional features are supported. Each key is a feature name;\nthe value is an object with at least a `status` field. Consult `GET /v3/languages/resources`\nto determine whether a feature must be present on the source language, target language,\nor both for a given resource.',
          jsonSchemaExamples: [
            {
              formality: { status: 'stable' },
              tag_handling: { status: 'stable' },
              glossary: { status: 'stable' },
            },
          ],
        }),
      }),
    ),
  ),
})

export const getV3TranslationMemoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      translation_memories: Schema.optionalKey(Schema.Array(TranslationMemorySchema)),
      total_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of translation memories available.',
          jsonSchemaExamples: [2],
        }),
      ),
    }),
  ),
})

export const postV3TranslationMemoriesImportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_file: Schema.Struct({
        file_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description:
            'The name of the TMX file you intend to upload, including its extension. At most 100\ncharacters.',
          jsonSchemaExamples: ['legal.tmx'],
        }),
        content_type: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 127, {
            expected: 'a string of at most 127 characters',
          }),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed('application/xml')))
          .annotate({
            description:
              'The MIME type of the file. Defaults to `application/xml`, which is correct for TMX.\nTMX is currently the only supported import format. At most 127 characters.',
            jsonSchemaExamples: ['application/xml'],
          }),
        content_length: Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          )
          .annotate({
            description:
              'The size of the file in bytes. Must be greater than 0 and at most 1 GB. An oversize\nvalue is rejected with `400 Bad Request`.',
            jsonSchemaExamples: [1024],
          }),
      }),
      parameters: Schema.optionalKey(
        Schema.Struct({
          display_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name to give the new translation memory. If you omit this, the translation memory\nis created without a name.',
              jsonSchemaExamples: ['Legal'],
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      job_id: Schema.String.check(Schema.isUUID()).annotate({
        description: "The identifier of the import job. Use it to poll the job's status.",
        jsonSchemaExamples: ['0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40'],
      }),
      upload_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'A signed URL to `PUT` the TMX file to. Do not send your `Authorization` header with the\nupload request.',
        jsonSchemaExamples: [
          'https://assets.deepl.com/upload/0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40',
        ],
      }),
      expires_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The time the `upload_url` stops accepting uploads, in the ISO 8601-1:2019 format. After\nthis time, create a new import job.',
        jsonSchemaExamples: ['2026-08-06T15:34:25.223Z'],
      }),
    }),
  ),
})

export const getV3TranslationMemoriesJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(TranslationMemoryJobSchema),
})

export const getV3TranslationMemoriesTranslationMemoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ translation_memory_id: TranslationMemoryIdSchema }),
  ),
  response: Schema.toStandardSchemaV1(TranslationMemorySchema),
})

export const deleteV3TranslationMemoriesTranslationMemoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ translation_memory_id: TranslationMemoryIdSchema }),
  ),
})

export const getV3TranslationMemoriesTranslationMemoryIdSegmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ translation_memory_id: TranslationMemoryIdSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      page_cursor: Schema.optionalKey(Schema.String),
      filter_text: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 2, {
            expected: 'a string of at least 2 characters',
          }),
        ),
      ),
      filter_case_sensitive: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      segments: Schema.Array(TranslationMemorySegmentSchema).annotate({
        description: 'The segments on this page.',
      }),
      segment_count: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The total number of segments in the translation memory. This is not reduced by\n`filter_text`, so a filtered request still reports the full count. Do not use it to\npredict how many results a filtered query returns.',
        jsonSchemaExamples: [3542],
      }),
      next_page_cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The cursor to pass as `page_cursor` to retrieve the next page. Absent on the last page.',
          jsonSchemaExamples: ['eyJvZmZzZXQiOjUwfQ'],
        }),
      ),
    }),
  ),
})

export const postV3TranslationMemoriesTranslationMemoryIdExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ translation_memory_id: TranslationMemoryIdSchema }),
  ),
  response: Schema.toStandardSchemaV1(CreateTranslationMemoryExportSchema),
})

export const getV3StyleProfilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      style_profiles: Schema.optionalKey(Schema.Array(StyleProfileSchema)),
      total_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of style profiles available to the account.',
          jsonSchemaExamples: [2],
        }),
      ),
    }),
  ),
})

export const postV3StyleProfilesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description:
          'Name for the style profile. At most 255 characters. An empty name is rejected with\n`400 Bad Request`.',
        jsonSchemaExamples: ['Legal, German'],
      }),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Free-text description of the style profile. At most 1000 characters. Omit it to create\nthe style profile without a description.',
          jsonSchemaExamples: ['Contract wording for the German market.'],
        }),
      ),
      industry: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The industry the style profile is written for. At most 255 characters. Omit it to create\nthe style profile without an industry.',
          jsonSchemaExamples: ['Legal'],
        }),
      ),
      glossary_ids: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description:
            'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Defaults to an empty list.',
          jsonSchemaExamples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
        }),
      ),
      style_rule_ids: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description:
            'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Defaults to an empty list.',
          jsonSchemaExamples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
        }),
      ),
      translation_memory_ids: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description:
            'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Defaults to an empty list.',
          jsonSchemaExamples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
        }),
      ),
      glossary_priority_order_enabled: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.\nDefaults to `false`.',
        jsonSchemaExamples: [true],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(StyleProfileSchema),
})

export const getV3StyleProfilesStyleProfileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ style_profile_id: StyleProfileIdSchema })),
  response: Schema.toStandardSchemaV1(StyleProfileSchema),
})

export const deleteV3StyleProfilesStyleProfileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ style_profile_id: StyleProfileIdSchema })),
})

export const patchV3StyleProfilesStyleProfileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ style_profile_id: StyleProfileIdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A new name for the style profile. At most 255 characters. An empty string is rejected\nwith `400 Bad Request`.',
          jsonSchemaExamples: ['Legal, German (2026)'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A new description for the style profile. At most 1000 characters. Send an empty string\nto clear it.',
          jsonSchemaExamples: ['Contract wording for the German market, 2026 revision.'],
        }),
      ),
      industry: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A new industry for the style profile. At most 255 characters. Send an empty string to\nclear it.',
          jsonSchemaExamples: ['Legal'],
        }),
      ),
      glossary_ids: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description:
            'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Replaces the linked glossaries in full. Send an\nempty list to unlink all of them.',
          jsonSchemaExamples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
        }),
      ),
      style_rule_ids: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description:
            'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Replaces the linked style rule lists in full. Send an empty list to unlink\nall of them.',
          jsonSchemaExamples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
        }),
      ),
      translation_memory_ids: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description:
            'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Replaces the linked translation memories in full. Send an empty list to\nunlink all of them.',
          jsonSchemaExamples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
        }),
      ),
      glossary_priority_order_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StyleProfileSchema),
})

export const getV3StyleRulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(25))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      detailed: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ style_rules: Schema.optionalKey(Schema.Array(StyleRuleListSchema)) }),
  ),
})

export const postV3StyleRulesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: StyleRuleNameSchema,
      language: StyleRuleLanguageSchema,
      configured_rules: Schema.optionalKey(ConfiguredRulesSchema),
      custom_instructions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            label: Schema.String.annotate({ description: 'Label for the custom instruction' }),
            prompt: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({ description: 'Instruction text' }),
            source_language: Schema.optionalKey(
              Schema.String.annotate({ description: 'Optional source language code' }),
            ),
          }),
        )
          .check(Schema.isMaxLength(200))
          .annotate({ description: 'Array of custom instruction objects' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StyleRuleListSchema),
})

export const getV3StyleRulesStyleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String })),
  response: Schema.toStandardSchemaV1(StyleRuleListSchema),
})

export const deleteV3StyleRulesStyleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String })),
})

export const patchV3StyleRulesStyleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(StyleRuleNameSchema) })),
  response: Schema.toStandardSchemaV1(StyleRuleListSchema),
})

export const putV3StyleRulesStyleIdConfiguredRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String })),
  json: Schema.toStandardSchemaV1(ConfiguredRulesSchema),
  response: Schema.toStandardSchemaV1(StyleRuleListSchema),
})

export const postV3StyleRulesStyleIdCustomInstructionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      label: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Label for the custom instruction' }),
      prompt: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({ description: 'Instruction text' }),
      source_language: Schema.optionalKey(
        Schema.String.annotate({ description: 'Optional source language code' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomInstructionSchema),
})

export const getV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ style_id: Schema.String, instruction_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CustomInstructionSchema),
})

export const putV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ style_id: Schema.String, instruction_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      label: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Updated label for the custom instruction' }),
      prompt: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({ description: 'Updated instruction text' }),
      source_language: Schema.optionalKey(
        Schema.String.annotate({ description: 'Optional source language code' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomInstructionSchema),
})

export const deleteV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ style_id: Schema.String, instruction_id: Schema.String }),
  ),
})

export const getV3VoiceRealtimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(VoiceStreamingResponseSchema),
})

export const postV3VoiceRealtimeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-deepl-reporting-tag': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      message_format: Schema.optionalKey(VoiceMessageFormatSchema),
      source_media_content_type: VoiceSourceMediaContentTypeSchema,
      source_language: Schema.optionalKey(VoiceSourceLanguageSchema),
      source_language_mode: Schema.optionalKey(VoiceSourceLanguageModeSchema),
      target_languages: Schema.optionalKey(VoiceTargetLanguagesSchema),
      target_media_languages: Schema.optionalKey(VoiceTargetMediaLanguagesSchema),
      target_media_content_type: Schema.optionalKey(VoiceTargetMediaContentTypeSchema),
      target_media_voice: Schema.optionalKey(VoiceTargetMediaVoiceSchema),
      spoken_terms_id: Schema.optionalKey(SpokenTermsIdSchema),
      glossary_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Specify the glossary to use for the target transcripts (translations). For new integrations we\nrecommend the more general `glossary_ids`.\n\nCannot be used together with `glossary_ids`.',
          jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
        }),
      ),
      glossary_ids: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }),
        ).annotate({
          description:
            "Specify the glossaries to use for the target transcripts (translations), as an array of\nglossary IDs ordered by priority (highest first). Each glossary's matching terms are applied to\nthe translation; where entries conflict, the higher-priority glossary wins. Unknown glossary IDs\nare ignored.\n\nIn realtime Voice, glossary terms are matched against the streaming source transcription,\nwhich affects how and when terms are applied. See\n[Glossaries in realtime Voice](/docs/voice/overview#glossaries-in-realtime-voice).\n\nCannot be used together with `glossary_id`. Requests that exceed the\n[session limit](/docs/voice/voice-api-requirements#session-limits), contain duplicates, or\ncombine `glossary_ids` with `glossary_id` are rejected with a `400 Bad Request` before a\nsession is created.",
        }),
      ),
      formality: Schema.optionalKey(VoiceFormalitySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(VoiceStreamingResponseSchema),
})

export const postV1JobsVoiceTranslateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('signed_url'))),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VoiceTranslateCreateJobRequestSchema),
  response: Schema.toStandardSchemaV1(VoiceTranslateCreateJobResponseSchema),
})

export const getV1JobsVoiceTranslateJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      job_id: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['a74d88fb-ed2a-4943-a664-a4512398b994'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('signed_url'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VoiceTranslateJobStatusResponseSchema),
})

export const getV1QualityEvaluationsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      job_id: Schema.String.annotate({ jsonSchemaExamples: ['04DE5AD98A02647D83285A36021911C6'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Union([QualityEvaluationDoneSchema, QualityEvaluationFailedSchema]),
      QualityEvaluationProcessingSchema,
    ]),
  ),
})
