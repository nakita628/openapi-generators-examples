import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiKeyIdSchema = z
  .string()
  .meta({
    description: 'API key ID. Consists of two valid GUIDs separated by a colon.',
    examples: ['ca7d5694-96eb-4263-a9a4-7f7e4211529e:20c2abcf-4c3c-4cd6-8ae8-8bd2a7d4da38'],
  })

export type ApiKeyId = z.infer<typeof ApiKeyIdSchema>

export const ApiKeyLabelSchema = z
  .string()
  .meta({
    description: 'API key label. The default value is `DeepL API Key`.',
    examples: ['developer key prod'],
  })

export type ApiKeyLabel = z.infer<typeof ApiKeyLabelSchema>

export const ApiKeyUsageCharactersSchema = z
  .number()
  .meta({
    description:
      'Restricts the number of total characters (across text translation, document translation, and text improvement) that can be consumed by an API key in a one-month usage period.\n\nSetting the limit to `0` means the API key will not be able to consume characters.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
    examples: [5000],
  })

export type ApiKeyUsageCharacters = z.infer<typeof ApiKeyUsageCharactersSchema>

export const ApiKeyUsageSpeechToTextMillisecondsSchema = z
  .number()
  .meta({
    description:
      'Restricts the number of milliseconds of speech-to-text that can be consumed by an API key in a one-month usage period.\nSetting the limit to `0` means the API key will not be able to consume speech-to-text milliseconds.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
    examples: [3600000],
  })

export type ApiKeyUsageSpeechToTextMilliseconds = z.infer<
  typeof ApiKeyUsageSpeechToTextMillisecondsSchema
>

export const ApiKeyUsageSpeechToSpeechMillisecondsSchema = z
  .number()
  .meta({
    description:
      'Restricts the number of milliseconds of speech-to-speech that can be consumed by an API key in a one-month usage period.\nSetting the limit to `0` means the API key will not be able to consume speech-to-speech milliseconds.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
    examples: [3600000],
  })

export type ApiKeyUsageSpeechToSpeechMilliseconds = z.infer<
  typeof ApiKeyUsageSpeechToSpeechMillisecondsSchema
>

export const ApiKeySchema = z
  .object({
    key_id: ApiKeyIdSchema.exactOptional(),
    label: ApiKeyLabelSchema.exactOptional(),
    creation_time: z
      .string()
      .meta({
        description: 'Timestamp when the key was created (ISO 8601 format)',
        examples: ['2025-07-08T08:15:29.362Z'],
      })
      .exactOptional(),
    deactivated_time: z
      .string()
      .meta({
        description:
          'Timestamp when the key was deactivated (ISO 8601 format). The default value is `null`.',
        examples: ['2025-07-09T08:15:29.362Z'],
      })
      .exactOptional(),
    is_deactivated: z
      .boolean()
      .meta({
        description:
          'Flag indicating whether the API key is deactivated. The default value is `false`.',
        examples: [true],
      })
      .exactOptional(),
    usage_limits: z
      .object({
        characters: ApiKeyUsageCharactersSchema.exactOptional(),
        speech_to_text_milliseconds: ApiKeyUsageSpeechToTextMillisecondsSchema.exactOptional(),
        speech_to_speech_milliseconds: ApiKeyUsageSpeechToSpeechMillisecondsSchema.exactOptional(),
      })
      .meta({ description: 'Usage limits for the API key.' })
      .exactOptional(),
  })
  .meta({ description: 'The API key.' })

export type ApiKey = z.infer<typeof ApiKeySchema>

export const ConfiguredRulesSchema = z
  .object({
    dates_and_times: z
      .object({
        calendar_era: z
          .enum(['use_bc_and_ad', 'use_bce_and_ce'])
          .meta({ description: 'Formatting options for Calendar Era' })
          .exactOptional(),
        centuries: z
          .enum(['spell_out', 'use_arabic_numerals', 'use_numerals', 'use_roman_numerals'])
          .meta({ description: 'Formatting options for Centuries' })
          .exactOptional(),
        date_format: z
          .enum([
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
          ])
          .meta({ description: 'Formatting options for Date Format' })
          .exactOptional(),
        dates_in_numerical_form: z
          .enum([
            'use_dd_hyphen_mm_hyphen_yyyy',
            'use_dd_period_mm_period_yyyy',
            'use_dd_slash_mm_slash_yyyy',
          ])
          .meta({ description: 'Formatting options for Dates In Numerical Form' })
          .exactOptional(),
        decades: z
          .enum([
            'spell_out',
            'use_apostrophe_yy',
            'use_yy_for_20th_century_but_yyyy_for_other_centuries',
            'use_yy_without_apostrophe',
            'use_yyyy',
          ])
          .meta({ description: 'Formatting options for Decades' })
          .exactOptional(),
        hours_minutes_seconds_separator: z
          .enum(['use_colon', 'use_period'])
          .meta({ description: 'Formatting options for Hours Minutes Seconds Separator' })
          .exactOptional(),
        hours_minutes_separator: z
          .enum([
            'use_colon_without_spaces',
            'use_letter_h_with_regular_space_on_either_side',
            'use_letter_h_without_spaces',
          ])
          .meta({ description: 'Formatting options for Hours Minutes Separator' })
          .exactOptional(),
        midnight_in_numerals: z
          .enum(['use_00_00', 'use_24_00'])
          .meta({ description: 'Formatting options for Midnight In Numerals' })
          .exactOptional(),
        single_digit_days_and_months: z
          .enum(['do_not_use_leading_zero', 'use_leading_zero'])
          .meta({ description: 'Formatting options for Single Digit Days And Months' })
          .exactOptional(),
        single_digit_hours: z
          .enum(['do_not_use_leading_zero', 'use_leading_zero'])
          .meta({ description: 'Formatting options for Single Digit Hours' })
          .exactOptional(),
        time_format: z
          .enum([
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
          ])
          .meta({ description: 'Formatting options for Time Format' })
          .exactOptional(),
        writing_dates: z
          .enum(['use_dd_space_spelled_out_month_space_yyyy', 'use_numerals'])
          .meta({ description: 'Formatting options for Writing Dates' })
          .exactOptional(),
        years: z
          .enum(['use_apostrophe_yy', 'use_common_era', 'use_japanese_imperial_era', 'use_yyyy'])
          .meta({ description: 'Formatting options for Years' })
          .exactOptional(),
      })
      .exactOptional(),
    formatting: z
      .object({
        email_address_format: z
          .enum([
            'place_domain_in_parentheses',
            'replace_at_symbol_with_english_word_at_in_brackets_and_replace_periods_with_english_word_dot_in_brackets',
            'replace_at_symbol_with_english_word_at_in_brackets_with_space_on_either_side',
            'replace_at_symbol_with_english_word_at_in_parentheses_with_space_on_either_side',
            'replace_at_symbol_with_english_word_at_with_space_on_either_side',
            'use_standard_format',
          ])
          .meta({ description: 'Formatting options for Email Address Format' })
          .exactOptional(),
        phone_number_country_code_format: z
          .enum(['use_00_before_country_code', 'use_plus_sign_before_country_code'])
          .meta({ description: 'Formatting options for Phone Number Country Code Format' })
          .exactOptional(),
        phone_number_format: z
          .enum([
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
          ])
          .meta({ description: 'Formatting options for Phone Number Format' })
          .exactOptional(),
        space_between_arabic_numerals_and_unit: z
          .literal('do_not_use')
          .meta({ description: 'Formatting options for Space Between Arabic Numerals And Unit' })
          .exactOptional(),
        space_between_chinese_and_english: z
          .literal('do_not_use')
          .meta({ description: 'Formatting options for Space Between Chinese And English' })
          .exactOptional(),
        space_between_chinese_characters_and_arabic_numerals: z
          .literal('do_not_use')
          .meta({
            description:
              'Formatting options for Space Between Chinese Characters And Arabic Numerals',
          })
          .exactOptional(),
      })
      .exactOptional(),
    numbers: z
      .object({
        approximate_numbers: z
          .literal('use_kanji_numbers')
          .meta({ description: 'Formatting options for Approximate Numbers' })
          .exactOptional(),
        currency_format: z
          .enum([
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
          ])
          .meta({ description: 'Formatting options for Currency Format' })
          .exactOptional(),
        decimal_numbers_less_than_one: z
          .literal('always_use_0_before_decimal_separator')
          .meta({ description: 'Formatting options for Decimal Numbers Less Than One' })
          .exactOptional(),
        decimal_separator: z
          .enum([
            'use_comma_and_do_not_use_thousands_separator',
            'use_comma_as_decimal_separator',
            'use_comma_do_not_use_thousands_separator_and_use_period_only_for_radio_stations',
            'use_period_and_do_not_use_thousands_separator',
            'use_period_as_decimal_separator',
          ])
          .meta({ description: 'Formatting options for Decimal Separator' })
          .exactOptional(),
        dimensions_separator: z
          .enum([
            'use_multiplication_sign_between_dimensions_with_space_on_either_side',
            'use_multiplication_sign_between_dimensions_without_space_on_either_side',
            'use_x_between_dimensions_with_space_on_either_side',
            'use_x_between_dimensions_without_space_on_either_side',
          ])
          .meta({ description: 'Formatting options for Dimensions Separator' })
          .exactOptional(),
        equation_formula_reference: z
          .literal('always_use_arabic_numerals_to_number_equations_or_formulas_referenced_in_text')
          .meta({ description: 'Formatting options for Equation Formula Reference' })
          .exactOptional(),
        kanji_numbers: z
          .literal(
            'use_kanji_numbers_for_numbers_in_phrases_and_counting_method_based_on_native_japanese_readings',
          )
          .meta({ description: 'Formatting options for Kanji Numbers' })
          .exactOptional(),
        large_number_format: z
          .enum([
            'always_use_arabic_numerals',
            'spell_out_large_numbers',
            'use_abbreviations_for_large_numbers',
            'use_chinese_characters_for_ten_thousands_and_hundred_millions',
            'use_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years',
            'use_kanji_for_trillions_hundred_millions_and_ten_thousands',
            'use_korean_words_만_억_조_with_space',
            'use_korean_words_만_억_조_without_space',
          ])
          .meta({ description: 'Formatting options for Large Number Format' })
          .exactOptional(),
        large_sums_of_money: z
          .enum([
            'spell_out_italian_words_milione_and_miliardo',
            'use_italian_words_mio_and_mrd_instead_of_italian_words_milione_and_miliardo',
          ])
          .meta({ description: 'Formatting options for Large Sums Of Money' })
          .exactOptional(),
        large_sums_of_money_format: z
          .enum([
            'use_amount_followed_by_abbreviation_for_million_or_billion_without_space',
            'use_amount_followed_by_space_then_abbreviation_for_million_or_billion',
            'use_amount_followed_by_space_then_english_word_million_or_billion',
          ])
          .meta({ description: 'Formatting options for Large Sums Of Money Format' })
          .exactOptional(),
        list_of_measurements_with_units: z
          .literal('repeat_unit_for_each_measurement_in_list')
          .meta({ description: 'Formatting options for List Of Measurements With Units' })
          .exactOptional(),
        mathematical_expression_spacing: z
          .literal('use_space_between_elements_of_mathematical_expression_or_equation')
          .meta({ description: 'Formatting options for Mathematical Expression Spacing' })
          .exactOptional(),
        number_format: z
          .literal(
            'use_half_width_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years_and_use_half_width_period_as_decimal_separator',
          )
          .meta({ description: 'Formatting options for Number Format' })
          .exactOptional(),
        number_separator: z
          .enum([
            'do_not_use_chinese_comma_to_separate_numbers_indicating_approximate_value',
            'use_chinese_comma_to_separate_numbers_in_abbreviations',
          ])
          .meta({ description: 'Formatting options for Number Separator' })
          .exactOptional(),
        numbers_of_5_digits_or_more: z
          .enum([
            'use_comma_as_decimal_separator_and_period_as_thousands_separator',
            'use_comma_as_decimal_separator_and_space_as_thousands_separator',
            'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations',
            'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations',
            'use_period_as_decimal_separator_and_comma_as_thousands_separator',
            'use_period_as_decimal_separator_and_space_as_thousands_separator',
          ])
          .meta({ description: 'Formatting options for Numbers Of 5 Digits Or More' })
          .exactOptional(),
        numbers_up_to_4_digits: z
          .enum([
            'use_comma_as_decimal_separator_and_period_as_thousands_separator',
            'use_comma_as_decimal_separator_and_space_as_thousands_separator',
            'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations',
            'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations',
            'use_period_as_decimal_separator_and_comma_as_thousands_separator',
            'use_period_as_decimal_separator_and_space_as_thousands_separator',
          ])
          .meta({ description: 'Formatting options for Numbers Up To 4 Digits' })
          .exactOptional(),
        percentage_format: z
          .enum([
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
          ])
          .meta({ description: 'Formatting options for Percentage Format' })
          .exactOptional(),
        reference_to_symbol: z
          .literal('spell_out_symbol_name_followed_by_symbol_in_parentheses')
          .meta({ description: 'Formatting options for Reference To Symbol' })
          .exactOptional(),
        spelling_out_units: z
          .enum([
            'abbreviate_units_of_measure_when_used_with_numeral_but_spell_out_when_used_without_numeral',
            'always_abbreviate_units_of_measure',
            'always_spell_out_units_of_measure',
            'spell_out_units_in_korean',
            'spell_out_units_of_measure_when_used_with_spelled_out_numbers_but_abbreviate_when_used_with_numeral',
            'spell_out_units_of_measure_with_katakana_or_katakana_and_kanji',
            'use_si_symbols',
            'use_unit_symbols',
          ])
          .meta({ description: 'Formatting options for Spelling Out Units' })
          .exactOptional(),
        temperature_format: z
          .enum([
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
          ])
          .meta({ description: 'Formatting options for Temperature Format' })
          .exactOptional(),
        thousands_separator: z
          .enum([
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
          ])
          .meta({ description: 'Formatting options for Thousands Separator' })
          .exactOptional(),
        units_of_measure_spacing: z
          .enum([
            'do_not_use_space_between_numeral_and_unit_of_measure',
            'use_space_between_numeral_and_unit_of_measure',
          ])
          .meta({ description: 'Formatting options for Units Of Measure Spacing' })
          .exactOptional(),
        use_of_hiragana_and_kanji: z
          .literal(
            'use_hiragana_japanese_word_か所_or_か月_when_using_arabic_numerals_in_horizontal_writing_but_use_kanji_japanese_word_箇所_or_箇月_when_using_kanji_numbers',
          )
          .meta({ description: 'Formatting options for Use Of Hiragana And Kanji' })
          .exactOptional(),
        writing_numbers: z
          .enum([
            'always_use_kanji_numbers',
            'use_arabic_numerals',
            'use_full_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural',
            'use_half_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural',
          ])
          .meta({ description: 'Formatting options for Writing Numbers' })
          .exactOptional(),
        zero_format: z
          .enum(['use_chinese_word_〇_for_numbering', 'use_chinese_word_零_for_measurement'])
          .meta({ description: 'Formatting options for Zero Format' })
          .exactOptional(),
      })
      .exactOptional(),
    punctuation: z
      .object({
        abbreviations: z
          .enum([
            'do_not_separate_abbreviated_words',
            'separate_each_abbreviated_word_with_period_and_space',
            'separate_each_abbreviated_word_with_period_without_space',
            'separate_each_abbreviated_word_with_space_without_period',
          ])
          .meta({ description: 'Formatting options for Abbreviations' })
          .exactOptional(),
        acronyms: z
          .literal('do_not_use_periods')
          .meta({ description: 'Formatting options for Acronyms' })
          .exactOptional(),
        ampersand_abbreviation_spacing: z
          .enum([
            'do_not_use_spaces_before_and_after_ampersand_as_part_of_abbreviation',
            'use_spaces_before_and_after_ampersand_as_part_of_abbreviation',
          ])
          .meta({ description: 'Formatting options for Ampersand Abbreviation Spacing' })
          .exactOptional(),
        ampersand_usage: z
          .enum([
            'use_english_word_and_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations',
            'use_full_width_ampersand',
            'use_german_word_und_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations',
            'use_half_width_ampersand',
          ])
          .meta({ description: 'Formatting options for Ampersand Usage' })
          .exactOptional(),
        apostrophe: z
          .enum(['use_curly_apostrophes', 'use_straight_apostrophes'])
          .meta({ description: 'Formatting options for Apostrophe' })
          .exactOptional(),
        bracket: z
          .enum([
            'use_hexagonal_brackets',
            'use_lenticular_brackets',
            'use_parentheses',
            'use_square_brackets_for_nationality_and_hexagonal_brackets_for_historical_period',
          ])
          .meta({ description: 'Formatting options for Bracket' })
          .exactOptional(),
        chinese_mixed_with_english: z
          .enum(['do_not_place_english_in_quotation_marks', 'place_english_in_quotation_marks'])
          .meta({ description: 'Formatting options for Chinese Mixed With English' })
          .exactOptional(),
        colon: z
          .enum(['use_full_width_colon', 'use_half_width_colon'])
          .meta({ description: 'Formatting options for Colon' })
          .exactOptional(),
        colon_between_hours_and_minutes_or_chapters_and_verses: z
          .literal('do_not_use_space_before_or_after_colon')
          .meta({
            description:
              'Formatting options for Colon Between Hours And Minutes Or Chapters And Verses',
          })
          .exactOptional(),
        colon_in_heading: z
          .literal('use_space_after_colon_not_before')
          .meta({ description: 'Formatting options for Colon In Heading' })
          .exactOptional(),
        colon_to_replace_versus_or_to: z
          .literal('do_not_use_space_before_or_after_colon')
          .meta({ description: 'Formatting options for Colon To Replace Versus Or To' })
          .exactOptional(),
        comma_after_conjunctive_adverbs: z
          .enum(['do_not_use', 'use'])
          .meta({ description: 'Formatting options for Comma After Conjunctive Adverbs' })
          .exactOptional(),
        comma_after_i_e_and_e_g: z
          .enum(['do_not_use', 'use'])
          .meta({ description: 'Formatting options for Comma After I E And E G' })
          .exactOptional(),
        comma_after_short_introductory_phrase: z
          .enum(['do_not_use', 'use'])
          .meta({ description: 'Formatting options for Comma After Short Introductory Phrase' })
          .exactOptional(),
        comma_and_semicolon: z
          .enum(['use_comma_between_clauses', 'use_semicolon_between_clauses'])
          .meta({ description: 'Formatting options for Comma And Semicolon' })
          .exactOptional(),
        corner_bracket_and_periods: z
          .literal('add_period_after_closing_corner_bracket_at_end_of_sentence')
          .meta({ description: 'Formatting options for Corner Bracket And Periods' })
          .exactOptional(),
        corner_brackets_and_periods: z
          .literal('do_not_add_period_before_closing_corner_bracket_when_sentence_continues')
          .meta({ description: 'Formatting options for Corner Brackets And Periods' })
          .exactOptional(),
        dash: z
          .enum(['use_em_dash', 'use_hyphen', 'use_tilde'])
          .meta({ description: 'Formatting options for Dash' })
          .exactOptional(),
        ellipsis: z
          .enum([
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
          ])
          .meta({ description: 'Formatting options for Ellipsis' })
          .exactOptional(),
        em_dash: z
          .literal('use_double_em_dash')
          .meta({ description: 'Formatting options for Em Dash' })
          .exactOptional(),
        emphasis: z
          .literal('use_double_corner_brackets')
          .meta({ description: 'Formatting options for Emphasis' })
          .exactOptional(),
        exclamation_marks: z
          .literal('do_not_use')
          .meta({ description: 'Formatting options for Exclamation Marks' })
          .exactOptional(),
        explanatory_note_indicator: z
          .enum(['use_double_em_dash', 'use_parentheses'])
          .meta({ description: 'Formatting options for Explanatory Note Indicator' })
          .exactOptional(),
        full_sentence_in_round_brackets: z
          .literal('add_period_before_closing_round_bracket')
          .meta({ description: 'Formatting options for Full Sentence In Round Brackets' })
          .exactOptional(),
        highlighting_specific_expressions: z
          .enum(['use_single_curly_quotation_marks', 'use_single_straight_quotation_marks'])
          .meta({ description: 'Formatting options for Highlighting Specific Expressions' })
          .exactOptional(),
        japanese_reference_materials: z
          .literal('use_double_corner_brackets')
          .meta({ description: 'Formatting options for Japanese Reference Materials' })
          .exactOptional(),
        parentheses_for_supplementary_information: z
          .literal('use_parentheses_without_space_on_either_side')
          .meta({ description: 'Formatting options for Parentheses For Supplementary Information' })
          .exactOptional(),
        passage_of_time_and_movement_between_locations: z
          .literal('use_double_em_dash')
          .meta({
            description: 'Formatting options for Passage Of Time And Movement Between Locations',
          })
          .exactOptional(),
        periods_and_commas: z
          .enum([
            'use_full_width_japanese_periods_and_full_width_japanese_commas',
            'use_full_width_japanese_periods_and_full_width_non_japanese_commas',
            'use_full_width_non_japanese_periods_and_full_width_japanese_commas',
            'use_full_width_non_japanese_periods_and_full_width_non_japanese_commas',
          ])
          .meta({ description: 'Formatting options for Periods And Commas' })
          .exactOptional(),
        periods_in_academic_degrees: z
          .enum(['do_not_use', 'use'])
          .meta({ description: 'Formatting options for Periods In Academic Degrees' })
          .exactOptional(),
        periods_in_direct_quotes: z
          .enum(['do_not_use', 'use'])
          .meta({ description: 'Formatting options for Periods In Direct Quotes' })
          .exactOptional(),
        periods_in_uppercase_initialisms_and_acronyms: z
          .literal('do_not_use')
          .meta({
            description: 'Formatting options for Periods In Uppercase Initialisms And Acronyms',
          })
          .exactOptional(),
        plus_sign_usage: z
          .literal(
            'do_not_use_plus_sign_to_symbolize_english_word_and_unless_it_is_part_of_a_proper_noun',
          )
          .meta({ description: 'Formatting options for Plus Sign Usage' })
          .exactOptional(),
        possessives_of_proper_names_ending_in_s_style: z
          .enum(['add_apostrophe_only', 'add_apostrophe_s'])
          .meta({
            description: 'Formatting options for Possessives Of Proper Names Ending In S Style',
          })
          .exactOptional(),
        quotation_mark: z
          .enum([
            'use_curly_quotation_marks',
            'use_double_curly_quotation_marks',
            'use_double_straight_quotation_marks',
            'use_guillemets',
            'use_straight_quotation_marks',
          ])
          .meta({ description: 'Formatting options for Quotation Mark' })
          .exactOptional(),
        quotation_mark_and_apostrophe: z
          .enum([
            'use_curly_quotation_marks_and_apostrophes',
            'use_double_and_single_curly_quotation_marks_and_curly_apostrophes',
            'use_double_and_single_straight_quotation_marks_and_straight_apostrophes',
            'use_guillemets_and_curly_apostrophes',
            'use_guillemets_and_straight_apostrophes',
            'use_straight_quotation_marks_and_apostrophes',
          ])
          .meta({ description: 'Formatting options for Quotation Mark And Apostrophe' })
          .exactOptional(),
        quotation_style: z
          .enum([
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
          ])
          .meta({ description: 'Formatting options for Quotation Style' })
          .exactOptional(),
        range_indicator: z
          .enum([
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
          ])
          .meta({ description: 'Formatting options for Range Indicator' })
          .exactOptional(),
        related_phrases_indicator: z
          .enum(['use_comma', 'use_hyphen', 'use_middle_dot'])
          .meta({ description: 'Formatting options for Related Phrases Indicator' })
          .exactOptional(),
        round_brackets: z
          .enum(['use_full_width_round_brackets', 'use_half_width_round_brackets'])
          .meta({ description: 'Formatting options for Round Brackets' })
          .exactOptional(),
        salutation: z
          .enum([
            'do_not_use_comma_after_salutation_capitalize_following_word',
            'use_colon_after_salutation',
            'use_comma_after_salutation',
            'use_exclamation_mark_after_salutation',
          ])
          .meta({ description: 'Formatting options for Salutation' })
          .exactOptional(),
        sentence_break_indicator: z
          .enum([
            'use_em_dash_with_space_on_either_side',
            'use_em_dash_without_space_on_either_side',
            'use_en_dash_with_space_on_either_side',
          ])
          .meta({ description: 'Formatting options for Sentence Break Indicator' })
          .exactOptional(),
        serial_comma: z
          .enum([
            'do_not_use',
            'do_not_use_serial_comma_when_using_chinese_comma',
            'use',
            'use_serial_comma_when_using_comma',
          ])
          .meta({ description: 'Formatting options for Serial Comma' })
          .exactOptional(),
        setting_off_non_quoted_phrases: z
          .enum(['use_full_width_quotation_marks', 'use_half_width_quotation_marks'])
          .meta({ description: 'Formatting options for Setting Off Non Quoted Phrases' })
          .exactOptional(),
        slash: z
          .enum([
            'do_not_use_spaces_before_and_after_slashes',
            'use_spaces_before_and_after_slashes',
            'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_and_after_slash',
            'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_or_after_slash',
          ])
          .meta({ description: 'Formatting options for Slash' })
          .exactOptional(),
        slash_usage: z
          .literal('do_not_use_slash_to_symbolize_english_word_or')
          .meta({ description: 'Formatting options for Slash Usage' })
          .exactOptional(),
        spacing_and_punctuation: z
          .enum(['do_not_use_space', 'use_regular_space'])
          .meta({ description: 'Formatting options for Spacing And Punctuation' })
          .exactOptional(),
        text_in_round_brackets_referring_to_previous_sentence: z
          .enum([
            'add_period_after_closing_round_bracket',
            'add_period_before_closing_round_bracket',
          ])
          .meta({
            description:
              'Formatting options for Text In Round Brackets Referring To Previous Sentence',
          })
          .exactOptional(),
        text_in_round_brackets_supplementing_preceding_text: z
          .literal('add_period_after_closing_round_bracket')
          .meta({
            description:
              'Formatting options for Text In Round Brackets Supplementing Preceding Text',
          })
          .exactOptional(),
        titles_of_books_and_newspapers: z
          .enum([
            'use_double_angle_brackets',
            'use_double_corner_brackets',
            'use_double_straight_quotation_marks',
          ])
          .meta({ description: 'Formatting options for Titles Of Books And Newspapers' })
          .exactOptional(),
        titles_of_creative_works_trade_names_laws_and_regulations: z
          .enum([
            'use_single_angle_brackets',
            'use_single_corner_brackets',
            'use_single_straight_quotation_marks',
          ])
          .meta({
            description:
              'Formatting options for Titles Of Creative Works Trade Names Laws And Regulations',
          })
          .exactOptional(),
        uppercase_acronyms: z
          .enum(['do_not_use_spaces', 'use_spaces'])
          .meta({ description: 'Formatting options for Uppercase Acronyms' })
          .exactOptional(),
      })
      .exactOptional(),
    spelling_and_grammar: z
      .object({
        abbreviating_french_word_numero: z
          .enum([
            'abbreviate_as_n_then_degree_symbol',
            'abbreviate_as_n_then_o_in_superscript',
            'abbreviate_as_no',
          ])
          .meta({ description: 'Formatting options for Abbreviating French Word Numero' })
          .exactOptional(),
        abbreviation_usage: z
          .enum([
            'do_not_use_abbreviations',
            'do_not_use_abbreviations_unless_necessary',
            'use_abbreviations',
            'use_abbreviations_as_needed',
          ])
          .meta({ description: 'Formatting options for Abbreviation Usage' })
          .exactOptional(),
        accents_and_cedillas: z
          .enum(['do_not_use_on_capital_letters', 'never_use', 'use_even_on_capital_letters'])
          .meta({ description: 'Formatting options for Accents And Cedillas' })
          .exactOptional(),
        accents_in_verbs_conjugated_like_french_word_céder: z
          .enum(['use_acute_accent', 'use_grave_accent'])
          .meta({
            description:
              'Formatting options for Accents In Verbs Conjugated Like French Word Céder',
          })
          .exactOptional(),
        accents_with_subject_verb_inversion: z
          .enum(['use_acute_accent', 'use_grave_accent'])
          .meta({ description: 'Formatting options for Accents With Subject Verb Inversion' })
          .exactOptional(),
        active_passive_voice: z
          .enum([
            'use_active_voice_if_subject_is_prominent_and_agent_is_clear',
            'use_active_voice_to_describe_operations_with_user_as_subject',
            'use_active_voice_unless_agent_is_unknown_or_irrelevant',
            'use_passive_voice_as_needed',
            'use_passive_voice_for_automatic_operations_from_user_perspective',
            'use_passive_voice_if_agent_is_unknown_or_irrelevant',
          ])
          .meta({ description: 'Formatting options for Active Passive Voice' })
          .exactOptional(),
        all_caps: z
          .enum([
            'do_not_use_all_caps_except_for_acronyms_initialisms_or_proper_nouns',
            'do_not_use_all_caps_except_for_acronyms_or_brand_names',
          ])
          .meta({ description: 'Formatting options for All Caps' })
          .exactOptional(),
        complete_sentences: z
          .literal('always_write_complete_sentences')
          .meta({ description: 'Formatting options for Complete Sentences' })
          .exactOptional(),
        compound_nouns: z
          .enum(['write_as_one_word', 'write_with_hyphen'])
          .meta({ description: 'Formatting options for Compound Nouns' })
          .exactOptional(),
        conjunctions: z
          .literal('never_start_sentence_with_coordinating_conjunction')
          .meta({ description: 'Formatting options for Conjunctions' })
          .exactOptional(),
        contractions: z
          .enum([
            'do_not_use_contractions',
            'use_contractions',
            'use_contractions_but_avoid_negative_contractions',
          ])
          .meta({ description: 'Formatting options for Contractions' })
          .exactOptional(),
        established_loanwords: z
          .enum(['use_as_is', 'use_native_or_sino_korean_equivalents'])
          .meta({ description: 'Formatting options for Established Loanwords' })
          .exactOptional(),
        eszett: z
          .literal('replace_eszett_with_ss')
          .meta({ description: 'Formatting options for Eszett' })
          .exactOptional(),
        foreign_word_translation: z
          .enum([
            'use_equivalent_expressions_in_chinese',
            'use_foreign_forms_or_abbreviations_for_technical_terms_or_brand_names',
            'use_literal_translation',
            'use_localized_names_for_brands_with_official_chinese_translations',
            'use_mixture_of_transliteration_and_translation',
            'use_transliteration',
          ])
          .meta({ description: 'Formatting options for Foreign Word Translation' })
          .exactOptional(),
        french_verbs_ending_in_eler_and_eter: z
          .enum([
            'transcribe_open_e_sound_by_doubling_next_consonant',
            'transcribe_open_e_sound_with_grave_accent',
          ])
          .meta({ description: 'Formatting options for French Verbs Ending In Eler And Eter' })
          .exactOptional(),
        i_and_u_with_circumflex_accents: z
          .enum([
            'do_not_use_circumflex_accents_except_in_verbs_and_to_distinguish_homophones',
            'use_circumflex_accents',
          ])
          .meta({ description: 'Formatting options for I And U With Circumflex Accents' })
          .exactOptional(),
        informal_address_pronouns: z
          .enum([
            'capitalize_informal_address_pronouns',
            'do_not_capitalize_informal_address_pronouns',
          ])
          .meta({ description: 'Formatting options for Informal Address Pronouns' })
          .exactOptional(),
        latin_abbreviations: z
          .literal('do_not_use_latin_abbreviations')
          .meta({ description: 'Formatting options for Latin Abbreviations' })
          .exactOptional(),
        passive_voice: z
          .literal('avoid_passive_voice_when_agent_is_known')
          .meta({ description: 'Formatting options for Passive Voice' })
          .exactOptional(),
        past_participle_of_french_word_laisser_followed_by_infinitive: z
          .enum([
            'make_french_word_laisser_agree_with_direct_object_complement_if_it_appears_before_verb',
            'use_invariable_form_french_word_laissé',
          ])
          .meta({
            description:
              'Formatting options for Past Participle Of French Word Laisser Followed By Infinitive',
          })
          .exactOptional(),
        personal_titles: z
          .enum(['abbreviate', 'do_not_abbreviate'])
          .meta({ description: 'Formatting options for Personal Titles' })
          .exactOptional(),
        pluralizing_foreign_words: z
          .enum(['use_french_spelling_rules', 'use_original_language_spelling'])
          .meta({ description: 'Formatting options for Pluralizing Foreign Words' })
          .exactOptional(),
        quotation_modification: z
          .enum([
            'do_not_modify_text_in_quotation_marks',
            'modify_text_in_quotation_marks_according_to_custom_rules',
          ])
          .meta({ description: 'Formatting options for Quotation Modification' })
          .exactOptional(),
        spanish_word_solo: z
          .enum(['never_use_acute_accent', 'use_acute_accent_when_used_as_adverb'])
          .meta({ description: 'Formatting options for Spanish Word Solo' })
          .exactOptional(),
        special_characters: z
          .literal('never_use_symbols')
          .meta({ description: 'Formatting options for Special Characters' })
          .exactOptional(),
        spelled_out_numbers: z
          .enum([
            'use_hyphens',
            'use_hyphens_between_elements_under_100_and_not_separated_by_french_word_et',
          ])
          .meta({ description: 'Formatting options for Spelled Out Numbers' })
          .exactOptional(),
        umlauts: z
          .literal('replace_umlauts_with_ae_oe_ue')
          .meta({ description: 'Formatting options for Umlauts' })
          .exactOptional(),
        unestablished_loanwords: z
          .enum(['paraphrase_in_korean', 'use_as_is', 'use_as_is_with_explanation_in_parentheses'])
          .meta({ description: 'Formatting options for Unestablished Loanwords' })
          .exactOptional(),
      })
      .exactOptional(),
    style_and_tone: z
      .object({
        abbreviations: z
          .enum([
            'avoid_abbreviations_and_symbols_that_can_be_spelled_out_easily',
            'use_abbreviations_and_symbols',
          ])
          .meta({ description: 'Formatting options for Abbreviations' })
          .exactOptional(),
        addressing_non_binary_people: z
          .enum(['use_spanish_word_elle', 'use_spanish_word_ellx'])
          .meta({ description: 'Formatting options for Addressing Non Binary People' })
          .exactOptional(),
        addressing_the_reader: z
          .enum([
            'use_formal_french_word_vous',
            'use_formal_italian_word_lei',
            'use_informal_french_word_tu',
            'use_informal_italian_word_tu',
          ])
          .meta({ description: 'Formatting options for Addressing The Reader' })
          .exactOptional(),
        anglicisms: z
          .literal('avoid_anglicisms_when_there_is_a_french_equivalent')
          .meta({ description: 'Formatting options for Anglicisms' })
          .exactOptional(),
        binary_representation_of_gender: z
          .enum([
            'avoid_binary_representation_of_gender_when_gender_neutral_language_can_be_used',
            'replace_binary_representations_of_gender_with_gender_neutral_language',
            'use_neutral_pronouns',
          ])
          .meta({ description: 'Formatting options for Binary Representation Of Gender' })
          .exactOptional(),
        complex_sentences: z
          .literal('avoid_unnecessarily_complex_sentences')
          .meta({ description: 'Formatting options for Complex Sentences' })
          .exactOptional(),
        country_names: z
          .enum(['use_long_form', 'use_short_form'])
          .meta({ description: 'Formatting options for Country Names' })
          .exactOptional(),
        declarative_endings: z
          .enum([
            'mix_hapsho_and_haeyo_styles',
            'use_hae_style',
            'use_haeyo_style',
            'use_hapsho_style',
            'use_hara_style',
          ])
          .meta({ description: 'Formatting options for Declarative Endings' })
          .exactOptional(),
        default_first_person_pronoun: z
          .enum([
            'do_not_use_first_person_pronouns',
            'omit_first_person_subject_when_clear_from_context',
            'use_first_person_pronouns',
          ])
          .meta({ description: 'Formatting options for Default First Person Pronoun' })
          .exactOptional(),
        default_second_person_pronoun: z
          .enum(['do_not_use_second_person_pronouns', 'use_second_person_pronouns'])
          .meta({ description: 'Formatting options for Default Second Person Pronoun' })
          .exactOptional(),
        directional_language: z
          .literal('do_not_use_directional_language')
          .meta({ description: 'Formatting options for Directional Language' })
          .exactOptional(),
        double_negatives: z
          .enum(['do_not_use_double_negatives', 'use_double_negatives'])
          .meta({ description: 'Formatting options for Double Negatives' })
          .exactOptional(),
        formality: z
          .enum(['use_casual_tone', 'use_formal_tone'])
          .meta({ description: 'Formatting options for Formality' })
          .exactOptional(),
        gender_neutral_language_readability: z
          .literal('use_generic_masculine_for_common_compound_nouns_if_it_increases_readability')
          .meta({ description: 'Formatting options for Gender Neutral Language Readability' })
          .exactOptional(),
        gender_unspecified: z
          .enum([
            'use_both_masculine_and_feminine_forms',
            'use_gender_neutral_terms',
            'use_masculine_form_only',
            'use_middle_dots',
            'use_parentheses',
            'use_periods',
          ])
          .meta({ description: 'Formatting options for Gender Unspecified' })
          .exactOptional(),
        gender_unspecified_or_mixed: z
          .enum([
            'use_both_feminine_and_masculine_forms',
            'use_feminine_form_only',
            'use_inclusive_nouns_and_adjectives',
            'use_masculine_form_only',
            'use_neutral_nouns_and_adjectives',
          ])
          .meta({ description: 'Formatting options for Gender Unspecified Or Mixed' })
          .exactOptional(),
        idioms_colloquialisms_and_culture_specific_references: z
          .literal('do_not_use')
          .meta({
            description:
              'Formatting options for Idioms Colloquialisms And Culture Specific References',
          })
          .exactOptional(),
        inflected_words_masculine_noun_agreement: z
          .literal('place_masculine_nouns_closest_to_inflected_words')
          .meta({ description: 'Formatting options for Inflected Words Masculine Noun Agreement' })
          .exactOptional(),
        instructions_style: z
          .enum([
            'use_imperative',
            'use_indicative',
            'use_infinitive',
            'use_modal_verbs',
            'use_passive_voice',
          ])
          .meta({ description: 'Formatting options for Instructions Style' })
          .exactOptional(),
        mixing_styles: z
          .literal('do_not_mix_desu_masu_style_and_dearu_style')
          .meta({ description: 'Formatting options for Mixing Styles' })
          .exactOptional(),
        modal_verbs: z
          .literal('avoid_modal_verbs')
          .meta({ description: 'Formatting options for Modal Verbs' })
          .exactOptional(),
        personal_vs_impersonal_style: z
          .enum(['use_impersonal_style', 'use_personal_style'])
          .meta({ description: 'Formatting options for Personal Vs Impersonal Style' })
          .exactOptional(),
        positive_vs_negative_language: z
          .literal('use_positive_language')
          .meta({ description: 'Formatting options for Positive Vs Negative Language' })
          .exactOptional(),
        proximity_agreement: z
          .literal('use')
          .meta({ description: 'Formatting options for Proximity Agreement' })
          .exactOptional(),
        reader_action_required: z
          .literal('use_you_must_when_action_is_required_from_reader')
          .meta({ description: 'Formatting options for Reader Action Required' })
          .exactOptional(),
        redundant_introductory_phrases: z
          .enum([
            'avoid_redundant_introductory_phrases',
            'do_not_use_redundant_phrases_that_refer_to_current_text',
          ])
          .meta({ description: 'Formatting options for Redundant Introductory Phrases' })
          .exactOptional(),
        redundant_phrases: z
          .enum(['avoid_relativizing_and_redundant_phrases', 'do_not_use_redundant_phrases'])
          .meta({ description: 'Formatting options for Redundant Phrases' })
          .exactOptional(),
        referring_to_non_binary_people: z
          .literal('use_the_singular_and_plural_schwa')
          .meta({ description: 'Formatting options for Referring To Non Binary People' })
          .exactOptional(),
        short_vs_long_words: z
          .literal('use_short_words')
          .meta({ description: 'Formatting options for Short Vs Long Words' })
          .exactOptional(),
        simple_words_and_sentences: z
          .literal(
            'use_simple_words_and_sentences_avoid_hard_to_translate_words_and_figures_of_speech',
          )
          .meta({ description: 'Formatting options for Simple Words And Sentences' })
          .exactOptional(),
        text_position_references: z
          .literal(
            'avoid_directional_terms_as_only_reference_to_position_in_text_specify_exact_position_instead',
          )
          .meta({ description: 'Formatting options for Text Position References' })
          .exactOptional(),
        tone: z
          .enum([
            'use_dearu_style_to_give_impression_content_is_accurate_and_rigorous_or_to_convey_sense_of_confidence_and_reliability',
            'use_desu_masu_style_to_give_impression_content_is_plain_and_straightforward_or_to_give_reader_reassuring_or_soft_impression',
          ])
          .meta({ description: 'Formatting options for Tone' })
          .exactOptional(),
        verbal_vs_nominal_style: z
          .enum(['use_nominal_style', 'use_verbal_style'])
          .meta({ description: 'Formatting options for Verbal Vs Nominal Style' })
          .exactOptional(),
      })
      .exactOptional(),
    vocabulary: z
      .object({
        abbreviations: z
          .literal('write_original_term_then_abbreviation_and_explanation')
          .meta({ description: 'Formatting options for Abbreviations' })
          .exactOptional(),
        loanwords: z
          .enum([
            'add_explanation_to_loanword_if_difficult_to_rephrase',
            'rephrase_loanword_in_daily_use_chinese_or_japanese_words_if_possible',
            'rephrase_loanword_with_another_expression_if_not_established',
            'use_loanword_as_is_if_well_established',
          ])
          .meta({ description: 'Formatting options for Loanwords' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type ConfiguredRules = z.infer<typeof ConfiguredRulesSchema>

export const ContextSchema = z
  .string()
  .meta({
    description:
      'Additional context that can influence a translation but is not translated itself.\n\nCharacters included in the `context` parameter will not be counted toward billing.',
    examples: ['This is context.'],
  })

export type Context = z.infer<typeof ContextSchema>

export const GlossarySourceLanguageSchema = z
  .enum([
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
  ])
  .meta({
    description: 'The language in which the source texts in the glossary are specified.',
    examples: ['en'],
  })

export type GlossarySourceLanguage = z.infer<typeof GlossarySourceLanguageSchema>

export const GlossaryTargetLanguageSchema = z
  .enum([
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
  ])
  .meta({
    description: 'The language in which the target texts in the glossary are specified.',
    examples: ['de'],
  })

export type GlossaryTargetLanguage = z.infer<typeof GlossaryTargetLanguageSchema>

export const CreateGlossaryParametersSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name to be associated with the glossary.', examples: ['My Glossary'] }),
  source_lang: GlossarySourceLanguageSchema,
  target_lang: GlossaryTargetLanguageSchema,
  entries: z
    .string()
    .meta({
      description:
        'The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter.',
      examples: ['Hello\tGuten Tag'],
    }),
  entries_format: z
    .enum(['tsv', 'csv'])
    .default('tsv')
    .meta({
      description:
        'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
      examples: ['tsv'],
    }),
})

export type CreateGlossaryParameters = z.infer<typeof CreateGlossaryParametersSchema>

export const MultilingualGlossaryTargetLanguageSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The language in which the target texts in the dictionary are specified. Besides the base languages, the\ntarget can be one of these variants: `de-CH`, `de-DE`, `en-GB`, `en-US`, `es-419`, `es-ES`, `fr-CA`,\n`fr-FR`, `pt-BR`, `pt-PT`, `zh-Hans`, or `zh-Hant`. Source languages are always base languages. The current\nlist is returned by `GET /v3/languages?resource=glossary`.\n\nA dictionary with a base target, such as `de`, applies when translating into that language and any of its\nvariants. A dictionary with a variant target, such as `de-CH`, applies only when translating into that\nexact variant.\n\nWithin one glossary, each language family uses either the base language or its variants as targets, not\nboth. For example, `de-CH` and `de-DE` can be combined, but `de` and `de-DE` cannot. Adding a dictionary\nthat breaks this rule returns a 400 error.',
    examples: ['de'],
  })

export type MultilingualGlossaryTargetLanguage = z.infer<
  typeof MultilingualGlossaryTargetLanguageSchema
>

export const GlossaryEntriesSchema = z
  .string()
  .meta({
    description:
      'The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter.',
    examples: ['Hello\tGuten Tag'],
  })

export type GlossaryEntries = z.infer<typeof GlossaryEntriesSchema>

export const GlossaryEntriesFormatSchema = z
  .enum(['tsv', 'csv'])
  .default('tsv')
  .meta({
    description:
      'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
    examples: ['tsv'],
  })

export type GlossaryEntriesFormat = z.infer<typeof GlossaryEntriesFormatSchema>

export const GlossaryEntryCountSchema = z
  .int()
  .meta({ description: 'The number of entries in the glossary.' })

export type GlossaryEntryCount = z.infer<typeof GlossaryEntryCountSchema>

export const GlossaryDictionarySchema = z
  .object({
    source_lang: GlossarySourceLanguageSchema.exactOptional(),
    target_lang: MultilingualGlossaryTargetLanguageSchema.exactOptional(),
    entries: GlossaryEntriesSchema.exactOptional(),
    entries_format: GlossaryEntriesFormatSchema.exactOptional(),
    entry_count: GlossaryEntryCountSchema.meta({ readOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
  })

export type GlossaryDictionary = z.infer<typeof GlossaryDictionarySchema>

export const CreateMultilingualGlossaryParametersSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name to be associated with the glossary.', examples: ['My Glossary'] }),
  dictionaries: z
    .array(GlossaryDictionarySchema)
    .meta({ description: 'Dictionaries to populate the glossary with.' }),
})

export type CreateMultilingualGlossaryParameters = z.infer<
  typeof CreateMultilingualGlossaryParametersSchema
>

export const CustomInstructionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the custom instruction',
        examples: ['68fdb803-c013-4e67-b62e-1aad0ab519cd'],
      }),
    label: z
      .string()
      .meta({
        description: 'Name associated with the custom instruction',
        examples: ['Currency custom instruction'],
      }),
    prompt: z
      .string()
      .meta({
        description: 'Prompt of the custom instruction',
        examples: ['Have currency symbols before the numerical value (e.g. $100, €100)'],
      }),
    source_language: z
      .string()
      .meta({ description: 'Optional source language of the custom instruction', examples: ['en'] })
      .exactOptional(),
  })
  .meta({ description: 'All enabled custom instructions for the style rule list' })

export type CustomInstruction = z.infer<typeof CustomInstructionSchema>

export const StyleProfileIdSchema = z
  .uuid()
  .meta({
    description: 'A unique ID assigned to a style profile.',
    examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
  })

export type StyleProfileId = z.infer<typeof StyleProfileIdSchema>

export const StyleProfileSchema = z.object({
  style_profile_id: StyleProfileIdSchema,
  name: z
    .string()
    .meta({
      description: 'Name associated with the style profile. At most 255 characters.',
      examples: ['Legal, German'],
    }),
  description: z
    .string()
    .meta({
      description:
        'Free-text description of the style profile. At most 1000 characters. Omitted from the response\nwhen the style profile has no description.',
      examples: ['Contract wording for the German market.'],
    })
    .exactOptional(),
  industry: z
    .string()
    .meta({
      description:
        'The industry the style profile is written for. At most 255 characters. Omitted from the response\nwhen the style profile has no industry.',
      examples: ['Legal'],
    })
    .exactOptional(),
  glossary_ids: z
    .array(z.uuid())
    .meta({
      description:
        'The IDs of the glossaries linked to the style profile, highest priority first. The order only\ntakes effect with `glossary_priority_order_enabled`.',
      examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
    }),
  style_rule_ids: z
    .array(z.uuid())
    .meta({
      description:
        'The IDs of the style rule lists linked to the style profile. A style profile links at most one\nstyle rule list per target language.',
      examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
    }),
  translation_memory_ids: z
    .array(z.uuid())
    .meta({
      description:
        'The IDs of the translation memories linked to the style profile. A style profile links at most\none translation memory per source language.',
      examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
    }),
  glossary_priority_order_enabled: z
    .boolean()
    .meta({
      description:
        'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the same\nsource term, the one listed first wins. When `false`, the order has no effect.',
      examples: [true],
    }),
  creation_time: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The creation time of the style profile in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
      examples: ['2026-04-01T16:34:25.223Z'],
    }),
  updated_time: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time of the last update to the style profile in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
      examples: ['2026-08-06T09:12:44.108Z'],
    }),
})

export type StyleProfile = z.infer<typeof StyleProfileSchema>

export const StyleIdSchema = z
  .string()
  .meta({
    description: 'A unique ID assigned to a style rule list.',
    examples: ['bd0a38f3-1831-440b-a8dd-2c702e2325ab'],
  })

export type StyleId = z.infer<typeof StyleIdSchema>

export const StyleRuleNameSchema = z
  .string()
  .meta({ description: 'Name associated with the style rule list.' })

export type StyleRuleName = z.infer<typeof StyleRuleNameSchema>

export const StyleRuleLanguageSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The target language the style rule list applies to. Codes are matched case-insensitively;\nthe response returns the canonical form (for example `de-CH`).\n\nA root code (for example `en`) applies to that language and all of its variants. A variant\ncode (for example `en-GB`) applies only when `target_lang` is that variant.\n\nVariant lists for `de-CH`, `fr-CA`, `pt-BR`, and `pt-PT` are generally available. Variant\nlists for `de-DE`, `en-GB`, `en-US`, `es-419`, `es-ES`, `fr-FR`, `zh-Hans`, and `zh-Hant`\nare in beta. The current list and the status of each language are returned by\n[`GET /v3/languages?resource=style_rules&include=beta`](/docs/languages/using-the-languages-api).',
  })

export type StyleRuleLanguage = z.infer<typeof StyleRuleLanguageSchema>

export const StyleRuleListSchema = z.object({
  style_id: StyleIdSchema,
  name: StyleRuleNameSchema,
  creation_time: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The creation time of the style rule list in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
    }),
  updated_time: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time of the style rule list when it was last updated in the ISO 8601-1:2019 format (e.g.: `2022-08-03T14:16:18.329Z`).',
    }),
  language: StyleRuleLanguageSchema,
  version: z
    .int()
    .meta({
      description:
        'The version of the style rule list. Incremented when the style rule list is updated.',
      examples: [13],
    }),
  configured_rules: ConfiguredRulesSchema.exactOptional(),
  custom_instructions: z
    .array(CustomInstructionSchema)
    .meta({ description: 'List of custom instructions enabled for the style rule list.' })
    .exactOptional(),
})

export type StyleRuleList = z.infer<typeof StyleRuleListSchema>

export const DocumentTranslationErrorSchema = z.object({
  message: z.string().meta({ description: 'detailed error message' }).exactOptional(),
})

export type DocumentTranslationError = z.infer<typeof DocumentTranslationErrorSchema>

export const DocumentKeySchema = z.object({
  document_key: z
    .string()
    .meta({
      description:
        'The document encryption key that was sent to the client when the document was uploaded to the API.',
      examples: ['0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A'],
    }),
})

export type DocumentKey = z.infer<typeof DocumentKeySchema>

export const FormalitySchema = z
  .enum(['default', 'more', 'less', 'prefer_more', 'prefer_less'])
  .default('default')
  .meta({
    description:
      'Sets whether the translated text should lean towards formal or informal language.\nThis feature is only available for certain target languages. Setting this parameter\nwith a target language that does not support formality will fail, unless one of the\n`prefer_...` options are used.\nPossible options are:\n  * `default` (default)\n  * `more` - for a more formal language\n  * `less` - for a more informal language\n  * `prefer_more` - for a more formal language if available, otherwise fallback to default formality\n  * `prefer_less` - for a more informal language if available, otherwise fallback to default formality',
    examples: ['prefer_more'],
  })

export type Formality = z.infer<typeof FormalitySchema>

export const GlossaryIdSchema = z
  .string()
  .meta({
    description: 'A unique ID assigned to a glossary.',
    examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
  })

export type GlossaryId = z.infer<typeof GlossaryIdSchema>

export const GlossaryNameSchema = z
  .string()
  .meta({ description: 'Name associated with the glossary.' })

export type GlossaryName = z.infer<typeof GlossaryNameSchema>

export const SpokenTermsIdSchema = z
  .uuid()
  .meta({
    description: '(beta) The ID of a Spoken Terms collection used to inform transcription.',
    examples: ['7c4f1080-cfe2-41d4-8269-0e6ec15a0354'],
  })

export type SpokenTermsId = z.infer<typeof SpokenTermsIdSchema>

export const ModelTypeSchema = z
  .enum(['quality_optimized', 'prefer_quality_optimized', 'latency_optimized'])
  .meta({ description: 'Specifies which DeepL model should be used for translation.' })

export type ModelType = z.infer<typeof ModelTypeSchema>

export const MonolingualGlossarySchema = z
  .object({
    glossary_id: GlossaryIdSchema.exactOptional(),
    name: z.string().meta({ description: 'Name associated with the glossary.' }).exactOptional(),
    ready: z
      .boolean()
      .meta({
        description:
          'Indicates if the newly created glossary can already be used in `translate` requests.\nIf the created glossary is not yet ready, you have to wait and check the `ready` status\nof the glossary before using it in a `translate` request.',
      })
      .exactOptional(),
    source_lang: GlossarySourceLanguageSchema.exactOptional(),
    target_lang: GlossaryTargetLanguageSchema.exactOptional(),
    creation_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The creation time of the glossary in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
      })
      .exactOptional(),
    entry_count: z
      .int()
      .meta({ description: 'The number of entries in the glossary.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type MonolingualGlossary = z.infer<typeof MonolingualGlossarySchema>

export const MultilingualGlossarySchema = z
  .object({
    glossary_id: GlossaryIdSchema.exactOptional(),
    name: GlossaryNameSchema.exactOptional(),
    dictionaries: z
      .array(GlossaryDictionarySchema)
      .meta({
        description:
          'List of dictionaries contained in this glossary.\nEach dictionary contains a source and target language, as well as pairs of source and target entries.',
      })
      .exactOptional(),
    creation_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The creation time of the glossary in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        glossary_id: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
        name: 'My Glossary',
        dictionaries: [{ source_lang: 'en', target_lang: 'de', entry_count: 1 }],
        creation_time: '2021-08-03T14:16:18.329Z',
      },
    ],
  })

export type MultilingualGlossary = z.infer<typeof MultilingualGlossarySchema>

export const MultilingualGlossaryEntriesSchema = z.object({
  source_lang: GlossarySourceLanguageSchema.exactOptional(),
  target_lang: MultilingualGlossaryTargetLanguageSchema.exactOptional(),
  entries: GlossaryEntriesSchema.exactOptional(),
  entries_format: GlossaryEntriesFormatSchema.exactOptional(),
})

export type MultilingualGlossaryEntries = z.infer<typeof MultilingualGlossaryEntriesSchema>

export const MultilingualGlossaryEntriesInformationSchema = z.object({
  source_lang: GlossarySourceLanguageSchema.exactOptional(),
  target_lang: MultilingualGlossaryTargetLanguageSchema.exactOptional(),
  entry_count: GlossaryEntryCountSchema.exactOptional(),
})

export type MultilingualGlossaryEntriesInformation = z.infer<
  typeof MultilingualGlossaryEntriesInformationSchema
>

export const MultilingualGlossaryEntriesResponseSchema = z.object({
  dictionaries: z.array(MultilingualGlossaryEntriesInformationSchema).exactOptional(),
})

export type MultilingualGlossaryEntriesResponse = z.infer<
  typeof MultilingualGlossaryEntriesResponseSchema
>

export const OutlineDetectionOptionSchema = z
  .boolean()
  .default(true)
  .meta({
    description:
      'Disable the automatic detection of XML structure by setting the `outline_detection` parameter\nto `false` and selecting the tags that should be considered structure tags. This will split sentences\nusing the `splitting_tags` parameter.',
  })

export type OutlineDetectionOption = z.infer<typeof OutlineDetectionOptionSchema>

export const OutlineDetectionOptionStrSchema = z
  .enum(['0', '1'])
  .default('1')
  .meta({
    description:
      'Disable the automatic detection of XML structure by setting the `outline_detection` parameter\nto `false` and selecting the tags that should be considered structure tags. This will split sentences\nusing the `splitting_tags` parameter.',
  })

export type OutlineDetectionOptionStr = z.infer<typeof OutlineDetectionOptionStrSchema>

export const PatchMultilingualGlossaryParametersSchema = z.object({
  name: GlossaryIdSchema.exactOptional(),
  dictionaries: z
    .array(GlossaryDictionarySchema)
    .meta({
      description:
        'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
    })
    .exactOptional(),
})

export type PatchMultilingualGlossaryParameters = z.infer<
  typeof PatchMultilingualGlossaryParametersSchema
>

export const SpokenTermsListInputSchema = z.object({
  lang: z
    .string()
    .meta({ description: 'Language code (ISO 639-1) for this term list.', examples: ['en'] }),
  entries: z
    .string()
    .max(300)
    .meta({
      description:
        'Newline-separated list of terms, one term per line. Maximum 300 characters total.\n\nTerms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within a list are not allowed (comparison is case-sensitive).\n',
      examples: ['DeepL\nAPI\nwebhook'],
    }),
})

export type SpokenTermsListInput = z.infer<typeof SpokenTermsListInputSchema>

export const CreateSpokenTermsParametersSchema = z.object({
  name: z
    .string()
    .max(1024)
    .meta({ description: 'Name for the Spoken Terms collection.', examples: ['Technical Terms'] }),
  term_lists: z
    .array(SpokenTermsListInputSchema)
    .meta({ description: 'Array of term lists, one per language.' }),
})

export type CreateSpokenTermsParameters = z.infer<typeof CreateSpokenTermsParametersSchema>

export const PatchSpokenTermsParametersSchema = z.object({
  name: z
    .string()
    .max(1024)
    .meta({
      description: 'New name for the Spoken Terms collection.',
      examples: ['Updated Technical Terms'],
    })
    .exactOptional(),
  term_lists: z
    .array(SpokenTermsListInputSchema)
    .meta({ description: 'Term lists to merge with existing lists.' })
    .exactOptional(),
})

export type PatchSpokenTermsParameters = z.infer<typeof PatchSpokenTermsParametersSchema>

export const PutSpokenTermsListParametersSchema = z.object({
  lang: z
    .string()
    .meta({ description: 'Language code (ISO 639-1) for this term list.', examples: ['en'] }),
  entries: z
    .string()
    .max(300)
    .meta({
      description:
        'Newline-separated list of terms, one term per line. Maximum 300 characters total.\n\nTerms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within a list are not allowed (comparison is case-sensitive).\n',
      examples: ['DeepL\nAPI\nwebhook\nintegration'],
    }),
})

export type PutSpokenTermsListParameters = z.infer<typeof PutSpokenTermsListParametersSchema>

export const SpokenTermsListSchema = z.object({
  lang: z
    .string()
    .meta({ description: 'Language code (ISO 639-1).', examples: ['en'] })
    .exactOptional(),
  entry_count: z
    .int()
    .meta({ description: 'Number of terms in this list.', examples: [3] })
    .exactOptional(),
})

export type SpokenTermsList = z.infer<typeof SpokenTermsListSchema>

export const SpokenTermsSchema = z.object({
  spoken_terms_id: z
    .string()
    .meta({
      description: 'A unique ID assigned to the Spoken Terms collection.',
      examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the Spoken Terms collection.', examples: ['Technical Terms'] })
    .exactOptional(),
  term_lists: z
    .array(SpokenTermsListSchema)
    .meta({ description: 'List of term lists contained in this collection.' })
    .exactOptional(),
  creation_time: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The creation time of the Spoken Terms collection in ISO 8601-1:2019 format (e.g.: `2025-08-03T14:16:18.329Z`).',
      examples: ['2025-08-03T14:16:18.329Z'],
    })
    .exactOptional(),
})

export type SpokenTerms = z.infer<typeof SpokenTermsSchema>

export const SpokenTermsEntriesSchema = z.object({
  lang: z
    .string()
    .meta({ description: 'Language code (ISO 639-1).', examples: ['en'] })
    .exactOptional(),
  entries: z
    .string()
    .meta({ description: 'Newline-separated list of terms.', examples: ['DeepL\nAPI\nwebhook'] })
    .exactOptional(),
})

export type SpokenTermsEntries = z.infer<typeof SpokenTermsEntriesSchema>

export const PreserveFormattingOptionSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'Sets whether the translation engine should respect the original formatting, even if it would usually\ncorrect some aspects.',
  })

export type PreserveFormattingOption = z.infer<typeof PreserveFormattingOptionSchema>

export const PreserveFormattingOptionStrSchema = z
  .enum(['0', '1'])
  .default('0')
  .meta({
    description:
      'Sets whether the translation engine should respect the original formatting, even if it would usually\ncorrect some aspects.',
  })

export type PreserveFormattingOptionStr = z.infer<typeof PreserveFormattingOptionStrSchema>

export const ShowBilledCharactersSchema = z
  .boolean()
  .meta({
    description:
      'When true, the response will include the billed_characters parameter, giving the\nnumber of characters from the request that will be counted by DeepL for billing purposes.',
  })

export type ShowBilledCharacters = z.infer<typeof ShowBilledCharactersSchema>

export const SplitSentencesOptionSchema = z
  .enum(['0', '1', 'nonewlines'])
  .default('1')
  .meta({
    description:
      'Sets whether the translation engine should first split the input into sentences.\n\nPossible values are:\n  * 0 - no splitting at all, whole input is treated as one sentence\n  * 1 (default when tag_handling is not set to html) - splits on punctuation and on newlines\n  * nonewlines (default when tag_handling=html) - splits on punctuation only, ignoring newlines',
    examples: ['1'],
  })

export type SplitSentencesOption = z.infer<typeof SplitSentencesOptionSchema>

export const SourceLanguageSchema = z
  .string()
  .meta({
    description:
      'Language of the text to be translated. If this parameter is omitted, the API will attempt to\ndetect the language of the text and translate it.\n\nFor the full list of supported source languages, see [supported languages](https://developers.deepl.com/docs/getting-started/supported-languages) or query the [`GET /v3/languages` endpoint](https://developers.deepl.com/docs/languages/using-the-languages-api).',
    examples: ['EN'],
  })

export type SourceLanguage = z.infer<typeof SourceLanguageSchema>

export const TranslationMemoryIdSchema = z
  .uuid()
  .meta({
    description: 'A unique ID assigned to a translation memory.',
    examples: ['a74d88fb-ed2a-4943-a664-a4512398b994'],
  })

export type TranslationMemoryId = z.infer<typeof TranslationMemoryIdSchema>

export const TranslationMemorySourceLanguageSchema = z
  .enum([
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
  ])
  .meta({ description: 'The source language of the translation memory.', examples: ['en'] })

export type TranslationMemorySourceLanguage = z.infer<typeof TranslationMemorySourceLanguageSchema>

export const TranslationMemoryTargetLanguageSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "The list of target languages available in the translation memory. A translation memory's target language must be compatible with the `target_lang` specified in a translation request.",
    examples: ['es'],
  })

export type TranslationMemoryTargetLanguage = z.infer<typeof TranslationMemoryTargetLanguageSchema>

export const TranslationMemorySchema = z.object({
  translation_memory_id: TranslationMemoryIdSchema,
  name: z
    .string()
    .meta({ description: 'Name associated with the translation memory.', examples: ['Legal'] }),
  source_language: TranslationMemorySourceLanguageSchema,
  target_languages: z
    .array(TranslationMemoryTargetLanguageSchema)
    .meta({
      description: 'The list of target languages available in the translation memory.',
      examples: [['es', 'de']],
    }),
  segment_count: z
    .int()
    .meta({
      description: 'The number of segments stored in the translation memory.',
      examples: [34],
    }),
  creation_time: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The creation time of the translation memory in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
      examples: ['2026-04-01T16:34:25.223Z'],
    })
    .exactOptional(),
  updated_time: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time of the last update to the translation memory in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
      examples: ['2026-04-01T16:34:25.264Z'],
    })
    .exactOptional(),
})

export type TranslationMemory = z.infer<typeof TranslationMemorySchema>

export const TranslationMemoryTargetSegmentSchema = z
  .object({
    target_segment_id: z
      .string()
      .meta({
        description: 'A unique ID assigned to the target segment.',
        examples: ['9b8a7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d'],
      }),
    target_language: TranslationMemoryTargetLanguageSchema,
    target_text: z
      .string()
      .meta({
        description: 'The translated text.',
        examples: ['Dieser Vertrag unterliegt dem Recht der Bundesrepublik Deutschland.'],
      }),
    creation_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the translation was added, in the ISO 8601-1:2019 format.',
        examples: ['2026-04-01T16:34:25.223Z'],
      })
      .exactOptional(),
    updated_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the translation was last changed, in the ISO 8601-1:2019 format.',
        examples: ['2026-04-01T16:34:25.223Z'],
      })
      .exactOptional(),
    last_used_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time the translation was last applied to a translation request, in the ISO 8601-1:2019\nformat. Absent if it has never been used.',
        examples: ['2026-08-05T11:02:18.771Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A translation of a source segment in one target language.' })

export type TranslationMemoryTargetSegment = z.infer<typeof TranslationMemoryTargetSegmentSchema>

export const TranslationMemorySegmentSchema = z
  .object({
    source_segment_id: z
      .string()
      .meta({
        description: 'A unique ID assigned to the source segment.',
        examples: ['4f1c2d3e-8a9b-4c5d-9e6f-7a8b9c0d1e2f'],
      }),
    source_text: z
      .string()
      .meta({
        description: 'The source text of the segment.',
        examples: ['This agreement is governed by the laws of Germany.'],
      }),
    creation_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the segment was added, in the ISO 8601-1:2019 format.',
        examples: ['2026-04-01T16:34:25.223Z'],
      })
      .exactOptional(),
    updated_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the segment was last changed, in the ISO 8601-1:2019 format.',
        examples: ['2026-04-01T16:34:25.223Z'],
      })
      .exactOptional(),
    last_used_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time the segment was last applied to a translation, in the ISO 8601-1:2019 format. Absent\nif the segment has never been used.',
        examples: ['2026-08-05T11:02:18.771Z'],
      })
      .exactOptional(),
    targets: z
      .array(TranslationMemoryTargetSegmentSchema)
      .meta({ description: 'The translations of this source segment, one per target language.' }),
  })
  .meta({ description: 'A source segment stored in a translation memory, with its translations.' })

export type TranslationMemorySegment = z.infer<typeof TranslationMemorySegmentSchema>

export const CreateTranslationMemoryExportSchema = z
  .object({
    job_id: z
      .uuid()
      .meta({
        description: "The identifier of the export job. Use it to poll the job's status.",
        examples: ['7c2e5a91-3b8d-4f16-8e0a-6d4c2b7f9a13'],
      }),
    parameters: z.object({ translation_memory_id: TranslationMemoryIdSchema.exactOptional() }),
  })
  .meta({ description: 'A reference to a translation memory export job.' })

export type CreateTranslationMemoryExport = z.infer<typeof CreateTranslationMemoryExportSchema>

export const TranslationMemoryJobResultSchema = z
  .object({
    status: z
      .enum(['awaiting_input', 'processing', 'completed', 'failed', 'expired'])
      .meta({
        description:
          "The job's current state:\n * `awaiting_input` - the job exists but the file has not been uploaded yet (import only)\n * `processing` - the file was received and is being processed\n * `completed` - the job finished successfully\n * `failed` - the job did not finish; see `error`\n * `expired` - the job is too old to act on; create a new one",
        examples: ['completed'],
      }),
    status_metadata: z
      .object({
        required_action: z
          .string()
          .meta({ description: 'What the job is waiting for.', examples: ['Waiting for upload'] })
          .exactOptional(),
      })
      .meta({
        description:
          'Extra context for states that need you to act. Present only when there is something to do.',
      })
      .exactOptional(),
    download_url: z
      .url()
      .meta({
        description:
          'A short-lived URL to download the exported TMX file from. Present on completed export jobs\nonly. Download the file rather than storing this URL.',
        examples: ['https://assets.deepl.com/download/7c2e5a91-3b8d-4f16-8e0a-6d4c2b7f9a13'],
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time `download_url` stops working, in the ISO 8601-1:2019 format. Present on completed\nexport jobs only.',
        examples: ['2026-08-06T16:05:02.771Z'],
      })
      .exactOptional(),
    error: z
      .object({
        message: z
          .string()
          .meta({
            description: 'A description of the failure.',
            examples: ['The uploaded file is not valid TMX.'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Why the job failed. Present only when `status` is `failed`.' })
      .exactOptional(),
    translation_memory_id: TranslationMemoryIdSchema.exactOptional(),
    skipped_segment_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'How many segments in the uploaded file were not imported, for example because they were\nmalformed or duplicated an existing segment. Present on completed import jobs only. A non-zero\nvalue does not mean the import failed.',
        examples: [12],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The status of a translation memory job and, once it finishes, its output.',
  })

export type TranslationMemoryJobResult = z.infer<typeof TranslationMemoryJobResultSchema>

export const TranslationMemoryJobSchema = z
  .object({
    job_id: z
      .uuid()
      .meta({
        description: 'The identifier of the job.',
        examples: ['0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40'],
      }),
    product: z
      .string()
      .meta({
        description: 'The DeepL product the job belongs to. Always `translation_memory`.',
        examples: ['translation_memory'],
      }),
    operation: z
      .enum(['import', 'export'])
      .meta({ description: 'Which kind of job this is.', examples: ['import'] }),
    creation_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the job was created, in the ISO 8601-1:2019 format.',
        examples: ['2026-08-06T15:04:25.223Z'],
      }),
    updated_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the job last changed state, in the ISO 8601-1:2019 format.',
        examples: ['2026-08-06T15:06:11.418Z'],
      }),
    source_file: z
      .object({
        content_type: z
          .string()
          .meta({
            description: 'The MIME type declared for the uploaded file.',
            examples: ['application/xml'],
          })
          .exactOptional(),
        content_length: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The size in bytes declared for the uploaded file.',
            examples: [1024],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The file declared when the import job was created. Omitted for export jobs.',
      })
      .exactOptional(),
    parameters: z
      .object({
        translation_memory_id: TranslationMemoryIdSchema.exactOptional(),
        display_name: z
          .string()
          .meta({
            description: 'The name given to the translation memory the import creates.',
            examples: ['Legal'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The parameters the job was created with. Import jobs report `display_name`; export jobs report\n`translation_memory_id`.',
      }),
    results: z
      .array(TranslationMemoryJobResultSchema)
      .meta({
        description:
          "The job's outcome. This array always holds exactly one entry. It is an array so that jobs\nproducing multiple outputs can be represented without a breaking change.",
      }),
  })
  .meta({
    description:
      "The state of a translation memory import or export job. Fields that do not apply to the job's\n`operation` are omitted.",
  })

export type TranslationMemoryJob = z.infer<typeof TranslationMemoryJobSchema>

export const TranslationMemoryThresholdSchema = z
  .int()
  .min(0)
  .max(100)
  .default(75)
  .meta({
    description:
      'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
    examples: [75],
  })

export type TranslationMemoryThreshold = z.infer<typeof TranslationMemoryThresholdSchema>

export const TagHandlingOptionSchema = z
  .enum(['xml', 'html'])
  .meta({
    description:
      'Sets which kind of tags should be handled. Options currently available:\n * `xml`\n * `html`',
    examples: ['html'],
  })

export type TagHandlingOption = z.infer<typeof TagHandlingOptionSchema>

export const TagHandlingVersionOptionSchema = z
  .enum(['v2', 'v1'])
  .meta({
    description:
      'Sets which version of the tag handling algorithm should be used. Options currently available:\n* `v1`: Traditional algorithm (will become deprecated in the future).\n* `v2`: Improved algorithm released in October 2025. This is the default.\n\nThe `tag_handling_version` field in the response shows which version was applied.',
  })

export type TagHandlingVersionOption = z.infer<typeof TagHandlingVersionOptionSchema>

export const TagCommaSeparatedListSchema = z
  .string()
  .meta({ description: 'Comma-separated list of XML tags.', examples: ['a,p,span'] })

export type TagCommaSeparatedList = z.infer<typeof TagCommaSeparatedListSchema>

export const NonSplittingTagCommaSeparatedListSchema = TagCommaSeparatedListSchema.meta({
  description: 'Comma-separated list of XML tags which never split sentences.',
})

export type NonSplittingTagCommaSeparatedList = z.infer<
  typeof NonSplittingTagCommaSeparatedListSchema
>

export const TagListSchema = z
  .array(z.string())
  .meta({ description: 'List of XML tags.', examples: [['a', 'p', 'span']] })

export type TagList = z.infer<typeof TagListSchema>

export const NonSplittingTagListSchema = TagListSchema.meta({
  description:
    'List of XML tags which never split sentences.\n\n\nFor some XML files, finding tags with textual content and splitting sentences using those tags won\'t yield the best results. The following example shows the engine splitting sentences on `par` tags and proceeding to translate the parts separately, resulting in an incorrect translation:\n * Example request:\n```\n<par>The firm said it had been </par><par> conducting an internal investigation.</par>\n```\n * Example response:\n```\n<par>Die Firma sagte, es sei eine gute Idee gewesen.</par><par> Durchführung einer internen Untersuchung.</par>\n```\n\n\nAs this can lead to bad translations, this type of structure should either be avoided, or the `non_splitting_tags` parameter should be set. The following example shows the same call, with the parameter set to `par`:\n * Example request:\n```\n<par>The firm said it had been </par><par> conducting an internal investigation.</par>\n```\n * Example response:\n```\n<par>Die Firma sagte, dass sie</par><par> eine interne Untersuchung durchgeführt</par><par> habe</par><par>.</par>\n```\n\n\nThis time, the sentence is translated as a whole. The XML tags are now considered markup and copied into the translated sentence. As the translation of the words "had been" has moved to another position in the German sentence, the two par tags are duplicated (which is expected here).',
})

export type NonSplittingTagList = z.infer<typeof NonSplittingTagListSchema>

export const SplittingTagCommaSeparatedListSchema = TagCommaSeparatedListSchema.meta({
  description:
    "Comma-separated list of XML tags which always cause splits.\n\n\nSee the example in the `outline_detection` parameter's description.",
})

export type SplittingTagCommaSeparatedList = z.infer<typeof SplittingTagCommaSeparatedListSchema>

export const SplittingTagListSchema = TagListSchema.meta({
  description:
    "List of XML tags which always cause splits.\n\n\nSee the example in the `outline_detection` parameter's description.",
})

export type SplittingTagList = z.infer<typeof SplittingTagListSchema>

export const IgnoreTagCommaSeparatedListSchema = TagCommaSeparatedListSchema.meta({
  description: 'Comma-separated list of XML tags that indicate text not to be translated.',
})

export type IgnoreTagCommaSeparatedList = z.infer<typeof IgnoreTagCommaSeparatedListSchema>

export const IgnoreTagListSchema = TagListSchema.meta({
  description: 'List of XML tags that indicate text not to be translated.',
})

export type IgnoreTagList = z.infer<typeof IgnoreTagListSchema>

export const TargetLanguageSchema = z
  .string()
  .meta({
    description:
      'The language into which the text should be translated.\n\nFor the full list of supported target languages, see [supported languages](https://developers.deepl.com/docs/getting-started/supported-languages) or query the [`GET /v3/languages` endpoint](https://developers.deepl.com/docs/languages/using-the-languages-api).',
    examples: ['DE'],
  })

export type TargetLanguage = z.infer<typeof TargetLanguageSchema>

export const TargetLanguageWriteSchema = z
  .enum([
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
  ])
  .meta({ description: 'The language for the text improvement.', examples: ['de'] })

export type TargetLanguageWrite = z.infer<typeof TargetLanguageWriteSchema>

export const UsageResponseSchema = z.object({
  character_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Characters translated so far in the current billing period.',
      examples: [180118],
    })
    .exactOptional(),
  character_limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Current maximum number of characters that can be translated per billing period. If cost control is set, the cost control limit will be returned in this field.',
      examples: [1250000],
    })
    .exactOptional(),
  document_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Documents translated so far in the current billing period. Only present for accounts with a document limit.',
    })
    .exactOptional(),
  document_limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Current maximum number of documents that can be translated per billing period. Only present for accounts with a document limit.',
    })
    .exactOptional(),
  team_document_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Documents translated by all users in the team so far in the current billing period. Only present for accounts with a team document limit.',
    })
    .exactOptional(),
  team_document_limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Current maximum number of documents that can be translated by the team per billing period. Only present for accounts with a team document limit.',
    })
    .exactOptional(),
  products: z
    .array(
      z.object({
        product_type: z
          .string()
          .meta({
            description: "The type of product (e.g., 'write', 'translate').",
            examples: ['write'],
          })
          .exactOptional(),
        billing_unit: z
          .enum(['characters', 'minutes'])
          .meta({
            description: 'The billing unit for this product type.',
            examples: ['characters'],
          })
          .exactOptional(),
        api_key_unit_count: z
          .int()
          .meta({
            description: 'Units used for this product by this API key in the current period.',
            examples: [0],
          })
          .exactOptional(),
        account_unit_count: z
          .int()
          .meta({
            description: 'Total units used for this product in the current period.',
            examples: [5643],
          })
          .exactOptional(),
        api_key_character_count: z
          .int()
          .meta({
            description:
              'Use api_key_unit_count instead. Characters used for this product by this API key in the current period."',
            examples: [0],
            deprecated: true,
          })
          .exactOptional(),
        character_count: z
          .int()
          .meta({
            description:
              'Use account_unit_count instead. Total characters used for this product in the current period."',
            examples: [5643],
            deprecated: true,
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Only present for API Pro users. Per-product usage details.' })
    .exactOptional(),
  api_key_character_count: z
    .int()
    .meta({
      description:
        'Only present for API Pro users. Total characters used by this API key in the current period.',
      examples: [636],
    })
    .exactOptional(),
  api_key_character_limit: z
    .int()
    .meta({
      description:
        'Only present for API Pro users. Character limit for this API key in the current period.',
      examples: [1000000000000],
    })
    .exactOptional(),
  speech_to_text_milliseconds_count: z
    .int()
    .meta({
      description: 'Deprecated. Always returns 0. Use speech_to_text_minutes_count instead.',
      examples: [0],
      deprecated: true,
    })
    .exactOptional(),
  speech_to_text_milliseconds_limit: z
    .int()
    .meta({
      description: 'Deprecated. Always returns 0. Use speech_to_text_minutes_limit instead.',
      examples: [0],
      deprecated: true,
    })
    .exactOptional(),
  speech_to_text_minutes_count: z
    .int()
    .meta({
      description:
        'Only present for API Pro users. Minutes of speech-to-text used in the current period. Milliseconds are rounded up to the nearest minute.',
      examples: [30],
    })
    .exactOptional(),
  speech_to_text_minutes_limit: z
    .int()
    .meta({
      description:
        'Only present for API Pro users. Maximum minutes of speech-to-text that can be used in the current billing period.',
      examples: [600],
    })
    .exactOptional(),
  speech_to_speech_minutes_count: z
    .int()
    .meta({
      description:
        'Only present for API Pro users. Minutes of speech-to-speech used in the current period. Milliseconds are rounded up to the nearest minute.',
      examples: [12],
    })
    .exactOptional(),
  speech_to_speech_minutes_limit: z
    .int()
    .meta({
      description:
        'Only present for API Pro users. Maximum minutes of speech-to-speech that can be used in the current billing period.',
      examples: [600],
    })
    .exactOptional(),
  start_time: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Only present for API Pro users. Start time of the current billing period (ISO 8601).',
      examples: ['2025-05-13T09:18:42Z'],
    })
    .exactOptional(),
  end_time: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Only present for API Pro users. End time of the current billing period (ISO 8601).',
      examples: ['2025-06-13T09:18:42Z'],
    })
    .exactOptional(),
})

export type UsageResponse = z.infer<typeof UsageResponseSchema>

export const VoiceFormalitySchema = z
  .enum(['default', 'formal', 'more', 'informal', 'less'])
  .default('default')
  .meta({
    description:
      'Sets whether the translated text should lean towards formal or informal language.\nPossible options are:\n  * `default` - use the default formality for the target language\n  * `formal`/`more` - for a more formal language\n  * `informal`/`less` - for a more informal language',
    examples: ['formal'],
  })

export type VoiceFormality = z.infer<typeof VoiceFormalitySchema>

export const VoiceMessageFormatSchema = z
  .enum(['json', 'msgpack'])
  .default('json')
  .meta({
    description:
      'Message encoding format for WebSocket communication. Determines how messages are serialized and transmitted.\nUsing `json`,  messages are JSON-encoded and sent as TEXT WebSocket frames. All binary fields (such as audio data) are base64-encoded strings.\nUsing `msgpack`, messages are MessagePack-encoded and sent as BINARY WebSocket frames. All binary fields (such as audio data) contain raw binary data.\n\nFor more details, see [Message Encoding](/docs/voice/message-encoding).',
    examples: ['json'],
  })

export type VoiceMessageFormat = z.infer<typeof VoiceMessageFormatSchema>

export const VoiceTargetMediaVoiceSchema = z
  .enum(['male', 'female', 'match'])
  .meta({
    description:
      "Target audio voice selection for synthesized speech. The default voice is language dependent.\nUse `match` for speaker match, which produces translated speech with a voice close to the speaker's voice. Speaker match is only available for target languages whose translated speech is provided by DeepL, not for languages provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\nRequesting `match` for a target language that does not support it is not an error: the session is created and that language's translated speech uses a preset voice instead.\n",
    examples: ['female'],
  })

export type VoiceTargetMediaVoice = z.infer<typeof VoiceTargetMediaVoiceSchema>

export const VoiceSourceMediaContentTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      ' The audio format for streaming, which specifies container, codec, and encoding parameters. See the table below for supported formats. If `audio/auto` is specified, the server will auto-detect the container and codec for all supported combinations, except PCM. That requires explicit encoding parameters. All formats need to be single channel audio.\n \n | Content Type                          | Container                                         | Codec                                     |\n | :------------------------------------ | :------------------------------------------------ | :---------------------------------------- |\n | `audio/auto`                          | Auto-detect: FLAC / Matroska / MPEG / Ogg / WebM  | Auto-detect AAC / FLAC / MP3 / OPUS       |\n | `audio/flac`                          | FLAC (flac)                                       | FLAC                                      |\n | `audio/mpeg`                          | MPEG (mp3/m4a)                                    | MP3                                       |\n | `audio/ogg`                           | Ogg (ogg/oga)                                     | Auto-detect FLAC / OPUS                   |\n | `audio/webm`                          | WebM (webm)                                       | OPUS                                      |\n | `audio/x-matroska`                    | Matroska (mkv/mka)                                | Auto-detect: AAC / FLAC / MP3 / OPUS      |\n | `audio/ogg;codecs=flac`               | Ogg (ogg/oga)                                     | FLAC                                      |\n | `audio/ogg;codecs=opus`               | Ogg (ogg/oga)                                     | OPUS                                      |\n | `audio/pcm;encoding=alaw;rate=8000`   | -                                                 | PCM A-Law 8000 Hz (G.711)                 |\n | `audio/pcm;encoding=ulaw;rate=8000`   | -                                                 | PCM µ-Law 8000 Hz (G.711)                 |\n | `audio/pcm;encoding=s16le;rate=8000`  | -                                                 | PCM signed 16-bit little-endian 8000 Hz   |\n | `audio/pcm;encoding=s16le;rate=16000` | -                                                 | PCM signed 16-bit little-endian 16000 Hz  |\n | `audio/pcm;encoding=s16le;rate=44100` | -                                                 | PCM signed 16-bit little-endian 44100 Hz  |\n | `audio/pcm;encoding=s16le;rate=48000` | -                                                 | PCM signed 16-bit little-endian 48000 Hz  |\n | `audio/webm;codecs=opus`              | WebM (webm)                                       | OPUS                                      |\n | `audio/x-matroska;codecs=aac`         | Matroska (mkv/mka)                                | AAC                                       |\n | `audio/x-matroska;codecs=flac`        | Matroska (mkv/mka)                                | FLAC                                      |\n | `audio/x-matroska;codecs=mp3`         | Matroska (mkv/mka)                                | MP3                                       |\n | `audio/x-matroska;codecs=opus`        | Matroska (mkv/mka)                                | OPUS                                      |\n \n\nWe recommend the following bitrates as good tradeoff between quality and bandwidth:\n - AAC: 96 kbps\n - FLAC: 256 kbps  (16000 Hz)\n - MP3: 128 kbps\n - OPUS: 32 kbps (recommendation for low bandwidth scenarios)\n - PCM: 256 kbps (16000 Hz, default recommendation)\n ',
    examples: ['audio/ogg;codecs=opus'],
  })

export type VoiceSourceMediaContentType = z.infer<typeof VoiceSourceMediaContentTypeSchema>

export const VoiceSourceLanguageSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The source language of the audio stream. It can be left empty or must be one of the supported Voice API source languages and comply with IETF BCP 47 language tags.\nNote: Some source transcription languages are provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
    examples: ['en'],
  })

export type VoiceSourceLanguage = z.infer<typeof VoiceSourceLanguageSchema>

export const VoiceSourceLanguageModeSchema = z
  .enum(['auto', 'fixed'])
  .default('auto')
  .meta({
    description:
      'Controls how the source_language value is used.\n- `auto`: Treats source language as a hint; server can override\n- `fixed`: Treats source language as mandatory; server must use this language',
    examples: ['fixed'],
  })

export type VoiceSourceLanguageMode = z.infer<typeof VoiceSourceLanguageModeSchema>

export const VoiceTargetLanguagesSchema = z
  .array(
    z.enum([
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
  .max(5)
  .default([])
  .meta({
    description:
      'List of target languages for translation. The stream will emit translations for each language. Language identifiers must comply with IETF BCP 47. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
    examples: [['de', 'fr', 'es']],
  })

export type VoiceTargetLanguages = z.infer<typeof VoiceTargetLanguagesSchema>

export const VoiceTargetMediaLanguagesSchema = z
  .array(
    z.enum([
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
  .max(1)
  .default([])
  .meta({
    description:
      'List of target languages for which to generate synthesized audio. Languages specified here will automatically be added to target_languages if not already present, ensuring you receive both text translation and audio synthesis for these languages. If omitted, only text transcription and translation will be provided (no audio synthesis). Language identifiers must comply with IETF BCP 47.\nNote: Some translated audio languages are provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
    examples: [['de']],
  })

export type VoiceTargetMediaLanguages = z.infer<typeof VoiceTargetMediaLanguagesSchema>

export const VoiceTargetMediaContentTypeSchema = z
  .enum([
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
  .default('audio/webm;codecs=opus')
  .meta({
    description:
      ' The audio format for synthesized target media streaming.\n Specifies container, codec, and encoding parameters for the audio returned in target_media_chunk messages.\n If not specified, defaults to audio/webm;codecs=opus.\n Only applies when target_media_languages is specified.\n \n | Content Type | Container | Codec |\n | :--- | :--- | :--- |\n | `audio/flac` | FLAC (flac) | FLAC 24000 Hz |\n | `video/mp2t;codecs=aac` | MPEG Transport Stream (Audio only) | AAC 70 kbit/s |\n | `video/mp2t;codecs=opus` | MPEG Transport Stream (Audio only) | OPUS 32 kbit/s |\n | `audio/ogg` | Ogg (ogg/oga) | OPUS 32 kbit/s |\n | `audio/ogg;codecs=flac` | Ogg (ogg/oga) | FLAC 24000 Hz |\n | `audio/ogg;codecs=opus` | Ogg (ogg/oga) | OPUS 32 kbit/s |\n | `audio/opus` | - | OPUS 32 kbit/s |\n | `audio/pcm;encoding=alaw;rate=8000` | - | PCM A-Law 8000 Hz (G.711) |\n | `audio/pcm;encoding=ulaw;rate=8000` | - | PCM µ-Law 8000 Hz (G.711) |\n | `audio/pcm;encoding=s16le;rate=16000` | - | PCM signed 16-bit little-endian 16000 Hz |\n | `audio/pcm;encoding=s16le;rate=24000` | - | PCM signed 16-bit little-endian 24000 Hz |\n | `audio/webm` | WebM (webm) | OPUS 32 kbit/s  |\n | `audio/webm;codecs=opus` | WebM (webm) | OPUS 32 kbit/s |\n | `audio/x-matroska;codecs=aac` | Matroska (mkv/mka) | AAC 70 kbit/s |\n | `audio/x-matroska;codecs=flac` | Matroska (mkv/mka) | FLAC 24000 Hz |\n | `audio/x-matroska;codecs=opus` | Matroska (mkv/mka) | OPUS 32 kbit/s |\n \n We recommend the following formats as good tradeoffs between quality and bandwidth:\n - OPUS (WebM): 32 kbps, recommended for low bandwidth scenarios (default)\n - PCM 24kHz: 384 kbps, high quality',
    examples: ['audio/webm;codecs=opus'],
  })

export type VoiceTargetMediaContentType = z.infer<typeof VoiceTargetMediaContentTypeSchema>

export const VoiceStreamingResponseSchema = z.object({
  streaming_url: z
    .string()
    .meta({
      description:
        'The WebSocket URL to use for establishing [the stream connection](/api-reference/voice/websocket-streaming).\n',
      examples: ['wss://api.deepl.com/v3/voice/realtime/connect'],
    }),
  token: z
    .string()
    .meta({
      description:
        'A unique ephemeral token for authentication with the streaming endpoint. Pass this as a query parameter when connecting to [the streaming URL](/api-reference/voice/websocket-streaming). This token is ephemeral and valid for a short time and one-time use only.\n',
      examples: ['VGhpcyBpcyBhIGZha2UgdG9rZW4K'],
    }),
  session_id: z
    .string()
    .meta({
      description: 'Internal use only. A unique identifier for the requested stream.\n',
      examples: ['4f911080-cfe2-41d4-8269-0e6ec15a0354'],
    })
    .exactOptional(),
})

export type VoiceStreamingResponse = z.infer<typeof VoiceStreamingResponseSchema>

export const WritingStyleSchema = z
  .enum([
    'academic',
    'business',
    'casual',
    'default',
    'simple',
    'prefer_academic',
    'prefer_business',
    'prefer_casual',
    'prefer_simple',
  ])
  .meta({
    description:
      'Specify a style to rephrase your text in a way that fits your audience and goals.\nThe `prefer_` prefix allows falling back to the default style if the language does not yet support styles.',
  })

export type WritingStyle = z.infer<typeof WritingStyleSchema>

export const WritingToneSchema = z
  .enum([
    'confident',
    'default',
    'diplomatic',
    'enthusiastic',
    'friendly',
    'prefer_confident',
    'prefer_diplomatic',
    'prefer_enthusiastic',
    'prefer_friendly',
  ])
  .meta({
    description:
      'Specify the desired tone for your text.\nThe `prefer_` prefix allows falling back to the default tone if the language does not yet support tones.',
  })

export type WritingTone = z.infer<typeof WritingToneSchema>

export const UsageBreakdownSchema = z
  .object({
    total_characters: z
      .int()
      .meta({ description: 'Total number of characters used.', examples: [9619] })
      .exactOptional(),
    text_translation_characters: z
      .int()
      .meta({ description: 'Number of characters used for text translation.', examples: [4892] })
      .exactOptional(),
    document_translation_characters: z
      .int()
      .meta({ description: 'Number of characters used for document translation.', examples: [0] })
      .exactOptional(),
    text_improvement_characters: z
      .int()
      .meta({ description: 'Number of characters used for text improvement.', examples: [4727] })
      .exactOptional(),
    speech_to_text_minutes: z
      .number()
      .meta({ description: 'Duration of speech-to-text usage in minutes.', examples: [107.46] })
      .exactOptional(),
  })
  .meta({ description: 'Breakdown of character usage by category.' })

export type UsageBreakdown = z.infer<typeof UsageBreakdownSchema>

export const KeyUsageItemSchema = z
  .object({
    api_key: z
      .string()
      .meta({ description: 'Masked API key identifier.', examples: ['db96****cb2c'] })
      .exactOptional(),
    api_key_label: z
      .string()
      .meta({ description: 'Label associated with the API key.', examples: ['DeepL API Key Prod'] })
      .exactOptional(),
    usage: UsageBreakdownSchema.exactOptional(),
  })
  .meta({ description: 'Usage statistics for a specific API key and optionally a specific date.' })

export type KeyUsageItem = z.infer<typeof KeyUsageItemSchema>

export const KeyAndDayUsageItemSchema = z
  .object({
    api_key: z
      .string()
      .meta({ description: 'Masked API key identifier.', examples: ['db96****cb2c'] })
      .exactOptional(),
    api_key_label: z
      .string()
      .meta({ description: 'Label associated with the API key.', examples: ['DeepL API Key Prod'] })
      .exactOptional(),
    usage_date: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The usage date. Only present when group_by is "key_and_day".',
        examples: ['2025-09-29T00:00:00Z'],
      })
      .exactOptional(),
    usage: UsageBreakdownSchema.exactOptional(),
  })
  .meta({ description: 'Usage statistics for a specific API key and optionally a specific date.' })

export type KeyAndDayUsageItem = z.infer<typeof KeyAndDayUsageItemSchema>

export const AdminUsageReportDataSchema = z
  .object({
    total_usage: UsageBreakdownSchema.exactOptional(),
    start_date: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Start date of the usage report period.',
        examples: ['2025-09-29T00:00:00'],
      })
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'End date of the usage report period.',
        examples: ['2025-10-01T00:00:00'],
      })
      .exactOptional(),
    group_by: z
      .enum(['key', 'key_and_day'])
      .meta({ description: 'The grouping method used, if any.', examples: ['key_and_day'] })
      .exactOptional(),
    key_usages: z
      .array(KeyUsageItemSchema)
      .meta({ description: "Usage statistics grouped by key. Present when group_by='key'." })
      .exactOptional(),
    key_and_day_usages: z
      .array(KeyAndDayUsageItemSchema)
      .meta({
        description:
          "Usage statistics grouped by key and day. Present when group_by='key_and_day'.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains the detailed usage statistics for the specified date range.' })

export type AdminUsageReportData = z.infer<typeof AdminUsageReportDataSchema>

export const AdminUsageReportSchema = z
  .object({ usage_report: AdminUsageReportDataSchema.exactOptional() })
  .meta({ description: 'The response for admin usage statistics.' })

export type AdminUsageReport = z.infer<typeof AdminUsageReportSchema>

export const CustomTagBreakdownSchema = z
  .object({
    total_characters: z
      .int()
      .meta({
        description:
          'Total number of characters used across character-based services. Voice usage is reported in minutes and is not included in this total.\n',
        examples: [380],
      })
      .exactOptional(),
    text_translation_characters: z
      .int()
      .meta({ description: 'Number of characters used for text translation.', examples: [380] })
      .exactOptional(),
    text_improvement_characters: z
      .int()
      .meta({ description: 'Number of characters used for text improvement.', examples: [0] })
      .exactOptional(),
    speech_to_text_minutes: z
      .number()
      .meta({ description: 'Duration of speech-to-text usage in minutes.', examples: [12.5] })
      .exactOptional(),
    speech_to_speech_minutes: z
      .number()
      .meta({ description: 'Duration of speech-to-speech usage in minutes.', examples: [4.2] })
      .exactOptional(),
  })
  .meta({ description: 'Breakdown of usage by category for a custom tag.' })

export type CustomTagBreakdown = z.infer<typeof CustomTagBreakdownSchema>

export const CustomTagUsageItemSchema = z
  .object({
    custom_tag: z
      .string()
      .meta({ description: 'The custom tag identifier.', examples: ['example-custom-tag'] })
      .exactOptional(),
    usage_date: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The day the usage was recorded. Only returned when `aggregate_by` is `day`.',
        examples: ['2026-05-04T00:00:00Z'],
      })
      .exactOptional(),
    breakdown: CustomTagBreakdownSchema.exactOptional(),
  })
  .meta({ description: 'Usage statistics for a specific custom tag.' })

export type CustomTagUsageItem = z.infer<typeof CustomTagUsageItemSchema>

export const CustomTagUsageReportDataSchema = z
  .object({
    aggregate_by: z
      .enum(['period', 'day'])
      .meta({ description: 'The aggregation method used.', examples: ['period'] })
      .exactOptional(),
    start_date: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Start date of the usage report period.',
        examples: ['2026-05-03T00:00:00'],
      })
      .exactOptional(),
    end_date: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'End date of the usage report period.',
        examples: ['2026-05-05T00:00:00'],
      })
      .exactOptional(),
    next_page: z
      .int()
      .nullable()
      .meta({
        description: 'Cursor for the next page of results. Null if there are no further pages.',
        examples: [2],
      })
      .exactOptional(),
    usage: z
      .array(CustomTagUsageItemSchema)
      .meta({ description: 'List of custom tag usage entries.' })
      .exactOptional(),
  })
  .meta({
    description: 'Contains the detailed custom tag usage statistics for the specified date range.',
  })

export type CustomTagUsageReportData = z.infer<typeof CustomTagUsageReportDataSchema>

export const CustomTagUsageReportSchema = z
  .object({ custom_tag_usage_report: CustomTagUsageReportDataSchema.exactOptional() })
  .meta({ description: 'The response for admin custom tag usage statistics.' })

export type CustomTagUsageReport = z.infer<typeof CustomTagUsageReportSchema>

export const InfrastructureErrorResponseSchema = z
  .object({
    error: z.object({
      message: z
        .string()
        .meta({
          description: 'A human-readable description of the error.',
          examples: ['Bad Gateway.'],
        }),
    }),
  })
  .meta({
    description:
      "Error body returned by DeepL's edge infrastructure for failures that occur before a request reaches the API itself. The message is nested under `error`, unlike the application-level `ErrorResponse`. Clients that parse error bodies should handle both shapes.\n",
  })

export type InfrastructureErrorResponse = z.infer<typeof InfrastructureErrorResponseSchema>

export const ErrorResponseSchema = z.object({
  message: z.string().meta({ description: 'A human-readable description of the error.' }),
  code: z
    .string()
    .meta({
      description:
        'A machine-readable identifier for the error, when available. Clients should match on this value rather than on `message` when branching on error types.',
      examples: ['invalid_content_type'],
    })
    .exactOptional(),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const VoiceTranslateJobSourceContentTypeSchema = z
  .enum(['audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/flac', 'audio/mp4', 'audio/webm'])
  .meta({ description: 'The MIME type of the source audio file.' })

export type VoiceTranslateJobSourceContentType = z.infer<
  typeof VoiceTranslateJobSourceContentTypeSchema
>

export const JobSourceFileRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .meta({
        description: 'The file name of the source audio file.',
        examples: ['podcast-episode-42.mp3'],
      }),
    content_type: VoiceTranslateJobSourceContentTypeSchema,
    content_length: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(1073741824n))
      .meta({
        description:
          'The size of the source audio file in bytes. Maximum 1 GB (1,073,741,824 bytes).',
        examples: [15728640],
      }),
  })
  .meta({ description: 'Metadata about the source audio file to be uploaded.' })

export type JobSourceFileRequest = z.infer<typeof JobSourceFileRequestSchema>

export const JobSourceFileResponseSchema = z
  .object({
    name: z.string().meta({ description: 'The file name of the source audio file.' }),
    content_type: z.string().meta({ description: 'The MIME type of the source audio file.' }),
    content_length: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the source audio file in bytes.' }),
  })
  .meta({ description: 'Metadata about the uploaded source audio file.' })

export type JobSourceFileResponse = z.infer<typeof JobSourceFileResponseSchema>

export const VoiceTranslateJobTargetOutputTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'The desired output format for the translation target.' })

export type VoiceTranslateJobTargetOutputType = z.infer<
  typeof VoiceTranslateJobTargetOutputTypeSchema
>

export const VoiceTranslateJobParametersRequestSchema = z
  .object({
    source_language: z
      .intersection(
        SourceLanguageSchema,
        z
          .any()
          .meta({
            description:
              'Language of the source audio. If omitted, the language is detected automatically.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Processing parameters for the voice translation job.' })

export type VoiceTranslateJobParametersRequest = z.infer<
  typeof VoiceTranslateJobParametersRequestSchema
>

export const VoiceTranslateJobParametersResponseSchema = z
  .object({
    source_language: z
      .intersection(
        SourceLanguageSchema,
        z.any().meta({ description: 'Language of the source audio.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Processing parameters as applied to the voice translation job.' })

export type VoiceTranslateJobParametersResponse = z.infer<
  typeof VoiceTranslateJobParametersResponseSchema
>

export const VoiceTranslateJobTargetRequestSchema = z
  .object({ language: TargetLanguageSchema, type: VoiceTranslateJobTargetOutputTypeSchema })
  .meta({ description: 'A translation target specifying the desired output language and format.' })

export type VoiceTranslateJobTargetRequest = z.infer<typeof VoiceTranslateJobTargetRequestSchema>

export const VoiceTranslateJobTargetResponseSchema = z
  .object({ language: TargetLanguageSchema, type: VoiceTranslateJobTargetOutputTypeSchema })
  .meta({ description: 'A translation target as recorded on the job.' })

export type VoiceTranslateJobTargetResponse = z.infer<typeof VoiceTranslateJobTargetResponseSchema>

export const VoiceTranslateCreateJobRequestSchema = z.object({
  source_file: JobSourceFileRequestSchema,
  parameters: VoiceTranslateJobParametersRequestSchema.exactOptional(),
  targets: z
    .array(VoiceTranslateJobTargetRequestSchema)
    .min(1)
    .meta({
      description: 'One or more translation targets. Each target produces a separate result.',
    }),
})

export type VoiceTranslateCreateJobRequest = z.infer<typeof VoiceTranslateCreateJobRequestSchema>

export const VoiceTranslateCreateJobResponseSchema = z.object({
  job_id: z.uuid().meta({ description: 'The unique identifier of the created job.' }),
  upload_url: z
    .url()
    .meta({
      description:
        'The URL to upload the source audio file to via `PUT` with `Content-Type: application/octet-stream`.\nRequires the `Authorization: DeepL-Signature {signature}` header.\nSee [Upload File](/api-reference/jobs-voice-translate#upload-file) for details.',
    }),
  signature: z
    .string()
    .meta({
      description:
        'A short-lived token used to authorize the file upload. Pass it via the `Authorization` header as `DeepL-Signature {signature}` when uploading to the `upload_url`.',
    }),
  signed_upload_url: z
    .url()
    .meta({
      description:
        'A pre-signed upload URL that does not require an authorization header. Only present when `?include=signed_url` is specified.',
    })
    .exactOptional(),
})

export type VoiceTranslateCreateJobResponse = z.infer<typeof VoiceTranslateCreateJobResponseSchema>

export const JobUsageSchema = z.object({
  storage_used: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Total storage used by this job in bytes, including source and output files.',
    })
    .exactOptional(),
})

export type JobUsage = z.infer<typeof JobUsageSchema>

export const ResultStatusSchema = z
  .enum(['pending', 'uploaded', 'processing', 'complete', 'downloaded', 'failed'])
  .meta({
    description:
      'The processing status of a target result.\n- `pending`: Job created, awaiting file upload.\n- `uploaded`: File uploaded, awaiting processing.\n- `processing`: Translation in progress.\n- `complete`: Translation complete, result available for download.\n- `downloaded`: Result has been downloaded. Assets are marked for deletion.\n- `failed`: Processing failed. See the `error` field for details.',
  })

export type ResultStatus = z.infer<typeof ResultStatusSchema>

export const VoiceTranslateJobTargetResultSchema = z
  .object({
    status: ResultStatusSchema,
    download_url: z
      .url()
      .meta({
        description:
          'The URL to download the translated result via `GET`.\nRequires the `Authorization: DeepL-Signature {signature}` header.\nOnly present when `status` is `complete`.\nSee [Download Result](/api-reference/jobs-voice-translate#download-result) for details.',
      })
      .exactOptional(),
    signature: z
      .string()
      .meta({
        description:
          'A short-lived token used to authorize the result download. Only present when `status` is `complete`.',
      })
      .exactOptional(),
    signed_download_url: z
      .url()
      .meta({
        description:
          'A pre-signed download URL that does not require an authorization header. Only present when `status` is `complete` and `?include=signed_url` is specified.',
      })
      .exactOptional(),
    error: ErrorResponseSchema.meta({
      description: 'Details about the processing failure. Only present when `status` is `failed`.',
    }).exactOptional(),
  })
  .meta({ description: 'The processing result for a single translation target.' })

export type VoiceTranslateJobTargetResult = z.infer<typeof VoiceTranslateJobTargetResultSchema>

export const VoiceTranslateJobStatusResponseSchema = z.object({
  job_id: z.uuid().meta({ description: 'The unique identifier of the job.' }),
  product: z.string().meta({ description: 'The product identifier.', examples: ['voice'] }),
  operation: z.string().meta({ description: 'The operation identifier.', examples: ['translate'] }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the job was created (ISO 8601).' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the job was last updated (ISO 8601).' }),
  usage: JobUsageSchema,
  source_file: JobSourceFileResponseSchema,
  parameters: VoiceTranslateJobParametersResponseSchema,
  targets: z
    .array(VoiceTranslateJobTargetResponseSchema)
    .meta({ description: 'The translation targets as specified in the create request.' }),
  results: z
    .array(VoiceTranslateJobTargetResultSchema)
    .meta({
      description: 'Per-target processing results, in the same order as the `targets` array.',
    }),
})

export type VoiceTranslateJobStatusResponse = z.infer<typeof VoiceTranslateJobStatusResponseSchema>

export const QualityEvaluationProcessingSchema = z.object({
  job_id: z.string().meta({ examples: ['04DE5AD98A02647D83285A36021911C6'] }),
  status: z.literal('processing').meta({ examples: ['processing'] }),
})

export type QualityEvaluationProcessing = z.infer<typeof QualityEvaluationProcessingSchema>

export const QualityEvaluationSpanSchema = z
  .object({
    start: z
      .int()
      .meta({
        description: 'Inclusive start index. A 0-based Unicode code-point offset.',
        examples: [23],
      }),
    end: z
      .int()
      .meta({
        description: 'Exclusive end index. A 0-based Unicode code-point offset.',
        examples: [31],
      }),
  })
  .meta({
    description:
      "A half-open `[start, end)` range of Unicode code points within a segment's source or target text. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
  })

export type QualityEvaluationSpan = z.infer<typeof QualityEvaluationSpanSchema>

export const QualityEvaluationAppliedGlossaryTermPairSchema = z
  .object({
    source_term: z
      .string()
      .meta({
        description: 'The source term, as defined in the glossary.',
        examples: ['forecast'],
      }),
    target_term: z
      .string()
      .meta({
        description: 'The target term, as applied to the translation.',
        examples: ['Prognose'],
      }),
    ranges: z
      .array(QualityEvaluationSpanSchema)
      .meta({
        description:
          'Spans in `target` where the target term was applied, using the same convention as `source_spans` and `target_spans`. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).',
      }),
  })
  .meta({ description: "A glossary term pair that was applied to the segment's translation." })

export type QualityEvaluationAppliedGlossaryTermPair = z.infer<
  typeof QualityEvaluationAppliedGlossaryTermPairSchema
>

export const QualityEvaluationIssueSchema = z.object({
  type: z
    .enum(['Accuracy', 'Fluency', 'Style', 'Miscellaneous', 'InternalTQEError'])
    .meta({
      description:
        'Top-level category of the issue. See [Type and sub-type values](/api-reference/quality-evaluations/poll#type-and-sub-type-values).',
      examples: ['Accuracy'],
    }),
  sub_type: z
    .enum([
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
    ])
    .meta({
      description:
        'Finer-grained category within `type`. See [Type and sub-type values](/api-reference/quality-evaluations/poll#type-and-sub-type-values).',
      examples: ['Mistranslation'],
    }),
  severity: z
    .enum(['Critical', 'Major', 'Minor'])
    .meta({
      description:
        'How serious the issue is. See [Severity values](/api-reference/quality-evaluations/poll#severity-values).',
      examples: ['Critical'],
    }),
  explanation: z
    .string()
    .meta({
      description: 'Description of the issue. May span multiple sentences.',
      examples: [
        "The source says revenue was '5% above forecast' but the translation says '5 % unter der Prognose' (5% below forecast). This completely reverses the meaning and has financial implications.",
      ],
    }),
  source_spans: z
    .array(QualityEvaluationSpanSchema)
    .meta({
      description:
        "Spans on the segment's source text where this issue applies. Empty if no source-side highlight. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
    }),
  target_spans: z
    .array(QualityEvaluationSpanSchema)
    .meta({
      description:
        "Spans on the segment's target text where this issue applies. Empty if no target-side highlight. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
    }),
})

export type QualityEvaluationIssue = z.infer<typeof QualityEvaluationIssueSchema>

export const QualityEvaluationSegmentSchema = z.object({
  segment_index: z
    .int()
    .meta({
      description: 'Zero-based index of this segment within the document, in reading order.',
      examples: [0],
    }),
  segment_score: z
    .float32()
    .min(0)
    .max(100)
    .meta({
      description: 'Quality score for this segment, where 0 is lowest and 100 is highest.',
      examples: [38.5],
    }),
  source: z
    .string()
    .meta({
      description:
        "The segment's source text as the evaluation read it. `source_spans` are offsets into this text. Omitted when the text is unavailable. See [Segment text](/api-reference/quality-evaluations/poll#segment-text).",
      examples: ['Our Q3 revenue came in 5% above forecast.'],
    })
    .exactOptional(),
  target: z
    .string()
    .meta({
      description:
        "The segment's translated text as the evaluation read it. `target_spans` are offsets into this text. Omitted when the text is unavailable. See [Segment text](/api-reference/quality-evaluations/poll#segment-text).",
      examples: ['Unser Q3-Umsatz lag 5 % unter der Prognose.'],
    })
    .exactOptional(),
  applied_glossary_term_pairs: z
    .array(QualityEvaluationAppliedGlossaryTermPairSchema)
    .meta({
      description:
        'Glossary term pairs applied to this segment when the document was translated, so you can tell which customizations were in play where an issue was reported. Omitted when no term pair was applied.',
    })
    .exactOptional(),
  errors: z
    .array(QualityEvaluationIssueSchema)
    .meta({
      description: 'Quality issues identified in this segment. Empty if no issues were found.',
    }),
})

export type QualityEvaluationSegment = z.infer<typeof QualityEvaluationSegmentSchema>

export const QualityEvaluationDoneSchema = z.object({
  job_id: z.string().meta({ examples: ['04DE5AD98A02647D83285A36021911C6'] }),
  status: z.literal('done').meta({ examples: ['done'] }),
  segments: z
    .array(QualityEvaluationSegmentSchema)
    .meta({ description: 'One entry per evaluated segment of the document, in reading order.' }),
})

export type QualityEvaluationDone = z.infer<typeof QualityEvaluationDoneSchema>

export const QualityEvaluationFailedSchema = z.object({
  job_id: z.string().meta({ examples: ['04DE5AD98A02647D83285A36021911C6'] }),
  status: z.literal('error').meta({ examples: ['error'] }),
  error: z.object({
    code: z
      .string()
      .meta({
        description: 'Machine-readable error code. Currently always `evaluation_failed`.',
        examples: ['evaluation_failed'],
      }),
    message: z
      .string()
      .meta({
        description: 'Error message.',
        examples: ['The evaluation pipeline encountered an unexpected error.'],
      }),
  }),
})

export type QualityEvaluationFailed = z.infer<typeof QualityEvaluationFailedSchema>

export const QualityEvaluationApiErrorSchema = z.object({
  message: z.string().meta({ description: 'Error message.' }),
})

export type QualityEvaluationApiError = z.infer<typeof QualityEvaluationApiErrorSchema>

export const CustomReportingTagParamsSchema = z.string().max(100)
export const DocumentIDParamsSchema = z.string()
export const VoiceTranslateJobIdParamParamsSchema = z
  .uuid()
  .meta({ examples: ['a74d88fb-ed2a-4943-a664-a4512398b994'] })
export const VoiceTranslateJobIncludeParamParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.literal('signed_url')),
)
export const GlossaryIDParamsSchema = z.string()
export const SpokenTermsIDParamsSchema = z.string()
export const SourceLanguageParamsSchema = SourceLanguageSchema
export const TargetLanguageParamsSchema = TargetLanguageSchema

export const XTraceIDHeaderSchema = z.string()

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
      schema: z.object({
        message: z
          .string()
          .meta({ description: 'Generic description of the error.' })
          .exactOptional(),
        detail: z
          .string()
          .meta({ description: 'More specific description of the error.' })
          .exactOptional(),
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
    'application/json': { schema: z.xor([ErrorResponseSchema, InfrastructureErrorResponseSchema]) },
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
    'application/json': { schema: z.xor([ErrorResponseSchema, InfrastructureErrorResponseSchema]) },
  },
}
export const ServiceUnavailableResponse = {
  description: 'Resource currently unavailable. Try again later.',
  content: {
    'application/json': { schema: z.xor([ErrorResponseSchema, InfrastructureErrorResponseSchema]) },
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
  query: z.object({
    start_date: z.iso.date(),
    end_date: z.iso.date(),
    group_by: z.enum(['key', 'key_and_day']).exactOptional(),
  }),
  response: AdminUsageReportSchema,
})

export const getV2AdminAnalyticsCustomTagsHandler = defineHandler({
  query: z.object({
    start_date: z.iso.date(),
    end_date: z.iso.date(),
    aggregate_by: z.enum(['period', 'day']).default('period').exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CustomTagUsageReportSchema,
})

export const getV2AdminDeveloperKeysHandler = defineHandler({ response: z.array(ApiKeySchema) })

export const postV2AdminDeveloperKeysHandler = defineHandler({
  json: z.object({ label: ApiKeyLabelSchema.exactOptional() }),
  response: ApiKeySchema,
})

export const putV2AdminDeveloperKeysDeactivateHandler = defineHandler({
  json: z.object({ key_id: ApiKeyIdSchema }),
  response: ApiKeySchema,
})

export const putV2AdminDeveloperKeysLabelHandler = defineHandler({
  json: z.object({
    key_id: ApiKeyIdSchema,
    label: z.string().meta({ description: 'API key label.', examples: ['developer key prod'] }),
  }),
  response: ApiKeySchema,
})

export const putV2AdminDeveloperKeysLimitsHandler = defineHandler({
  json: z.object({
    key_id: ApiKeyIdSchema,
    characters: ApiKeyUsageCharactersSchema.exactOptional(),
    speech_to_text_milliseconds: ApiKeyUsageSpeechToTextMillisecondsSchema.exactOptional(),
    speech_to_speech_milliseconds: ApiKeyUsageSpeechToSpeechMillisecondsSchema.exactOptional(),
  }),
  response: ApiKeySchema,
})

export const postV2TranslateHandler = defineHandler({
  header: z.object({ 'x-deepl-reporting-tag': z.string().max(100).exactOptional() }),
  form: z.object({
    text: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: ['Hello, World!'] })),
      )
      .meta({
        description:
          'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified many times in a single request, within the request size limit (128KiB). Translations are returned in the same order as they are requested. Each text in the array is translated independently — texts do not share context with each other.',
      }),
    source_lang: SourceLanguageSchema.exactOptional(),
    target_lang: TargetLanguageSchema,
    context: ContextSchema.exactOptional(),
    show_billed_characters: z
      .stringbool()
      .meta({
        description:
          'When true, the response will include the billed_characters parameter, giving the\nnumber of characters from the request that will be counted by DeepL for billing purposes.',
      })
      .exactOptional(),
    split_sentences: SplitSentencesOptionSchema.exactOptional(),
    preserve_formatting: PreserveFormattingOptionStrSchema.exactOptional(),
    formality: FormalitySchema.exactOptional(),
    model_type: ModelTypeSchema.exactOptional(),
    glossary_id: z
      .string()
      .meta({
        description:
          'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
        examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
      })
      .exactOptional(),
    glossary_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] })).max(5),
      )
      .meta({
        description:
          "Comma-separated list of up to 5 glossary IDs to use for the translation. Each glossary's matching terms are applied to the translation. May also be sent as a repeated parameter.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
      })
      .exactOptional(),
    translation_memory_id: TranslationMemoryIdSchema.exactOptional(),
    translation_memory_threshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(75)
      .meta({
        description:
          'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
        examples: [75],
      })
      .exactOptional(),
    style_profile_id: z
      .uuid()
      .meta({
        description:
          "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
        examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
      })
      .exactOptional(),
    tag_handling: TagHandlingOptionSchema.exactOptional(),
    outline_detection: OutlineDetectionOptionStrSchema.exactOptional(),
    enable_beta_languages: z
      .stringbool()
      .default(false)
      .meta({
        description: 'This parameter is maintained for backward compatibility and has no effect.',
        deprecated: true,
      })
      .exactOptional(),
    non_splitting_tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: ['non_splitting_tag'] })),
      )
      .meta({ description: 'Comma-separated list of XML tags which never split sentences.' })
      .exactOptional(),
    splitting_tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: ['splitting_tag'] })),
      )
      .meta({ description: 'Comma-separated list of XML tags which always cause splits.' })
      .exactOptional(),
    ignore_tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: ['ignore_tag'] })),
      )
      .meta({
        description: 'Comma-separated list of XML tags that indicate text not to be translated.',
      })
      .exactOptional(),
  }),
  json: z.object({
    text: z
      .array(z.string().meta({ examples: ['Hello, World!'] }))
      .meta({
        description:
          'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified\nmany times in a single request, within the request size limit (128KiB). Translations are returned\nin the same order as they are requested. Each text in the array is translated independently — texts\ndo not share context with each other.',
      }),
    source_lang: SourceLanguageSchema.exactOptional(),
    target_lang: TargetLanguageSchema,
    context: ContextSchema.exactOptional(),
    show_billed_characters: ShowBilledCharactersSchema.exactOptional(),
    split_sentences: SplitSentencesOptionSchema.exactOptional(),
    preserve_formatting: PreserveFormattingOptionSchema.exactOptional(),
    formality: FormalitySchema.exactOptional(),
    model_type: ModelTypeSchema.exactOptional(),
    glossary_id: z
      .string()
      .meta({
        description:
          'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
        examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
      })
      .exactOptional(),
    glossary_ids: z
      .array(z.string().meta({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }))
      .max(5)
      .meta({
        description:
          "Specify up to 5 glossaries to use for the translation, as an array of glossary IDs. Each glossary's matching terms are applied to the translation.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
      })
      .exactOptional(),
    style_id: z
      .string()
      .meta({
        description:
          'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.\n\nAll `model_type` values are supported.',
        examples: ['7ff9bfd6-cd85-4190-8503-d6215a321519'],
      })
      .exactOptional(),
    translation_memory_id: TranslationMemoryIdSchema.exactOptional(),
    translation_memory_threshold: TranslationMemoryThresholdSchema.exactOptional(),
    custom_instructions: z
      .array(z.string().meta({ examples: ['Use a friendly, diplomatic tone'] }))
      .meta({
        description:
          'Specify a list of instructions to customize the translation behavior. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.',
      })
      .exactOptional(),
    style_profile_id: z
      .uuid()
      .meta({
        description:
          "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
        examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
      })
      .exactOptional(),
    tag_handling: TagHandlingOptionSchema.exactOptional(),
    tag_handling_version: TagHandlingVersionOptionSchema.exactOptional(),
    outline_detection: OutlineDetectionOptionSchema.exactOptional(),
    enable_beta_languages: z
      .boolean()
      .default(false)
      .meta({
        description: 'This parameter is maintained for backward compatibility and has no effect.',
        deprecated: true,
      })
      .exactOptional(),
    non_splitting_tags: z
      .array(z.string().meta({ examples: ['non_splitting_tag'] }))
      .meta({ description: 'Comma-separated list of XML tags which never split sentences.' })
      .exactOptional(),
    splitting_tags: z
      .array(z.string().meta({ examples: ['splitting_tag'] }))
      .meta({ description: 'Comma-separated list of XML tags which always cause splits.' })
      .exactOptional(),
    ignore_tags: z
      .array(z.string().meta({ examples: ['ignore_tag'] }))
      .meta({
        description: 'Comma-separated list of XML tags that indicate text not to be translated.',
      })
      .exactOptional(),
  }),
  response: z.object({
    translations: z
      .array(
        z.object({
          detected_source_language: z
            .string()
            .meta({
              description:
                'The language detected in the source text. It reflects the value of the `source_lang` parameter, when specified.',
              examples: ['EN'],
            })
            .exactOptional(),
          text: z
            .string()
            .meta({ description: 'The translated text.', examples: ['Hallo, Welt!'] })
            .exactOptional(),
          billed_characters: z
            .int()
            .meta({
              description:
                'Number of characters counted by DeepL for billing purposes. Only present if the show_billed_characters parameter is set to true.',
              examples: [42],
            })
            .exactOptional(),
          model_type_used: z
            .string()
            .meta({
              description:
                'Indicates the translation model used. Only present if model_type parameter is included in the request.',
              examples: ['quality_optimized'],
            })
            .exactOptional(),
          tag_handling_version: z
            .enum(['v2', 'v1'])
            .meta({
              description:
                "The version of the tag handling algorithm used for the translation. Only present when the `tag_handling` parameter (`xml` or `html`) is set. If you don't specify `tag_handling_version`, this shows the default that was applied.",
              examples: ['v2'],
            })
            .exactOptional(),
        }),
      )
      .min(1)
      .exactOptional(),
  }),
})

export const postV2DocumentHandler = defineHandler({
  form: z.object({
    source_lang: SourceLanguageSchema.exactOptional(),
    target_lang: TargetLanguageSchema,
    file: z
      .file()
      .meta({
        description:
          "The document file to be translated. The file name should be included in this part's content disposition. As an alternative, the filename parameter can be used. The following file types and extensions are supported:\n  * `docx` - Microsoft Word Document\n  * `pptx` - Microsoft PowerPoint Document\n  * `xlsx` - Microsoft Excel Document\n  * `xlsm` - Microsoft Excel Macro-Enabled Workbook\n  * `pdf` - Portable Document Format\n  * `htm / html` - HTML Document\n  * `txt` - Plain Text Document\n  * `xlf / xliff` - XLIFF Document (versions 1.2, 2.0, and 2.1)\n  * `srt` - SRT Document\n  * `vtt` - WebVTT Subtitle Document\n  * `idml` - Adobe InDesign Markup Language\n  * `xml` - XML Document\n  * `json` - JSON Document\n  * `yaml / yml` - YAML Document\n  * `properties` - Java Properties Document\n  * `strings` - iOS/macOS Strings Document\n  * `md / markdown` - Markdown Document\n  * `dita` - DITA topic (Darwin Information Typing Architecture)\n  * `mif` - Adobe FrameMaker Interchange Format\n  * `zip` - SCORM Package (e-learning content)\n  * `odt` - OpenDocument Text Document\n  * `rtf` - Rich Text Format Document\n  * `resx` - .NET Resource Document\n  * `jpeg` / `jpg` / `png` - Image",
      }),
    filename: z
      .string()
      .meta({
        description:
          "The name of the uploaded file. Can be used as an alternative to including the file name in the file part's content disposition.",
      })
      .exactOptional(),
    output_format: z
      .string()
      .meta({
        description:
          'File extension of desired format of translated file, for example: `docx`. If unspecified, by default the translated file will be in the same format as the input file.\n',
      })
      .exactOptional(),
    input_conversion_options: z
      .string()
      .meta({
        description:
          'Comma-separated list of `key:value` conversion options, prefixed with a version, that control how the input document is converted before translation. For example: `version:1,suppress-image-types:all`.\n\nSupported keys:\n\n  * `suppress-image-types` - Leaves the specified types of images embedded in the document untranslated. The value is a hyphen-separated list of image content types (for example `logo-photo` suppresses logos and photos), or `all` to suppress every embedded image. Recognized image content types: `logo`, `icon`, `decorative`, `barcode`, `formula`, `signature`, `handwriting`, `stamp`, `screenshot`, `diagram`, `chart`, `photo`, `illustration`, `comic`, `music`, `infographic`, `table`, `text`, `other`, `unknown`. Only `pptx` documents support this key.\n  * `json-placeholders` - Controls how brace-delimited placeholders in `json` string values are handled. `protect` (the default) keeps identifier-shaped placeholders such as `{stars}` or `{{userName}}` verbatim so they are not translated; `translate` translates them along with the surrounding text. ICU MessageFormat skeletons such as `{count, plural, one {# item} other {# items}}` are always protected, with only the branch text translated, in both modes. Multi-word groups such as `{see note}` are treated as translatable text in both modes.\n\nFor other file types this parameter is ignored. Unrecognized keys are ignored.',
        examples: ['version:1,suppress-image-types:all'],
      })
      .exactOptional(),
    formality: FormalitySchema.exactOptional(),
    glossary_id: z
      .string()
      .meta({
        description:
          'A unique ID assigned to a glossary. To check glossary support for a language pair, call `GET /v3/languages?resource=translate_document` and verify the `glossary` feature key is present on both the source and target language.\n\nRequires the `source_lang` parameter. The request returns a `400` if `source_lang` is omitted.\n\nCannot be used together with `glossary_ids`.',
        examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
      })
      .exactOptional(),
    glossary_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] })).max(5),
      )
      .meta({
        description:
          "Comma-separated list of up to 5 glossary IDs to use for the translation. Each glossary's matching terms are applied to the translated document. May also be sent as a repeated parameter.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nRequires the `source_lang` parameter. The request returns a `400` if `source_lang` is omitted.\n\nCannot be used together with `glossary_id`.",
      })
      .exactOptional(),
    style_id: z
      .string()
      .meta({
        description:
          'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.',
        examples: ['7ff9bfd6-cd85-4190-8503-d6215a321519'],
      })
      .exactOptional(),
    translation_memory_id: TranslationMemoryIdSchema.exactOptional(),
    translation_memory_threshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .default(75)
      .meta({
        description:
          'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
        examples: [75],
      })
      .exactOptional(),
    custom_instructions: z
      .string()
      .meta({
        description:
          'Specify a list of instructions to customize the translation behavior, as a JSON array of strings, for example `["Use a friendly, diplomatic tone"]`. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.\n\nRejected with `400` before the upload is accepted if the value is not a JSON array of strings or exceeds these limits.',
        examples: ['["Use a friendly, diplomatic tone"]'],
      })
      .exactOptional(),
    style_profile_id: z
      .uuid()
      .meta({
        description:
          "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied once the\ndocument's source language is known: the glossaries with a dictionary for the language pair, the\nstyle rule list for the target language, and the translation memories whose source language matches\nthe document. A component that does not fit the language pair is left out; this is not an error.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`.\nA style profile that does not exist or that your account cannot access is not rejected at upload:\nthe document status reports an error with the message `Style profile not found.`.",
        examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'],
      })
      .exactOptional(),
    enable_watermark: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'When `true`, adds a "Translated by DeepL" watermark to the translated document.\n\nOnly supported for `docx` and `pdf` output. For all other output formats the parameter is ignored and the document is returned without a watermark.',
      })
      .exactOptional(),
    enable_quality_evaluation: z
      .stringbool()
      .default(false)
      .meta({
        description:
          '(beta) When `true`, DeepL also evaluates the finished translation and returns a `quality_evaluation_job_id`. Poll [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll) with it for a per-segment report of translation issues. The translation itself is unaffected.\n\n**Important:** Available to select customers; contact your customer success manager to enable it. Supported for `docx`, `pptx`, `pdf`, `srt`, `idml`, `xml`, `dita`, `mif`, and XLIFF 2.1 uploads, and for the [supported language pairs](/api-reference/quality-evaluations/poll#supported-language-pairs) only.\n\nRejected before the upload is accepted: `403` if quality evaluation is not enabled for the account, `400` for an ineligible file type, an unsupported language pair, or a value other than `true` or `false`.',
      })
      .exactOptional(),
    enable_beta_languages: z
      .stringbool()
      .default(false)
      .meta({
        description: 'This parameter is maintained for backward compatibility and has no effect.',
        deprecated: true,
      })
      .exactOptional(),
  }),
  response: z.object({
    document_id: z
      .string()
      .meta({
        description:
          'A unique ID assigned to the uploaded document and the translation process. Must be used when referring to this particular document in subsequent API requests.',
        examples: ['04DE5AD98A02647D83285A36021911C6'],
      })
      .exactOptional(),
    document_key: z
      .string()
      .meta({
        description:
          'A unique key that is used to encrypt the uploaded document as well as the resulting translation on the server side. Must be provided with every subsequent API request regarding this particular document.',
        examples: ['0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A'],
      })
      .exactOptional(),
    quality_evaluation_job_id: z
      .string()
      .meta({
        description:
          '(beta) A unique ID assigned to the quality evaluation. Returned only when the request set `enable_quality_evaluation=true`. Use it to retrieve the report from [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll).',
        examples: ['04DE5AD98A02647D83285A36021911C6'],
      })
      .exactOptional(),
  }),
})

export const postV2DocumentDocumentIdHandler = defineHandler({
  param: z.object({ document_id: z.string() }),
  form: DocumentKeySchema,
  json: DocumentKeySchema,
  response: z.object({
    document_id: z
      .string()
      .meta({
        description:
          'A unique ID assigned to the uploaded document and the requested translation process. The same ID that was used when requesting the translation status.',
        examples: ['04DE5AD98A02647D83285A36021911C6'],
      }),
    status: z
      .enum(['queued', 'translating', 'done', 'error'])
      .meta({
        description:
          'A short description of the state the document translation process is currently in. Possible values are:\n * `queued` - the translation job is waiting in line to be processed\n * `translating` - the translation is currently ongoing\n * `done` - the translation is done and the translated document is ready for download\n * `error` - an irrecoverable error occurred while translating the document',
        examples: ['done'],
      }),
    seconds_remaining: z
      .int()
      .meta({
        description:
          'Estimated number of seconds until the translation is done.\nThis parameter is only included while `status` is `"translating"`.',
      })
      .exactOptional(),
    billed_characters: z
      .int()
      .meta({
        description:
          'The number of characters billed to your account. The characters will only be billed after a successful download request.',
        examples: [1337],
      })
      .exactOptional(),
    error_message: z
      .string()
      .meta({
        description:
          'A short description of the error, if available.\nNote that the content is subject to change.\nThis parameter may be included if an error occurred during translation.',
        examples: ['Only available if document status is error'],
      })
      .exactOptional(),
  }),
})

export const postV2DocumentDocumentIdResultHandler = defineHandler({
  param: z.object({ document_id: z.string() }),
  form: DocumentKeySchema,
  json: DocumentKeySchema,
})

export const getV2GlossaryLanguagePairsHandler = defineHandler({
  response: z.object({
    supported_languages: z
      .array(
        z.object({
          source_lang: z
            .string()
            .meta({
              description: 'The language in which the source texts in the glossary are specified.',
              examples: ['en'],
            }),
          target_lang: z
            .string()
            .meta({
              description: 'The language in which the target texts in the glossary are specified.',
              examples: ['de'],
            }),
        }),
      )
      .meta({ description: 'The list of supported languages' })
      .exactOptional(),
  }),
})

export const getV2GlossariesHandler = defineHandler({
  response: z.object({ glossaries: z.array(MonolingualGlossarySchema).exactOptional() }),
})

export const postV2GlossariesHandler = defineHandler({
  form: CreateGlossaryParametersSchema,
  json: CreateGlossaryParametersSchema,
  response: MonolingualGlossarySchema,
})

export const getV2GlossariesGlossaryIdHandler = defineHandler({
  param: z.object({ glossary_id: z.string() }),
  response: MonolingualGlossarySchema,
})

export const deleteV2GlossariesGlossaryIdHandler = defineHandler({
  param: z.object({ glossary_id: z.string() }),
})

export const getV2GlossariesGlossaryIdEntriesHandler = defineHandler({
  param: z.object({ glossary_id: z.string() }),
  header: z.object({ accept: z.string().default('text/tab-separated-values').exactOptional() }),
})

export const postV2WriteRephraseHandler = defineHandler({
  form: z.object({
    text: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: ['this is a example sentence to imprve'] })),
      )
      .meta({
        description:
          'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
      }),
    target_lang: TargetLanguageWriteSchema.exactOptional(),
    writing_style: WritingStyleSchema.exactOptional(),
    tone: WritingToneSchema.exactOptional(),
  }),
  json: z.object({
    text: z
      .array(z.string().meta({ examples: ['this is a example sentence to imprve'] }))
      .meta({
        description:
          'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
      }),
    target_lang: TargetLanguageWriteSchema.exactOptional(),
    writing_style: WritingStyleSchema.exactOptional(),
    tone: WritingToneSchema.exactOptional(),
  }),
  response: z.object({
    improvements: z
      .array(
        z.object({
          detected_source_language: z
            .string()
            .meta({ description: 'The language detected in the source text.', examples: ['en'] })
            .exactOptional(),
          target_language: z
            .string()
            .meta({
              description: 'The target language specified by the request.',
              examples: ['en-US'],
            })
            .exactOptional(),
          text: z
            .string()
            .meta({
              description: 'The improved text.',
              examples: ['This is a sample sentence to improve.'],
            })
            .exactOptional(),
        }),
      )
      .min(1)
      .exactOptional(),
  }),
})

export const postV2WriteCorrectHandler = defineHandler({
  form: z.object({
    text: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: ['this is a example sentence to imprve'] })),
      )
      .meta({
        description:
          'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
      }),
    target_lang: TargetLanguageWriteSchema.exactOptional(),
  }),
  json: z.object({
    text: z
      .array(z.string().meta({ examples: ['this is a example sentence to imprve'] }))
      .meta({
        description:
          'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
      }),
    target_lang: TargetLanguageWriteSchema.exactOptional(),
  }),
  response: z.object({
    improvements: z
      .array(
        z.object({
          detected_source_language: z
            .string()
            .meta({ description: 'The language detected in the source text.', examples: ['en'] })
            .exactOptional(),
          target_language: z
            .string()
            .meta({
              description: 'The target language specified by the request.',
              examples: ['en-US'],
            })
            .exactOptional(),
          text: z
            .string()
            .meta({
              description: 'The corrected text.',
              examples: ['This is a sample sentence to improve.'],
            })
            .exactOptional(),
        }),
      )
      .min(1)
      .exactOptional(),
  }),
})

export const getV2UsageHandler = defineHandler({ response: UsageResponseSchema })

export const getV2LanguagesHandler = defineHandler({
  query: z.object({ type: z.enum(['source', 'target']).default('source').exactOptional() }),
  response: z.array(
    z.object({
      language: z
        .string()
        .meta({ description: 'The language code of the given language.', examples: ['DE'] }),
      name: z
        .string()
        .meta({ description: 'Name of the language in English.', examples: ['German'] }),
      supports_formality: z
        .boolean()
        .meta({
          description: 'Denotes formality support in case of a target language listing.',
          examples: [true],
        })
        .exactOptional(),
    }),
  ),
})

export const getV3GlossariesHandler = defineHandler({
  response: z.object({ glossaries: z.array(MultilingualGlossarySchema).exactOptional() }),
})

export const postV3GlossariesHandler = defineHandler({
  form: z.object({
    name: z
      .string()
      .meta({ description: 'Name to be associated with the glossary.', examples: ['My Glossary'] }),
    dictionaries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              source_lang: GlossarySourceLanguageSchema.exactOptional(),
              target_lang: MultilingualGlossaryTargetLanguageSchema.exactOptional(),
              entries: GlossaryEntriesSchema.exactOptional(),
              entries_format: GlossaryEntriesFormatSchema.exactOptional(),
              entry_count: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'The number of entries in the glossary.' })
                .meta({ readOnly: true })
                .exactOptional(),
            })
            .meta({
              description:
                'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
            }),
        ),
      )
      .meta({ description: 'Dictionaries to populate the glossary with.' }),
  }),
  json: CreateMultilingualGlossaryParametersSchema,
  response: MultilingualGlossarySchema,
})

export const getV3GlossariesGlossaryIdHandler = defineHandler({
  param: z.object({ glossary_id: z.string() }),
  response: MultilingualGlossarySchema,
})

export const deleteV3GlossariesGlossaryIdHandler = defineHandler({
  param: z.object({ glossary_id: z.string() }),
})

export const patchV3GlossariesGlossaryIdHandler = defineHandler({
  param: z.object({ glossary_id: z.string() }),
  form: z.object({
    name: GlossaryIdSchema.exactOptional(),
    dictionaries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              source_lang: GlossarySourceLanguageSchema.exactOptional(),
              target_lang: MultilingualGlossaryTargetLanguageSchema.exactOptional(),
              entries: GlossaryEntriesSchema.exactOptional(),
              entries_format: GlossaryEntriesFormatSchema.exactOptional(),
              entry_count: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'The number of entries in the glossary.' })
                .meta({ readOnly: true })
                .exactOptional(),
            })
            .meta({
              description:
                'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
            }),
        ),
      )
      .meta({
        description:
          'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
      })
      .exactOptional(),
  }),
  json: PatchMultilingualGlossaryParametersSchema,
  response: MultilingualGlossarySchema,
})

export const getV3GlossariesGlossaryIdEntriesHandler = defineHandler({
  param: z.object({ glossary_id: z.string() }),
  query: z.object({
    source_lang: GlossarySourceLanguageSchema,
    target_lang: MultilingualGlossaryTargetLanguageSchema,
  }),
  response: z.object({
    dictionaries: z
      .array(MultilingualGlossaryEntriesSchema)
      .meta({
        description:
          'The dictionaries of the glossary, each with its entries in the requested format.',
      })
      .exactOptional(),
  }),
})

export const putV3GlossariesGlossaryIdDictionariesHandler = defineHandler({
  param: z.object({ glossary_id: z.string() }),
  json: MultilingualGlossaryEntriesSchema,
  response: MultilingualGlossaryEntriesInformationSchema,
})

export const deleteV3GlossariesGlossaryIdDictionariesHandler = defineHandler({
  param: z.object({ glossary_id: z.string() }),
  query: z.object({
    source_lang: GlossarySourceLanguageSchema,
    target_lang: MultilingualGlossaryTargetLanguageSchema,
  }),
})

export const getV3SpokenTermsHandler = defineHandler({
  response: z.object({ spoken_terms: z.array(SpokenTermsSchema).exactOptional() }),
})

export const postV3SpokenTermsHandler = defineHandler({
  form: z.object({
    name: z
      .string()
      .max(1024)
      .meta({
        description: 'Name for the Spoken Terms collection.',
        examples: ['Technical Terms'],
      }),
    term_lists: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SpokenTermsListInputSchema),
      )
      .meta({ description: 'Array of term lists, one per language.' }),
  }),
  json: CreateSpokenTermsParametersSchema,
  response: SpokenTermsSchema,
})

export const getV3SpokenTermsSpokenTermsIdHandler = defineHandler({
  param: z.object({ spoken_terms_id: z.string() }),
  response: SpokenTermsSchema,
})

export const deleteV3SpokenTermsSpokenTermsIdHandler = defineHandler({
  param: z.object({ spoken_terms_id: z.string() }),
})

export const patchV3SpokenTermsSpokenTermsIdHandler = defineHandler({
  param: z.object({ spoken_terms_id: z.string() }),
  form: z.object({
    name: z
      .string()
      .max(1024)
      .meta({
        description: 'New name for the Spoken Terms collection.',
        examples: ['Updated Technical Terms'],
      })
      .exactOptional(),
    term_lists: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SpokenTermsListInputSchema),
      )
      .meta({ description: 'Term lists to merge with existing lists.' })
      .exactOptional(),
  }),
  json: PatchSpokenTermsParametersSchema,
  response: SpokenTermsSchema,
})

export const getV3SpokenTermsSpokenTermsIdEntriesHandler = defineHandler({
  param: z.object({ spoken_terms_id: z.string() }),
  query: z.object({ lang: z.string().meta({ examples: ['en'] }) }),
  response: SpokenTermsEntriesSchema,
})

export const putV3SpokenTermsSpokenTermsIdTermListsHandler = defineHandler({
  param: z.object({ spoken_terms_id: z.string() }),
  form: PutSpokenTermsListParametersSchema,
  json: PutSpokenTermsListParametersSchema,
  response: SpokenTermsListSchema,
})

export const deleteV3SpokenTermsSpokenTermsIdTermListsHandler = defineHandler({
  param: z.object({ spoken_terms_id: z.string() }),
  query: z.object({ lang: z.string().meta({ examples: ['en'] }) }),
})

export const getV3LanguagesResourcesHandler = defineHandler({
  response: z.array(
    z.object({
      name: z
        .enum([
          'translate_text',
          'translate_document',
          'glossary',
          'voice',
          'write',
          'style_rules',
          'translation_memory',
        ])
        .meta({ description: 'The resource identifier.', examples: ['translate_text'] }),
      features: z
        .array(
          z.object({
            name: z
              .enum([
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
              ])
              .meta({
                description:
                  'The feature identifier, corresponding to keys in the `features` object returned by `GET /v3/languages`.',
              }),
            needs_source_support: z
              .boolean()
              .meta({
                description:
                  'If `true`, the source language must support this feature for it to be available. Defaults to `false` if absent.',
              })
              .exactOptional(),
            needs_target_support: z
              .boolean()
              .meta({
                description:
                  'If `true`, the target language must support this feature for it to be available. Defaults to `false` if absent.',
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Features supported by this resource. Each feature indicates which languages\nmust support it for the feature to be available — source, target, or both.',
        }),
    }),
  ),
})

export const getV3LanguagesHandler = defineHandler({
  query: z.object({
    resource: z.enum([
      'translate_text',
      'translate_document',
      'glossary',
      'voice',
      'write',
      'style_rules',
      'translation_memory',
    ]),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['beta', 'external'])),
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      lang: z.string().meta({ description: 'The language code (BCP 47).', examples: ['de'] }),
      name: z
        .string()
        .meta({ description: 'Name of the language in English.', examples: ['German'] }),
      usable_as_source: z
        .boolean()
        .meta({
          description:
            'Whether this language can be used as a source language with the specified resource.',
        }),
      usable_as_target: z
        .boolean()
        .meta({
          description:
            'Whether this language can be used as a target language with the specified resource.',
        }),
      status: z
        .enum(['stable', 'beta', 'early_access'])
        .meta({ description: 'Availability status of this language.', examples: ['stable'] }),
      features: z
        .record(
          z.string(),
          z.object({
            status: z
              .enum(['stable', 'beta', 'early_access'])
              .meta({ description: 'Availability status of this feature for this language.' }),
          }),
        )
        .meta({
          description:
            'Features supported for this language with the specified resource. Always present;\nempty object if no optional features are supported. Each key is a feature name;\nthe value is an object with at least a `status` field. Consult `GET /v3/languages/resources`\nto determine whether a feature must be present on the source language, target language,\nor both for a given resource.',
          examples: [
            {
              formality: { status: 'stable' },
              tag_handling: { status: 'stable' },
              glossary: { status: 'stable' },
            },
          ],
        }),
    }),
  ),
})

export const getV3TranslationMemoriesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
  }),
  response: z.object({
    translation_memories: z.array(TranslationMemorySchema).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'The total number of translation memories available.', examples: [2] })
      .exactOptional(),
  }),
})

export const postV3TranslationMemoriesImportHandler = defineHandler({
  json: z.object({
    source_file: z.object({
      file_name: z
        .string()
        .max(100)
        .meta({
          description:
            'The name of the TMX file you intend to upload, including its extension. At most 100\ncharacters.',
          examples: ['legal.tmx'],
        }),
      content_type: z
        .string()
        .max(127)
        .default('application/xml')
        .meta({
          description:
            'The MIME type of the file. Defaults to `application/xml`, which is correct for TMX.\nTMX is currently the only supported import format. At most 127 characters.',
          examples: ['application/xml'],
        })
        .exactOptional(),
      content_length: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n))
        .meta({
          description:
            'The size of the file in bytes. Must be greater than 0 and at most 1 GB. An oversize\nvalue is rejected with `400 Bad Request`.',
          examples: [1024],
        }),
    }),
    parameters: z
      .object({
        display_name: z
          .string()
          .meta({
            description:
              'The name to give the new translation memory. If you omit this, the translation memory\nis created without a name.',
            examples: ['Legal'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    job_id: z
      .uuid()
      .meta({
        description: "The identifier of the import job. Use it to poll the job's status.",
        examples: ['0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40'],
      }),
    upload_url: z
      .url()
      .meta({
        description:
          'A signed URL to `PUT` the TMX file to. Do not send your `Authorization` header with the\nupload request.',
        examples: ['https://assets.deepl.com/upload/0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40'],
      }),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time the `upload_url` stops accepting uploads, in the ISO 8601-1:2019 format. After\nthis time, create a new import job.',
        examples: ['2026-08-06T15:34:25.223Z'],
      }),
  }),
})

export const getV3TranslationMemoriesJobsJobIdHandler = defineHandler({
  param: z.object({ job_id: z.uuid() }),
  response: TranslationMemoryJobSchema,
})

export const getV3TranslationMemoriesTranslationMemoryIdHandler = defineHandler({
  param: z.object({ translation_memory_id: TranslationMemoryIdSchema }),
  response: TranslationMemorySchema,
})

export const deleteV3TranslationMemoriesTranslationMemoryIdHandler = defineHandler({
  param: z.object({ translation_memory_id: TranslationMemoryIdSchema }),
})

export const getV3TranslationMemoriesTranslationMemoryIdSegmentsHandler = defineHandler({
  param: z.object({ translation_memory_id: TranslationMemoryIdSchema }),
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(50)
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    filter_text: z.string().min(2).exactOptional(),
    filter_case_sensitive: z.stringbool().default(false).exactOptional(),
  }),
  response: z.object({
    segments: z
      .array(TranslationMemorySegmentSchema)
      .meta({ description: 'The segments on this page.' }),
    segment_count: z
      .int()
      .meta({
        description:
          'The total number of segments in the translation memory. This is not reduced by\n`filter_text`, so a filtered request still reports the full count. Do not use it to\npredict how many results a filtered query returns.',
        examples: [3542],
      }),
    next_page_cursor: z
      .string()
      .meta({
        description:
          'The cursor to pass as `page_cursor` to retrieve the next page. Absent on the last page.',
        examples: ['eyJvZmZzZXQiOjUwfQ'],
      })
      .exactOptional(),
  }),
})

export const postV3TranslationMemoriesTranslationMemoryIdExportHandler = defineHandler({
  param: z.object({ translation_memory_id: TranslationMemoryIdSchema }),
  response: CreateTranslationMemoryExportSchema,
})

export const getV3StyleProfilesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
  }),
  response: z.object({
    style_profiles: z.array(StyleProfileSchema).exactOptional(),
    total_count: z
      .int()
      .meta({
        description: 'The total number of style profiles available to the account.',
        examples: [2],
      })
      .exactOptional(),
  }),
})

export const postV3StyleProfilesHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .meta({
        description:
          'Name for the style profile. At most 255 characters. An empty name is rejected with\n`400 Bad Request`.',
        examples: ['Legal, German'],
      }),
    description: z
      .string()
      .meta({
        description:
          'Free-text description of the style profile. At most 1000 characters. Omit it to create\nthe style profile without a description.',
        examples: ['Contract wording for the German market.'],
      })
      .exactOptional(),
    industry: z
      .string()
      .meta({
        description:
          'The industry the style profile is written for. At most 255 characters. Omit it to create\nthe style profile without an industry.',
        examples: ['Legal'],
      })
      .exactOptional(),
    glossary_ids: z
      .array(z.uuid())
      .meta({
        description:
          'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Defaults to an empty list.',
        examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
      })
      .exactOptional(),
    style_rule_ids: z
      .array(z.uuid())
      .meta({
        description:
          'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Defaults to an empty list.',
        examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
      })
      .exactOptional(),
    translation_memory_ids: z
      .array(z.uuid())
      .meta({
        description:
          'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Defaults to an empty list.',
        examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
      })
      .exactOptional(),
    glossary_priority_order_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.\nDefaults to `false`.',
        examples: [true],
      })
      .exactOptional(),
  }),
  response: StyleProfileSchema,
})

export const getV3StyleProfilesStyleProfileIdHandler = defineHandler({
  param: z.object({ style_profile_id: StyleProfileIdSchema }),
  response: StyleProfileSchema,
})

export const deleteV3StyleProfilesStyleProfileIdHandler = defineHandler({
  param: z.object({ style_profile_id: StyleProfileIdSchema }),
})

export const patchV3StyleProfilesStyleProfileIdHandler = defineHandler({
  param: z.object({ style_profile_id: StyleProfileIdSchema }),
  json: z.object({
    name: z
      .string()
      .meta({
        description:
          'A new name for the style profile. At most 255 characters. An empty string is rejected\nwith `400 Bad Request`.',
        examples: ['Legal, German (2026)'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A new description for the style profile. At most 1000 characters. Send an empty string\nto clear it.',
        examples: ['Contract wording for the German market, 2026 revision.'],
      })
      .exactOptional(),
    industry: z
      .string()
      .meta({
        description:
          'A new industry for the style profile. At most 255 characters. Send an empty string to\nclear it.',
        examples: ['Legal'],
      })
      .exactOptional(),
    glossary_ids: z
      .array(z.uuid())
      .meta({
        description:
          'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Replaces the linked glossaries in full. Send an\nempty list to unlink all of them.',
        examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
      })
      .exactOptional(),
    style_rule_ids: z
      .array(z.uuid())
      .meta({
        description:
          'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Replaces the linked style rule lists in full. Send an empty list to unlink\nall of them.',
        examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
      })
      .exactOptional(),
    translation_memory_ids: z
      .array(z.uuid())
      .meta({
        description:
          'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Replaces the linked translation memories in full. Send an empty list to\nunlink all of them.',
        examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
      })
      .exactOptional(),
    glossary_priority_order_enabled: z
      .boolean()
      .meta({
        description:
          'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.',
        examples: [true],
      })
      .exactOptional(),
  }),
  response: StyleProfileSchema,
})

export const getV3StyleRulesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(25),
      )
      .default(10)
      .exactOptional(),
    detailed: z.stringbool().default(false).exactOptional(),
  }),
  response: z.object({ style_rules: z.array(StyleRuleListSchema).exactOptional() }),
})

export const postV3StyleRulesHandler = defineHandler({
  json: z.object({
    name: StyleRuleNameSchema,
    language: StyleRuleLanguageSchema,
    configured_rules: ConfiguredRulesSchema.exactOptional(),
    custom_instructions: z
      .array(
        z.object({
          label: z.string().meta({ description: 'Label for the custom instruction' }),
          prompt: z.string().max(300).meta({ description: 'Instruction text' }),
          source_language: z
            .string()
            .meta({ description: 'Optional source language code' })
            .exactOptional(),
        }),
      )
      .max(200)
      .meta({ description: 'Array of custom instruction objects' })
      .exactOptional(),
  }),
  response: StyleRuleListSchema,
})

export const getV3StyleRulesStyleIdHandler = defineHandler({
  param: z.object({ style_id: z.string() }),
  response: StyleRuleListSchema,
})

export const deleteV3StyleRulesStyleIdHandler = defineHandler({
  param: z.object({ style_id: z.string() }),
})

export const patchV3StyleRulesStyleIdHandler = defineHandler({
  param: z.object({ style_id: z.string() }),
  json: z.object({ name: StyleRuleNameSchema.exactOptional() }),
  response: StyleRuleListSchema,
})

export const putV3StyleRulesStyleIdConfiguredRulesHandler = defineHandler({
  param: z.object({ style_id: z.string() }),
  json: ConfiguredRulesSchema,
  response: StyleRuleListSchema,
})

export const postV3StyleRulesStyleIdCustomInstructionsHandler = defineHandler({
  param: z.object({ style_id: z.string() }),
  json: z.object({
    label: z.string().max(100).meta({ description: 'Label for the custom instruction' }),
    prompt: z.string().max(300).meta({ description: 'Instruction text' }),
    source_language: z
      .string()
      .meta({ description: 'Optional source language code' })
      .exactOptional(),
  }),
  response: CustomInstructionSchema,
})

export const getV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler = defineHandler({
  param: z.object({ style_id: z.string(), instruction_id: z.string() }),
  response: CustomInstructionSchema,
})

export const putV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler = defineHandler({
  param: z.object({ style_id: z.string(), instruction_id: z.string() }),
  json: z.object({
    label: z.string().max(100).meta({ description: 'Updated label for the custom instruction' }),
    prompt: z.string().max(300).meta({ description: 'Updated instruction text' }),
    source_language: z
      .string()
      .meta({ description: 'Optional source language code' })
      .exactOptional(),
  }),
  response: CustomInstructionSchema,
})

export const deleteV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler = defineHandler({
  param: z.object({ style_id: z.string(), instruction_id: z.string() }),
})

export const getV3VoiceRealtimeHandler = defineHandler({
  query: z.object({ token: z.string() }),
  response: VoiceStreamingResponseSchema,
})

export const postV3VoiceRealtimeHandler = defineHandler({
  header: z.object({ 'x-deepl-reporting-tag': z.string().max(100).exactOptional() }),
  json: z.object({
    message_format: VoiceMessageFormatSchema.exactOptional(),
    source_media_content_type: VoiceSourceMediaContentTypeSchema,
    source_language: VoiceSourceLanguageSchema.exactOptional(),
    source_language_mode: VoiceSourceLanguageModeSchema.exactOptional(),
    target_languages: VoiceTargetLanguagesSchema.exactOptional(),
    target_media_languages: VoiceTargetMediaLanguagesSchema.exactOptional(),
    target_media_content_type: VoiceTargetMediaContentTypeSchema.exactOptional(),
    target_media_voice: VoiceTargetMediaVoiceSchema.exactOptional(),
    spoken_terms_id: SpokenTermsIdSchema.exactOptional(),
    glossary_id: z
      .string()
      .meta({
        description:
          'Specify the glossary to use for the target transcripts (translations). For new integrations we\nrecommend the more general `glossary_ids`.\n\nCannot be used together with `glossary_ids`.',
        examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
      })
      .exactOptional(),
    glossary_ids: z
      .array(z.string().meta({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }))
      .meta({
        description:
          "Specify the glossaries to use for the target transcripts (translations), as an array of\nglossary IDs ordered by priority (highest first). Each glossary's matching terms are applied to\nthe translation; where entries conflict, the higher-priority glossary wins. Unknown glossary IDs\nare ignored.\n\nIn realtime Voice, glossary terms are matched against the streaming source transcription,\nwhich affects how and when terms are applied. See\n[Glossaries in realtime Voice](/docs/voice/overview#glossaries-in-realtime-voice).\n\nCannot be used together with `glossary_id`. Requests that exceed the\n[session limit](/docs/voice/voice-api-requirements#session-limits), contain duplicates, or\ncombine `glossary_ids` with `glossary_id` are rejected with a `400 Bad Request` before a\nsession is created.",
      })
      .exactOptional(),
    formality: VoiceFormalitySchema.exactOptional(),
  }),
  response: VoiceStreamingResponseSchema,
})

export const postV1JobsVoiceTranslateHandler = defineHandler({
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('signed_url')),
      )
      .exactOptional(),
  }),
  json: VoiceTranslateCreateJobRequestSchema,
  response: VoiceTranslateCreateJobResponseSchema,
})

export const getV1JobsVoiceTranslateJobIdHandler = defineHandler({
  param: z.object({
    job_id: z.uuid().meta({ examples: ['a74d88fb-ed2a-4943-a664-a4512398b994'] }),
  }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('signed_url')),
      )
      .exactOptional(),
  }),
  response: VoiceTranslateJobStatusResponseSchema,
})

export const getV1QualityEvaluationsJobIdHandler = defineHandler({
  param: z.object({ job_id: z.string().meta({ examples: ['04DE5AD98A02647D83285A36021911C6'] }) }),
  response: z.union([
    z.xor([QualityEvaluationDoneSchema, QualityEvaluationFailedSchema]),
    QualityEvaluationProcessingSchema,
  ]),
})
