import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApiKeyIdSchema = v.pipe(
  v.string(),
  v.description('API key ID. Consists of two valid GUIDs separated by a colon.'),
  v.metadata({
    examples: ['ca7d5694-96eb-4263-a9a4-7f7e4211529e:20c2abcf-4c3c-4cd6-8ae8-8bd2a7d4da38'],
  }),
)

export type ApiKeyId = v.InferOutput<typeof ApiKeyIdSchema>

export const ApiKeyLabelSchema = v.pipe(
  v.string(),
  v.description('API key label. The default value is `DeepL API Key`.'),
  v.metadata({ examples: ['developer key prod'] }),
)

export type ApiKeyLabel = v.InferOutput<typeof ApiKeyLabelSchema>

export const ApiKeyUsageCharactersSchema = v.pipe(
  v.number(),
  v.description(
    'Restricts the number of total characters (across text translation, document translation, and text improvement) that can be consumed by an API key in a one-month usage period.\n\nSetting the limit to `0` means the API key will not be able to consume characters.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
  ),
  v.metadata({ examples: [5000] }),
)

export type ApiKeyUsageCharacters = v.InferOutput<typeof ApiKeyUsageCharactersSchema>

export const ApiKeyUsageSpeechToTextMillisecondsSchema = v.pipe(
  v.number(),
  v.description(
    'Restricts the number of milliseconds of speech-to-text that can be consumed by an API key in a one-month usage period.\nSetting the limit to `0` means the API key will not be able to consume speech-to-text milliseconds.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
  ),
  v.metadata({ examples: [3600000] }),
)

export type ApiKeyUsageSpeechToTextMilliseconds = v.InferOutput<
  typeof ApiKeyUsageSpeechToTextMillisecondsSchema
>

export const ApiKeyUsageSpeechToSpeechMillisecondsSchema = v.pipe(
  v.number(),
  v.description(
    'Restricts the number of milliseconds of speech-to-speech that can be consumed by an API key in a one-month usage period.\nSetting the limit to `0` means the API key will not be able to consume speech-to-speech milliseconds.\nSetting the limit to `null` disables the limit, effectively allowing unlimited usage.\n',
  ),
  v.metadata({ examples: [3600000] }),
)

export type ApiKeyUsageSpeechToSpeechMilliseconds = v.InferOutput<
  typeof ApiKeyUsageSpeechToSpeechMillisecondsSchema
>

export const ApiKeySchema = v.pipe(
  v.partial(
    v.object({
      key_id: ApiKeyIdSchema,
      label: ApiKeyLabelSchema,
      creation_time: v.pipe(
        v.string(),
        v.description('Timestamp when the key was created (ISO 8601 format)'),
        v.metadata({ examples: ['2025-07-08T08:15:29.362Z'] }),
      ),
      deactivated_time: v.pipe(
        v.string(),
        v.description(
          'Timestamp when the key was deactivated (ISO 8601 format). The default value is `null`.',
        ),
        v.metadata({ examples: ['2025-07-09T08:15:29.362Z'] }),
      ),
      is_deactivated: v.pipe(
        v.boolean(),
        v.description(
          'Flag indicating whether the API key is deactivated. The default value is `false`.',
        ),
        v.metadata({ examples: [true] }),
      ),
      usage_limits: v.pipe(
        v.partial(
          v.object({
            characters: ApiKeyUsageCharactersSchema,
            speech_to_text_milliseconds: ApiKeyUsageSpeechToTextMillisecondsSchema,
            speech_to_speech_milliseconds: ApiKeyUsageSpeechToSpeechMillisecondsSchema,
          }),
        ),
        v.description('Usage limits for the API key.'),
      ),
    }),
  ),
  v.description('The API key.'),
)

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const ConfiguredRulesSchema = v.pipe(
  v.partial(
    v.object({
      dates_and_times: v.partial(
        v.object({
          calendar_era: v.pipe(
            v.picklist(['use_bc_and_ad', 'use_bce_and_ce']),
            v.description('Formatting options for Calendar Era'),
          ),
          centuries: v.pipe(
            v.picklist(['spell_out', 'use_arabic_numerals', 'use_numerals', 'use_roman_numerals']),
            v.description('Formatting options for Centuries'),
          ),
          date_format: v.pipe(
            v.picklist([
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
            ]),
            v.description('Formatting options for Date Format'),
          ),
          dates_in_numerical_form: v.pipe(
            v.picklist([
              'use_dd_hyphen_mm_hyphen_yyyy',
              'use_dd_period_mm_period_yyyy',
              'use_dd_slash_mm_slash_yyyy',
            ]),
            v.description('Formatting options for Dates In Numerical Form'),
          ),
          decades: v.pipe(
            v.picklist([
              'spell_out',
              'use_apostrophe_yy',
              'use_yy_for_20th_century_but_yyyy_for_other_centuries',
              'use_yy_without_apostrophe',
              'use_yyyy',
            ]),
            v.description('Formatting options for Decades'),
          ),
          hours_minutes_seconds_separator: v.pipe(
            v.picklist(['use_colon', 'use_period']),
            v.description('Formatting options for Hours Minutes Seconds Separator'),
          ),
          hours_minutes_separator: v.pipe(
            v.picklist([
              'use_colon_without_spaces',
              'use_letter_h_with_regular_space_on_either_side',
              'use_letter_h_without_spaces',
            ]),
            v.description('Formatting options for Hours Minutes Separator'),
          ),
          midnight_in_numerals: v.pipe(
            v.picklist(['use_00_00', 'use_24_00']),
            v.description('Formatting options for Midnight In Numerals'),
          ),
          single_digit_days_and_months: v.pipe(
            v.picklist(['do_not_use_leading_zero', 'use_leading_zero']),
            v.description('Formatting options for Single Digit Days And Months'),
          ),
          single_digit_hours: v.pipe(
            v.picklist(['do_not_use_leading_zero', 'use_leading_zero']),
            v.description('Formatting options for Single Digit Hours'),
          ),
          time_format: v.pipe(
            v.picklist([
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
            ]),
            v.description('Formatting options for Time Format'),
          ),
          writing_dates: v.pipe(
            v.picklist(['use_dd_space_spelled_out_month_space_yyyy', 'use_numerals']),
            v.description('Formatting options for Writing Dates'),
          ),
          years: v.pipe(
            v.picklist([
              'use_apostrophe_yy',
              'use_common_era',
              'use_japanese_imperial_era',
              'use_yyyy',
            ]),
            v.description('Formatting options for Years'),
          ),
        }),
      ),
      formatting: v.partial(
        v.object({
          email_address_format: v.pipe(
            v.picklist([
              'place_domain_in_parentheses',
              'replace_at_symbol_with_english_word_at_in_brackets_and_replace_periods_with_english_word_dot_in_brackets',
              'replace_at_symbol_with_english_word_at_in_brackets_with_space_on_either_side',
              'replace_at_symbol_with_english_word_at_in_parentheses_with_space_on_either_side',
              'replace_at_symbol_with_english_word_at_with_space_on_either_side',
              'use_standard_format',
            ]),
            v.description('Formatting options for Email Address Format'),
          ),
          phone_number_country_code_format: v.pipe(
            v.picklist(['use_00_before_country_code', 'use_plus_sign_before_country_code']),
            v.description('Formatting options for Phone Number Country Code Format'),
          ),
          phone_number_format: v.pipe(
            v.picklist([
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
            ]),
            v.description('Formatting options for Phone Number Format'),
          ),
          space_between_arabic_numerals_and_unit: v.pipe(
            v.literal('do_not_use'),
            v.description('Formatting options for Space Between Arabic Numerals And Unit'),
          ),
          space_between_chinese_and_english: v.pipe(
            v.literal('do_not_use'),
            v.description('Formatting options for Space Between Chinese And English'),
          ),
          space_between_chinese_characters_and_arabic_numerals: v.pipe(
            v.literal('do_not_use'),
            v.description(
              'Formatting options for Space Between Chinese Characters And Arabic Numerals',
            ),
          ),
        }),
      ),
      numbers: v.partial(
        v.object({
          approximate_numbers: v.pipe(
            v.literal('use_kanji_numbers'),
            v.description('Formatting options for Approximate Numbers'),
          ),
          currency_format: v.pipe(
            v.picklist([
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
            ]),
            v.description('Formatting options for Currency Format'),
          ),
          decimal_numbers_less_than_one: v.pipe(
            v.literal('always_use_0_before_decimal_separator'),
            v.description('Formatting options for Decimal Numbers Less Than One'),
          ),
          decimal_separator: v.pipe(
            v.picklist([
              'use_comma_and_do_not_use_thousands_separator',
              'use_comma_as_decimal_separator',
              'use_comma_do_not_use_thousands_separator_and_use_period_only_for_radio_stations',
              'use_period_and_do_not_use_thousands_separator',
              'use_period_as_decimal_separator',
            ]),
            v.description('Formatting options for Decimal Separator'),
          ),
          dimensions_separator: v.pipe(
            v.picklist([
              'use_multiplication_sign_between_dimensions_with_space_on_either_side',
              'use_multiplication_sign_between_dimensions_without_space_on_either_side',
              'use_x_between_dimensions_with_space_on_either_side',
              'use_x_between_dimensions_without_space_on_either_side',
            ]),
            v.description('Formatting options for Dimensions Separator'),
          ),
          equation_formula_reference: v.pipe(
            v.literal(
              'always_use_arabic_numerals_to_number_equations_or_formulas_referenced_in_text',
            ),
            v.description('Formatting options for Equation Formula Reference'),
          ),
          kanji_numbers: v.pipe(
            v.literal(
              'use_kanji_numbers_for_numbers_in_phrases_and_counting_method_based_on_native_japanese_readings',
            ),
            v.description('Formatting options for Kanji Numbers'),
          ),
          large_number_format: v.pipe(
            v.picklist([
              'always_use_arabic_numerals',
              'spell_out_large_numbers',
              'use_abbreviations_for_large_numbers',
              'use_chinese_characters_for_ten_thousands_and_hundred_millions',
              'use_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years',
              'use_kanji_for_trillions_hundred_millions_and_ten_thousands',
              'use_korean_words_만_억_조_with_space',
              'use_korean_words_만_억_조_without_space',
            ]),
            v.description('Formatting options for Large Number Format'),
          ),
          large_sums_of_money: v.pipe(
            v.picklist([
              'spell_out_italian_words_milione_and_miliardo',
              'use_italian_words_mio_and_mrd_instead_of_italian_words_milione_and_miliardo',
            ]),
            v.description('Formatting options for Large Sums Of Money'),
          ),
          large_sums_of_money_format: v.pipe(
            v.picklist([
              'use_amount_followed_by_abbreviation_for_million_or_billion_without_space',
              'use_amount_followed_by_space_then_abbreviation_for_million_or_billion',
              'use_amount_followed_by_space_then_english_word_million_or_billion',
            ]),
            v.description('Formatting options for Large Sums Of Money Format'),
          ),
          list_of_measurements_with_units: v.pipe(
            v.literal('repeat_unit_for_each_measurement_in_list'),
            v.description('Formatting options for List Of Measurements With Units'),
          ),
          mathematical_expression_spacing: v.pipe(
            v.literal('use_space_between_elements_of_mathematical_expression_or_equation'),
            v.description('Formatting options for Mathematical Expression Spacing'),
          ),
          number_format: v.pipe(
            v.literal(
              'use_half_width_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years_and_use_half_width_period_as_decimal_separator',
            ),
            v.description('Formatting options for Number Format'),
          ),
          number_separator: v.pipe(
            v.picklist([
              'do_not_use_chinese_comma_to_separate_numbers_indicating_approximate_value',
              'use_chinese_comma_to_separate_numbers_in_abbreviations',
            ]),
            v.description('Formatting options for Number Separator'),
          ),
          numbers_of_5_digits_or_more: v.pipe(
            v.picklist([
              'use_comma_as_decimal_separator_and_period_as_thousands_separator',
              'use_comma_as_decimal_separator_and_space_as_thousands_separator',
              'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations',
              'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations',
              'use_period_as_decimal_separator_and_comma_as_thousands_separator',
              'use_period_as_decimal_separator_and_space_as_thousands_separator',
            ]),
            v.description('Formatting options for Numbers Of 5 Digits Or More'),
          ),
          numbers_up_to_4_digits: v.pipe(
            v.picklist([
              'use_comma_as_decimal_separator_and_period_as_thousands_separator',
              'use_comma_as_decimal_separator_and_space_as_thousands_separator',
              'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations',
              'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations',
              'use_period_as_decimal_separator_and_comma_as_thousands_separator',
              'use_period_as_decimal_separator_and_space_as_thousands_separator',
            ]),
            v.description('Formatting options for Numbers Up To 4 Digits'),
          ),
          percentage_format: v.pipe(
            v.picklist([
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
            ]),
            v.description('Formatting options for Percentage Format'),
          ),
          reference_to_symbol: v.pipe(
            v.literal('spell_out_symbol_name_followed_by_symbol_in_parentheses'),
            v.description('Formatting options for Reference To Symbol'),
          ),
          spelling_out_units: v.pipe(
            v.picklist([
              'abbreviate_units_of_measure_when_used_with_numeral_but_spell_out_when_used_without_numeral',
              'always_abbreviate_units_of_measure',
              'always_spell_out_units_of_measure',
              'spell_out_units_in_korean',
              'spell_out_units_of_measure_when_used_with_spelled_out_numbers_but_abbreviate_when_used_with_numeral',
              'spell_out_units_of_measure_with_katakana_or_katakana_and_kanji',
              'use_si_symbols',
              'use_unit_symbols',
            ]),
            v.description('Formatting options for Spelling Out Units'),
          ),
          temperature_format: v.pipe(
            v.picklist([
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
            ]),
            v.description('Formatting options for Temperature Format'),
          ),
          thousands_separator: v.pipe(
            v.picklist([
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
            ]),
            v.description('Formatting options for Thousands Separator'),
          ),
          units_of_measure_spacing: v.pipe(
            v.picklist([
              'do_not_use_space_between_numeral_and_unit_of_measure',
              'use_space_between_numeral_and_unit_of_measure',
            ]),
            v.description('Formatting options for Units Of Measure Spacing'),
          ),
          use_of_hiragana_and_kanji: v.pipe(
            v.literal(
              'use_hiragana_japanese_word_か所_or_か月_when_using_arabic_numerals_in_horizontal_writing_but_use_kanji_japanese_word_箇所_or_箇月_when_using_kanji_numbers',
            ),
            v.description('Formatting options for Use Of Hiragana And Kanji'),
          ),
          writing_numbers: v.pipe(
            v.picklist([
              'always_use_kanji_numbers',
              'use_arabic_numerals',
              'use_full_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural',
              'use_half_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural',
            ]),
            v.description('Formatting options for Writing Numbers'),
          ),
          zero_format: v.pipe(
            v.picklist([
              'use_chinese_word_〇_for_numbering',
              'use_chinese_word_零_for_measurement',
            ]),
            v.description('Formatting options for Zero Format'),
          ),
        }),
      ),
      punctuation: v.partial(
        v.object({
          abbreviations: v.pipe(
            v.picklist([
              'do_not_separate_abbreviated_words',
              'separate_each_abbreviated_word_with_period_and_space',
              'separate_each_abbreviated_word_with_period_without_space',
              'separate_each_abbreviated_word_with_space_without_period',
            ]),
            v.description('Formatting options for Abbreviations'),
          ),
          acronyms: v.pipe(
            v.literal('do_not_use_periods'),
            v.description('Formatting options for Acronyms'),
          ),
          ampersand_abbreviation_spacing: v.pipe(
            v.picklist([
              'do_not_use_spaces_before_and_after_ampersand_as_part_of_abbreviation',
              'use_spaces_before_and_after_ampersand_as_part_of_abbreviation',
            ]),
            v.description('Formatting options for Ampersand Abbreviation Spacing'),
          ),
          ampersand_usage: v.pipe(
            v.picklist([
              'use_english_word_and_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations',
              'use_full_width_ampersand',
              'use_german_word_und_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations',
              'use_half_width_ampersand',
            ]),
            v.description('Formatting options for Ampersand Usage'),
          ),
          apostrophe: v.pipe(
            v.picklist(['use_curly_apostrophes', 'use_straight_apostrophes']),
            v.description('Formatting options for Apostrophe'),
          ),
          bracket: v.pipe(
            v.picklist([
              'use_hexagonal_brackets',
              'use_lenticular_brackets',
              'use_parentheses',
              'use_square_brackets_for_nationality_and_hexagonal_brackets_for_historical_period',
            ]),
            v.description('Formatting options for Bracket'),
          ),
          chinese_mixed_with_english: v.pipe(
            v.picklist([
              'do_not_place_english_in_quotation_marks',
              'place_english_in_quotation_marks',
            ]),
            v.description('Formatting options for Chinese Mixed With English'),
          ),
          colon: v.pipe(
            v.picklist(['use_full_width_colon', 'use_half_width_colon']),
            v.description('Formatting options for Colon'),
          ),
          colon_between_hours_and_minutes_or_chapters_and_verses: v.pipe(
            v.literal('do_not_use_space_before_or_after_colon'),
            v.description(
              'Formatting options for Colon Between Hours And Minutes Or Chapters And Verses',
            ),
          ),
          colon_in_heading: v.pipe(
            v.literal('use_space_after_colon_not_before'),
            v.description('Formatting options for Colon In Heading'),
          ),
          colon_to_replace_versus_or_to: v.pipe(
            v.literal('do_not_use_space_before_or_after_colon'),
            v.description('Formatting options for Colon To Replace Versus Or To'),
          ),
          comma_after_conjunctive_adverbs: v.pipe(
            v.picklist(['do_not_use', 'use']),
            v.description('Formatting options for Comma After Conjunctive Adverbs'),
          ),
          comma_after_i_e_and_e_g: v.pipe(
            v.picklist(['do_not_use', 'use']),
            v.description('Formatting options for Comma After I E And E G'),
          ),
          comma_after_short_introductory_phrase: v.pipe(
            v.picklist(['do_not_use', 'use']),
            v.description('Formatting options for Comma After Short Introductory Phrase'),
          ),
          comma_and_semicolon: v.pipe(
            v.picklist(['use_comma_between_clauses', 'use_semicolon_between_clauses']),
            v.description('Formatting options for Comma And Semicolon'),
          ),
          corner_bracket_and_periods: v.pipe(
            v.literal('add_period_after_closing_corner_bracket_at_end_of_sentence'),
            v.description('Formatting options for Corner Bracket And Periods'),
          ),
          corner_brackets_and_periods: v.pipe(
            v.literal('do_not_add_period_before_closing_corner_bracket_when_sentence_continues'),
            v.description('Formatting options for Corner Brackets And Periods'),
          ),
          dash: v.pipe(
            v.picklist(['use_em_dash', 'use_hyphen', 'use_tilde']),
            v.description('Formatting options for Dash'),
          ),
          ellipsis: v.pipe(
            v.picklist([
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
            ]),
            v.description('Formatting options for Ellipsis'),
          ),
          em_dash: v.pipe(
            v.literal('use_double_em_dash'),
            v.description('Formatting options for Em Dash'),
          ),
          emphasis: v.pipe(
            v.literal('use_double_corner_brackets'),
            v.description('Formatting options for Emphasis'),
          ),
          exclamation_marks: v.pipe(
            v.literal('do_not_use'),
            v.description('Formatting options for Exclamation Marks'),
          ),
          explanatory_note_indicator: v.pipe(
            v.picklist(['use_double_em_dash', 'use_parentheses']),
            v.description('Formatting options for Explanatory Note Indicator'),
          ),
          full_sentence_in_round_brackets: v.pipe(
            v.literal('add_period_before_closing_round_bracket'),
            v.description('Formatting options for Full Sentence In Round Brackets'),
          ),
          highlighting_specific_expressions: v.pipe(
            v.picklist(['use_single_curly_quotation_marks', 'use_single_straight_quotation_marks']),
            v.description('Formatting options for Highlighting Specific Expressions'),
          ),
          japanese_reference_materials: v.pipe(
            v.literal('use_double_corner_brackets'),
            v.description('Formatting options for Japanese Reference Materials'),
          ),
          parentheses_for_supplementary_information: v.pipe(
            v.literal('use_parentheses_without_space_on_either_side'),
            v.description('Formatting options for Parentheses For Supplementary Information'),
          ),
          passage_of_time_and_movement_between_locations: v.pipe(
            v.literal('use_double_em_dash'),
            v.description('Formatting options for Passage Of Time And Movement Between Locations'),
          ),
          periods_and_commas: v.pipe(
            v.picklist([
              'use_full_width_japanese_periods_and_full_width_japanese_commas',
              'use_full_width_japanese_periods_and_full_width_non_japanese_commas',
              'use_full_width_non_japanese_periods_and_full_width_japanese_commas',
              'use_full_width_non_japanese_periods_and_full_width_non_japanese_commas',
            ]),
            v.description('Formatting options for Periods And Commas'),
          ),
          periods_in_academic_degrees: v.pipe(
            v.picklist(['do_not_use', 'use']),
            v.description('Formatting options for Periods In Academic Degrees'),
          ),
          periods_in_direct_quotes: v.pipe(
            v.picklist(['do_not_use', 'use']),
            v.description('Formatting options for Periods In Direct Quotes'),
          ),
          periods_in_uppercase_initialisms_and_acronyms: v.pipe(
            v.literal('do_not_use'),
            v.description('Formatting options for Periods In Uppercase Initialisms And Acronyms'),
          ),
          plus_sign_usage: v.pipe(
            v.literal(
              'do_not_use_plus_sign_to_symbolize_english_word_and_unless_it_is_part_of_a_proper_noun',
            ),
            v.description('Formatting options for Plus Sign Usage'),
          ),
          possessives_of_proper_names_ending_in_s_style: v.pipe(
            v.picklist(['add_apostrophe_only', 'add_apostrophe_s']),
            v.description('Formatting options for Possessives Of Proper Names Ending In S Style'),
          ),
          quotation_mark: v.pipe(
            v.picklist([
              'use_curly_quotation_marks',
              'use_double_curly_quotation_marks',
              'use_double_straight_quotation_marks',
              'use_guillemets',
              'use_straight_quotation_marks',
            ]),
            v.description('Formatting options for Quotation Mark'),
          ),
          quotation_mark_and_apostrophe: v.pipe(
            v.picklist([
              'use_curly_quotation_marks_and_apostrophes',
              'use_double_and_single_curly_quotation_marks_and_curly_apostrophes',
              'use_double_and_single_straight_quotation_marks_and_straight_apostrophes',
              'use_guillemets_and_curly_apostrophes',
              'use_guillemets_and_straight_apostrophes',
              'use_straight_quotation_marks_and_apostrophes',
            ]),
            v.description('Formatting options for Quotation Mark And Apostrophe'),
          ),
          quotation_style: v.pipe(
            v.picklist([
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
            ]),
            v.description('Formatting options for Quotation Style'),
          ),
          range_indicator: v.pipe(
            v.picklist([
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
            ]),
            v.description('Formatting options for Range Indicator'),
          ),
          related_phrases_indicator: v.pipe(
            v.picklist(['use_comma', 'use_hyphen', 'use_middle_dot']),
            v.description('Formatting options for Related Phrases Indicator'),
          ),
          round_brackets: v.pipe(
            v.picklist(['use_full_width_round_brackets', 'use_half_width_round_brackets']),
            v.description('Formatting options for Round Brackets'),
          ),
          salutation: v.pipe(
            v.picklist([
              'do_not_use_comma_after_salutation_capitalize_following_word',
              'use_colon_after_salutation',
              'use_comma_after_salutation',
              'use_exclamation_mark_after_salutation',
            ]),
            v.description('Formatting options for Salutation'),
          ),
          sentence_break_indicator: v.pipe(
            v.picklist([
              'use_em_dash_with_space_on_either_side',
              'use_em_dash_without_space_on_either_side',
              'use_en_dash_with_space_on_either_side',
            ]),
            v.description('Formatting options for Sentence Break Indicator'),
          ),
          serial_comma: v.pipe(
            v.picklist([
              'do_not_use',
              'do_not_use_serial_comma_when_using_chinese_comma',
              'use',
              'use_serial_comma_when_using_comma',
            ]),
            v.description('Formatting options for Serial Comma'),
          ),
          setting_off_non_quoted_phrases: v.pipe(
            v.picklist(['use_full_width_quotation_marks', 'use_half_width_quotation_marks']),
            v.description('Formatting options for Setting Off Non Quoted Phrases'),
          ),
          slash: v.pipe(
            v.picklist([
              'do_not_use_spaces_before_and_after_slashes',
              'use_spaces_before_and_after_slashes',
              'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_and_after_slash',
              'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_or_after_slash',
            ]),
            v.description('Formatting options for Slash'),
          ),
          slash_usage: v.pipe(
            v.literal('do_not_use_slash_to_symbolize_english_word_or'),
            v.description('Formatting options for Slash Usage'),
          ),
          spacing_and_punctuation: v.pipe(
            v.picklist(['do_not_use_space', 'use_regular_space']),
            v.description('Formatting options for Spacing And Punctuation'),
          ),
          text_in_round_brackets_referring_to_previous_sentence: v.pipe(
            v.picklist([
              'add_period_after_closing_round_bracket',
              'add_period_before_closing_round_bracket',
            ]),
            v.description(
              'Formatting options for Text In Round Brackets Referring To Previous Sentence',
            ),
          ),
          text_in_round_brackets_supplementing_preceding_text: v.pipe(
            v.literal('add_period_after_closing_round_bracket'),
            v.description(
              'Formatting options for Text In Round Brackets Supplementing Preceding Text',
            ),
          ),
          titles_of_books_and_newspapers: v.pipe(
            v.picklist([
              'use_double_angle_brackets',
              'use_double_corner_brackets',
              'use_double_straight_quotation_marks',
            ]),
            v.description('Formatting options for Titles Of Books And Newspapers'),
          ),
          titles_of_creative_works_trade_names_laws_and_regulations: v.pipe(
            v.picklist([
              'use_single_angle_brackets',
              'use_single_corner_brackets',
              'use_single_straight_quotation_marks',
            ]),
            v.description(
              'Formatting options for Titles Of Creative Works Trade Names Laws And Regulations',
            ),
          ),
          uppercase_acronyms: v.pipe(
            v.picklist(['do_not_use_spaces', 'use_spaces']),
            v.description('Formatting options for Uppercase Acronyms'),
          ),
        }),
      ),
      spelling_and_grammar: v.partial(
        v.object({
          abbreviating_french_word_numero: v.pipe(
            v.picklist([
              'abbreviate_as_n_then_degree_symbol',
              'abbreviate_as_n_then_o_in_superscript',
              'abbreviate_as_no',
            ]),
            v.description('Formatting options for Abbreviating French Word Numero'),
          ),
          abbreviation_usage: v.pipe(
            v.picklist([
              'do_not_use_abbreviations',
              'do_not_use_abbreviations_unless_necessary',
              'use_abbreviations',
              'use_abbreviations_as_needed',
            ]),
            v.description('Formatting options for Abbreviation Usage'),
          ),
          accents_and_cedillas: v.pipe(
            v.picklist([
              'do_not_use_on_capital_letters',
              'never_use',
              'use_even_on_capital_letters',
            ]),
            v.description('Formatting options for Accents And Cedillas'),
          ),
          accents_in_verbs_conjugated_like_french_word_céder: v.pipe(
            v.picklist(['use_acute_accent', 'use_grave_accent']),
            v.description(
              'Formatting options for Accents In Verbs Conjugated Like French Word Céder',
            ),
          ),
          accents_with_subject_verb_inversion: v.pipe(
            v.picklist(['use_acute_accent', 'use_grave_accent']),
            v.description('Formatting options for Accents With Subject Verb Inversion'),
          ),
          active_passive_voice: v.pipe(
            v.picklist([
              'use_active_voice_if_subject_is_prominent_and_agent_is_clear',
              'use_active_voice_to_describe_operations_with_user_as_subject',
              'use_active_voice_unless_agent_is_unknown_or_irrelevant',
              'use_passive_voice_as_needed',
              'use_passive_voice_for_automatic_operations_from_user_perspective',
              'use_passive_voice_if_agent_is_unknown_or_irrelevant',
            ]),
            v.description('Formatting options for Active Passive Voice'),
          ),
          all_caps: v.pipe(
            v.picklist([
              'do_not_use_all_caps_except_for_acronyms_initialisms_or_proper_nouns',
              'do_not_use_all_caps_except_for_acronyms_or_brand_names',
            ]),
            v.description('Formatting options for All Caps'),
          ),
          complete_sentences: v.pipe(
            v.literal('always_write_complete_sentences'),
            v.description('Formatting options for Complete Sentences'),
          ),
          compound_nouns: v.pipe(
            v.picklist(['write_as_one_word', 'write_with_hyphen']),
            v.description('Formatting options for Compound Nouns'),
          ),
          conjunctions: v.pipe(
            v.literal('never_start_sentence_with_coordinating_conjunction'),
            v.description('Formatting options for Conjunctions'),
          ),
          contractions: v.pipe(
            v.picklist([
              'do_not_use_contractions',
              'use_contractions',
              'use_contractions_but_avoid_negative_contractions',
            ]),
            v.description('Formatting options for Contractions'),
          ),
          established_loanwords: v.pipe(
            v.picklist(['use_as_is', 'use_native_or_sino_korean_equivalents']),
            v.description('Formatting options for Established Loanwords'),
          ),
          eszett: v.pipe(
            v.literal('replace_eszett_with_ss'),
            v.description('Formatting options for Eszett'),
          ),
          foreign_word_translation: v.pipe(
            v.picklist([
              'use_equivalent_expressions_in_chinese',
              'use_foreign_forms_or_abbreviations_for_technical_terms_or_brand_names',
              'use_literal_translation',
              'use_localized_names_for_brands_with_official_chinese_translations',
              'use_mixture_of_transliteration_and_translation',
              'use_transliteration',
            ]),
            v.description('Formatting options for Foreign Word Translation'),
          ),
          french_verbs_ending_in_eler_and_eter: v.pipe(
            v.picklist([
              'transcribe_open_e_sound_by_doubling_next_consonant',
              'transcribe_open_e_sound_with_grave_accent',
            ]),
            v.description('Formatting options for French Verbs Ending In Eler And Eter'),
          ),
          i_and_u_with_circumflex_accents: v.pipe(
            v.picklist([
              'do_not_use_circumflex_accents_except_in_verbs_and_to_distinguish_homophones',
              'use_circumflex_accents',
            ]),
            v.description('Formatting options for I And U With Circumflex Accents'),
          ),
          informal_address_pronouns: v.pipe(
            v.picklist([
              'capitalize_informal_address_pronouns',
              'do_not_capitalize_informal_address_pronouns',
            ]),
            v.description('Formatting options for Informal Address Pronouns'),
          ),
          latin_abbreviations: v.pipe(
            v.literal('do_not_use_latin_abbreviations'),
            v.description('Formatting options for Latin Abbreviations'),
          ),
          passive_voice: v.pipe(
            v.literal('avoid_passive_voice_when_agent_is_known'),
            v.description('Formatting options for Passive Voice'),
          ),
          past_participle_of_french_word_laisser_followed_by_infinitive: v.pipe(
            v.picklist([
              'make_french_word_laisser_agree_with_direct_object_complement_if_it_appears_before_verb',
              'use_invariable_form_french_word_laissé',
            ]),
            v.description(
              'Formatting options for Past Participle Of French Word Laisser Followed By Infinitive',
            ),
          ),
          personal_titles: v.pipe(
            v.picklist(['abbreviate', 'do_not_abbreviate']),
            v.description('Formatting options for Personal Titles'),
          ),
          pluralizing_foreign_words: v.pipe(
            v.picklist(['use_french_spelling_rules', 'use_original_language_spelling']),
            v.description('Formatting options for Pluralizing Foreign Words'),
          ),
          quotation_modification: v.pipe(
            v.picklist([
              'do_not_modify_text_in_quotation_marks',
              'modify_text_in_quotation_marks_according_to_custom_rules',
            ]),
            v.description('Formatting options for Quotation Modification'),
          ),
          spanish_word_solo: v.pipe(
            v.picklist(['never_use_acute_accent', 'use_acute_accent_when_used_as_adverb']),
            v.description('Formatting options for Spanish Word Solo'),
          ),
          special_characters: v.pipe(
            v.literal('never_use_symbols'),
            v.description('Formatting options for Special Characters'),
          ),
          spelled_out_numbers: v.pipe(
            v.picklist([
              'use_hyphens',
              'use_hyphens_between_elements_under_100_and_not_separated_by_french_word_et',
            ]),
            v.description('Formatting options for Spelled Out Numbers'),
          ),
          umlauts: v.pipe(
            v.literal('replace_umlauts_with_ae_oe_ue'),
            v.description('Formatting options for Umlauts'),
          ),
          unestablished_loanwords: v.pipe(
            v.picklist([
              'paraphrase_in_korean',
              'use_as_is',
              'use_as_is_with_explanation_in_parentheses',
            ]),
            v.description('Formatting options for Unestablished Loanwords'),
          ),
        }),
      ),
      style_and_tone: v.partial(
        v.object({
          abbreviations: v.pipe(
            v.picklist([
              'avoid_abbreviations_and_symbols_that_can_be_spelled_out_easily',
              'use_abbreviations_and_symbols',
            ]),
            v.description('Formatting options for Abbreviations'),
          ),
          addressing_non_binary_people: v.pipe(
            v.picklist(['use_spanish_word_elle', 'use_spanish_word_ellx']),
            v.description('Formatting options for Addressing Non Binary People'),
          ),
          addressing_the_reader: v.pipe(
            v.picklist([
              'use_formal_french_word_vous',
              'use_formal_italian_word_lei',
              'use_informal_french_word_tu',
              'use_informal_italian_word_tu',
            ]),
            v.description('Formatting options for Addressing The Reader'),
          ),
          anglicisms: v.pipe(
            v.literal('avoid_anglicisms_when_there_is_a_french_equivalent'),
            v.description('Formatting options for Anglicisms'),
          ),
          binary_representation_of_gender: v.pipe(
            v.picklist([
              'avoid_binary_representation_of_gender_when_gender_neutral_language_can_be_used',
              'replace_binary_representations_of_gender_with_gender_neutral_language',
              'use_neutral_pronouns',
            ]),
            v.description('Formatting options for Binary Representation Of Gender'),
          ),
          complex_sentences: v.pipe(
            v.literal('avoid_unnecessarily_complex_sentences'),
            v.description('Formatting options for Complex Sentences'),
          ),
          country_names: v.pipe(
            v.picklist(['use_long_form', 'use_short_form']),
            v.description('Formatting options for Country Names'),
          ),
          declarative_endings: v.pipe(
            v.picklist([
              'mix_hapsho_and_haeyo_styles',
              'use_hae_style',
              'use_haeyo_style',
              'use_hapsho_style',
              'use_hara_style',
            ]),
            v.description('Formatting options for Declarative Endings'),
          ),
          default_first_person_pronoun: v.pipe(
            v.picklist([
              'do_not_use_first_person_pronouns',
              'omit_first_person_subject_when_clear_from_context',
              'use_first_person_pronouns',
            ]),
            v.description('Formatting options for Default First Person Pronoun'),
          ),
          default_second_person_pronoun: v.pipe(
            v.picklist(['do_not_use_second_person_pronouns', 'use_second_person_pronouns']),
            v.description('Formatting options for Default Second Person Pronoun'),
          ),
          directional_language: v.pipe(
            v.literal('do_not_use_directional_language'),
            v.description('Formatting options for Directional Language'),
          ),
          double_negatives: v.pipe(
            v.picklist(['do_not_use_double_negatives', 'use_double_negatives']),
            v.description('Formatting options for Double Negatives'),
          ),
          formality: v.pipe(
            v.picklist(['use_casual_tone', 'use_formal_tone']),
            v.description('Formatting options for Formality'),
          ),
          gender_neutral_language_readability: v.pipe(
            v.literal(
              'use_generic_masculine_for_common_compound_nouns_if_it_increases_readability',
            ),
            v.description('Formatting options for Gender Neutral Language Readability'),
          ),
          gender_unspecified: v.pipe(
            v.picklist([
              'use_both_masculine_and_feminine_forms',
              'use_gender_neutral_terms',
              'use_masculine_form_only',
              'use_middle_dots',
              'use_parentheses',
              'use_periods',
            ]),
            v.description('Formatting options for Gender Unspecified'),
          ),
          gender_unspecified_or_mixed: v.pipe(
            v.picklist([
              'use_both_feminine_and_masculine_forms',
              'use_feminine_form_only',
              'use_inclusive_nouns_and_adjectives',
              'use_masculine_form_only',
              'use_neutral_nouns_and_adjectives',
            ]),
            v.description('Formatting options for Gender Unspecified Or Mixed'),
          ),
          idioms_colloquialisms_and_culture_specific_references: v.pipe(
            v.literal('do_not_use'),
            v.description(
              'Formatting options for Idioms Colloquialisms And Culture Specific References',
            ),
          ),
          inflected_words_masculine_noun_agreement: v.pipe(
            v.literal('place_masculine_nouns_closest_to_inflected_words'),
            v.description('Formatting options for Inflected Words Masculine Noun Agreement'),
          ),
          instructions_style: v.pipe(
            v.picklist([
              'use_imperative',
              'use_indicative',
              'use_infinitive',
              'use_modal_verbs',
              'use_passive_voice',
            ]),
            v.description('Formatting options for Instructions Style'),
          ),
          mixing_styles: v.pipe(
            v.literal('do_not_mix_desu_masu_style_and_dearu_style'),
            v.description('Formatting options for Mixing Styles'),
          ),
          modal_verbs: v.pipe(
            v.literal('avoid_modal_verbs'),
            v.description('Formatting options for Modal Verbs'),
          ),
          personal_vs_impersonal_style: v.pipe(
            v.picklist(['use_impersonal_style', 'use_personal_style']),
            v.description('Formatting options for Personal Vs Impersonal Style'),
          ),
          positive_vs_negative_language: v.pipe(
            v.literal('use_positive_language'),
            v.description('Formatting options for Positive Vs Negative Language'),
          ),
          proximity_agreement: v.pipe(
            v.literal('use'),
            v.description('Formatting options for Proximity Agreement'),
          ),
          reader_action_required: v.pipe(
            v.literal('use_you_must_when_action_is_required_from_reader'),
            v.description('Formatting options for Reader Action Required'),
          ),
          redundant_introductory_phrases: v.pipe(
            v.picklist([
              'avoid_redundant_introductory_phrases',
              'do_not_use_redundant_phrases_that_refer_to_current_text',
            ]),
            v.description('Formatting options for Redundant Introductory Phrases'),
          ),
          redundant_phrases: v.pipe(
            v.picklist([
              'avoid_relativizing_and_redundant_phrases',
              'do_not_use_redundant_phrases',
            ]),
            v.description('Formatting options for Redundant Phrases'),
          ),
          referring_to_non_binary_people: v.pipe(
            v.literal('use_the_singular_and_plural_schwa'),
            v.description('Formatting options for Referring To Non Binary People'),
          ),
          short_vs_long_words: v.pipe(
            v.literal('use_short_words'),
            v.description('Formatting options for Short Vs Long Words'),
          ),
          simple_words_and_sentences: v.pipe(
            v.literal(
              'use_simple_words_and_sentences_avoid_hard_to_translate_words_and_figures_of_speech',
            ),
            v.description('Formatting options for Simple Words And Sentences'),
          ),
          text_position_references: v.pipe(
            v.literal(
              'avoid_directional_terms_as_only_reference_to_position_in_text_specify_exact_position_instead',
            ),
            v.description('Formatting options for Text Position References'),
          ),
          tone: v.pipe(
            v.picklist([
              'use_dearu_style_to_give_impression_content_is_accurate_and_rigorous_or_to_convey_sense_of_confidence_and_reliability',
              'use_desu_masu_style_to_give_impression_content_is_plain_and_straightforward_or_to_give_reader_reassuring_or_soft_impression',
            ]),
            v.description('Formatting options for Tone'),
          ),
          verbal_vs_nominal_style: v.pipe(
            v.picklist(['use_nominal_style', 'use_verbal_style']),
            v.description('Formatting options for Verbal Vs Nominal Style'),
          ),
        }),
      ),
      vocabulary: v.partial(
        v.object({
          abbreviations: v.pipe(
            v.literal('write_original_term_then_abbreviation_and_explanation'),
            v.description('Formatting options for Abbreviations'),
          ),
          loanwords: v.pipe(
            v.picklist([
              'add_explanation_to_loanword_if_difficult_to_rephrase',
              'rephrase_loanword_in_daily_use_chinese_or_japanese_words_if_possible',
              'rephrase_loanword_with_another_expression_if_not_established',
              'use_loanword_as_is_if_well_established',
            ]),
            v.description('Formatting options for Loanwords'),
          ),
        }),
      ),
    }),
  ),
  v.description(
    'The enabled rules for the style rule list including what option was selected for each rule. This schema combines rules from all supported languages.',
  ),
  v.metadata({
    examples: [
      {
        style_and_tone: {
          abbreviations: 'use_abbreviations_and_symbols',
          short_vs_long_words: 'use_short_words',
        },
        punctuation: { apostrophe: 'use_curly_apostrophes' },
      },
    ],
  }),
)

export type ConfiguredRules = v.InferOutput<typeof ConfiguredRulesSchema>

export const ContextSchema = v.pipe(
  v.string(),
  v.description(
    'Additional context that can influence a translation but is not translated itself.\n\nCharacters included in the `context` parameter will not be counted toward billing.',
  ),
  v.metadata({ examples: ['This is context.'] }),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const GlossarySourceLanguageSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The language in which the source texts in the glossary are specified.'),
  v.metadata({ examples: ['en'] }),
)

export type GlossarySourceLanguage = v.InferOutput<typeof GlossarySourceLanguageSchema>

export const GlossaryTargetLanguageSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The language in which the target texts in the glossary are specified.'),
  v.metadata({ examples: ['de'] }),
)

export type GlossaryTargetLanguage = v.InferOutput<typeof GlossaryTargetLanguageSchema>

export const CreateGlossaryParametersSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Name to be associated with the glossary.'),
    v.metadata({ examples: ['My Glossary'] }),
  ),
  source_lang: GlossarySourceLanguageSchema,
  target_lang: GlossaryTargetLanguageSchema,
  entries: v.pipe(
    v.string(),
    v.description(
      'The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter.',
    ),
    v.metadata({ examples: ['Hello\tGuten Tag'] }),
  ),
  entries_format: v.pipe(
    v.optional(v.picklist(['tsv', 'csv']), 'tsv'),
    v.description(
      'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
    ),
    v.metadata({ examples: ['tsv'] }),
  ),
})

export type CreateGlossaryParameters = v.InferOutput<typeof CreateGlossaryParametersSchema>

export const MultilingualGlossaryTargetLanguageSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'The language in which the target texts in the dictionary are specified. Besides the base languages, the\ntarget can be one of these variants: `de-CH`, `de-DE`, `en-GB`, `en-US`, `es-419`, `es-ES`, `fr-CA`,\n`fr-FR`, `pt-BR`, `pt-PT`, `zh-Hans`, or `zh-Hant`. Source languages are always base languages. The current\nlist is returned by `GET /v3/languages?resource=glossary`.\n\nA dictionary with a base target, such as `de`, applies when translating into that language and any of its\nvariants. A dictionary with a variant target, such as `de-CH`, applies only when translating into that\nexact variant.\n\nWithin one glossary, each language family uses either the base language or its variants as targets, not\nboth. For example, `de-CH` and `de-DE` can be combined, but `de` and `de-DE` cannot. Adding a dictionary\nthat breaks this rule returns a 400 error.',
  ),
  v.metadata({ examples: ['de'] }),
)

export type MultilingualGlossaryTargetLanguage = v.InferOutput<
  typeof MultilingualGlossaryTargetLanguageSchema
>

export const GlossaryEntriesSchema = v.pipe(
  v.string(),
  v.description(
    'The entries of the glossary. The entries have to be specified in the format provided by the `entries_format` parameter.',
  ),
  v.metadata({ examples: ['Hello\tGuten Tag'] }),
)

export type GlossaryEntries = v.InferOutput<typeof GlossaryEntriesSchema>

export const GlossaryEntriesFormatSchema = v.pipe(
  v.optional(v.picklist(['tsv', 'csv']), 'tsv'),
  v.description(
    'The format in which the glossary entries are provided. Formats currently available:\n- `tsv` (default) - tab-separated values\n- `csv` - comma-separated values\n\nSee [Supported Glossary Formats](/docs/customize/managing-glossaries#entry-formats) for details about each format.',
  ),
  v.metadata({ examples: ['tsv'] }),
)

export type GlossaryEntriesFormat = v.InferOutput<typeof GlossaryEntriesFormatSchema>

export const GlossaryEntryCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The number of entries in the glossary.'),
)

export type GlossaryEntryCount = v.InferOutput<typeof GlossaryEntryCountSchema>

export const GlossaryDictionarySchema = v.pipe(
  v.partial(
    v.object({
      source_lang: GlossarySourceLanguageSchema,
      target_lang: MultilingualGlossaryTargetLanguageSchema,
      entries: GlossaryEntriesSchema,
      entries_format: GlossaryEntriesFormatSchema,
      entry_count: v.pipe(GlossaryEntryCountSchema, v.metadata({ readOnly: true })),
    }),
  ),
  v.description(
    'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
  ),
)

export type GlossaryDictionary = v.InferOutput<typeof GlossaryDictionarySchema>

export const CreateMultilingualGlossaryParametersSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Name to be associated with the glossary.'),
    v.metadata({ examples: ['My Glossary'] }),
  ),
  dictionaries: v.pipe(
    v.array(GlossaryDictionarySchema),
    v.description('Dictionaries to populate the glossary with.'),
  ),
})

export type CreateMultilingualGlossaryParameters = v.InferOutput<
  typeof CreateMultilingualGlossaryParametersSchema
>

export const CustomInstructionSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the custom instruction'),
      v.metadata({ examples: ['68fdb803-c013-4e67-b62e-1aad0ab519cd'] }),
    ),
    label: v.pipe(
      v.string(),
      v.description('Name associated with the custom instruction'),
      v.metadata({ examples: ['Currency custom instruction'] }),
    ),
    prompt: v.pipe(
      v.string(),
      v.description('Prompt of the custom instruction'),
      v.metadata({
        examples: ['Have currency symbols before the numerical value (e.g. $100, €100)'],
      }),
    ),
    source_language: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional source language of the custom instruction'),
        v.metadata({ examples: ['en'] }),
      ),
    ),
  }),
  v.description('All enabled custom instructions for the style rule list'),
)

export type CustomInstruction = v.InferOutput<typeof CustomInstructionSchema>

export const StyleProfileIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('A unique ID assigned to a style profile.'),
  v.metadata({ examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'] }),
)

export type StyleProfileId = v.InferOutput<typeof StyleProfileIdSchema>

export const StyleProfileSchema = v.object({
  style_profile_id: StyleProfileIdSchema,
  name: v.pipe(
    v.string(),
    v.description('Name associated with the style profile. At most 255 characters.'),
    v.metadata({ examples: ['Legal, German'] }),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Free-text description of the style profile. At most 1000 characters. Omitted from the response\nwhen the style profile has no description.',
      ),
      v.metadata({ examples: ['Contract wording for the German market.'] }),
    ),
  ),
  industry: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The industry the style profile is written for. At most 255 characters. Omitted from the response\nwhen the style profile has no industry.',
      ),
      v.metadata({ examples: ['Legal'] }),
    ),
  ),
  glossary_ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      'The IDs of the glossaries linked to the style profile, highest priority first. The order only\ntakes effect with `glossary_priority_order_enabled`.',
    ),
    v.metadata({ examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']] }),
  ),
  style_rule_ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      'The IDs of the style rule lists linked to the style profile. A style profile links at most one\nstyle rule list per target language.',
    ),
    v.metadata({ examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']] }),
  ),
  translation_memory_ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      'The IDs of the translation memories linked to the style profile. A style profile links at most\none translation memory per source language.',
    ),
    v.metadata({ examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']] }),
  ),
  glossary_priority_order_enabled: v.pipe(
    v.boolean(),
    v.description(
      'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the same\nsource term, the one listed first wins. When `false`, the order has no effect.',
    ),
    v.metadata({ examples: [true] }),
  ),
  creation_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The creation time of the style profile in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
    ),
    v.metadata({ examples: ['2026-04-01T16:34:25.223Z'] }),
  ),
  updated_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time of the last update to the style profile in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
    ),
    v.metadata({ examples: ['2026-08-06T09:12:44.108Z'] }),
  ),
})

export type StyleProfile = v.InferOutput<typeof StyleProfileSchema>

export const StyleIdSchema = v.pipe(
  v.string(),
  v.description('A unique ID assigned to a style rule list.'),
  v.metadata({ examples: ['bd0a38f3-1831-440b-a8dd-2c702e2325ab'] }),
)

export type StyleId = v.InferOutput<typeof StyleIdSchema>

export const StyleRuleNameSchema = v.pipe(
  v.string(),
  v.description('Name associated with the style rule list.'),
)

export type StyleRuleName = v.InferOutput<typeof StyleRuleNameSchema>

export const StyleRuleLanguageSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'The target language the style rule list applies to. Codes are matched case-insensitively;\nthe response returns the canonical form (for example `de-CH`).\n\nA root code (for example `en`) applies to that language and all of its variants. A variant\ncode (for example `en-GB`) applies only when `target_lang` is that variant.\n\nVariant lists for `de-CH`, `fr-CA`, `pt-BR`, and `pt-PT` are generally available. Variant\nlists for `de-DE`, `en-GB`, `en-US`, `es-419`, `es-ES`, `fr-FR`, `zh-Hans`, and `zh-Hant`\nare in beta. The current list and the status of each language are returned by\n[`GET /v3/languages?resource=style_rules&include=beta`](/docs/languages/using-the-languages-api).',
  ),
)

export type StyleRuleLanguage = v.InferOutput<typeof StyleRuleLanguageSchema>

export const StyleRuleListSchema = v.object({
  style_id: StyleIdSchema,
  name: StyleRuleNameSchema,
  creation_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The creation time of the style rule list in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
    ),
  ),
  updated_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time of the style rule list when it was last updated in the ISO 8601-1:2019 format (e.g.: `2022-08-03T14:16:18.329Z`).',
    ),
  ),
  language: StyleRuleLanguageSchema,
  version: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The version of the style rule list. Incremented when the style rule list is updated.',
    ),
    v.metadata({ examples: [13] }),
  ),
  configured_rules: v.optional(ConfiguredRulesSchema),
  custom_instructions: v.optional(
    v.pipe(
      v.array(CustomInstructionSchema),
      v.description('List of custom instructions enabled for the style rule list.'),
    ),
  ),
})

export type StyleRuleList = v.InferOutput<typeof StyleRuleListSchema>

export const DocumentTranslationErrorSchema = v.partial(
  v.object({ message: v.pipe(v.string(), v.description('detailed error message')) }),
)

export type DocumentTranslationError = v.InferOutput<typeof DocumentTranslationErrorSchema>

export const DocumentKeySchema = v.object({
  document_key: v.pipe(
    v.string(),
    v.description(
      'The document encryption key that was sent to the client when the document was uploaded to the API.',
    ),
    v.metadata({ examples: ['0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A'] }),
  ),
})

export type DocumentKey = v.InferOutput<typeof DocumentKeySchema>

export const FormalitySchema = v.pipe(
  v.optional(v.picklist(['default', 'more', 'less', 'prefer_more', 'prefer_less']), 'default'),
  v.description(
    'Sets whether the translated text should lean towards formal or informal language.\nThis feature is only available for certain target languages. Setting this parameter\nwith a target language that does not support formality will fail, unless one of the\n`prefer_...` options are used.\nPossible options are:\n  * `default` (default)\n  * `more` - for a more formal language\n  * `less` - for a more informal language\n  * `prefer_more` - for a more formal language if available, otherwise fallback to default formality\n  * `prefer_less` - for a more informal language if available, otherwise fallback to default formality',
  ),
  v.metadata({ examples: ['prefer_more'] }),
)

export type Formality = v.InferOutput<typeof FormalitySchema>

export const GlossaryIdSchema = v.pipe(
  v.string(),
  v.description('A unique ID assigned to a glossary.'),
  v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }),
)

export type GlossaryId = v.InferOutput<typeof GlossaryIdSchema>

export const GlossaryNameSchema = v.pipe(
  v.string(),
  v.description('Name associated with the glossary.'),
)

export type GlossaryName = v.InferOutput<typeof GlossaryNameSchema>

export const SpokenTermsIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('(beta) The ID of a Spoken Terms collection used to inform transcription.'),
  v.metadata({ examples: ['7c4f1080-cfe2-41d4-8269-0e6ec15a0354'] }),
)

export type SpokenTermsId = v.InferOutput<typeof SpokenTermsIdSchema>

export const ModelTypeSchema = v.pipe(
  v.picklist(['quality_optimized', 'prefer_quality_optimized', 'latency_optimized']),
  v.description('Specifies which DeepL model should be used for translation.'),
)

export type ModelType = v.InferOutput<typeof ModelTypeSchema>

export const MonolingualGlossarySchema = v.pipe(
  v.partial(
    v.object({
      glossary_id: GlossaryIdSchema,
      name: v.pipe(v.string(), v.description('Name associated with the glossary.')),
      ready: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the newly created glossary can already be used in `translate` requests.\nIf the created glossary is not yet ready, you have to wait and check the `ready` status\nof the glossary before using it in a `translate` request.',
        ),
      ),
      source_lang: GlossarySourceLanguageSchema,
      target_lang: GlossaryTargetLanguageSchema,
      creation_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The creation time of the glossary in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
        ),
      ),
      entry_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of entries in the glossary.'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type MonolingualGlossary = v.InferOutput<typeof MonolingualGlossarySchema>

export const MultilingualGlossarySchema = v.pipe(
  v.partial(
    v.object({
      glossary_id: GlossaryIdSchema,
      name: GlossaryNameSchema,
      dictionaries: v.pipe(
        v.array(GlossaryDictionarySchema),
        v.description(
          'List of dictionaries contained in this glossary.\nEach dictionary contains a source and target language, as well as pairs of source and target entries.',
        ),
      ),
      creation_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The creation time of the glossary in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
        ),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        glossary_id: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
        name: 'My Glossary',
        dictionaries: [{ source_lang: 'en', target_lang: 'de', entry_count: 1 }],
        creation_time: '2021-08-03T14:16:18.329Z',
      },
    ],
  }),
)

export type MultilingualGlossary = v.InferOutput<typeof MultilingualGlossarySchema>

export const MultilingualGlossaryEntriesSchema = v.partial(
  v.object({
    source_lang: GlossarySourceLanguageSchema,
    target_lang: MultilingualGlossaryTargetLanguageSchema,
    entries: GlossaryEntriesSchema,
    entries_format: GlossaryEntriesFormatSchema,
  }),
)

export type MultilingualGlossaryEntries = v.InferOutput<typeof MultilingualGlossaryEntriesSchema>

export const MultilingualGlossaryEntriesInformationSchema = v.partial(
  v.object({
    source_lang: GlossarySourceLanguageSchema,
    target_lang: MultilingualGlossaryTargetLanguageSchema,
    entry_count: GlossaryEntryCountSchema,
  }),
)

export type MultilingualGlossaryEntriesInformation = v.InferOutput<
  typeof MultilingualGlossaryEntriesInformationSchema
>

export const MultilingualGlossaryEntriesResponseSchema = v.partial(
  v.object({ dictionaries: v.array(MultilingualGlossaryEntriesInformationSchema) }),
)

export type MultilingualGlossaryEntriesResponse = v.InferOutput<
  typeof MultilingualGlossaryEntriesResponseSchema
>

export const OutlineDetectionOptionSchema = v.pipe(
  v.optional(v.boolean(), true),
  v.description(
    'Disable the automatic detection of XML structure by setting the `outline_detection` parameter\nto `false` and selecting the tags that should be considered structure tags. This will split sentences\nusing the `splitting_tags` parameter.',
  ),
)

export type OutlineDetectionOption = v.InferOutput<typeof OutlineDetectionOptionSchema>

export const OutlineDetectionOptionStrSchema = v.pipe(
  v.optional(v.picklist(['0', '1']), '1'),
  v.description(
    'Disable the automatic detection of XML structure by setting the `outline_detection` parameter\nto `false` and selecting the tags that should be considered structure tags. This will split sentences\nusing the `splitting_tags` parameter.',
  ),
)

export type OutlineDetectionOptionStr = v.InferOutput<typeof OutlineDetectionOptionStrSchema>

export const PatchMultilingualGlossaryParametersSchema = v.partial(
  v.object({
    name: GlossaryIdSchema,
    dictionaries: v.pipe(
      v.array(GlossaryDictionarySchema),
      v.description(
        'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
      ),
    ),
  }),
)

export type PatchMultilingualGlossaryParameters = v.InferOutput<
  typeof PatchMultilingualGlossaryParametersSchema
>

export const SpokenTermsListInputSchema = v.object({
  lang: v.pipe(
    v.string(),
    v.description('Language code (ISO 639-1) for this term list.'),
    v.metadata({ examples: ['en'] }),
  ),
  entries: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(300)),
    v.description(
      'Newline-separated list of terms, one term per line. Maximum 300 characters total.\n\nTerms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within a list are not allowed (comparison is case-sensitive).\n',
    ),
    v.metadata({ examples: ['DeepL\nAPI\nwebhook'] }),
  ),
})

export type SpokenTermsListInput = v.InferOutput<typeof SpokenTermsListInputSchema>

export const CreateSpokenTermsParametersSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(1024)),
    v.description('Name for the Spoken Terms collection.'),
    v.metadata({ examples: ['Technical Terms'] }),
  ),
  term_lists: v.pipe(
    v.array(SpokenTermsListInputSchema),
    v.description('Array of term lists, one per language.'),
  ),
})

export type CreateSpokenTermsParameters = v.InferOutput<typeof CreateSpokenTermsParametersSchema>

export const PatchSpokenTermsParametersSchema = v.partial(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description('New name for the Spoken Terms collection.'),
      v.metadata({ examples: ['Updated Technical Terms'] }),
    ),
    term_lists: v.pipe(
      v.array(SpokenTermsListInputSchema),
      v.description('Term lists to merge with existing lists.'),
    ),
  }),
)

export type PatchSpokenTermsParameters = v.InferOutput<typeof PatchSpokenTermsParametersSchema>

export const PutSpokenTermsListParametersSchema = v.object({
  lang: v.pipe(
    v.string(),
    v.description('Language code (ISO 639-1) for this term list.'),
    v.metadata({ examples: ['en'] }),
  ),
  entries: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(300)),
    v.description(
      'Newline-separated list of terms, one term per line. Maximum 300 characters total.\n\nTerms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within a list are not allowed (comparison is case-sensitive).\n',
    ),
    v.metadata({ examples: ['DeepL\nAPI\nwebhook\nintegration'] }),
  ),
})

export type PutSpokenTermsListParameters = v.InferOutput<typeof PutSpokenTermsListParametersSchema>

export const SpokenTermsListSchema = v.partial(
  v.object({
    lang: v.pipe(
      v.string(),
      v.description('Language code (ISO 639-1).'),
      v.metadata({ examples: ['en'] }),
    ),
    entry_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of terms in this list.'),
      v.metadata({ examples: [3] }),
    ),
  }),
)

export type SpokenTermsList = v.InferOutput<typeof SpokenTermsListSchema>

export const SpokenTermsSchema = v.partial(
  v.object({
    spoken_terms_id: v.pipe(
      v.string(),
      v.description('A unique ID assigned to the Spoken Terms collection.'),
      v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the Spoken Terms collection.'),
      v.metadata({ examples: ['Technical Terms'] }),
    ),
    term_lists: v.pipe(
      v.array(SpokenTermsListSchema),
      v.description('List of term lists contained in this collection.'),
    ),
    creation_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The creation time of the Spoken Terms collection in ISO 8601-1:2019 format (e.g.: `2025-08-03T14:16:18.329Z`).',
      ),
      v.metadata({ examples: ['2025-08-03T14:16:18.329Z'] }),
    ),
  }),
)

export type SpokenTerms = v.InferOutput<typeof SpokenTermsSchema>

export const SpokenTermsEntriesSchema = v.partial(
  v.object({
    lang: v.pipe(
      v.string(),
      v.description('Language code (ISO 639-1).'),
      v.metadata({ examples: ['en'] }),
    ),
    entries: v.pipe(
      v.string(),
      v.description('Newline-separated list of terms.'),
      v.metadata({ examples: ['DeepL\nAPI\nwebhook'] }),
    ),
  }),
)

export type SpokenTermsEntries = v.InferOutput<typeof SpokenTermsEntriesSchema>

export const PreserveFormattingOptionSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description(
    'Sets whether the translation engine should respect the original formatting, even if it would usually\ncorrect some aspects.',
  ),
)

export type PreserveFormattingOption = v.InferOutput<typeof PreserveFormattingOptionSchema>

export const PreserveFormattingOptionStrSchema = v.pipe(
  v.optional(v.picklist(['0', '1']), '0'),
  v.description(
    'Sets whether the translation engine should respect the original formatting, even if it would usually\ncorrect some aspects.',
  ),
)

export type PreserveFormattingOptionStr = v.InferOutput<typeof PreserveFormattingOptionStrSchema>

export const ShowBilledCharactersSchema = v.pipe(
  v.boolean(),
  v.description(
    'When true, the response will include the billed_characters parameter, giving the\nnumber of characters from the request that will be counted by DeepL for billing purposes.',
  ),
)

export type ShowBilledCharacters = v.InferOutput<typeof ShowBilledCharactersSchema>

export const SplitSentencesOptionSchema = v.pipe(
  v.optional(v.picklist(['0', '1', 'nonewlines']), '1'),
  v.description(
    'Sets whether the translation engine should first split the input into sentences.\n\nPossible values are:\n  * 0 - no splitting at all, whole input is treated as one sentence\n  * 1 (default when tag_handling is not set to html) - splits on punctuation and on newlines\n  * nonewlines (default when tag_handling=html) - splits on punctuation only, ignoring newlines',
  ),
  v.metadata({ examples: ['1'] }),
)

export type SplitSentencesOption = v.InferOutput<typeof SplitSentencesOptionSchema>

export const SourceLanguageSchema = v.pipe(
  v.string(),
  v.description(
    'Language of the text to be translated. If this parameter is omitted, the API will attempt to\ndetect the language of the text and translate it.\n\nFor the full list of supported source languages, see [supported languages](https://developers.deepl.com/docs/getting-started/supported-languages) or query the [`GET /v3/languages` endpoint](https://developers.deepl.com/docs/languages/using-the-languages-api).',
  ),
  v.metadata({ examples: ['EN'] }),
)

export type SourceLanguage = v.InferOutput<typeof SourceLanguageSchema>

export const TranslationMemoryIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('A unique ID assigned to a translation memory.'),
  v.metadata({ examples: ['a74d88fb-ed2a-4943-a664-a4512398b994'] }),
)

export type TranslationMemoryId = v.InferOutput<typeof TranslationMemoryIdSchema>

export const TranslationMemorySourceLanguageSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The source language of the translation memory.'),
  v.metadata({ examples: ['en'] }),
)

export type TranslationMemorySourceLanguage = v.InferOutput<
  typeof TranslationMemorySourceLanguageSchema
>

export const TranslationMemoryTargetLanguageSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    "The list of target languages available in the translation memory. A translation memory's target language must be compatible with the `target_lang` specified in a translation request.",
  ),
  v.metadata({ examples: ['es'] }),
)

export type TranslationMemoryTargetLanguage = v.InferOutput<
  typeof TranslationMemoryTargetLanguageSchema
>

export const TranslationMemorySchema = v.object({
  translation_memory_id: TranslationMemoryIdSchema,
  name: v.pipe(
    v.string(),
    v.description('Name associated with the translation memory.'),
    v.metadata({ examples: ['Legal'] }),
  ),
  source_language: TranslationMemorySourceLanguageSchema,
  target_languages: v.pipe(
    v.array(TranslationMemoryTargetLanguageSchema),
    v.description('The list of target languages available in the translation memory.'),
    v.metadata({ examples: [['es', 'de']] }),
  ),
  segment_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of segments stored in the translation memory.'),
    v.metadata({ examples: [34] }),
  ),
  creation_time: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The creation time of the translation memory in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
      ),
      v.metadata({ examples: ['2026-04-01T16:34:25.223Z'] }),
    ),
  ),
  updated_time: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time of the last update to the translation memory in the ISO 8601-1:2019 format (e.g.: `2021-08-03T14:16:18.329Z`).',
      ),
      v.metadata({ examples: ['2026-04-01T16:34:25.264Z'] }),
    ),
  ),
})

export type TranslationMemory = v.InferOutput<typeof TranslationMemorySchema>

export const TranslationMemoryTargetSegmentSchema = v.pipe(
  v.object({
    target_segment_id: v.pipe(
      v.string(),
      v.description('A unique ID assigned to the target segment.'),
      v.metadata({ examples: ['9b8a7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d'] }),
    ),
    target_language: TranslationMemoryTargetLanguageSchema,
    target_text: v.pipe(
      v.string(),
      v.description('The translated text.'),
      v.metadata({
        examples: ['Dieser Vertrag unterliegt dem Recht der Bundesrepublik Deutschland.'],
      }),
    ),
    creation_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the translation was added, in the ISO 8601-1:2019 format.'),
        v.metadata({ examples: ['2026-04-01T16:34:25.223Z'] }),
      ),
    ),
    updated_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the translation was last changed, in the ISO 8601-1:2019 format.'),
        v.metadata({ examples: ['2026-04-01T16:34:25.223Z'] }),
      ),
    ),
    last_used_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time the translation was last applied to a translation request, in the ISO 8601-1:2019\nformat. Absent if it has never been used.',
        ),
        v.metadata({ examples: ['2026-08-05T11:02:18.771Z'] }),
      ),
    ),
  }),
  v.description('A translation of a source segment in one target language.'),
)

export type TranslationMemoryTargetSegment = v.InferOutput<
  typeof TranslationMemoryTargetSegmentSchema
>

export const TranslationMemorySegmentSchema = v.pipe(
  v.object({
    source_segment_id: v.pipe(
      v.string(),
      v.description('A unique ID assigned to the source segment.'),
      v.metadata({ examples: ['4f1c2d3e-8a9b-4c5d-9e6f-7a8b9c0d1e2f'] }),
    ),
    source_text: v.pipe(
      v.string(),
      v.description('The source text of the segment.'),
      v.metadata({ examples: ['This agreement is governed by the laws of Germany.'] }),
    ),
    creation_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the segment was added, in the ISO 8601-1:2019 format.'),
        v.metadata({ examples: ['2026-04-01T16:34:25.223Z'] }),
      ),
    ),
    updated_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the segment was last changed, in the ISO 8601-1:2019 format.'),
        v.metadata({ examples: ['2026-04-01T16:34:25.223Z'] }),
      ),
    ),
    last_used_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time the segment was last applied to a translation, in the ISO 8601-1:2019 format. Absent\nif the segment has never been used.',
        ),
        v.metadata({ examples: ['2026-08-05T11:02:18.771Z'] }),
      ),
    ),
    targets: v.pipe(
      v.array(TranslationMemoryTargetSegmentSchema),
      v.description('The translations of this source segment, one per target language.'),
    ),
  }),
  v.description('A source segment stored in a translation memory, with its translations.'),
)

export type TranslationMemorySegment = v.InferOutput<typeof TranslationMemorySegmentSchema>

export const CreateTranslationMemoryExportSchema = v.pipe(
  v.object({
    job_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("The identifier of the export job. Use it to poll the job's status."),
      v.metadata({ examples: ['7c2e5a91-3b8d-4f16-8e0a-6d4c2b7f9a13'] }),
    ),
    parameters: v.partial(v.object({ translation_memory_id: TranslationMemoryIdSchema })),
  }),
  v.description('A reference to a translation memory export job.'),
)

export type CreateTranslationMemoryExport = v.InferOutput<
  typeof CreateTranslationMemoryExportSchema
>

export const TranslationMemoryJobResultSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.picklist(['awaiting_input', 'processing', 'completed', 'failed', 'expired']),
      v.description(
        "The job's current state:\n * `awaiting_input` - the job exists but the file has not been uploaded yet (import only)\n * `processing` - the file was received and is being processed\n * `completed` - the job finished successfully\n * `failed` - the job did not finish; see `error`\n * `expired` - the job is too old to act on; create a new one",
      ),
      v.metadata({ examples: ['completed'] }),
    ),
    status_metadata: v.optional(
      v.pipe(
        v.partial(
          v.object({
            required_action: v.pipe(
              v.string(),
              v.description('What the job is waiting for.'),
              v.metadata({ examples: ['Waiting for upload'] }),
            ),
          }),
        ),
        v.description(
          'Extra context for states that need you to act. Present only when there is something to do.',
        ),
      ),
    ),
    download_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'A short-lived URL to download the exported TMX file from. Present on completed export jobs\nonly. Download the file rather than storing this URL.',
        ),
        v.metadata({
          examples: ['https://assets.deepl.com/download/7c2e5a91-3b8d-4f16-8e0a-6d4c2b7f9a13'],
        }),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time `download_url` stops working, in the ISO 8601-1:2019 format. Present on completed\nexport jobs only.',
        ),
        v.metadata({ examples: ['2026-08-06T16:05:02.771Z'] }),
      ),
    ),
    error: v.optional(
      v.pipe(
        v.partial(
          v.object({
            message: v.pipe(
              v.string(),
              v.description('A description of the failure.'),
              v.metadata({ examples: ['The uploaded file is not valid TMX.'] }),
            ),
          }),
        ),
        v.description('Why the job failed. Present only when `status` is `failed`.'),
      ),
    ),
    translation_memory_id: v.optional(TranslationMemoryIdSchema),
    skipped_segment_count: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'How many segments in the uploaded file were not imported, for example because they were\nmalformed or duplicated an existing segment. Present on completed import jobs only. A non-zero\nvalue does not mean the import failed.',
        ),
        v.metadata({ examples: [12] }),
      ),
    ),
  }),
  v.description('The status of a translation memory job and, once it finishes, its output.'),
)

export type TranslationMemoryJobResult = v.InferOutput<typeof TranslationMemoryJobResultSchema>

export const TranslationMemoryJobSchema = v.pipe(
  v.object({
    job_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The identifier of the job.'),
      v.metadata({ examples: ['0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40'] }),
    ),
    product: v.pipe(
      v.string(),
      v.description('The DeepL product the job belongs to. Always `translation_memory`.'),
      v.metadata({ examples: ['translation_memory'] }),
    ),
    operation: v.pipe(
      v.picklist(['import', 'export']),
      v.description('Which kind of job this is.'),
      v.metadata({ examples: ['import'] }),
    ),
    creation_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the job was created, in the ISO 8601-1:2019 format.'),
      v.metadata({ examples: ['2026-08-06T15:04:25.223Z'] }),
    ),
    updated_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the job last changed state, in the ISO 8601-1:2019 format.'),
      v.metadata({ examples: ['2026-08-06T15:06:11.418Z'] }),
    ),
    source_file: v.optional(
      v.pipe(
        v.partial(
          v.object({
            content_type: v.pipe(
              v.string(),
              v.description('The MIME type declared for the uploaded file.'),
              v.metadata({ examples: ['application/xml'] }),
            ),
            content_length: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The size in bytes declared for the uploaded file.'),
              v.metadata({ examples: [1024] }),
            ),
          }),
        ),
        v.description(
          'The file declared when the import job was created. Omitted for export jobs.',
        ),
      ),
    ),
    parameters: v.pipe(
      v.partial(
        v.object({
          translation_memory_id: TranslationMemoryIdSchema,
          display_name: v.pipe(
            v.string(),
            v.description('The name given to the translation memory the import creates.'),
            v.metadata({ examples: ['Legal'] }),
          ),
        }),
      ),
      v.description(
        'The parameters the job was created with. Import jobs report `display_name`; export jobs report\n`translation_memory_id`.',
      ),
    ),
    results: v.pipe(
      v.array(TranslationMemoryJobResultSchema),
      v.description(
        "The job's outcome. This array always holds exactly one entry. It is an array so that jobs\nproducing multiple outputs can be represented without a breaking change.",
      ),
    ),
  }),
  v.description(
    "The state of a translation memory import or export job. Fields that do not apply to the job's\n`operation` are omitted.",
  ),
)

export type TranslationMemoryJob = v.InferOutput<typeof TranslationMemoryJobSchema>

export const TranslationMemoryThresholdSchema = v.pipe(
  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 75),
  v.description(
    'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
  ),
  v.metadata({ examples: [75] }),
)

export type TranslationMemoryThreshold = v.InferOutput<typeof TranslationMemoryThresholdSchema>

export const TagHandlingOptionSchema = v.pipe(
  v.picklist(['xml', 'html']),
  v.description(
    'Sets which kind of tags should be handled. Options currently available:\n * `xml`\n * `html`',
  ),
  v.metadata({ examples: ['html'] }),
)

export type TagHandlingOption = v.InferOutput<typeof TagHandlingOptionSchema>

export const TagHandlingVersionOptionSchema = v.pipe(
  v.picklist(['v2', 'v1']),
  v.description(
    'Sets which version of the tag handling algorithm should be used. Options currently available:\n* `v1`: Traditional algorithm (will become deprecated in the future).\n* `v2`: Improved algorithm released in October 2025. This is the default.\n\nThe `tag_handling_version` field in the response shows which version was applied.',
  ),
)

export type TagHandlingVersionOption = v.InferOutput<typeof TagHandlingVersionOptionSchema>

export const TagCommaSeparatedListSchema = v.pipe(
  v.string(),
  v.description('Comma-separated list of XML tags.'),
  v.metadata({ examples: ['a,p,span'] }),
)

export type TagCommaSeparatedList = v.InferOutput<typeof TagCommaSeparatedListSchema>

export const NonSplittingTagCommaSeparatedListSchema = v.pipe(
  TagCommaSeparatedListSchema,
  v.description('Comma-separated list of XML tags which never split sentences.'),
)

export type NonSplittingTagCommaSeparatedList = v.InferOutput<
  typeof NonSplittingTagCommaSeparatedListSchema
>

export const TagListSchema = v.pipe(
  v.array(v.string()),
  v.description('List of XML tags.'),
  v.metadata({ examples: [['a', 'p', 'span']] }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const NonSplittingTagListSchema = v.pipe(
  TagListSchema,
  v.description(
    'List of XML tags which never split sentences.\n\n\nFor some XML files, finding tags with textual content and splitting sentences using those tags won\'t yield the best results. The following example shows the engine splitting sentences on `par` tags and proceeding to translate the parts separately, resulting in an incorrect translation:\n * Example request:\n```\n<par>The firm said it had been </par><par> conducting an internal investigation.</par>\n```\n * Example response:\n```\n<par>Die Firma sagte, es sei eine gute Idee gewesen.</par><par> Durchführung einer internen Untersuchung.</par>\n```\n\n\nAs this can lead to bad translations, this type of structure should either be avoided, or the `non_splitting_tags` parameter should be set. The following example shows the same call, with the parameter set to `par`:\n * Example request:\n```\n<par>The firm said it had been </par><par> conducting an internal investigation.</par>\n```\n * Example response:\n```\n<par>Die Firma sagte, dass sie</par><par> eine interne Untersuchung durchgeführt</par><par> habe</par><par>.</par>\n```\n\n\nThis time, the sentence is translated as a whole. The XML tags are now considered markup and copied into the translated sentence. As the translation of the words "had been" has moved to another position in the German sentence, the two par tags are duplicated (which is expected here).',
  ),
)

export type NonSplittingTagList = v.InferOutput<typeof NonSplittingTagListSchema>

export const SplittingTagCommaSeparatedListSchema = v.pipe(
  TagCommaSeparatedListSchema,
  v.description(
    "Comma-separated list of XML tags which always cause splits.\n\n\nSee the example in the `outline_detection` parameter's description.",
  ),
)

export type SplittingTagCommaSeparatedList = v.InferOutput<
  typeof SplittingTagCommaSeparatedListSchema
>

export const SplittingTagListSchema = v.pipe(
  TagListSchema,
  v.description(
    "List of XML tags which always cause splits.\n\n\nSee the example in the `outline_detection` parameter's description.",
  ),
)

export type SplittingTagList = v.InferOutput<typeof SplittingTagListSchema>

export const IgnoreTagCommaSeparatedListSchema = v.pipe(
  TagCommaSeparatedListSchema,
  v.description('Comma-separated list of XML tags that indicate text not to be translated.'),
)

export type IgnoreTagCommaSeparatedList = v.InferOutput<typeof IgnoreTagCommaSeparatedListSchema>

export const IgnoreTagListSchema = v.pipe(
  TagListSchema,
  v.description('List of XML tags that indicate text not to be translated.'),
)

export type IgnoreTagList = v.InferOutput<typeof IgnoreTagListSchema>

export const TargetLanguageSchema = v.pipe(
  v.string(),
  v.description(
    'The language into which the text should be translated.\n\nFor the full list of supported target languages, see [supported languages](https://developers.deepl.com/docs/getting-started/supported-languages) or query the [`GET /v3/languages` endpoint](https://developers.deepl.com/docs/languages/using-the-languages-api).',
  ),
  v.metadata({ examples: ['DE'] }),
)

export type TargetLanguage = v.InferOutput<typeof TargetLanguageSchema>

export const TargetLanguageWriteSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The language for the text improvement.'),
  v.metadata({ examples: ['de'] }),
)

export type TargetLanguageWrite = v.InferOutput<typeof TargetLanguageWriteSchema>

export const UsageResponseSchema = v.partial(
  v.object({
    character_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Characters translated so far in the current billing period.'),
      v.metadata({ examples: [180118] }),
    ),
    character_limit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Current maximum number of characters that can be translated per billing period. If cost control is set, the cost control limit will be returned in this field.',
      ),
      v.metadata({ examples: [1250000] }),
    ),
    document_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Documents translated so far in the current billing period. Only present for accounts with a document limit.',
      ),
    ),
    document_limit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Current maximum number of documents that can be translated per billing period. Only present for accounts with a document limit.',
      ),
    ),
    team_document_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Documents translated by all users in the team so far in the current billing period. Only present for accounts with a team document limit.',
      ),
    ),
    team_document_limit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Current maximum number of documents that can be translated by the team per billing period. Only present for accounts with a team document limit.',
      ),
    ),
    products: v.pipe(
      v.array(
        v.partial(
          v.object({
            product_type: v.pipe(
              v.string(),
              v.description("The type of product (e.g., 'write', 'translate')."),
              v.metadata({ examples: ['write'] }),
            ),
            billing_unit: v.pipe(
              v.picklist(['characters', 'minutes']),
              v.description('The billing unit for this product type.'),
              v.metadata({ examples: ['characters'] }),
            ),
            api_key_unit_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Units used for this product by this API key in the current period.'),
              v.metadata({ examples: [0] }),
            ),
            account_unit_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total units used for this product in the current period.'),
              v.metadata({ examples: [5643] }),
            ),
            api_key_character_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Use api_key_unit_count instead. Characters used for this product by this API key in the current period."',
              ),
              v.metadata({ examples: [0], deprecated: true }),
            ),
            character_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Use account_unit_count instead. Total characters used for this product in the current period."',
              ),
              v.metadata({ examples: [5643], deprecated: true }),
            ),
          }),
        ),
      ),
      v.description('Only present for API Pro users. Per-product usage details.'),
    ),
    api_key_character_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Only present for API Pro users. Total characters used by this API key in the current period.',
      ),
      v.metadata({ examples: [636] }),
    ),
    api_key_character_limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Only present for API Pro users. Character limit for this API key in the current period.',
      ),
      v.metadata({ examples: [1000000000000] }),
    ),
    speech_to_text_milliseconds_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Deprecated. Always returns 0. Use speech_to_text_minutes_count instead.'),
      v.metadata({ examples: [0], deprecated: true }),
    ),
    speech_to_text_milliseconds_limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Deprecated. Always returns 0. Use speech_to_text_minutes_limit instead.'),
      v.metadata({ examples: [0], deprecated: true }),
    ),
    speech_to_text_minutes_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Only present for API Pro users. Minutes of speech-to-text used in the current period. Milliseconds are rounded up to the nearest minute.',
      ),
      v.metadata({ examples: [30] }),
    ),
    speech_to_text_minutes_limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Only present for API Pro users. Maximum minutes of speech-to-text that can be used in the current billing period.',
      ),
      v.metadata({ examples: [600] }),
    ),
    speech_to_speech_minutes_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Only present for API Pro users. Minutes of speech-to-speech used in the current period. Milliseconds are rounded up to the nearest minute.',
      ),
      v.metadata({ examples: [12] }),
    ),
    speech_to_speech_minutes_limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Only present for API Pro users. Maximum minutes of speech-to-speech that can be used in the current billing period.',
      ),
      v.metadata({ examples: [600] }),
    ),
    start_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Only present for API Pro users. Start time of the current billing period (ISO 8601).',
      ),
      v.metadata({ examples: ['2025-05-13T09:18:42Z'] }),
    ),
    end_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Only present for API Pro users. End time of the current billing period (ISO 8601).',
      ),
      v.metadata({ examples: ['2025-06-13T09:18:42Z'] }),
    ),
  }),
)

export type UsageResponse = v.InferOutput<typeof UsageResponseSchema>

export const VoiceFormalitySchema = v.pipe(
  v.optional(v.picklist(['default', 'formal', 'more', 'informal', 'less']), 'default'),
  v.description(
    'Sets whether the translated text should lean towards formal or informal language.\nPossible options are:\n  * `default` - use the default formality for the target language\n  * `formal`/`more` - for a more formal language\n  * `informal`/`less` - for a more informal language',
  ),
  v.metadata({ examples: ['formal'] }),
)

export type VoiceFormality = v.InferOutput<typeof VoiceFormalitySchema>

export const VoiceMessageFormatSchema = v.pipe(
  v.optional(v.picklist(['json', 'msgpack']), 'json'),
  v.description(
    'Message encoding format for WebSocket communication. Determines how messages are serialized and transmitted.\nUsing `json`,  messages are JSON-encoded and sent as TEXT WebSocket frames. All binary fields (such as audio data) are base64-encoded strings.\nUsing `msgpack`, messages are MessagePack-encoded and sent as BINARY WebSocket frames. All binary fields (such as audio data) contain raw binary data.\n\nFor more details, see [Message Encoding](/docs/voice/message-encoding).',
  ),
  v.metadata({ examples: ['json'] }),
)

export type VoiceMessageFormat = v.InferOutput<typeof VoiceMessageFormatSchema>

export const VoiceTargetMediaVoiceSchema = v.pipe(
  v.picklist(['male', 'female', 'match']),
  v.description(
    "Target audio voice selection for synthesized speech. The default voice is language dependent.\nUse `match` for speaker match, which produces translated speech with a voice close to the speaker's voice. Speaker match is only available for target languages whose translated speech is provided by DeepL, not for languages provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\nRequesting `match` for a target language that does not support it is not an error: the session is created and that language's translated speech uses a preset voice instead.\n",
  ),
  v.metadata({ examples: ['female'] }),
)

export type VoiceTargetMediaVoice = v.InferOutput<typeof VoiceTargetMediaVoiceSchema>

export const VoiceSourceMediaContentTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    ' The audio format for streaming, which specifies container, codec, and encoding parameters. See the table below for supported formats. If `audio/auto` is specified, the server will auto-detect the container and codec for all supported combinations, except PCM. That requires explicit encoding parameters. All formats need to be single channel audio.\n \n | Content Type                          | Container                                         | Codec                                     |\n | :------------------------------------ | :------------------------------------------------ | :---------------------------------------- |\n | `audio/auto`                          | Auto-detect: FLAC / Matroska / MPEG / Ogg / WebM  | Auto-detect AAC / FLAC / MP3 / OPUS       |\n | `audio/flac`                          | FLAC (flac)                                       | FLAC                                      |\n | `audio/mpeg`                          | MPEG (mp3/m4a)                                    | MP3                                       |\n | `audio/ogg`                           | Ogg (ogg/oga)                                     | Auto-detect FLAC / OPUS                   |\n | `audio/webm`                          | WebM (webm)                                       | OPUS                                      |\n | `audio/x-matroska`                    | Matroska (mkv/mka)                                | Auto-detect: AAC / FLAC / MP3 / OPUS      |\n | `audio/ogg;codecs=flac`               | Ogg (ogg/oga)                                     | FLAC                                      |\n | `audio/ogg;codecs=opus`               | Ogg (ogg/oga)                                     | OPUS                                      |\n | `audio/pcm;encoding=alaw;rate=8000`   | -                                                 | PCM A-Law 8000 Hz (G.711)                 |\n | `audio/pcm;encoding=ulaw;rate=8000`   | -                                                 | PCM µ-Law 8000 Hz (G.711)                 |\n | `audio/pcm;encoding=s16le;rate=8000`  | -                                                 | PCM signed 16-bit little-endian 8000 Hz   |\n | `audio/pcm;encoding=s16le;rate=16000` | -                                                 | PCM signed 16-bit little-endian 16000 Hz  |\n | `audio/pcm;encoding=s16le;rate=44100` | -                                                 | PCM signed 16-bit little-endian 44100 Hz  |\n | `audio/pcm;encoding=s16le;rate=48000` | -                                                 | PCM signed 16-bit little-endian 48000 Hz  |\n | `audio/webm;codecs=opus`              | WebM (webm)                                       | OPUS                                      |\n | `audio/x-matroska;codecs=aac`         | Matroska (mkv/mka)                                | AAC                                       |\n | `audio/x-matroska;codecs=flac`        | Matroska (mkv/mka)                                | FLAC                                      |\n | `audio/x-matroska;codecs=mp3`         | Matroska (mkv/mka)                                | MP3                                       |\n | `audio/x-matroska;codecs=opus`        | Matroska (mkv/mka)                                | OPUS                                      |\n \n\nWe recommend the following bitrates as good tradeoff between quality and bandwidth:\n - AAC: 96 kbps\n - FLAC: 256 kbps  (16000 Hz)\n - MP3: 128 kbps\n - OPUS: 32 kbps (recommendation for low bandwidth scenarios)\n - PCM: 256 kbps (16000 Hz, default recommendation)\n ',
  ),
  v.metadata({ examples: ['audio/ogg;codecs=opus'] }),
)

export type VoiceSourceMediaContentType = v.InferOutput<typeof VoiceSourceMediaContentTypeSchema>

export const VoiceSourceLanguageSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'The source language of the audio stream. It can be left empty or must be one of the supported Voice API source languages and comply with IETF BCP 47 language tags.\nNote: Some source transcription languages are provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
  ),
  v.metadata({ examples: ['en'] }),
)

export type VoiceSourceLanguage = v.InferOutput<typeof VoiceSourceLanguageSchema>

export const VoiceSourceLanguageModeSchema = v.pipe(
  v.optional(v.picklist(['auto', 'fixed']), 'auto'),
  v.description(
    'Controls how the source_language value is used.\n- `auto`: Treats source language as a hint; server can override\n- `fixed`: Treats source language as mandatory; server must use this language',
  ),
  v.metadata({ examples: ['fixed'] }),
)

export type VoiceSourceLanguageMode = v.InferOutput<typeof VoiceSourceLanguageModeSchema>

export const VoiceTargetLanguagesSchema = v.pipe(
  v.optional(
    v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.maxLength(5),
    ),
    [],
  ),
  v.description(
    'List of target languages for translation. The stream will emit translations for each language. Language identifiers must comply with IETF BCP 47. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
  ),
  v.metadata({ examples: [['de', 'fr', 'es']] }),
)

export type VoiceTargetLanguages = v.InferOutput<typeof VoiceTargetLanguagesSchema>

export const VoiceTargetMediaLanguagesSchema = v.pipe(
  v.optional(
    v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.maxLength(1),
    ),
    [],
  ),
  v.description(
    'List of target languages for which to generate synthesized audio. Languages specified here will automatically be added to target_languages if not already present, ensuring you receive both text translation and audio synthesis for these languages. If omitted, only text transcription and translation will be provided (no audio synthesis). Language identifiers must comply with IETF BCP 47.\nNote: Some translated audio languages are provided through external service partners. See the [supported languages table](/docs/voice/supported-voice-languages) for details.\n',
  ),
  v.metadata({ examples: [['de']] }),
)

export type VoiceTargetMediaLanguages = v.InferOutput<typeof VoiceTargetMediaLanguagesSchema>

export const VoiceTargetMediaContentTypeSchema = v.pipe(
  v.optional(
    v.picklist([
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
    ]),
    'audio/webm;codecs=opus',
  ),
  v.description(
    ' The audio format for synthesized target media streaming.\n Specifies container, codec, and encoding parameters for the audio returned in target_media_chunk messages.\n If not specified, defaults to audio/webm;codecs=opus.\n Only applies when target_media_languages is specified.\n \n | Content Type | Container | Codec |\n | :--- | :--- | :--- |\n | `audio/flac` | FLAC (flac) | FLAC 24000 Hz |\n | `video/mp2t;codecs=aac` | MPEG Transport Stream (Audio only) | AAC 70 kbit/s |\n | `video/mp2t;codecs=opus` | MPEG Transport Stream (Audio only) | OPUS 32 kbit/s |\n | `audio/ogg` | Ogg (ogg/oga) | OPUS 32 kbit/s |\n | `audio/ogg;codecs=flac` | Ogg (ogg/oga) | FLAC 24000 Hz |\n | `audio/ogg;codecs=opus` | Ogg (ogg/oga) | OPUS 32 kbit/s |\n | `audio/opus` | - | OPUS 32 kbit/s |\n | `audio/pcm;encoding=alaw;rate=8000` | - | PCM A-Law 8000 Hz (G.711) |\n | `audio/pcm;encoding=ulaw;rate=8000` | - | PCM µ-Law 8000 Hz (G.711) |\n | `audio/pcm;encoding=s16le;rate=16000` | - | PCM signed 16-bit little-endian 16000 Hz |\n | `audio/pcm;encoding=s16le;rate=24000` | - | PCM signed 16-bit little-endian 24000 Hz |\n | `audio/webm` | WebM (webm) | OPUS 32 kbit/s  |\n | `audio/webm;codecs=opus` | WebM (webm) | OPUS 32 kbit/s |\n | `audio/x-matroska;codecs=aac` | Matroska (mkv/mka) | AAC 70 kbit/s |\n | `audio/x-matroska;codecs=flac` | Matroska (mkv/mka) | FLAC 24000 Hz |\n | `audio/x-matroska;codecs=opus` | Matroska (mkv/mka) | OPUS 32 kbit/s |\n \n We recommend the following formats as good tradeoffs between quality and bandwidth:\n - OPUS (WebM): 32 kbps, recommended for low bandwidth scenarios (default)\n - PCM 24kHz: 384 kbps, high quality',
  ),
  v.metadata({ examples: ['audio/webm;codecs=opus'] }),
)

export type VoiceTargetMediaContentType = v.InferOutput<typeof VoiceTargetMediaContentTypeSchema>

export const VoiceStreamingResponseSchema = v.object({
  streaming_url: v.pipe(
    v.string(),
    v.description(
      'The WebSocket URL to use for establishing [the stream connection](/api-reference/voice/websocket-streaming).\n',
    ),
    v.metadata({ examples: ['wss://api.deepl.com/v3/voice/realtime/connect'] }),
  ),
  token: v.pipe(
    v.string(),
    v.description(
      'A unique ephemeral token for authentication with the streaming endpoint. Pass this as a query parameter when connecting to [the streaming URL](/api-reference/voice/websocket-streaming). This token is ephemeral and valid for a short time and one-time use only.\n',
    ),
    v.metadata({ examples: ['VGhpcyBpcyBhIGZha2UgdG9rZW4K'] }),
  ),
  session_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Internal use only. A unique identifier for the requested stream.\n'),
      v.metadata({ examples: ['4f911080-cfe2-41d4-8269-0e6ec15a0354'] }),
    ),
  ),
})

export type VoiceStreamingResponse = v.InferOutput<typeof VoiceStreamingResponseSchema>

export const WritingStyleSchema = v.pipe(
  v.picklist([
    'academic',
    'business',
    'casual',
    'default',
    'simple',
    'prefer_academic',
    'prefer_business',
    'prefer_casual',
    'prefer_simple',
  ]),
  v.description(
    'Specify a style to rephrase your text in a way that fits your audience and goals.\nThe `prefer_` prefix allows falling back to the default style if the language does not yet support styles.',
  ),
)

export type WritingStyle = v.InferOutput<typeof WritingStyleSchema>

export const WritingToneSchema = v.pipe(
  v.picklist([
    'confident',
    'default',
    'diplomatic',
    'enthusiastic',
    'friendly',
    'prefer_confident',
    'prefer_diplomatic',
    'prefer_enthusiastic',
    'prefer_friendly',
  ]),
  v.description(
    'Specify the desired tone for your text.\nThe `prefer_` prefix allows falling back to the default tone if the language does not yet support tones.',
  ),
)

export type WritingTone = v.InferOutput<typeof WritingToneSchema>

export const UsageBreakdownSchema = v.pipe(
  v.partial(
    v.object({
      total_characters: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of characters used.'),
        v.metadata({ examples: [9619] }),
      ),
      text_translation_characters: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of characters used for text translation.'),
        v.metadata({ examples: [4892] }),
      ),
      document_translation_characters: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of characters used for document translation.'),
        v.metadata({ examples: [0] }),
      ),
      text_improvement_characters: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of characters used for text improvement.'),
        v.metadata({ examples: [4727] }),
      ),
      speech_to_text_minutes: v.pipe(
        v.number(),
        v.description('Duration of speech-to-text usage in minutes.'),
        v.metadata({ examples: [107.46] }),
      ),
    }),
  ),
  v.description('Breakdown of character usage by category.'),
)

export type UsageBreakdown = v.InferOutput<typeof UsageBreakdownSchema>

export const KeyUsageItemSchema = v.pipe(
  v.partial(
    v.object({
      api_key: v.pipe(
        v.string(),
        v.description('Masked API key identifier.'),
        v.metadata({ examples: ['db96****cb2c'] }),
      ),
      api_key_label: v.pipe(
        v.string(),
        v.description('Label associated with the API key.'),
        v.metadata({ examples: ['DeepL API Key Prod'] }),
      ),
      usage: UsageBreakdownSchema,
    }),
  ),
  v.description('Usage statistics for a specific API key and optionally a specific date.'),
)

export type KeyUsageItem = v.InferOutput<typeof KeyUsageItemSchema>

export const KeyAndDayUsageItemSchema = v.pipe(
  v.partial(
    v.object({
      api_key: v.pipe(
        v.string(),
        v.description('Masked API key identifier.'),
        v.metadata({ examples: ['db96****cb2c'] }),
      ),
      api_key_label: v.pipe(
        v.string(),
        v.description('Label associated with the API key.'),
        v.metadata({ examples: ['DeepL API Key Prod'] }),
      ),
      usage_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The usage date. Only present when group_by is "key_and_day".'),
        v.metadata({ examples: ['2025-09-29T00:00:00Z'] }),
      ),
      usage: UsageBreakdownSchema,
    }),
  ),
  v.description('Usage statistics for a specific API key and optionally a specific date.'),
)

export type KeyAndDayUsageItem = v.InferOutput<typeof KeyAndDayUsageItemSchema>

export const AdminUsageReportDataSchema = v.pipe(
  v.partial(
    v.object({
      total_usage: UsageBreakdownSchema,
      start_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start date of the usage report period.'),
        v.metadata({ examples: ['2025-09-29T00:00:00'] }),
      ),
      end_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('End date of the usage report period.'),
        v.metadata({ examples: ['2025-10-01T00:00:00'] }),
      ),
      group_by: v.pipe(
        v.picklist(['key', 'key_and_day']),
        v.description('The grouping method used, if any.'),
        v.metadata({ examples: ['key_and_day'] }),
      ),
      key_usages: v.pipe(
        v.array(KeyUsageItemSchema),
        v.description("Usage statistics grouped by key. Present when group_by='key'."),
      ),
      key_and_day_usages: v.pipe(
        v.array(KeyAndDayUsageItemSchema),
        v.description(
          "Usage statistics grouped by key and day. Present when group_by='key_and_day'.",
        ),
      ),
    }),
  ),
  v.description('Contains the detailed usage statistics for the specified date range.'),
)

export type AdminUsageReportData = v.InferOutput<typeof AdminUsageReportDataSchema>

export const AdminUsageReportSchema = v.pipe(
  v.partial(v.object({ usage_report: AdminUsageReportDataSchema })),
  v.description('The response for admin usage statistics.'),
)

export type AdminUsageReport = v.InferOutput<typeof AdminUsageReportSchema>

export const CustomTagBreakdownSchema = v.pipe(
  v.partial(
    v.object({
      total_characters: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of characters used across character-based services. Voice usage is reported in minutes and is not included in this total.\n',
        ),
        v.metadata({ examples: [380] }),
      ),
      text_translation_characters: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of characters used for text translation.'),
        v.metadata({ examples: [380] }),
      ),
      text_improvement_characters: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of characters used for text improvement.'),
        v.metadata({ examples: [0] }),
      ),
      speech_to_text_minutes: v.pipe(
        v.number(),
        v.description('Duration of speech-to-text usage in minutes.'),
        v.metadata({ examples: [12.5] }),
      ),
      speech_to_speech_minutes: v.pipe(
        v.number(),
        v.description('Duration of speech-to-speech usage in minutes.'),
        v.metadata({ examples: [4.2] }),
      ),
    }),
  ),
  v.description('Breakdown of usage by category for a custom tag.'),
)

export type CustomTagBreakdown = v.InferOutput<typeof CustomTagBreakdownSchema>

export const CustomTagUsageItemSchema = v.pipe(
  v.partial(
    v.object({
      custom_tag: v.pipe(
        v.string(),
        v.description('The custom tag identifier.'),
        v.metadata({ examples: ['example-custom-tag'] }),
      ),
      usage_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The day the usage was recorded. Only returned when `aggregate_by` is `day`.',
        ),
        v.metadata({ examples: ['2026-05-04T00:00:00Z'] }),
      ),
      breakdown: CustomTagBreakdownSchema,
    }),
  ),
  v.description('Usage statistics for a specific custom tag.'),
)

export type CustomTagUsageItem = v.InferOutput<typeof CustomTagUsageItemSchema>

export const CustomTagUsageReportDataSchema = v.pipe(
  v.partial(
    v.object({
      aggregate_by: v.pipe(
        v.picklist(['period', 'day']),
        v.description('The aggregation method used.'),
        v.metadata({ examples: ['period'] }),
      ),
      start_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start date of the usage report period.'),
        v.metadata({ examples: ['2026-05-03T00:00:00'] }),
      ),
      end_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('End date of the usage report period.'),
        v.metadata({ examples: ['2026-05-05T00:00:00'] }),
      ),
      next_page: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Cursor for the next page of results. Null if there are no further pages.'),
        v.metadata({ examples: [2] }),
      ),
      usage: v.pipe(
        v.array(CustomTagUsageItemSchema),
        v.description('List of custom tag usage entries.'),
      ),
    }),
  ),
  v.description('Contains the detailed custom tag usage statistics for the specified date range.'),
)

export type CustomTagUsageReportData = v.InferOutput<typeof CustomTagUsageReportDataSchema>

export const CustomTagUsageReportSchema = v.pipe(
  v.partial(v.object({ custom_tag_usage_report: CustomTagUsageReportDataSchema })),
  v.description('The response for admin custom tag usage statistics.'),
)

export type CustomTagUsageReport = v.InferOutput<typeof CustomTagUsageReportSchema>

export const InfrastructureErrorResponseSchema = v.pipe(
  v.object({
    error: v.object({
      message: v.pipe(
        v.string(),
        v.description('A human-readable description of the error.'),
        v.metadata({ examples: ['Bad Gateway.'] }),
      ),
    }),
  }),
  v.description(
    "Error body returned by DeepL's edge infrastructure for failures that occur before a request reaches the API itself. The message is nested under `error`, unlike the application-level `ErrorResponse`. Clients that parse error bodies should handle both shapes.\n",
  ),
)

export type InfrastructureErrorResponse = v.InferOutput<typeof InfrastructureErrorResponseSchema>

export const ErrorResponseSchema = v.object({
  message: v.pipe(v.string(), v.description('A human-readable description of the error.')),
  code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A machine-readable identifier for the error, when available. Clients should match on this value rather than on `message` when branching on error types.',
      ),
      v.metadata({ examples: ['invalid_content_type'] }),
    ),
  ),
})

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const VoiceTranslateJobSourceContentTypeSchema = v.pipe(
  v.picklist(['audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/flac', 'audio/mp4', 'audio/webm']),
  v.description('The MIME type of the source audio file.'),
)

export type VoiceTranslateJobSourceContentType = v.InferOutput<
  typeof VoiceTranslateJobSourceContentTypeSchema
>

export const JobSourceFileRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The file name of the source audio file.'),
      v.metadata({ examples: ['podcast-episode-42.mp3'] }),
    ),
    content_type: VoiceTranslateJobSourceContentTypeSchema,
    content_length: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(1073741824n),
      ),
      v.description(
        'The size of the source audio file in bytes. Maximum 1 GB (1,073,741,824 bytes).',
      ),
      v.metadata({ examples: [15728640] }),
    ),
  }),
  v.description('Metadata about the source audio file to be uploaded.'),
)

export type JobSourceFileRequest = v.InferOutput<typeof JobSourceFileRequestSchema>

export const JobSourceFileResponseSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The file name of the source audio file.')),
    content_type: v.pipe(v.string(), v.description('The MIME type of the source audio file.')),
    content_length: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The size of the source audio file in bytes.'),
    ),
  }),
  v.description('Metadata about the uploaded source audio file.'),
)

export type JobSourceFileResponse = v.InferOutput<typeof JobSourceFileResponseSchema>

export const VoiceTranslateJobTargetOutputTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The desired output format for the translation target.'),
)

export type VoiceTranslateJobTargetOutputType = v.InferOutput<
  typeof VoiceTranslateJobTargetOutputTypeSchema
>

export const VoiceTranslateJobParametersRequestSchema = v.pipe(
  v.partial(
    v.object({
      source_language: v.intersect([
        SourceLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            'Language of the source audio. If omitted, the language is detected automatically.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Processing parameters for the voice translation job.'),
)

export type VoiceTranslateJobParametersRequest = v.InferOutput<
  typeof VoiceTranslateJobParametersRequestSchema
>

export const VoiceTranslateJobParametersResponseSchema = v.pipe(
  v.partial(
    v.object({
      source_language: v.intersect([
        SourceLanguageSchema,
        v.pipe(v.any(), v.description('Language of the source audio.')),
      ]),
    }),
  ),
  v.description('Processing parameters as applied to the voice translation job.'),
)

export type VoiceTranslateJobParametersResponse = v.InferOutput<
  typeof VoiceTranslateJobParametersResponseSchema
>

export const VoiceTranslateJobTargetRequestSchema = v.pipe(
  v.object({ language: TargetLanguageSchema, type: VoiceTranslateJobTargetOutputTypeSchema }),
  v.description('A translation target specifying the desired output language and format.'),
)

export type VoiceTranslateJobTargetRequest = v.InferOutput<
  typeof VoiceTranslateJobTargetRequestSchema
>

export const VoiceTranslateJobTargetResponseSchema = v.pipe(
  v.object({ language: TargetLanguageSchema, type: VoiceTranslateJobTargetOutputTypeSchema }),
  v.description('A translation target as recorded on the job.'),
)

export type VoiceTranslateJobTargetResponse = v.InferOutput<
  typeof VoiceTranslateJobTargetResponseSchema
>

export const VoiceTranslateCreateJobRequestSchema = v.object({
  source_file: JobSourceFileRequestSchema,
  parameters: v.optional(VoiceTranslateJobParametersRequestSchema),
  targets: v.pipe(
    v.pipe(v.array(VoiceTranslateJobTargetRequestSchema), v.minLength(1)),
    v.description('One or more translation targets. Each target produces a separate result.'),
  ),
})

export type VoiceTranslateCreateJobRequest = v.InferOutput<
  typeof VoiceTranslateCreateJobRequestSchema
>

export const VoiceTranslateCreateJobResponseSchema = v.object({
  job_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique identifier of the created job.'),
  ),
  upload_url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description(
      'The URL to upload the source audio file to via `PUT` with `Content-Type: application/octet-stream`.\nRequires the `Authorization: DeepL-Signature {signature}` header.\nSee [Upload File](/api-reference/jobs-voice-translate#upload-file) for details.',
    ),
  ),
  signature: v.pipe(
    v.string(),
    v.description(
      'A short-lived token used to authorize the file upload. Pass it via the `Authorization` header as `DeepL-Signature {signature}` when uploading to the `upload_url`.',
    ),
  ),
  signed_upload_url: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'A pre-signed upload URL that does not require an authorization header. Only present when `?include=signed_url` is specified.',
      ),
    ),
  ),
})

export type VoiceTranslateCreateJobResponse = v.InferOutput<
  typeof VoiceTranslateCreateJobResponseSchema
>

export const JobUsageSchema = v.partial(
  v.object({
    storage_used: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Total storage used by this job in bytes, including source and output files.'),
    ),
  }),
)

export type JobUsage = v.InferOutput<typeof JobUsageSchema>

export const ResultStatusSchema = v.pipe(
  v.picklist(['pending', 'uploaded', 'processing', 'complete', 'downloaded', 'failed']),
  v.description(
    'The processing status of a target result.\n- `pending`: Job created, awaiting file upload.\n- `uploaded`: File uploaded, awaiting processing.\n- `processing`: Translation in progress.\n- `complete`: Translation complete, result available for download.\n- `downloaded`: Result has been downloaded. Assets are marked for deletion.\n- `failed`: Processing failed. See the `error` field for details.',
  ),
)

export type ResultStatus = v.InferOutput<typeof ResultStatusSchema>

export const VoiceTranslateJobTargetResultSchema = v.pipe(
  v.object({
    status: ResultStatusSchema,
    download_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The URL to download the translated result via `GET`.\nRequires the `Authorization: DeepL-Signature {signature}` header.\nOnly present when `status` is `complete`.\nSee [Download Result](/api-reference/jobs-voice-translate#download-result) for details.',
        ),
      ),
    ),
    signature: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A short-lived token used to authorize the result download. Only present when `status` is `complete`.',
        ),
      ),
    ),
    signed_download_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'A pre-signed download URL that does not require an authorization header. Only present when `status` is `complete` and `?include=signed_url` is specified.',
        ),
      ),
    ),
    error: v.optional(
      v.pipe(
        ErrorResponseSchema,
        v.description(
          'Details about the processing failure. Only present when `status` is `failed`.',
        ),
      ),
    ),
  }),
  v.description('The processing result for a single translation target.'),
)

export type VoiceTranslateJobTargetResult = v.InferOutput<
  typeof VoiceTranslateJobTargetResultSchema
>

export const VoiceTranslateJobStatusResponseSchema = v.object({
  job_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique identifier of the job.'),
  ),
  product: v.pipe(
    v.string(),
    v.description('The product identifier.'),
    v.metadata({ examples: ['voice'] }),
  ),
  operation: v.pipe(
    v.string(),
    v.description('The operation identifier.'),
    v.metadata({ examples: ['translate'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the job was created (ISO 8601).'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the job was last updated (ISO 8601).'),
  ),
  usage: JobUsageSchema,
  source_file: JobSourceFileResponseSchema,
  parameters: VoiceTranslateJobParametersResponseSchema,
  targets: v.pipe(
    v.array(VoiceTranslateJobTargetResponseSchema),
    v.description('The translation targets as specified in the create request.'),
  ),
  results: v.pipe(
    v.array(VoiceTranslateJobTargetResultSchema),
    v.description('Per-target processing results, in the same order as the `targets` array.'),
  ),
})

export type VoiceTranslateJobStatusResponse = v.InferOutput<
  typeof VoiceTranslateJobStatusResponseSchema
>

export const QualityEvaluationProcessingSchema = v.object({
  job_id: v.pipe(v.string(), v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] })),
  status: v.pipe(v.literal('processing'), v.metadata({ examples: ['processing'] })),
})

export type QualityEvaluationProcessing = v.InferOutput<typeof QualityEvaluationProcessingSchema>

export const QualityEvaluationSpanSchema = v.pipe(
  v.object({
    start: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Inclusive start index. A 0-based Unicode code-point offset.'),
      v.metadata({ examples: [23] }),
    ),
    end: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Exclusive end index. A 0-based Unicode code-point offset.'),
      v.metadata({ examples: [31] }),
    ),
  }),
  v.description(
    "A half-open `[start, end)` range of Unicode code points within a segment's source or target text. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
  ),
)

export type QualityEvaluationSpan = v.InferOutput<typeof QualityEvaluationSpanSchema>

export const QualityEvaluationAppliedGlossaryTermPairSchema = v.pipe(
  v.object({
    source_term: v.pipe(
      v.string(),
      v.description('The source term, as defined in the glossary.'),
      v.metadata({ examples: ['forecast'] }),
    ),
    target_term: v.pipe(
      v.string(),
      v.description('The target term, as applied to the translation.'),
      v.metadata({ examples: ['Prognose'] }),
    ),
    ranges: v.pipe(
      v.array(QualityEvaluationSpanSchema),
      v.description(
        'Spans in `target` where the target term was applied, using the same convention as `source_spans` and `target_spans`. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).',
      ),
    ),
  }),
  v.description("A glossary term pair that was applied to the segment's translation."),
)

export type QualityEvaluationAppliedGlossaryTermPair = v.InferOutput<
  typeof QualityEvaluationAppliedGlossaryTermPairSchema
>

export const QualityEvaluationIssueSchema = v.object({
  type: v.pipe(
    v.picklist(['Accuracy', 'Fluency', 'Style', 'Miscellaneous', 'InternalTQEError']),
    v.description(
      'Top-level category of the issue. See [Type and sub-type values](/api-reference/quality-evaluations/poll#type-and-sub-type-values).',
    ),
    v.metadata({ examples: ['Accuracy'] }),
  ),
  sub_type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'Finer-grained category within `type`. See [Type and sub-type values](/api-reference/quality-evaluations/poll#type-and-sub-type-values).',
    ),
    v.metadata({ examples: ['Mistranslation'] }),
  ),
  severity: v.pipe(
    v.picklist(['Critical', 'Major', 'Minor']),
    v.description(
      'How serious the issue is. See [Severity values](/api-reference/quality-evaluations/poll#severity-values).',
    ),
    v.metadata({ examples: ['Critical'] }),
  ),
  explanation: v.pipe(
    v.string(),
    v.description('Description of the issue. May span multiple sentences.'),
    v.metadata({
      examples: [
        "The source says revenue was '5% above forecast' but the translation says '5 % unter der Prognose' (5% below forecast). This completely reverses the meaning and has financial implications.",
      ],
    }),
  ),
  source_spans: v.pipe(
    v.array(QualityEvaluationSpanSchema),
    v.description(
      "Spans on the segment's source text where this issue applies. Empty if no source-side highlight. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
    ),
  ),
  target_spans: v.pipe(
    v.array(QualityEvaluationSpanSchema),
    v.description(
      "Spans on the segment's target text where this issue applies. Empty if no target-side highlight. See [Span ranges](/api-reference/quality-evaluations/poll#span-ranges).",
    ),
  ),
})

export type QualityEvaluationIssue = v.InferOutput<typeof QualityEvaluationIssueSchema>

export const QualityEvaluationSegmentSchema = v.object({
  segment_index: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Zero-based index of this segment within the document, in reading order.'),
    v.metadata({ examples: [0] }),
  ),
  segment_score: v.pipe(
    v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
      v.minValue(0),
      v.maxValue(100),
    ),
    v.description('Quality score for this segment, where 0 is lowest and 100 is highest.'),
    v.metadata({ examples: [38.5] }),
  ),
  source: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The segment's source text as the evaluation read it. `source_spans` are offsets into this text. Omitted when the text is unavailable. See [Segment text](/api-reference/quality-evaluations/poll#segment-text).",
      ),
      v.metadata({ examples: ['Our Q3 revenue came in 5% above forecast.'] }),
    ),
  ),
  target: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The segment's translated text as the evaluation read it. `target_spans` are offsets into this text. Omitted when the text is unavailable. See [Segment text](/api-reference/quality-evaluations/poll#segment-text).",
      ),
      v.metadata({ examples: ['Unser Q3-Umsatz lag 5 % unter der Prognose.'] }),
    ),
  ),
  applied_glossary_term_pairs: v.optional(
    v.pipe(
      v.array(QualityEvaluationAppliedGlossaryTermPairSchema),
      v.description(
        'Glossary term pairs applied to this segment when the document was translated, so you can tell which customizations were in play where an issue was reported. Omitted when no term pair was applied.',
      ),
    ),
  ),
  errors: v.pipe(
    v.array(QualityEvaluationIssueSchema),
    v.description('Quality issues identified in this segment. Empty if no issues were found.'),
  ),
})

export type QualityEvaluationSegment = v.InferOutput<typeof QualityEvaluationSegmentSchema>

export const QualityEvaluationDoneSchema = v.object({
  job_id: v.pipe(v.string(), v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] })),
  status: v.pipe(v.literal('done'), v.metadata({ examples: ['done'] })),
  segments: v.pipe(
    v.array(QualityEvaluationSegmentSchema),
    v.description('One entry per evaluated segment of the document, in reading order.'),
  ),
})

export type QualityEvaluationDone = v.InferOutput<typeof QualityEvaluationDoneSchema>

export const QualityEvaluationFailedSchema = v.object({
  job_id: v.pipe(v.string(), v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] })),
  status: v.pipe(v.literal('error'), v.metadata({ examples: ['error'] })),
  error: v.object({
    code: v.pipe(
      v.string(),
      v.description('Machine-readable error code. Currently always `evaluation_failed`.'),
      v.metadata({ examples: ['evaluation_failed'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Error message.'),
      v.metadata({ examples: ['The evaluation pipeline encountered an unexpected error.'] }),
    ),
  }),
})

export type QualityEvaluationFailed = v.InferOutput<typeof QualityEvaluationFailedSchema>

export const QualityEvaluationApiErrorSchema = v.object({
  message: v.pipe(v.string(), v.description('Error message.')),
})

export type QualityEvaluationApiError = v.InferOutput<typeof QualityEvaluationApiErrorSchema>

export const CustomReportingTagParamsSchema = v.pipe(v.string(), v.maxCodePoints(100))
export const DocumentIDParamsSchema = v.string()
export const VoiceTranslateJobIdParamParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['a74d88fb-ed2a-4943-a664-a4512398b994'] }),
)
export const VoiceTranslateJobIncludeParamParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.literal('signed_url')),
)
export const GlossaryIDParamsSchema = v.string()
export const SpokenTermsIDParamsSchema = v.string()
export const SourceLanguageParamsSchema = SourceLanguageSchema
export const TargetLanguageParamsSchema = TargetLanguageSchema

export const XTraceIDHeaderSchema = v.string()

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
      schema: v.partial(
        v.object({
          message: v.pipe(v.string(), v.description('Generic description of the error.')),
          detail: v.pipe(v.string(), v.description('More specific description of the error.')),
        }),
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
      schema: v.union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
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
      schema: v.union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
    },
  },
}
export const ServiceUnavailableResponse = {
  description: 'Resource currently unavailable. Try again later.',
  content: {
    'application/json': {
      schema: v.union([ErrorResponseSchema, InfrastructureErrorResponseSchema]),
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
  query: v.object({
    start_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    end_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    group_by: v.optional(v.picklist(['key', 'key_and_day'])),
  }),
  response: AdminUsageReportSchema,
})

export const getV2AdminAnalyticsCustomTagsHandler = defineHandler({
  query: v.object({
    start_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    end_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    aggregate_by: v.optional(v.picklist(['period', 'day']), 'period'),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: CustomTagUsageReportSchema,
})

export const getV2AdminDeveloperKeysHandler = defineHandler({ response: v.array(ApiKeySchema) })

export const postV2AdminDeveloperKeysHandler = defineHandler({
  json: v.partial(v.object({ label: ApiKeyLabelSchema })),
  response: ApiKeySchema,
})

export const putV2AdminDeveloperKeysDeactivateHandler = defineHandler({
  json: v.object({ key_id: ApiKeyIdSchema }),
  response: ApiKeySchema,
})

export const putV2AdminDeveloperKeysLabelHandler = defineHandler({
  json: v.object({
    key_id: ApiKeyIdSchema,
    label: v.pipe(
      v.string(),
      v.description('API key label.'),
      v.metadata({ examples: ['developer key prod'] }),
    ),
  }),
  response: ApiKeySchema,
})

export const putV2AdminDeveloperKeysLimitsHandler = defineHandler({
  json: v.object({
    key_id: ApiKeyIdSchema,
    characters: v.optional(ApiKeyUsageCharactersSchema),
    speech_to_text_milliseconds: v.optional(ApiKeyUsageSpeechToTextMillisecondsSchema),
    speech_to_speech_milliseconds: v.optional(ApiKeyUsageSpeechToSpeechMillisecondsSchema),
  }),
  response: ApiKeySchema,
})

export const postV2TranslateHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-deepl-reporting-tag': v.pipe(v.string(), v.maxCodePoints(100)) }),
  ),
  form: v.object({
    text: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.metadata({ examples: ['Hello, World!'] }))),
      ),
      v.description(
        'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified many times in a single request, within the request size limit (128KiB). Translations are returned in the same order as they are requested. Each text in the array is translated independently — texts do not share context with each other.',
      ),
    ),
    source_lang: v.optional(SourceLanguageSchema),
    target_lang: TargetLanguageSchema,
    context: v.optional(ContextSchema),
    show_billed_characters: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'When true, the response will include the billed_characters parameter, giving the\nnumber of characters from the request that will be counted by DeepL for billing purposes.',
        ),
      ),
    ),
    split_sentences: v.optional(SplitSentencesOptionSchema),
    preserve_formatting: v.optional(PreserveFormattingOptionStrSchema),
    formality: v.optional(FormalitySchema),
    model_type: v.optional(ModelTypeSchema),
    glossary_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
        ),
        v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }),
      ),
    ),
    glossary_ids: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(v.string(), v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] })),
          ),
          v.maxLength(5),
        ),
        v.description(
          "Comma-separated list of up to 5 glossary IDs to use for the translation. Each glossary's matching terms are applied to the translation. May also be sent as a repeated parameter.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
        ),
      ),
    ),
    translation_memory_id: v.optional(TranslationMemoryIdSchema),
    translation_memory_threshold: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(100),
        ),
        '75',
      ),
      v.description(
        'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
      ),
      v.metadata({ examples: [75], default: 75 }),
    ),
    style_profile_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
        ),
        v.metadata({ examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'] }),
      ),
    ),
    tag_handling: v.optional(TagHandlingOptionSchema),
    outline_detection: v.optional(OutlineDetectionOptionStrSchema),
    enable_beta_languages: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('This parameter is maintained for backward compatibility and has no effect.'),
      v.metadata({ deprecated: true }),
    ),
    non_splitting_tags: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: ['non_splitting_tag'] }))),
        ),
        v.description('Comma-separated list of XML tags which never split sentences.'),
      ),
    ),
    splitting_tags: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: ['splitting_tag'] }))),
        ),
        v.description('Comma-separated list of XML tags which always cause splits.'),
      ),
    ),
    ignore_tags: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: ['ignore_tag'] }))),
        ),
        v.description('Comma-separated list of XML tags that indicate text not to be translated.'),
      ),
    ),
  }),
  json: v.object({
    text: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['Hello, World!'] }))),
      v.description(
        'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified\nmany times in a single request, within the request size limit (128KiB). Translations are returned\nin the same order as they are requested. Each text in the array is translated independently — texts\ndo not share context with each other.',
      ),
    ),
    source_lang: v.optional(SourceLanguageSchema),
    target_lang: TargetLanguageSchema,
    context: v.optional(ContextSchema),
    show_billed_characters: v.optional(ShowBilledCharactersSchema),
    split_sentences: v.optional(SplitSentencesOptionSchema),
    preserve_formatting: v.optional(PreserveFormattingOptionSchema),
    formality: v.optional(FormalitySchema),
    model_type: v.optional(ModelTypeSchema),
    glossary_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
        ),
        v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }),
      ),
    ),
    glossary_ids: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(v.string(), v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] })),
          ),
          v.maxLength(5),
        ),
        v.description(
          "Specify up to 5 glossaries to use for the translation, as an array of glossary IDs. Each glossary's matching terms are applied to the translation.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
        ),
      ),
    ),
    style_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.\n\nAll `model_type` values are supported.',
        ),
        v.metadata({ examples: ['7ff9bfd6-cd85-4190-8503-d6215a321519'] }),
      ),
    ),
    translation_memory_id: v.optional(TranslationMemoryIdSchema),
    translation_memory_threshold: v.optional(TranslationMemoryThresholdSchema),
    custom_instructions: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['Use a friendly, diplomatic tone'] }))),
        v.description(
          'Specify a list of instructions to customize the translation behavior. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.',
        ),
      ),
    ),
    style_profile_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
        ),
        v.metadata({ examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'] }),
      ),
    ),
    tag_handling: v.optional(TagHandlingOptionSchema),
    tag_handling_version: v.optional(TagHandlingVersionOptionSchema),
    outline_detection: v.optional(OutlineDetectionOptionSchema),
    enable_beta_languages: v.pipe(
      v.optional(v.boolean(), false),
      v.description('This parameter is maintained for backward compatibility and has no effect.'),
      v.metadata({ deprecated: true }),
    ),
    non_splitting_tags: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['non_splitting_tag'] }))),
        v.description('Comma-separated list of XML tags which never split sentences.'),
      ),
    ),
    splitting_tags: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['splitting_tag'] }))),
        v.description('Comma-separated list of XML tags which always cause splits.'),
      ),
    ),
    ignore_tags: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['ignore_tag'] }))),
        v.description('Comma-separated list of XML tags that indicate text not to be translated.'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      translations: v.pipe(
        v.array(
          v.partial(
            v.object({
              detected_source_language: v.pipe(
                v.string(),
                v.description(
                  'The language detected in the source text. It reflects the value of the `source_lang` parameter, when specified.',
                ),
                v.metadata({ examples: ['EN'] }),
              ),
              text: v.pipe(
                v.string(),
                v.description('The translated text.'),
                v.metadata({ examples: ['Hallo, Welt!'] }),
              ),
              billed_characters: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Number of characters counted by DeepL for billing purposes. Only present if the show_billed_characters parameter is set to true.',
                ),
                v.metadata({ examples: [42] }),
              ),
              model_type_used: v.pipe(
                v.string(),
                v.description(
                  'Indicates the translation model used. Only present if model_type parameter is included in the request.',
                ),
                v.metadata({ examples: ['quality_optimized'] }),
              ),
              tag_handling_version: v.pipe(
                v.picklist(['v2', 'v1']),
                v.description(
                  "The version of the tag handling algorithm used for the translation. Only present when the `tag_handling` parameter (`xml` or `html`) is set. If you don't specify `tag_handling_version`, this shows the default that was applied.",
                ),
                v.metadata({ examples: ['v2'] }),
              ),
            }),
          ),
        ),
        v.minLength(1),
      ),
    }),
  ),
})

export const postV2DocumentHandler = defineHandler({
  form: v.object({
    source_lang: v.optional(SourceLanguageSchema),
    target_lang: TargetLanguageSchema,
    file: v.pipe(
      v.file(),
      v.description(
        "The document file to be translated. The file name should be included in this part's content disposition. As an alternative, the filename parameter can be used. The following file types and extensions are supported:\n  * `docx` - Microsoft Word Document\n  * `pptx` - Microsoft PowerPoint Document\n  * `xlsx` - Microsoft Excel Document\n  * `xlsm` - Microsoft Excel Macro-Enabled Workbook\n  * `pdf` - Portable Document Format\n  * `htm / html` - HTML Document\n  * `txt` - Plain Text Document\n  * `xlf / xliff` - XLIFF Document (versions 1.2, 2.0, and 2.1)\n  * `srt` - SRT Document\n  * `vtt` - WebVTT Subtitle Document\n  * `idml` - Adobe InDesign Markup Language\n  * `xml` - XML Document\n  * `json` - JSON Document\n  * `yaml / yml` - YAML Document\n  * `properties` - Java Properties Document\n  * `strings` - iOS/macOS Strings Document\n  * `md / markdown` - Markdown Document\n  * `dita` - DITA topic (Darwin Information Typing Architecture)\n  * `mif` - Adobe FrameMaker Interchange Format\n  * `zip` - SCORM Package (e-learning content)\n  * `odt` - OpenDocument Text Document\n  * `rtf` - Rich Text Format Document\n  * `resx` - .NET Resource Document\n  * `jpeg` / `jpg` / `png` - Image",
      ),
    ),
    filename: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The name of the uploaded file. Can be used as an alternative to including the file name in the file part's content disposition.",
        ),
      ),
    ),
    output_format: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'File extension of desired format of translated file, for example: `docx`. If unspecified, by default the translated file will be in the same format as the input file.\n',
        ),
      ),
    ),
    input_conversion_options: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Comma-separated list of `key:value` conversion options, prefixed with a version, that control how the input document is converted before translation. For example: `version:1,suppress-image-types:all`.\n\nSupported keys:\n\n  * `suppress-image-types` - Leaves the specified types of images embedded in the document untranslated. The value is a hyphen-separated list of image content types (for example `logo-photo` suppresses logos and photos), or `all` to suppress every embedded image. Recognized image content types: `logo`, `icon`, `decorative`, `barcode`, `formula`, `signature`, `handwriting`, `stamp`, `screenshot`, `diagram`, `chart`, `photo`, `illustration`, `comic`, `music`, `infographic`, `table`, `text`, `other`, `unknown`. Only `pptx` documents support this key.\n  * `json-placeholders` - Controls how brace-delimited placeholders in `json` string values are handled. `protect` (the default) keeps identifier-shaped placeholders such as `{stars}` or `{{userName}}` verbatim so they are not translated; `translate` translates them along with the surrounding text. ICU MessageFormat skeletons such as `{count, plural, one {# item} other {# items}}` are always protected, with only the branch text translated, in both modes. Multi-word groups such as `{see note}` are treated as translatable text in both modes.\n\nFor other file types this parameter is ignored. Unrecognized keys are ignored.',
        ),
        v.metadata({ examples: ['version:1,suppress-image-types:all'] }),
      ),
    ),
    formality: v.optional(FormalitySchema),
    glossary_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A unique ID assigned to a glossary. To check glossary support for a language pair, call `GET /v3/languages?resource=translate_document` and verify the `glossary` feature key is present on both the source and target language.\n\nRequires the `source_lang` parameter. The request returns a `400` if `source_lang` is omitted.\n\nCannot be used together with `glossary_ids`.',
        ),
        v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }),
      ),
    ),
    glossary_ids: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(v.string(), v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] })),
          ),
          v.maxLength(5),
        ),
        v.description(
          "Comma-separated list of up to 5 glossary IDs to use for the translation. Each glossary's matching terms are applied to the translated document. May also be sent as a repeated parameter.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nRequires the `source_lang` parameter. The request returns a `400` if `source_lang` is omitted.\n\nCannot be used together with `glossary_id`.",
        ),
      ),
    ),
    style_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.',
        ),
        v.metadata({ examples: ['7ff9bfd6-cd85-4190-8503-d6215a321519'] }),
      ),
    ),
    translation_memory_id: v.optional(TranslationMemoryIdSchema),
    translation_memory_threshold: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(100),
        ),
        '75',
      ),
      v.description(
        'The minimum matching percentage required for a translation memory segment to be applied (recommended to be 75% or higher). A value below 50 is treated as 50.',
      ),
      v.metadata({ examples: [75], default: 75 }),
    ),
    custom_instructions: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specify a list of instructions to customize the translation behavior, as a JSON array of strings, for example `["Use a friendly, diplomatic tone"]`. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.\n\nRejected with `400` before the upload is accepted if the value is not a JSON array of strings or exceeds these limits.',
        ),
        v.metadata({ examples: ['["Use a friendly, diplomatic tone"]'] }),
      ),
    ),
    style_profile_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied once the\ndocument's source language is known: the glossaries with a dictionary for the language pair, the\nstyle rule list for the target language, and the translation memories whose source language matches\nthe document. A component that does not fit the language pair is left out; this is not an error.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`.\nA style profile that does not exist or that your account cannot access is not rejected at upload:\nthe document status reports an error with the message `Style profile not found.`.",
        ),
        v.metadata({ examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'] }),
      ),
    ),
    enable_watermark: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'When `true`, adds a "Translated by DeepL" watermark to the translated document.\n\nOnly supported for `docx` and `pdf` output. For all other output formats the parameter is ignored and the document is returned without a watermark.',
      ),
    ),
    enable_quality_evaluation: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        '(beta) When `true`, DeepL also evaluates the finished translation and returns a `quality_evaluation_job_id`. Poll [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll) with it for a per-segment report of translation issues. The translation itself is unaffected.\n\n**Important:** Available to select customers; contact your customer success manager to enable it. Supported for `docx`, `pptx`, `pdf`, `srt`, `idml`, `xml`, `dita`, `mif`, and XLIFF 2.1 uploads, and for the [supported language pairs](/api-reference/quality-evaluations/poll#supported-language-pairs) only.\n\nRejected before the upload is accepted: `403` if quality evaluation is not enabled for the account, `400` for an ineligible file type, an unsupported language pair, or a value other than `true` or `false`.',
      ),
    ),
    enable_beta_languages: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('This parameter is maintained for backward compatibility and has no effect.'),
      v.metadata({ deprecated: true }),
    ),
  }),
  response: v.partial(
    v.object({
      document_id: v.pipe(
        v.string(),
        v.description(
          'A unique ID assigned to the uploaded document and the translation process. Must be used when referring to this particular document in subsequent API requests.',
        ),
        v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] }),
      ),
      document_key: v.pipe(
        v.string(),
        v.description(
          'A unique key that is used to encrypt the uploaded document as well as the resulting translation on the server side. Must be provided with every subsequent API request regarding this particular document.',
        ),
        v.metadata({
          examples: ['0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A'],
        }),
      ),
      quality_evaluation_job_id: v.pipe(
        v.string(),
        v.description(
          '(beta) A unique ID assigned to the quality evaluation. Returned only when the request set `enable_quality_evaluation=true`. Use it to retrieve the report from [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll).',
        ),
        v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] }),
      ),
    }),
  ),
})

export const postV2DocumentDocumentIdHandler = defineHandler({
  param: v.object({ document_id: v.string() }),
  form: DocumentKeySchema,
  json: DocumentKeySchema,
  response: v.object({
    document_id: v.pipe(
      v.string(),
      v.description(
        'A unique ID assigned to the uploaded document and the requested translation process. The same ID that was used when requesting the translation status.',
      ),
      v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] }),
    ),
    status: v.pipe(
      v.picklist(['queued', 'translating', 'done', 'error']),
      v.description(
        'A short description of the state the document translation process is currently in. Possible values are:\n * `queued` - the translation job is waiting in line to be processed\n * `translating` - the translation is currently ongoing\n * `done` - the translation is done and the translated document is ready for download\n * `error` - an irrecoverable error occurred while translating the document',
      ),
      v.metadata({ examples: ['done'] }),
    ),
    seconds_remaining: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Estimated number of seconds until the translation is done.\nThis parameter is only included while `status` is `"translating"`.',
        ),
      ),
    ),
    billed_characters: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of characters billed to your account. The characters will only be billed after a successful download request.',
        ),
        v.metadata({ examples: [1337] }),
      ),
    ),
    error_message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A short description of the error, if available.\nNote that the content is subject to change.\nThis parameter may be included if an error occurred during translation.',
        ),
        v.metadata({ examples: ['Only available if document status is error'] }),
      ),
    ),
  }),
})

export const postV2DocumentDocumentIdResultHandler = defineHandler({
  param: v.object({ document_id: v.string() }),
  form: DocumentKeySchema,
  json: DocumentKeySchema,
})

export const getV2GlossaryLanguagePairsHandler = defineHandler({
  response: v.partial(
    v.object({
      supported_languages: v.pipe(
        v.array(
          v.object({
            source_lang: v.pipe(
              v.string(),
              v.description(
                'The language in which the source texts in the glossary are specified.',
              ),
              v.metadata({ examples: ['en'] }),
            ),
            target_lang: v.pipe(
              v.string(),
              v.description(
                'The language in which the target texts in the glossary are specified.',
              ),
              v.metadata({ examples: ['de'] }),
            ),
          }),
        ),
        v.description('The list of supported languages'),
      ),
    }),
  ),
})

export const getV2GlossariesHandler = defineHandler({
  response: v.partial(v.object({ glossaries: v.array(MonolingualGlossarySchema) })),
})

export const postV2GlossariesHandler = defineHandler({
  form: CreateGlossaryParametersSchema,
  json: CreateGlossaryParametersSchema,
  response: MonolingualGlossarySchema,
})

export const getV2GlossariesGlossaryIdHandler = defineHandler({
  param: v.object({ glossary_id: v.string() }),
  response: MonolingualGlossarySchema,
})

export const deleteV2GlossariesGlossaryIdHandler = defineHandler({
  param: v.object({ glossary_id: v.string() }),
})

export const getV2GlossariesGlossaryIdEntriesHandler = defineHandler({
  param: v.object({ glossary_id: v.string() }),
  header: v.object({ accept: v.optional(v.string(), 'text/tab-separated-values') }),
})

export const postV2WriteRephraseHandler = defineHandler({
  form: v.object({
    text: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.metadata({ examples: ['this is a example sentence to imprve'] })),
        ),
      ),
      v.description(
        'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
      ),
    ),
    target_lang: v.optional(TargetLanguageWriteSchema),
    writing_style: v.optional(WritingStyleSchema),
    tone: v.optional(WritingToneSchema),
  }),
  json: v.object({
    text: v.pipe(
      v.array(
        v.pipe(v.string(), v.metadata({ examples: ['this is a example sentence to imprve'] })),
      ),
      v.description(
        'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
      ),
    ),
    target_lang: v.optional(TargetLanguageWriteSchema),
    writing_style: v.optional(WritingStyleSchema),
    tone: v.optional(WritingToneSchema),
  }),
  response: v.partial(
    v.object({
      improvements: v.pipe(
        v.array(
          v.partial(
            v.object({
              detected_source_language: v.pipe(
                v.string(),
                v.description('The language detected in the source text.'),
                v.metadata({ examples: ['en'] }),
              ),
              target_language: v.pipe(
                v.string(),
                v.description('The target language specified by the request.'),
                v.metadata({ examples: ['en-US'] }),
              ),
              text: v.pipe(
                v.string(),
                v.description('The improved text.'),
                v.metadata({ examples: ['This is a sample sentence to improve.'] }),
              ),
            }),
          ),
        ),
        v.minLength(1),
      ),
    }),
  ),
})

export const postV2WriteCorrectHandler = defineHandler({
  form: v.object({
    text: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(v.string(), v.metadata({ examples: ['this is a example sentence to imprve'] })),
        ),
      ),
      v.description(
        'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
      ),
    ),
    target_lang: v.optional(TargetLanguageWriteSchema),
  }),
  json: v.object({
    text: v.pipe(
      v.array(
        v.pipe(v.string(), v.metadata({ examples: ['this is a example sentence to imprve'] })),
      ),
      v.description(
        'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
      ),
    ),
    target_lang: v.optional(TargetLanguageWriteSchema),
  }),
  response: v.partial(
    v.object({
      improvements: v.pipe(
        v.array(
          v.partial(
            v.object({
              detected_source_language: v.pipe(
                v.string(),
                v.description('The language detected in the source text.'),
                v.metadata({ examples: ['en'] }),
              ),
              target_language: v.pipe(
                v.string(),
                v.description('The target language specified by the request.'),
                v.metadata({ examples: ['en-US'] }),
              ),
              text: v.pipe(
                v.string(),
                v.description('The corrected text.'),
                v.metadata({ examples: ['This is a sample sentence to improve.'] }),
              ),
            }),
          ),
        ),
        v.minLength(1),
      ),
    }),
  ),
})

export const getV2UsageHandler = defineHandler({ response: UsageResponseSchema })

export const getV2LanguagesHandler = defineHandler({
  query: v.object({ type: v.optional(v.picklist(['source', 'target']), 'source') }),
  response: v.array(
    v.object({
      language: v.pipe(
        v.string(),
        v.description('The language code of the given language.'),
        v.metadata({ examples: ['DE'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the language in English.'),
        v.metadata({ examples: ['German'] }),
      ),
      supports_formality: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Denotes formality support in case of a target language listing.'),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  ),
})

export const getV3GlossariesHandler = defineHandler({
  response: v.partial(v.object({ glossaries: v.array(MultilingualGlossarySchema) })),
})

export const postV3GlossariesHandler = defineHandler({
  form: v.object({
    name: v.pipe(
      v.string(),
      v.description('Name to be associated with the glossary.'),
      v.metadata({ examples: ['My Glossary'] }),
    ),
    dictionaries: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                source_lang: GlossarySourceLanguageSchema,
                target_lang: MultilingualGlossaryTargetLanguageSchema,
                entries: GlossaryEntriesSchema,
                entries_format: GlossaryEntriesFormatSchema,
                entry_count: v.pipe(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description('The number of entries in the glossary.'),
                  ),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description(
              'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
            ),
          ),
        ),
      ),
      v.description('Dictionaries to populate the glossary with.'),
    ),
  }),
  json: CreateMultilingualGlossaryParametersSchema,
  response: MultilingualGlossarySchema,
})

export const getV3GlossariesGlossaryIdHandler = defineHandler({
  param: v.object({ glossary_id: v.string() }),
  response: MultilingualGlossarySchema,
})

export const deleteV3GlossariesGlossaryIdHandler = defineHandler({
  param: v.object({ glossary_id: v.string() }),
})

export const patchV3GlossariesGlossaryIdHandler = defineHandler({
  param: v.object({ glossary_id: v.string() }),
  form: v.partial(
    v.object({
      name: GlossaryIdSchema,
      dictionaries: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  source_lang: GlossarySourceLanguageSchema,
                  target_lang: MultilingualGlossaryTargetLanguageSchema,
                  entries: GlossaryEntriesSchema,
                  entries_format: GlossaryEntriesFormatSchema,
                  entry_count: v.pipe(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.description('The number of entries in the glossary.'),
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description(
                'A dictionary contained in a multilingual glossary. Each dictionary contains the mapping of source terms to target language terms.',
              ),
            ),
          ),
        ),
        v.description(
          'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
        ),
      ),
    }),
  ),
  json: PatchMultilingualGlossaryParametersSchema,
  response: MultilingualGlossarySchema,
})

export const getV3GlossariesGlossaryIdEntriesHandler = defineHandler({
  param: v.object({ glossary_id: v.string() }),
  query: v.object({
    source_lang: GlossarySourceLanguageSchema,
    target_lang: MultilingualGlossaryTargetLanguageSchema,
  }),
  response: v.partial(
    v.object({
      dictionaries: v.pipe(
        v.array(MultilingualGlossaryEntriesSchema),
        v.description(
          'The dictionaries of the glossary, each with its entries in the requested format.',
        ),
      ),
    }),
  ),
})

export const putV3GlossariesGlossaryIdDictionariesHandler = defineHandler({
  param: v.object({ glossary_id: v.string() }),
  json: MultilingualGlossaryEntriesSchema,
  response: MultilingualGlossaryEntriesInformationSchema,
})

export const deleteV3GlossariesGlossaryIdDictionariesHandler = defineHandler({
  param: v.object({ glossary_id: v.string() }),
  query: v.object({
    source_lang: GlossarySourceLanguageSchema,
    target_lang: MultilingualGlossaryTargetLanguageSchema,
  }),
})

export const getV3SpokenTermsHandler = defineHandler({
  response: v.partial(v.object({ spoken_terms: v.array(SpokenTermsSchema) })),
})

export const postV3SpokenTermsHandler = defineHandler({
  form: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description('Name for the Spoken Terms collection.'),
      v.metadata({ examples: ['Technical Terms'] }),
    ),
    term_lists: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SpokenTermsListInputSchema),
      ),
      v.description('Array of term lists, one per language.'),
    ),
  }),
  json: CreateSpokenTermsParametersSchema,
  response: SpokenTermsSchema,
})

export const getV3SpokenTermsSpokenTermsIdHandler = defineHandler({
  param: v.object({ spoken_terms_id: v.string() }),
  response: SpokenTermsSchema,
})

export const deleteV3SpokenTermsSpokenTermsIdHandler = defineHandler({
  param: v.object({ spoken_terms_id: v.string() }),
})

export const patchV3SpokenTermsSpokenTermsIdHandler = defineHandler({
  param: v.object({ spoken_terms_id: v.string() }),
  form: v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('New name for the Spoken Terms collection.'),
        v.metadata({ examples: ['Updated Technical Terms'] }),
      ),
      term_lists: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SpokenTermsListInputSchema),
        ),
        v.description('Term lists to merge with existing lists.'),
      ),
    }),
  ),
  json: PatchSpokenTermsParametersSchema,
  response: SpokenTermsSchema,
})

export const getV3SpokenTermsSpokenTermsIdEntriesHandler = defineHandler({
  param: v.object({ spoken_terms_id: v.string() }),
  query: v.object({ lang: v.pipe(v.string(), v.metadata({ examples: ['en'] })) }),
  response: SpokenTermsEntriesSchema,
})

export const putV3SpokenTermsSpokenTermsIdTermListsHandler = defineHandler({
  param: v.object({ spoken_terms_id: v.string() }),
  form: PutSpokenTermsListParametersSchema,
  json: PutSpokenTermsListParametersSchema,
  response: SpokenTermsListSchema,
})

export const deleteV3SpokenTermsSpokenTermsIdTermListsHandler = defineHandler({
  param: v.object({ spoken_terms_id: v.string() }),
  query: v.object({ lang: v.pipe(v.string(), v.metadata({ examples: ['en'] })) }),
})

export const getV3LanguagesResourcesHandler = defineHandler({
  response: v.array(
    v.object({
      name: v.pipe(
        v.picklist([
          'translate_text',
          'translate_document',
          'glossary',
          'voice',
          'write',
          'style_rules',
          'translation_memory',
        ]),
        v.description('The resource identifier.'),
        v.metadata({ examples: ['translate_text'] }),
      ),
      features: v.pipe(
        v.array(
          v.object({
            name: v.pipe(
              v.picklist([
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
              ]),
              v.description(
                'The feature identifier, corresponding to keys in the `features` object returned by `GET /v3/languages`.',
              ),
            ),
            needs_source_support: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If `true`, the source language must support this feature for it to be available. Defaults to `false` if absent.',
                ),
              ),
            ),
            needs_target_support: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If `true`, the target language must support this feature for it to be available. Defaults to `false` if absent.',
                ),
              ),
            ),
          }),
        ),
        v.description(
          'Features supported by this resource. Each feature indicates which languages\nmust support it for the feature to be available — source, target, or both.',
        ),
      ),
    }),
  ),
})

export const getV3LanguagesHandler = defineHandler({
  query: v.object({
    resource: v.picklist([
      'translate_text',
      'translate_document',
      'glossary',
      'voice',
      'write',
      'style_rules',
      'translation_memory',
    ]),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['beta', 'external'])),
      ),
    ),
  }),
  response: v.array(
    v.object({
      lang: v.pipe(
        v.string(),
        v.description('The language code (BCP 47).'),
        v.metadata({ examples: ['de'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the language in English.'),
        v.metadata({ examples: ['German'] }),
      ),
      usable_as_source: v.pipe(
        v.boolean(),
        v.description(
          'Whether this language can be used as a source language with the specified resource.',
        ),
      ),
      usable_as_target: v.pipe(
        v.boolean(),
        v.description(
          'Whether this language can be used as a target language with the specified resource.',
        ),
      ),
      status: v.pipe(
        v.picklist(['stable', 'beta', 'early_access']),
        v.description('Availability status of this language.'),
        v.metadata({ examples: ['stable'] }),
      ),
      features: v.pipe(
        v.record(
          v.string(),
          v.object({
            status: v.pipe(
              v.picklist(['stable', 'beta', 'early_access']),
              v.description('Availability status of this feature for this language.'),
            ),
          }),
        ),
        v.description(
          'Features supported for this language with the specified resource. Always present;\nempty object if no optional features are supported. Each key is a feature name;\nthe value is an object with at least a `status` field. Consult `GET /v3/languages/resources`\nto determine whether a feature must be present on the source language, target language,\nor both for a given resource.',
        ),
        v.metadata({
          examples: [
            {
              formality: { status: 'stable' },
              tag_handling: { status: 'stable' },
              glossary: { status: 'stable' },
            },
          ],
        }),
      ),
    }),
  ),
})

export const getV3TranslationMemoriesHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: v.partial(
    v.object({
      translation_memories: v.array(TranslationMemorySchema),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of translation memories available.'),
        v.metadata({ examples: [2] }),
      ),
    }),
  ),
})

export const postV3TranslationMemoriesImportHandler = defineHandler({
  json: v.object({
    source_file: v.object({
      file_name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description(
          'The name of the TMX file you intend to upload, including its extension. At most 100\ncharacters.',
        ),
        v.metadata({ examples: ['legal.tmx'] }),
      ),
      content_type: v.pipe(
        v.optional(v.pipe(v.string(), v.maxCodePoints(127)), 'application/xml'),
        v.description(
          'The MIME type of the file. Defaults to `application/xml`, which is correct for TMX.\nTMX is currently the only supported import format. At most 127 characters.',
        ),
        v.metadata({ examples: ['application/xml'] }),
      ),
      content_length: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.description(
          'The size of the file in bytes. Must be greater than 0 and at most 1 GB. An oversize\nvalue is rejected with `400 Bad Request`.',
        ),
        v.metadata({ examples: [1024] }),
      ),
    }),
    parameters: v.optional(
      v.partial(
        v.object({
          display_name: v.pipe(
            v.string(),
            v.description(
              'The name to give the new translation memory. If you omit this, the translation memory\nis created without a name.',
            ),
            v.metadata({ examples: ['Legal'] }),
          ),
        }),
      ),
    ),
  }),
  response: v.object({
    job_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("The identifier of the import job. Use it to poll the job's status."),
      v.metadata({ examples: ['0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40'] }),
    ),
    upload_url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'A signed URL to `PUT` the TMX file to. Do not send your `Authorization` header with the\nupload request.',
      ),
      v.metadata({
        examples: ['https://assets.deepl.com/upload/0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40'],
      }),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time the `upload_url` stops accepting uploads, in the ISO 8601-1:2019 format. After\nthis time, create a new import job.',
      ),
      v.metadata({ examples: ['2026-08-06T15:34:25.223Z'] }),
    ),
  }),
})

export const getV3TranslationMemoriesJobsJobIdHandler = defineHandler({
  param: v.object({
    job_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: TranslationMemoryJobSchema,
})

export const getV3TranslationMemoriesTranslationMemoryIdHandler = defineHandler({
  param: v.object({ translation_memory_id: TranslationMemoryIdSchema }),
  response: TranslationMemorySchema,
})

export const deleteV3TranslationMemoriesTranslationMemoryIdHandler = defineHandler({
  param: v.object({ translation_memory_id: TranslationMemoryIdSchema }),
})

export const getV3TranslationMemoriesTranslationMemoryIdSegmentsHandler = defineHandler({
  param: v.object({ translation_memory_id: TranslationMemoryIdSchema }),
  query: v.object({
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    page_cursor: v.optional(v.string()),
    filter_text: v.optional(v.pipe(v.string(), v.minCodePoints(2))),
    filter_case_sensitive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.object({
    segments: v.pipe(
      v.array(TranslationMemorySegmentSchema),
      v.description('The segments on this page.'),
    ),
    segment_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The total number of segments in the translation memory. This is not reduced by\n`filter_text`, so a filtered request still reports the full count. Do not use it to\npredict how many results a filtered query returns.',
      ),
      v.metadata({ examples: [3542] }),
    ),
    next_page_cursor: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The cursor to pass as `page_cursor` to retrieve the next page. Absent on the last page.',
        ),
        v.metadata({ examples: ['eyJvZmZzZXQiOjUwfQ'] }),
      ),
    ),
  }),
})

export const postV3TranslationMemoriesTranslationMemoryIdExportHandler = defineHandler({
  param: v.object({ translation_memory_id: TranslationMemoryIdSchema }),
  response: CreateTranslationMemoryExportSchema,
})

export const getV3StyleProfilesHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: v.partial(
    v.object({
      style_profiles: v.array(StyleProfileSchema),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of style profiles available to the account.'),
        v.metadata({ examples: [2] }),
      ),
    }),
  ),
})

export const postV3StyleProfilesHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Name for the style profile. At most 255 characters. An empty name is rejected with\n`400 Bad Request`.',
      ),
      v.metadata({ examples: ['Legal, German'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Free-text description of the style profile. At most 1000 characters. Omit it to create\nthe style profile without a description.',
        ),
        v.metadata({ examples: ['Contract wording for the German market.'] }),
      ),
    ),
    industry: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The industry the style profile is written for. At most 255 characters. Omit it to create\nthe style profile without an industry.',
        ),
        v.metadata({ examples: ['Legal'] }),
      ),
    ),
    glossary_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Defaults to an empty list.',
        ),
        v.metadata({ examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']] }),
      ),
    ),
    style_rule_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Defaults to an empty list.',
        ),
        v.metadata({ examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']] }),
      ),
    ),
    translation_memory_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Defaults to an empty list.',
        ),
        v.metadata({ examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']] }),
      ),
    ),
    glossary_priority_order_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.\nDefaults to `false`.',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  response: StyleProfileSchema,
})

export const getV3StyleProfilesStyleProfileIdHandler = defineHandler({
  param: v.object({ style_profile_id: StyleProfileIdSchema }),
  response: StyleProfileSchema,
})

export const deleteV3StyleProfilesStyleProfileIdHandler = defineHandler({
  param: v.object({ style_profile_id: StyleProfileIdSchema }),
})

export const patchV3StyleProfilesStyleProfileIdHandler = defineHandler({
  param: v.object({ style_profile_id: StyleProfileIdSchema }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'A new name for the style profile. At most 255 characters. An empty string is rejected\nwith `400 Bad Request`.',
        ),
        v.metadata({ examples: ['Legal, German (2026)'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'A new description for the style profile. At most 1000 characters. Send an empty string\nto clear it.',
        ),
        v.metadata({ examples: ['Contract wording for the German market, 2026 revision.'] }),
      ),
      industry: v.pipe(
        v.string(),
        v.description(
          'A new industry for the style profile. At most 255 characters. Send an empty string to\nclear it.',
        ),
        v.metadata({ examples: ['Legal'] }),
      ),
      glossary_ids: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Replaces the linked glossaries in full. Send an\nempty list to unlink all of them.',
        ),
        v.metadata({ examples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']] }),
      ),
      style_rule_ids: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Replaces the linked style rule lists in full. Send an empty list to unlink\nall of them.',
        ),
        v.metadata({ examples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']] }),
      ),
      translation_memory_ids: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Replaces the linked translation memories in full. Send an empty list to\nunlink all of them.',
        ),
        v.metadata({ examples: [['a74d88fb-ed2a-4943-a664-a4512398b994']] }),
      ),
      glossary_priority_order_enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: StyleProfileSchema,
})

export const getV3StyleRulesHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    detailed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.partial(v.object({ style_rules: v.array(StyleRuleListSchema) })),
})

export const postV3StyleRulesHandler = defineHandler({
  json: v.object({
    name: StyleRuleNameSchema,
    language: StyleRuleLanguageSchema,
    configured_rules: v.optional(ConfiguredRulesSchema),
    custom_instructions: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              label: v.pipe(v.string(), v.description('Label for the custom instruction')),
              prompt: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(300)),
                v.description('Instruction text'),
              ),
              source_language: v.optional(
                v.pipe(v.string(), v.description('Optional source language code')),
              ),
            }),
          ),
          v.maxLength(200),
        ),
        v.description('Array of custom instruction objects'),
      ),
    ),
  }),
  response: StyleRuleListSchema,
})

export const getV3StyleRulesStyleIdHandler = defineHandler({
  param: v.object({ style_id: v.string() }),
  response: StyleRuleListSchema,
})

export const deleteV3StyleRulesStyleIdHandler = defineHandler({
  param: v.object({ style_id: v.string() }),
})

export const patchV3StyleRulesStyleIdHandler = defineHandler({
  param: v.object({ style_id: v.string() }),
  json: v.partial(v.object({ name: StyleRuleNameSchema })),
  response: StyleRuleListSchema,
})

export const putV3StyleRulesStyleIdConfiguredRulesHandler = defineHandler({
  param: v.object({ style_id: v.string() }),
  json: ConfiguredRulesSchema,
  response: StyleRuleListSchema,
})

export const postV3StyleRulesStyleIdCustomInstructionsHandler = defineHandler({
  param: v.object({ style_id: v.string() }),
  json: v.object({
    label: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('Label for the custom instruction'),
    ),
    prompt: v.pipe(v.pipe(v.string(), v.maxCodePoints(300)), v.description('Instruction text')),
    source_language: v.optional(v.pipe(v.string(), v.description('Optional source language code'))),
  }),
  response: CustomInstructionSchema,
})

export const getV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler = defineHandler({
  param: v.object({ style_id: v.string(), instruction_id: v.string() }),
  response: CustomInstructionSchema,
})

export const putV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler = defineHandler({
  param: v.object({ style_id: v.string(), instruction_id: v.string() }),
  json: v.object({
    label: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('Updated label for the custom instruction'),
    ),
    prompt: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description('Updated instruction text'),
    ),
    source_language: v.optional(v.pipe(v.string(), v.description('Optional source language code'))),
  }),
  response: CustomInstructionSchema,
})

export const deleteV3StyleRulesStyleIdCustomInstructionsInstructionIdHandler = defineHandler({
  param: v.object({ style_id: v.string(), instruction_id: v.string() }),
})

export const getV3VoiceRealtimeHandler = defineHandler({
  query: v.object({ token: v.string() }),
  response: VoiceStreamingResponseSchema,
})

export const postV3VoiceRealtimeHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-deepl-reporting-tag': v.pipe(v.string(), v.maxCodePoints(100)) }),
  ),
  json: v.object({
    message_format: v.optional(VoiceMessageFormatSchema),
    source_media_content_type: VoiceSourceMediaContentTypeSchema,
    source_language: v.optional(VoiceSourceLanguageSchema),
    source_language_mode: v.optional(VoiceSourceLanguageModeSchema),
    target_languages: v.optional(VoiceTargetLanguagesSchema),
    target_media_languages: v.optional(VoiceTargetMediaLanguagesSchema),
    target_media_content_type: v.optional(VoiceTargetMediaContentTypeSchema),
    target_media_voice: v.optional(VoiceTargetMediaVoiceSchema),
    spoken_terms_id: v.optional(SpokenTermsIdSchema),
    glossary_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specify the glossary to use for the target transcripts (translations). For new integrations we\nrecommend the more general `glossary_ids`.\n\nCannot be used together with `glossary_ids`.',
        ),
        v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }),
      ),
    ),
    glossary_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(v.string(), v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] })),
        ),
        v.description(
          "Specify the glossaries to use for the target transcripts (translations), as an array of\nglossary IDs ordered by priority (highest first). Each glossary's matching terms are applied to\nthe translation; where entries conflict, the higher-priority glossary wins. Unknown glossary IDs\nare ignored.\n\nIn realtime Voice, glossary terms are matched against the streaming source transcription,\nwhich affects how and when terms are applied. See\n[Glossaries in realtime Voice](/docs/voice/overview#glossaries-in-realtime-voice).\n\nCannot be used together with `glossary_id`. Requests that exceed the\n[session limit](/docs/voice/voice-api-requirements#session-limits), contain duplicates, or\ncombine `glossary_ids` with `glossary_id` are rejected with a `400 Bad Request` before a\nsession is created.",
        ),
      ),
    ),
    formality: v.optional(VoiceFormalitySchema),
  }),
  response: VoiceStreamingResponseSchema,
})

export const postV1JobsVoiceTranslateHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('signed_url')),
      ),
    }),
  ),
  json: VoiceTranslateCreateJobRequestSchema,
  response: VoiceTranslateCreateJobResponseSchema,
})

export const getV1JobsVoiceTranslateJobIdHandler = defineHandler({
  param: v.object({
    job_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['a74d88fb-ed2a-4943-a664-a4512398b994'] }),
    ),
  }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('signed_url')),
      ),
    }),
  ),
  response: VoiceTranslateJobStatusResponseSchema,
})

export const getV1QualityEvaluationsJobIdHandler = defineHandler({
  param: v.object({
    job_id: v.pipe(v.string(), v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] })),
  }),
  response: v.union([
    v.union([QualityEvaluationDoneSchema, QualityEvaluationFailedSchema]),
    QualityEvaluationProcessingSchema,
  ]),
})
